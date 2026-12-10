"""
Copyright 2024-2026 ChatterMate

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
"""

from uuid import uuid4
from unittest.mock import AsyncMock, MagicMock

import pytest

from app.channels.base import SendResult, WindowStatus
from app.models.file_attachment import FileAttachment
from app.repositories.chat import ChatRepository
from app.repositories.channels import ChannelAccountRepository, ChannelConversationRepository
from app.repositories.session_to_agent import SessionToAgentRepository
from app.services import message_delivery
from app.services.message_delivery import deliver_to_customer


@pytest.fixture
def mock_sio(monkeypatch):
    sio = MagicMock()
    sio.emit = AsyncMock()
    monkeypatch.setattr(message_delivery, "sio", sio)
    return sio


def make_session(db, test_agent, test_customer, test_organization, channel):
    return SessionToAgentRepository(db).create_session(
        session_id=uuid4(),
        agent_id=test_agent.id,
        customer_id=test_customer.id,
        organization_id=test_organization.id,
        channel=channel,
    )


def make_channel_session(db, test_agent, test_customer, test_organization):
    session = make_session(db, test_agent, test_customer, test_organization, 'telegram')
    account = ChannelAccountRepository(db).create_account(
        organization_id=test_organization.id,
        channel_type='telegram',
        external_account_id='bot123',
        credentials={'bot_token': '123:abc'},
        display_name='@testbot',
    )
    ChannelConversationRepository(db).create(
        channel_account_id=account.id,
        channel_type='telegram',
        external_conversation_id='222',
        external_user_id='111',
        session_id=session.session_id,
        organization_id=test_organization.id,
        agent_id=test_agent.id,
        customer_id=test_customer.id,
    )
    return session, account


@pytest.mark.asyncio
async def test_web_session_uses_socket_emit_only(db, test_agent, test_customer, test_organization, mock_sio):
    session = make_session(db, test_agent, test_customer, test_organization, 'web')
    result = await deliver_to_customer(db, session, {'message': 'hi'})
    assert result.ok is True
    mock_sio.emit.assert_awaited_once_with(
        'chat_response', {'message': 'hi'}, room=str(session.session_id), namespace='/widget')


@pytest.mark.asyncio
async def test_channel_session_routes_to_adapter(db, test_agent, test_customer, test_organization, mock_sio, monkeypatch):
    session, _ = make_channel_session(db, test_agent, test_customer, test_organization)
    adapter = MagicMock()
    adapter.check_delivery_window.return_value = WindowStatus.OK
    adapter.format_outbound.side_effect = lambda t: t
    adapter.send_text = AsyncMock(return_value=SendResult(ok=True))
    monkeypatch.setattr(message_delivery, "get_adapter", lambda c: adapter)

    result = await deliver_to_customer(db, session, {'message': 'hello'})

    assert result.ok is True
    adapter.send_text.assert_awaited_once()
    assert adapter.send_text.await_args.args[2] == 'hello'
    mock_sio.emit.assert_awaited_once()  # dashboard viewers still get the event


@pytest.mark.asyncio
async def test_channel_session_window_expired(db, test_agent, test_customer, test_organization, mock_sio, monkeypatch):
    session, _ = make_channel_session(db, test_agent, test_customer, test_organization)
    adapter = MagicMock()
    adapter.check_delivery_window.return_value = WindowStatus.TEMPLATE_REQUIRED
    adapter.send_text = AsyncMock()
    monkeypatch.setattr(message_delivery, "get_adapter", lambda c: adapter)

    result = await deliver_to_customer(db, session, {'message': 'hello'})

    assert result.ok is False
    assert result.reason == 'window_expired'
    assert result.can_template is True
    adapter.send_text.assert_not_awaited()


@pytest.mark.asyncio
async def test_channel_session_without_conversation_fails(db, test_agent, test_customer, test_organization, mock_sio, monkeypatch):
    session = make_session(db, test_agent, test_customer, test_organization, 'telegram')
    monkeypatch.setattr(message_delivery, "get_adapter", lambda c: MagicMock())

    result = await deliver_to_customer(db, session, {'message': 'hello'})

    assert result.ok is False
    assert result.reason == 'no_channel_conversation'


@pytest.mark.asyncio
async def test_send_failure_reported(db, test_agent, test_customer, test_organization, mock_sio, monkeypatch):
    session, _ = make_channel_session(db, test_agent, test_customer, test_organization)
    adapter = MagicMock()
    adapter.check_delivery_window.return_value = WindowStatus.OK
    adapter.format_outbound.side_effect = lambda t: t
    adapter.send_text = AsyncMock(return_value=SendResult(ok=False, error='chat not found'))
    monkeypatch.setattr(message_delivery, "get_adapter", lambda c: adapter)

    result = await deliver_to_customer(db, session, {'message': 'hello'})

    assert result.ok is False
    assert result.reason == 'chat not found'


@pytest.mark.asyncio
async def test_attachment_only_reply_is_sent_to_channel(
    db, test_agent, test_customer, test_organization, mock_sio, monkeypatch,
):
    session, account = make_channel_session(db, test_agent, test_customer, test_organization)
    message = ChatRepository(db).create_message({
        'message': '', 'message_type': 'agent', 'session_id': str(session.session_id),
        'organization_id': str(test_organization.id), 'agent_id': str(test_agent.id),
        'customer_id': str(test_customer.id),
    })
    attachment = FileAttachment(
        file_url=f'/uploads/chat_attachments/{test_organization.id}/invoice.pdf',
        filename='invoice.pdf', content_type='application/pdf', file_size=8,
        chat_history_id=message.id, organization_id=test_organization.id,
    )
    db.add(attachment)
    db.commit()
    adapter = MagicMock()
    adapter.check_delivery_window.return_value = WindowStatus.OK
    adapter.send_file = AsyncMock(return_value=SendResult(ok=True, external_message_id='wamid.1'))
    adapter.send_text = AsyncMock()
    monkeypatch.setattr(message_delivery, 'get_adapter', lambda _: adapter)
    monkeypatch.setattr(message_delivery, '_read_attachment_bytes', AsyncMock(return_value=b'%PDF-123'))

    result = await deliver_to_customer(db, session, {
        'message': '', 'message_id': message.id,
        'attachments': [{'filename': 'invoice.pdf'}],
    })

    assert result.ok is True
    adapter.send_file.assert_awaited_once()
    sent_account, sent_conversation, filename, content, mime = adapter.send_file.await_args.args
    assert sent_account.id == account.id
    assert sent_conversation.session_id == session.session_id
    assert (filename, content, mime) == ('invoice.pdf', b'%PDF-123', 'application/pdf')
    adapter.send_text.assert_not_awaited()


@pytest.mark.asyncio
async def test_attachment_send_failure_is_not_reported_as_delivered(
    db, test_agent, test_customer, test_organization, mock_sio, monkeypatch,
):
    session, _ = make_channel_session(db, test_agent, test_customer, test_organization)
    message = ChatRepository(db).create_message({
        'message': '', 'message_type': 'agent', 'session_id': str(session.session_id),
        'organization_id': str(test_organization.id), 'agent_id': str(test_agent.id),
        'customer_id': str(test_customer.id),
    })
    db.add(FileAttachment(
        file_url=f'/uploads/chat_attachments/{test_organization.id}/invoice.pdf',
        filename='invoice.pdf', content_type='application/pdf', file_size=8,
        chat_history_id=message.id, organization_id=test_organization.id,
    ))
    db.commit()
    adapter = MagicMock()
    adapter.check_delivery_window.return_value = WindowStatus.OK
    adapter.send_file = AsyncMock(return_value=SendResult(ok=False, error='Meta rejected media'))
    adapter.send_text = AsyncMock()
    monkeypatch.setattr(message_delivery, 'get_adapter', lambda _: adapter)
    monkeypatch.setattr(message_delivery, '_read_attachment_bytes', AsyncMock(return_value=b'%PDF-123'))

    result = await deliver_to_customer(db, session, {
        'message': '', 'message_id': message.id,
        'attachments': [{'filename': 'invoice.pdf'}],
    })

    assert result.ok is False
    assert result.reason == 'Meta rejected media'
    adapter.send_text.assert_not_awaited()


@pytest.mark.asyncio
async def test_local_attachment_read_stays_within_org_directory(tmp_path, monkeypatch):
    org_id = uuid4()
    folder = tmp_path / 'uploads' / 'chat_attachments' / str(org_id)
    folder.mkdir(parents=True)
    (folder / 'invoice.pdf').write_bytes(b'%PDF-1.7')
    monkeypatch.chdir(tmp_path)
    attachment = MagicMock(
        file_url=f'/uploads/chat_attachments/{org_id}/invoice.pdf',
        organization_id=org_id,
    )
    assert await message_delivery._read_attachment_bytes(attachment) == b'%PDF-1.7'

    attachment.file_url = f'/uploads/chat_attachments/{org_id}/../another-org/secret.pdf'
    with pytest.raises(FileNotFoundError):
        await message_delivery._read_attachment_bytes(attachment)

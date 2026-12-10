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

import asyncio
from dataclasses import dataclass
from pathlib import Path
from typing import Optional

from sqlalchemy.orm import Session

from app.core.socketio import sio
from app.channels import get_adapter, WindowStatus
from app.models.channels import ChannelType
from app.models.session_to_agent import SessionToAgent
from app.models.chat_history import ChatHistory
from app.models.file_attachment import FileAttachment
from app.core.s3 import download_file_from_s3
from app.repositories.channels import ChannelAccountRepository, ChannelConversationRepository
from app.core.logger import get_logger

logger = get_logger(__name__)

WEB_CHANNEL = 'web'


@dataclass
class DeliveryResult:
    ok: bool
    reason: Optional[str] = None
    # A WhatsApp template message could reopen the conversation
    can_template: bool = False


async def deliver_to_customer(db: Session, session_record: SessionToAgent, payload: dict) -> DeliveryResult:
    """Route a reply (human or bot) to wherever the customer is.

    Widget sessions keep the existing Socket.IO emit unchanged; external
    channel sessions are delivered through their ChannelAdapter. The widget
    emit also fires for channel sessions so any live dashboard viewers of
    the session room stay consistent.
    """
    session_id = str(session_record.session_id)
    channel = getattr(session_record, 'channel', None)
    if not isinstance(channel, str) or not channel:
        channel = WEB_CHANNEL

    if channel == WEB_CHANNEL:
        await sio.emit('chat_response', payload, room=session_id, namespace='/widget')
        return DeliveryResult(ok=True)

    result = await _deliver_to_channel(db, session_record, channel, payload)
    await sio.emit('chat_response', payload, room=session_id, namespace='/widget')
    return result


async def _deliver_to_channel(db: Session, session_record: SessionToAgent,
                              channel: str, payload: dict) -> DeliveryResult:
    session_id = str(session_record.session_id)

    adapter = get_adapter(channel)
    if adapter is None:
        logger.error(f"No adapter registered for channel '{channel}' (session {session_id})")
        return DeliveryResult(ok=False, reason='unknown_channel')

    conversation = ChannelConversationRepository(db).get_by_session(session_record.session_id)
    if conversation is None:
        logger.error(f"No channel conversation for {channel} session {session_id}")
        return DeliveryResult(ok=False, reason='no_channel_conversation')

    account = ChannelAccountRepository(db).get_by_id(conversation.channel_account_id)
    if account is None or not account.is_active:
        return DeliveryResult(ok=False, reason='account_inactive')

    window = adapter.check_delivery_window(conversation)
    if window is WindowStatus.TEMPLATE_REQUIRED:
        return DeliveryResult(ok=False, reason='window_expired', can_template=True)
    if window is WindowStatus.UNDELIVERABLE:
        return DeliveryResult(ok=False, reason='window_expired')

    if payload.get('attachments'):
        message_id = payload.get('message_id')
        if not message_id:
            return DeliveryResult(ok=False, reason='missing_attachment_message')
        attachments = (
            db.query(FileAttachment)
            .join(ChatHistory, FileAttachment.chat_history_id == ChatHistory.id)
            .filter(
                ChatHistory.id == message_id,
                ChatHistory.session_id == session_record.session_id,
                FileAttachment.organization_id == account.organization_id,
            )
            .order_by(FileAttachment.id)
            .all()
        )
        if len(attachments) != len(payload['attachments']):
            return DeliveryResult(ok=False, reason='attachment_not_found')
        for attachment in attachments:
            try:
                content = await _read_attachment_bytes(attachment)
            except Exception as exc:
                logger.error("Could not read outbound attachment %s: %s", attachment.id, exc)
                return DeliveryResult(ok=False, reason='attachment_unavailable')
            sent = await adapter.send_file(
                account, conversation, attachment.filename, content, attachment.content_type)
            if not sent.ok:
                logger.error("Failed delivering attachment %s on %s: %s",
                             attachment.id, channel, sent.error)
                return DeliveryResult(ok=False, reason=sent.error or 'media_send_failed',
                                      can_template=sent.can_template)

    text = payload.get('message') or ''
    if not text.strip():
        return DeliveryResult(ok=True)

    send_result = await adapter.send_text(account, conversation, adapter.format_outbound(text))
    if not send_result.ok:
        logger.error(f"Failed delivering to {channel} session {session_id}: {send_result.error}")
        return DeliveryResult(ok=False, reason=send_result.error or 'send_failed',
                              can_template=send_result.can_template)
    if channel == ChannelType.WHATSAPP.value:
        logger.info("WhatsApp reply accepted phone_number_id=%s session_id=%s message_id=%r",
                    account.external_account_id, session_id, send_result.external_message_id)
    return DeliveryResult(ok=True)


async def _read_attachment_bytes(attachment: FileAttachment) -> bytes:
    """Read the trusted server-side upload; never fetch a client-supplied URL."""
    file_url = attachment.file_url
    if file_url.startswith('/uploads/chat_attachments/'):
        root = (Path('uploads/chat_attachments') / str(attachment.organization_id)).resolve()
        path = Path(file_url.lstrip('/')).resolve()
        if not path.is_relative_to(root) or not path.is_file():
            raise FileNotFoundError('Attachment is outside the organization upload directory')
        return await asyncio.to_thread(path.read_bytes)
    return await download_file_from_s3(file_url)

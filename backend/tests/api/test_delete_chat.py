"""Deleting a chat must remove its transcript without deleting the customer or lead."""

from uuid import uuid4

from fastapi.testclient import TestClient

from app.core.application import app
from app.core.auth import get_current_user
from app.database import get_db
from app.models.chat_history import ChatHistory
from app.models.channels.channel_conversation import ChannelConversation
from app.models.file_attachment import FileAttachment
from app.models.lead_capture import LeadCaptureResponse
from app.models.organization import Organization
from app.models.permission import Permission
from app.models.rating import Rating
from app.models.session_to_agent import SessionToAgent, SessionStatus
from app.repositories.channels import ChannelAccountRepository


def _db_override(db):
    def provide_db():
        yield db
    return provide_db


def test_delete_chat_removes_messages_and_attachments_but_keeps_lead(
    db, test_user, test_agent, test_customer, test_organization,
):
    session_id = uuid4()
    session = SessionToAgent(
        session_id=session_id, organization_id=test_organization.id,
        customer_id=test_customer.id, agent_id=test_agent.id,
        status=SessionStatus.OPEN,
    )
    message = ChatHistory(
        session_id=session_id, organization_id=test_organization.id,
        customer_id=test_customer.id, agent_id=test_agent.id,
        message="hello", message_type="user",
    )
    db.add_all([session, message])
    db.flush()
    attachment = FileAttachment(
        chat_history_id=message.id, organization_id=test_organization.id,
        file_url="/uploads/nonexistent-test-file.pdf", filename="test.pdf",
        content_type="application/pdf", file_size=10,
    )
    lead = LeadCaptureResponse(
        organization_id=test_organization.id, customer_id=test_customer.id,
        session_id=session_id, field_values={"interest": "demo"},
    )
    db.add_all([attachment, lead])
    account = ChannelAccountRepository(db).create_account(
        organization_id=test_organization.id, channel_type="whatsapp",
        external_account_id="test-phone", credentials={"access_token": "test"},
        display_name="Test WhatsApp",
    )
    mapping = ChannelConversation(
        channel_account_id=account.id, channel_type="whatsapp",
        external_conversation_id="15550001111", external_user_id="15550001111",
        session_id=session_id, organization_id=test_organization.id,
    )
    rating = Rating(
        session_id=session_id, organization_id=test_organization.id, rating=5,
    )
    db.add_all([mapping, rating])
    db.commit()
    lead_id = lead.id
    message_id = message.id

    app.dependency_overrides[get_current_user] = lambda: test_user
    app.dependency_overrides[get_db] = _db_override(db)
    try:
        with TestClient(app) as client:
            url = f"/api/v1/chats/{session_id}"
            assert client.delete(url).status_code == 403
            assert db.query(SessionToAgent).filter_by(session_id=session_id).first()

            permission = Permission(name="manage_all_chats")
            db.add(permission)
            test_user.role.permissions.append(permission)
            db.commit()
            assert client.delete(url).status_code == 204
            assert client.delete(url).status_code == 404
    finally:
        app.dependency_overrides.clear()

    assert db.query(SessionToAgent).filter_by(session_id=session_id).first() is None
    assert db.query(ChatHistory).filter_by(session_id=session_id).first() is None
    assert db.query(FileAttachment).filter_by(chat_history_id=message_id).first() is None
    assert db.query(ChannelConversation).filter_by(session_id=session_id).first() is None
    assert db.query(Rating).filter_by(session_id=session_id).first() is None
    assert db.query(LeadCaptureResponse).filter_by(id=lead_id).one().session_id is None


def test_delete_chat_cannot_cross_organizations(
    db, test_user, test_agent, test_customer,
):
    other_org = Organization(name="Other Organization", domain="other.example", timezone="UTC")
    db.add(other_org)
    db.flush()
    session_id = uuid4()
    db.add(SessionToAgent(
        session_id=session_id, organization_id=other_org.id,
        customer_id=test_customer.id, agent_id=test_agent.id,
        status=SessionStatus.OPEN,
    ))
    permission = Permission(name="manage_all_chats")
    db.add(permission)
    test_user.role.permissions.append(permission)
    db.commit()

    app.dependency_overrides[get_current_user] = lambda: test_user
    app.dependency_overrides[get_db] = _db_override(db)
    try:
        with TestClient(app) as client:
            assert client.delete(f"/api/v1/chats/{session_id}").status_code == 404
    finally:
        app.dependency_overrides.clear()
    assert db.query(SessionToAgent).filter_by(session_id=session_id).first()

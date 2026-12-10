"""Only authorized members of a tenant can subscribe to AI inbox updates."""

from unittest.mock import AsyncMock, patch
from uuid import uuid4

import pytest

from app.api import widget_chat
from app.models.permission import Permission


@pytest.mark.asyncio
async def test_inbox_room_requires_matching_org_and_chat_view_permission(
    db, test_user, test_organization, monkeypatch,
):
    def provide_db():
        yield db

    monkeypatch.setattr(widget_chat, "get_db", provide_db)
    socket_session = {
        "user_id": str(test_user.id),
        "organization_id": str(test_organization.id),
    }
    room = f"org_inbox_{test_organization.id}"
    with patch.object(widget_chat.sio, "get_session", AsyncMock(return_value=socket_session)), \
         patch.object(widget_chat.sio, "enter_room", AsyncMock()) as enter_room, \
         patch.object(widget_chat.sio, "emit", AsyncMock()):
        await widget_chat.handle_join_room("socket-1", {"session_id": f"org_inbox_{uuid4()}"})
        await widget_chat.handle_join_room("socket-1", {"session_id": room})
        enter_room.assert_not_awaited()

        permission = Permission(name="view_unassigned_chats")
        db.add(permission)
        test_user.role.permissions.append(permission)
        db.commit()
        await widget_chat.handle_join_room("socket-1", {"session_id": room})
        enter_room.assert_awaited_once_with("socket-1", room, namespace="/agent")

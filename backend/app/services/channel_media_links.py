"""Short-lived links for locally stored channel attachments."""

from datetime import datetime, timedelta, timezone

from jose import jwt

from app.core.config import settings


def channel_media_link(attachment_id: int) -> str:
    token = jwt.encode(
        {"attachment_id": attachment_id,
         "exp": datetime.now(timezone.utc) + timedelta(hours=1)},
        settings.SECRET_KEY,
        algorithm="HS256",
    )
    return f"{settings.API_V1_STR}/files/channel-media/{attachment_id}?token={token}"

"""Fetch inbound WhatsApp media while Meta's short-lived download URL is valid."""

import mimetypes
import os
import uuid
from pathlib import Path
from urllib.parse import urlparse

import aiofiles
import httpx

from app.channels.meta_base import graph_get
from app.core.config import settings
from app.core.logger import get_logger
from app.core.s3 import upload_file_to_s3
from app.models.file_attachment import FileAttachment

logger = get_logger(__name__)
MAX_MEDIA_BYTES = 25 * 1024 * 1024
PRIVATE_MEDIA_ROOT = Path("uploads/_private_channel_media")


def _trusted_media_url(url: str) -> bool:
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower()
    return parsed.scheme == "https" and (
        host == "lookaside.fbsbx.com"
        or host.endswith(".fbcdn.net")
        or host.endswith(".fbsbx.com")
        or host.endswith(".whatsapp.net")
    )


async def save_whatsapp_media(db, account, inbound, chat_history_id: int,
                              customer_id: str) -> list[FileAttachment]:
    """Copy authenticated Meta media into tenant-owned durable storage."""
    from app.channels import get_adapter

    token = get_adapter("whatsapp").access_token(account)
    saved = []
    for item in inbound.attachments:
        media_id = item.get("media_id")
        if not media_id:
            continue
        ok, metadata = await graph_get(media_id, token)
        url = metadata.get("url") if ok and isinstance(metadata, dict) else None
        if not url or not _trusted_media_url(url):
            logger.warning("Could not resolve trusted WhatsApp media URL for %s", media_id)
            continue
        try:
            if int(metadata.get("file_size") or 0) > MAX_MEDIA_BYTES:
                raise ValueError("WhatsApp media exceeds the 25 MB inbox limit")
            async with httpx.AsyncClient(timeout=30, follow_redirects=False) as client:
                async with client.stream("GET", url, headers={"Authorization": f"Bearer {token}"}) as response:
                    response.raise_for_status()
                    if int(response.headers.get("content-length") or 0) > MAX_MEDIA_BYTES:
                        raise ValueError("WhatsApp media exceeds the 25 MB inbox limit")
                    size = 0
                    chunks = []
                    async for chunk in response.aiter_bytes():
                        size += len(chunk)
                        if size > MAX_MEDIA_BYTES:
                            raise ValueError("WhatsApp media exceeds the 25 MB inbox limit")
                        chunks.append(chunk)
            content = b"".join(chunks)
            content_type = metadata.get("mime_type") or item.get("mime_type") or "application/octet-stream"
            content_type = content_type.split(";", 1)[0].strip().lower()
            extension = mimetypes.guess_extension(content_type) or ".bin"
            if extension == ".jpe":
                extension = ".jpg"
            stored_name = f"{uuid.uuid4()}{extension}"
            org_id = str(account.organization_id)
            if settings.S3_FILE_STORAGE:
                stored_url = await upload_file_to_s3(
                    content, f"chat_attachments/{org_id}", stored_name,
                    content_type=content_type,
                )
            else:
                directory = PRIVATE_MEDIA_ROOT / org_id
                directory.mkdir(parents=True, exist_ok=True)
                path = directory / stored_name
                async with aiofiles.open(path, "wb") as stream:
                    await stream.write(content)
                stored_url = str(path).replace(os.sep, "/")

            original_name = os.path.basename((item.get("filename") or "").replace("\\", "/"))
            attachment = FileAttachment(
                file_url=stored_url,
                filename=original_name or f"WhatsApp {item.get('kind', 'media')}{extension}",
                content_type=content_type,
                file_size=len(content),
                chat_history_id=chat_history_id,
                organization_id=account.organization_id,
                uploaded_by_customer_id=uuid.UUID(customer_id),
            )
            db.add(attachment)
            db.commit()
            db.refresh(attachment)
            saved.append(attachment)
        except Exception as exc:
            logger.warning("Could not save WhatsApp media %s: %s", media_id, exc)
            db.rollback()
    return saved

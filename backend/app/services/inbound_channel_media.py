"""Persist authenticated external-channel media for the inbox and AI agent."""

import json
import mimetypes
import os
import uuid
from pathlib import Path
from urllib.parse import quote, urlparse

import aiofiles
import httpx

from app.core.config import settings
from app.core.logger import get_logger
from app.core.s3 import upload_file_to_s3
from app.core.security import decrypt_api_key
from app.models.file_attachment import FileAttachment

logger = get_logger(__name__)
MAX_MEDIA_BYTES = 25 * 1024 * 1024
PRIVATE_MEDIA_ROOT = Path("uploads/_private_channel_media")


def _trusted_url(url: str, channel: str) -> bool:
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower()
    if parsed.scheme != "https" or parsed.username or parsed.password or parsed.port:
        return False
    if channel in ("messenger", "instagram"):
        return host.endswith((".fbcdn.net", ".fbsbx.com")) or host == "lookaside.fbsbx.com"
    if channel == "slack":
        return host == "slack.com" or host.endswith((".slack.com", ".slack-edge.com"))
    return False


async def _read_bounded(client: httpx.AsyncClient, url: str, headers: dict) -> tuple[bytes, str]:
    async with client.stream("GET", url, headers=headers) as response:
        response.raise_for_status()
        if int(response.headers.get("content-length") or 0) > MAX_MEDIA_BYTES:
            raise ValueError("Media exceeds inbox limit")
        chunks, size = [], 0
        async for chunk in response.aiter_bytes():
            size += len(chunk)
            if size > MAX_MEDIA_BYTES:
                raise ValueError("Media exceeds inbox limit")
            chunks.append(chunk)
        return b"".join(chunks), response.headers.get("content-type", "")


async def _fetch(client: httpx.AsyncClient, account, item: dict) -> tuple[bytes, str]:
    channel = account.channel_type
    if channel == "email":
        content = item.get("content") or b""
        if not isinstance(content, bytes) or len(content) > MAX_MEDIA_BYTES:
            raise ValueError("Invalid email attachment")
        return content, item.get("mime_type") or "application/octet-stream"
    credentials = json.loads(decrypt_api_key(account.encrypted_credentials))
    if channel in ("messenger", "instagram", "slack"):
        url = item.get("url") or ""
        if not _trusted_url(url, channel):
            raise ValueError("Untrusted media host")
        token = (credentials.get("access_token") if channel == "slack"
                 else credentials.get("access_token") or credentials.get("page_access_token"))
        return await _read_bounded(client, url, {"Authorization": f"Bearer {token}"})
    if channel == "telegram":
        token = credentials["bot_token"]
        file_id = item["file_id"]
        result = await client.post(f"https://api.telegram.org/bot{token}/getFile",
                                   json={"file_id": file_id})
        result.raise_for_status()
        data = result.json()
        path = (data.get("result") or {}).get("file_path") if data.get("ok") else None
        if not path or ".." in Path(path).parts or path.startswith("/"):
            raise ValueError("Invalid Telegram media path")
        return await _read_bounded(
            client, f"https://api.telegram.org/file/bot{token}/{quote(path, safe='/')}", {})
    if channel == "line":
        token = credentials["channel_access_token"]
        message_id = quote(str(item["message_id"]), safe="")
        return await _read_bounded(
            client, f"https://api-data.line.me/v2/bot/message/{message_id}/content",
            {"Authorization": f"Bearer {token}"})
    raise ValueError(f"Media fetch is unsupported for {channel}")


async def save_inbound_channel_media(db, account, inbound, chat_history_id: int,
                                     customer_id: str) -> list[FileAttachment]:
    """Copy platform media to tenant-owned storage before its URL expires."""
    saved = []
    async with httpx.AsyncClient(timeout=30, follow_redirects=False) as client:
        for item in inbound.attachments[:5]:
            try:
                content, response_type = await _fetch(client, account, item)
                if not content:
                    raise ValueError("Empty media")
                mime = (item.get("mime_type") or response_type or "application/octet-stream")
                mime = mime.split(";", 1)[0].strip().lower()
                extension = mimetypes.guess_extension(mime) or ".bin"
                if extension == ".jpe":
                    extension = ".jpg"
                filename = os.path.basename(str(item.get("filename") or "").replace("\\", "/"))
                filename = filename or f"{account.channel_type} {item.get('kind', 'media')}{extension}"
                stored_name = f"{uuid.uuid4()}{extension}"
                org_id = str(account.organization_id)
                if settings.S3_FILE_STORAGE:
                    stored_url = await upload_file_to_s3(
                        content, f"chat_attachments/{org_id}", stored_name,
                        content_type=mime)
                else:
                    directory = PRIVATE_MEDIA_ROOT / org_id
                    directory.mkdir(parents=True, exist_ok=True)
                    path = directory / stored_name
                    async with aiofiles.open(path, "wb") as stream:
                        await stream.write(content)
                    stored_url = str(path).replace(os.sep, "/")
                attachment = FileAttachment(
                    file_url=stored_url, filename=filename, content_type=mime,
                    file_size=len(content), chat_history_id=chat_history_id,
                    organization_id=account.organization_id,
                    uploaded_by_customer_id=uuid.UUID(customer_id),
                )
                db.add(attachment)
                db.commit()
                db.refresh(attachment)
                saved.append(attachment)
            except Exception as exc:
                # Provider URLs can contain bot tokens; never print the URL from
                # an HTTP exception into application logs.
                logger.warning("Could not save %s inbound media (%s)",
                               account.channel_type, type(exc).__name__)
                db.rollback()
    return saved

from types import SimpleNamespace
from unittest.mock import AsyncMock, MagicMock
from uuid import uuid4

import httpx
import pytest
from jose import jwt
from starlette.exceptions import HTTPException

from app.channels import get_adapter
from app.core.config import settings
from app.main import PublicUploads
from app.api.file_upload import get_channel_media
from app.services import whatsapp_media
from app.services.channel_media_links import channel_media_link


@pytest.mark.asyncio
async def test_inbound_document_is_copied_to_private_storage(monkeypatch, tmp_path):
    org_id, customer_id = uuid4(), uuid4()
    account = SimpleNamespace(organization_id=org_id)
    inbound = SimpleNamespace(attachments=[{
        "media_id": "media-1", "kind": "document", "filename": "invoice.pdf",
        "mime_type": "application/pdf",
    }])
    monkeypatch.setattr(get_adapter("whatsapp"), "access_token", lambda _: "secret-token")
    monkeypatch.setattr(whatsapp_media, "graph_get", AsyncMock(return_value=(True, {
        "url": "https://lookaside.fbsbx.com/media/1",
        "mime_type": "application/pdf", "file_size": 8,
    })))
    monkeypatch.setattr(settings, "S3_FILE_STORAGE", False)
    monkeypatch.setattr(whatsapp_media, "PRIVATE_MEDIA_ROOT", tmp_path / "private")

    def respond(request):
        assert request.headers["authorization"] == "Bearer secret-token"
        return httpx.Response(200, content=b"%PDF-1.7")

    real_client = httpx.AsyncClient
    monkeypatch.setattr(whatsapp_media.httpx, "AsyncClient",
                        lambda **kwargs: real_client(transport=httpx.MockTransport(respond), **kwargs))
    db = MagicMock()
    result = await whatsapp_media.save_whatsapp_media(db, account, inbound, 7, str(customer_id))
    assert len(result) == 1
    assert result[0].filename == "invoice.pdf"
    assert result[0].file_size == 8
    assert (tmp_path / "private" / str(org_id)).is_dir()
    assert len(list((tmp_path / "private" / str(org_id)).glob("*.pdf"))) == 1


@pytest.mark.asyncio
async def test_private_channel_media_is_not_served_by_public_uploads(tmp_path):
    uploads = tmp_path / "uploads"
    (uploads / "_private_channel_media").mkdir(parents=True)
    with pytest.raises(HTTPException) as exc:
        await PublicUploads(directory=str(uploads)).get_response(
            "_private_channel_media/customer/invoice.pdf", {"type": "http", "method": "GET"})
    assert exc.value.status_code == 404


def test_local_media_link_is_short_lived():
    link = channel_media_link(42)
    token = link.split("?token=", 1)[1]
    assert jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])["attachment_id"] == 42


@pytest.mark.asyncio
async def test_pdf_opens_inline_and_can_be_downloaded(monkeypatch, tmp_path):
    org_id = uuid4()
    media_path = tmp_path / "uploads" / "_private_channel_media" / str(org_id) / "invoice.pdf"
    media_path.parent.mkdir(parents=True)
    media_path.write_bytes(b"%PDF-1.7")
    monkeypatch.chdir(tmp_path)
    attachment = SimpleNamespace(
        id=42, organization_id=org_id,
        file_url=f"uploads/_private_channel_media/{org_id}/invoice.pdf",
        content_type="application/pdf", filename="invoice.pdf",
    )
    db = MagicMock()
    db.query.return_value.filter.return_value.first.return_value = attachment
    token = channel_media_link(42).split("?token=", 1)[1]
    inline = await get_channel_media(42, token, db=db)
    download = await get_channel_media(42, token, download=True, db=db)
    assert inline.headers["content-disposition"].startswith("inline;")
    assert download.headers["content-disposition"].startswith("attachment;")

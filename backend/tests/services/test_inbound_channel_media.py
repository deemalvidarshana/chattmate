from types import SimpleNamespace

import httpx
import pytest

from app.services import inbound_channel_media


def test_rejects_media_url_outside_provider_cdn():
    assert inbound_channel_media._trusted_url(
        "https://scontent.xx.fbcdn.net/photo.jpg", "messenger")
    assert not inbound_channel_media._trusted_url(
        "https://scontent.xx.fbcdn.net.evil.example/photo.jpg", "messenger")
    assert not inbound_channel_media._trusted_url(
        "http://localhost/private", "instagram")


@pytest.mark.asyncio
async def test_email_attachment_uses_bounded_webhook_bytes():
    account = SimpleNamespace(channel_type="email", encrypted_credentials="unused")
    async with httpx.AsyncClient() as client:
        content, mime = await inbound_channel_media._fetch(
            client, account, {"content": b"pdf-data", "mime_type": "application/pdf"})
    assert (content, mime) == (b"pdf-data", "application/pdf")


@pytest.mark.asyncio
async def test_telegram_media_uses_getfile_then_bounded_download(monkeypatch):
    monkeypatch.setattr(inbound_channel_media, "decrypt_api_key", lambda _: '{"bot_token":"bot-secret"}')
    account = SimpleNamespace(channel_type="telegram", encrypted_credentials="encrypted")

    def respond(request):
        if request.url.path.endswith("/getFile"):
            return httpx.Response(200, json={"ok": True, "result": {"file_path": "voice/file.ogg"}})
        assert request.url.host == "api.telegram.org"
        assert request.url.path.endswith("/file/botbot-secret/voice/file.ogg")
        return httpx.Response(200, content=b"voice-bytes", headers={"content-type": "audio/ogg"})

    async with httpx.AsyncClient(transport=httpx.MockTransport(respond)) as client:
        content, mime = await inbound_channel_media._fetch(client, account, {"file_id": "file-1"})

    assert (content, mime) == (b"voice-bytes", "audio/ogg")


@pytest.mark.asyncio
async def test_line_media_is_downloaded_with_account_token(monkeypatch):
    monkeypatch.setattr(inbound_channel_media, "decrypt_api_key",
                        lambda _: '{"channel_access_token":"line-secret"}')
    account = SimpleNamespace(channel_type="line", encrypted_credentials="encrypted")

    def respond(request):
        assert request.url.host == "api-data.line.me"
        assert request.headers["authorization"] == "Bearer line-secret"
        return httpx.Response(200, content=b"image-bytes", headers={"content-type": "image/png"})

    async with httpx.AsyncClient(transport=httpx.MockTransport(respond)) as client:
        content, mime = await inbound_channel_media._fetch(client, account, {"message_id": "123"})

    assert (content, mime) == (b"image-bytes", "image/png")

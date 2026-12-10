from types import SimpleNamespace
from unittest.mock import AsyncMock

import pytest

from app.services import channel_media_input


@pytest.mark.asyncio
async def test_image_and_audio_are_passed_as_native_model_media(monkeypatch):
    files = [
        SimpleNamespace(file_url="image", filename="photo.png", content_type="image/png", file_size=8),
        SimpleNamespace(file_url="audio", filename="voice.ogg", content_type="audio/ogg", file_size=5),
    ]
    content = {"image": b"png-data", "audio": b"voice"}
    monkeypatch.setattr(channel_media_input, "load_upload", AsyncMock(side_effect=content.__getitem__))

    media, context = await channel_media_input.prepare_agent_media(files)

    assert len(media["images"]) == 1
    assert len(media["audio"]) == 1
    assert media["images"][0].content == b"png-data"
    assert media["audio"][0].content == b"voice"
    assert "photo.png" in context and "voice.ogg" in context


@pytest.mark.asyncio
async def test_text_file_content_is_available_to_any_text_model(monkeypatch):
    file = SimpleNamespace(file_url="text", filename="notes.txt", content_type="text/plain", file_size=12)
    monkeypatch.setattr(channel_media_input, "load_upload", AsyncMock(return_value=b"Order number 123"))

    media, context = await channel_media_input.prepare_agent_media([file])

    assert media == {}
    assert "Order number 123" in context

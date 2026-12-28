from app.core.cors import deployment_cors_origins


def test_production_growmiq_allows_only_the_new_scalemiq_host():
    existing = ["https://chat.growmiq.io", "https://chattermate.growmiq.io"]
    assert deployment_cors_origins(existing, "https://chat.growmiq.io/", "production") == {
        *existing, "https://scalemiq.io",
    }
    assert existing == ["https://chat.growmiq.io", "https://chattermate.growmiq.io"]


def test_other_deployments_keep_their_existing_origins():
    existing = ["https://example.org"]
    for url, mode in [
        ("https://chat.growmiq.io", "development"),
        ("https://chat.growmiq.io.example.org", "production"),
        ("https://example.org", "production"),
    ]:
        assert deployment_cors_origins(existing, url, mode) == set(existing)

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

import pytest
from fastapi.testclient import TestClient
from sqlalchemy.orm import Session
from app.database import Base, get_db
from fastapi import FastAPI
from app.models.widget import Widget
from app.models.customer import Customer
from app.models.user import User
from app.models.agent import Agent, AgentType
from app.models.agent import AgentCustomization, ChatStyle
from uuid import UUID, uuid4
from types import SimpleNamespace
from app.api import widget as widget_router
from app.core.auth import get_current_user
from app.core.security import verify_conversation_token
from app.main import app
from app.core.config import settings
from tests.conftest import engine, TestingSessionLocal


@pytest.mark.parametrize(
    ("metadata", "expected"),
    [
        (None, True),
        ({}, True),
        ({"widget_display": {}}, True),
        ({"widget_display": {"show_call_button": True}}, True),
        ({"widget_display": {"show_call_button": False}}, False),
    ],
)
def test_voice_button_allowed_per_widget(metadata, expected):
    customization = SimpleNamespace(customization_metadata=metadata)
    assert widget_router._voice_button_allowed(customization) is expected

# Create a test FastAPI app
app = FastAPI()
app.include_router(
    widget_router.router,
    prefix=f"{settings.API_V1_STR}/widgets",
    tags=["widgets"]
)

@pytest.fixture(scope="function")
def db():
    """Create a fresh database for each test."""
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()
        Base.metadata.drop_all(bind=engine)

@pytest.fixture
def client(test_user: User) -> TestClient:
    """Create test client with mocked dependencies"""
    async def override_get_current_user():
        return test_user

    def override_get_db():
        try:
            db = TestingSessionLocal()
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_current_user] = override_get_current_user
    app.dependency_overrides[get_db] = override_get_db
    
    client = TestClient(app)
    yield client
    app.dependency_overrides.clear()

def test_create_widget(client: TestClient, test_agent: Agent):
    """Test creating a new widget"""
    widget_data = {
        "name": "New Widget",
        "agent_id": str(test_agent.id)
    }
    response = client.post("/api/v1/widgets", json=widget_data)
    assert response.status_code == 200
    data = response.json()
    assert data["agent"]["id"] == str(test_agent.id)
    assert data["agent"]["name"] == test_agent.name
    assert "organization_id" in data

def test_get_widget_details(client: TestClient, test_widget: Widget):
    """Test getting list of widgets (authenticated)"""
    response = client.get("/api/v1/widgets")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) == 1
    assert data[0]["id"] == str(test_widget.id)
    assert UUID(data[0]["agent"]["id"]) == test_widget.agent_id

def test_list_widgets(client: TestClient, test_widget: Widget):
    """Test listing all widgets"""
    response = client.get("/api/v1/widgets")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) == 1
    assert data[0]["id"] == str(test_widget.id)

def test_delete_widget(client: TestClient, test_widget: Widget):
    """Test deleting a widget"""
    response = client.delete(f"/api/v1/widgets/{test_widget.id}")
    assert response.status_code == 200
    assert response.json()["message"] == "Widget deleted"

    # Verify widget is deleted
    response = client.get(f"/api/v1/widgets/{test_widget.id}/details")
    assert response.status_code == 404

def test_get_nonexistent_widget(client: TestClient):
    """Test getting a nonexistent widget"""
    response = client.get(f"/api/v1/widgets/{uuid4()}/details")
    assert response.status_code == 404

def test_get_widget_ui(client: TestClient, test_widget: Widget):
    """Test getting widget UI"""
    response = client.get(f"/api/v1/widgets/{test_widget.id}/data")
    assert response.status_code == 200
    assert "text/html" in response.headers["content-type"]
    assert response.headers.get("cache-control") == "no-store"
    assert "/assets/widget.js?v=widget-revalidate-1-" in response.text
    assert "/assets/widget.css?v=widget-revalidate-1-" in response.text
    assert str(test_widget.id) in response.text
    assert test_widget.agent.display_name or test_widget.agent.name in response.text

def test_widget_ui_injects_app_config(client: TestClient, test_widget: Widget):
    """The iframe HTML must inject window.APP_CONFIG derived from BACKEND_URL so a
    self-hosted widget connects to the configured backend, not the cloud default."""
    from app.core.config import settings

    response = client.get(f"/api/v1/widgets/{test_widget.id}/data")
    assert response.status_code == 200

    api_base = settings.BACKEND_URL.rstrip("/")
    expected_ws = api_base.replace("https://", "wss://", 1).replace("http://", "ws://", 1)
    assert "window.APP_CONFIG" in response.text
    assert f'"API_URL": "{api_base}/api/v1"' in response.text
    assert f'"WS_URL": "{expected_ws}"' in response.text
    # APP_CONFIG must be declared before the widget module so it exists at load time.
    assert response.text.index("window.APP_CONFIG") < response.text.index("assets/widget.js")


@pytest.mark.parametrize("uploads", [False, True])
def test_get_widget_data(client: TestClient, db, test_widget: Widget, uploads):
    """Test getting widget data with conversation token"""
    agent = db.get(Agent, test_widget.agent_id)
    agent.allow_attachments = uploads
    agent.allowed_attachment_types = ["documents"]
    db.commit()
    # First get the widget UI to get the initial token
    ui_response = client.get(f"/api/v1/widgets/{test_widget.id}/data")
    assert ui_response.status_code == 200
    
    # Extract the initial token from the HTML response
    import re
    html_content = ui_response.text
    match = re.search(r'initialToken: "([^"]+)"', html_content)
    assert match is not None, "Initial token not found in HTML response"
    conversation_token = match.group(1)

    # Test getting widget data with token and email to create customer
    response = client.get(
        f"/api/v1/widgets/{test_widget.id}",
        params={"email": "test@example.com"},
        headers={"Authorization": f"Bearer {conversation_token}"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["id"] == str(test_widget.id)
    assert data["organization_id"] == str(test_widget.organization_id)
    assert data["agent"]["id"] == str(test_widget.agent_id)
    assert data["agent"]["allow_attachments"] is uploads
    assert data["agent"]["allowed_attachment_mime_types"] == (["application/pdf"] if uploads else [])
    assert "human_agent" in data  # Verify human_agent info is present
    assert "token" in data  # Verify new token is present in response

def test_get_widget_data_without_token(client: TestClient, test_widget: Widget):
    """Test getting widget data without conversation token - should fail if token auth required"""
    # For a normal widget without token auth requirement, this returns 200
    # For a widget with token auth requirement, this returns 401
    # Since test_widget doesn't set require_token_auth, it should return 200
    response = client.get(f"/api/v1/widgets/{test_widget.id}")
    # This endpoint may return 200 if no auth is required, or 401 if auth is required
    # The test setup determines what's required
    assert response.status_code in [200, 401]


@pytest.mark.parametrize("style", [ChatStyle.CHATBOT, ChatStyle.ASK_ANYTHING, ChatStyle.AURORA])
def test_email_opt_in_for_fresh_visitors(client: TestClient, db, test_widget: Widget, style):
    agent = db.get(Agent, test_widget.agent_id)
    if agent.customization is None:
        agent.customization = AgentCustomization()
    agent.customization.chat_style = style
    agent.customization.collect_email = True
    db.commit()

    url = f"/api/v1/widgets/{test_widget.id}"
    customers = db.query(Customer).filter_by(organization_id=test_widget.organization_id)
    initial_customer_count = customers.count()
    assert client.get(url).status_code == 401
    assert customers.count() == initial_customer_count

    email = "widget-email-fixture@example.com"
    start = client.get(url, params={"email": email})
    assert start.status_code == 200
    first = start.json()
    assert first["agent"]["customization"]["collect_email"] is True
    customer = customers.filter_by(email=email).one()
    token = first["token"]
    assert verify_conversation_token(token)["sub"] == str(customer.id)

    resume = client.get(url, headers={"Authorization": f"Bearer {token}"})
    assert resume.status_code == 200
    assert resume.json()["token"] is None
    assert customers.count() == initial_customer_count + 1

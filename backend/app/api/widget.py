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

from fastapi import APIRouter, Depends, HTTPException, Response, Header, Query, status, WebSocket, WebSocketDisconnect
from fastapi.responses import HTMLResponse
from sqlalchemy.orm import Session
from typing import List, Optional
from jose import JWTError
from datetime import datetime
from pathlib import Path
import json
import time
import asyncio

from app.models.widget import Widget
from app.models.user import User

from app.core.auth import get_current_user
from app.database import get_db
from app.repositories.widget import WidgetRepository
from app.repositories.agent import AgentRepository
from app.core.security import create_conversation_token, verify_conversation_token
from app.repositories.customer import CustomerRepository
from app.models.schemas.widget import WidgetCreate, WidgetResponse
from app.core.logger import get_logger
from app.repositories.session_to_agent import SessionToAgentRepository
from app.models.session_to_agent import SessionStatus
from app.core.config import settings
from app.core.s3 import get_s3_signed_url
from app.services.file_upload_service import FileUploadService
from app.services.voice_grounding import (
    KNOWLEDGE_TOOL_DECLARATION,
    build_voice_greeting_prompt,
    build_voice_system_prompt,
    voice_ringback_seconds,
    voice_button_allowed as _voice_button_allowed,
)

router = APIRouter()
logger = get_logger(__name__)


def _attachment_mime_types(agent) -> list[str]:
    """Expose only MIME types the widget upload endpoint will accept."""
    if not agent.allow_attachments:
        return []
    return sorted(FileUploadService.get_allowed_types_for_agent(agent.allowed_attachment_types))


def _voice_enabled(db: Session, organization_id, customization=None) -> bool:
    from app.repositories.ai_config import AIConfigRepository
    ai_config = AIConfigRepository(db).get_active_config(organization_id)
    return bool(
        ai_config
        and (ai_config.settings or {}).get("voice", {}).get("enabled")
        and _voice_button_allowed(customization)
    )


_ASSETS_DIR = Path(__file__).resolve().parents[2] / "assets"


def _asset_version() -> str:
    """Cache-buster for the widget bundle URLs.

    /assets/widget.js is served without a Cache-Control header and its URL never
    changes, so browsers fall back to heuristic caching and can keep serving an old
    bundle for hours after a release — the widget silently runs last week's code.
    Stamping the build's mtime+size onto the URL makes a new build a new URL.
    Recomputed per request (a stat is microseconds) so a rebuild takes effect
    without restarting the backend.
    """
    try:
        stat = (_ASSETS_DIR / "widget.js").stat()
        return f"{int(stat.st_mtime)}-{stat.st_size}"
    except OSError:
        # Assets served from somewhere else (CDN, dev server) — nothing to stamp.
        return ""


def _widget_html_response(html: str) -> HTMLResponse:
    """The widget HTML embeds a conversation token and the current customization,
    and points at a versioned bundle URL. Caching it would hand a visitor someone
    else's token from a shared cache, and would keep pinning them to a stale widget
    build after a release."""
    return HTMLResponse(html, headers={"Cache-Control": "no-store"})


def _widget_runtime_config() -> dict:
    """Runtime API/WS URLs to hand the widget iframe as ``window.APP_CONFIG``.

    Derived from ``BACKEND_URL`` so a self-hosted widget talks to the configured
    backend instead of the vendor cloud. On the hosted deployment BACKEND_URL is
    ``https://api.chattermate.chat``, which yields exactly the widget's baked-in
    defaults, so injecting this is a no-op there.
    """
    api_base = settings.BACKEND_URL.rstrip("/")
    if api_base.startswith("https://"):
        ws_url = "wss://" + api_base[len("https://"):]
    elif api_base.startswith("http://"):
        ws_url = "ws://" + api_base[len("http://"):]
    else:
        ws_url = api_base
    return {"API_URL": f"{api_base}/api/v1", "WS_URL": ws_url}

@router.post("", response_model=WidgetResponse)
def create_new_widget(
    widget: WidgetCreate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    """Create a new widget for the organization"""
    widget_repo = WidgetRepository(db)
    return widget_repo.create_widget(widget, current_user.organization_id)


@router.get("/{widget_id}/data", response_class=HTMLResponse)
async def get_widget_ui(
    widget_id: str,
    response: Response,
    authorization: Optional[str] = Header(None),
    source: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """Get widget UI and handle customer authentication"""

    widget = db.query(Widget).filter(Widget.id == widget_id).first()
    if not widget:
        raise HTTPException(status_code=404, detail="Widget not found")

    # Get agent data
    agent_repo = AgentRepository(db)
    agent = agent_repo.get_by_id(widget.agent_id)
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")

    require_token_auth = getattr(agent, 'require_token_auth', False)
    customer_id = None
    token = None

    # Try to validate existing token if provided
    if authorization and authorization.startswith('Bearer '):
        token = authorization.split(' ')[1]

        try:
            token_data = verify_conversation_token(token)
            if token_data and token_data.get("widget_id") == widget_id:
                customer_id = token_data.get("sub")
        except (JWTError, ValueError):
            token = None  # Invalid token

    # SECURITY: If token auth is required, valid token MUST be provided
    if require_token_auth:
        if not token or customer_id is None:
            logger.warning(f"Widget UI request denied: require_token_auth=true but no valid token for widget_id={widget_id}")
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Authentication required. Token must be obtained from /api/v1/generate-token endpoint with valid API key."
            )
        # Has valid token - return widget with existing token
        return _widget_html_response(await get_widget_html(
            widget_id=widget_id,
            agent_name=agent.display_name or agent.name,
            agent_customization=agent.customization,
            customer_id=customer_id,
            initial_token=token,
            agent_workflow=bool(agent.use_workflow and agent.active_workflow_id),
            allow_attachments=agent.allow_attachments
        ))
    
    # Token auth NOT required - allow anonymous access
    # If we have a valid token, use it; otherwise create a new one
    if token and customer_id:
        return _widget_html_response(await get_widget_html(
            widget_id=widget_id,
            agent_name=agent.display_name or agent.name,
            agent_customization=agent.customization,
            customer_id=customer_id,
            initial_token=token,
            agent_workflow=bool(agent.use_workflow and agent.active_workflow_id),
            allow_attachments=agent.allow_attachments
        ))

    # No valid token - create new one for anonymous access
    token_extra_data = {}
    if widget_id == settings.EXPLORE_WIDGET_ID:
        if source:
            token_extra_data["source"] = source

    
    token = create_conversation_token(widget_id=widget_id, **token_extra_data)
    
    return _widget_html_response(await get_widget_html(
        widget_id=widget_id,
        agent_name=agent.display_name or agent.name,
        agent_customization=agent.customization,
        customer_id=customer_id,
        initial_token=token,
        agent_workflow=bool(agent.use_workflow and agent.active_workflow_id),
        allow_attachments=agent.allow_attachments
    ))

async def get_widget_html(widget_id: str, agent_name: str, agent_customization: dict, customer_id: Optional[str] = None, initial_token: Optional[str] = None, agent_workflow: bool = False, allow_attachments: bool = False) -> str:
    """Generate widget HTML with embedded data"""
    import html
    widget_url = settings.VITE_WIDGET_URL
    version = _asset_version()
    # In prod, nginx serves independently built bundles; the backend stat
    # above can describe an older checked-in file. Move clients off its old
    # 30-day cache key once. The stable nginx bundle routes now revalidate.
    asset_query = f"?v=widget-revalidate-1-{version or 'bundle'}"

    # Convert AgentCustomization to dict if it's a model instance
    customization_dict = {}
    if agent_customization:
        # Get signed URL for photo if using S3
        photo_url = agent_customization.photo_url
        if settings.S3_FILE_STORAGE and photo_url:
            photo_url = await get_s3_signed_url(photo_url)

        customization_dict = {
            "chat_background_color": agent_customization.chat_background_color,
            "chat_text_color": agent_customization.chat_text_color,
            "chat_bubble_color": agent_customization.chat_bubble_color,
            "accent_color": agent_customization.accent_color,
            "font_family": agent_customization.font_family,
            "photo_url": photo_url,
            "chat_style": agent_customization.chat_style.value if agent_customization.chat_style else "CHATBOT",
            "widget_position": agent_customization.widget_position.value if agent_customization.widget_position else "FLOATING",
            "welcome_title": agent_customization.welcome_title,
            "welcome_subtitle": agent_customization.welcome_subtitle,
            "welcome_message": agent_customization.welcome_message,
            "chat_initiation_messages": agent_customization.chat_initiation_messages or [],
            "quick_actions": agent_customization.quick_actions or [],
            "show_citations": agent_customization.show_citations,
            "collect_email": agent_customization.collect_email,
            "show_ai_disclaimer": agent_customization.show_ai_disclaimer,
            "allow_new_chat": agent_customization.allow_new_chat,
            "customization_metadata": agent_customization.customization_metadata or {}
        }
        

    return f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Chat Widget</title>
            <link rel="preconnect" href="https://fonts.googleapis.com">
            <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
            <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Instrument+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
            <script>
                // Runtime backend config so the widget connects to THIS install's
                // backend instead of falling back to the baked cloud default.
                // Declared before the widget module loads.
                window.APP_CONFIG = {json.dumps(_widget_runtime_config())};
            </script>
            <script type="module" crossorigin src="{widget_url}/assets/widget.js{asset_query}"></script>
            <link rel="stylesheet" crossorigin href="{widget_url}/assets/widget.css{asset_query}">
            <script>
                window.__INITIAL_DATA__ = {{
                    widgetId: "{html.escape(widget_id)}",
                    agentName: "{html.escape(agent_name)}",
                    customization: {json.dumps(customization_dict)},
                    customerId: "{html.escape(customer_id or '')}",
                    initialToken: "{html.escape(initial_token or '')}",
                    customer: {{}},
                    workflow: {str(agent_workflow).lower()},
                    allowAttachments: {str(allow_attachments).lower()}
                }};
            </script>
        </head>
        <body>
            <div id="app"></div>
        </body>
        </html>
    """

async def get_human_agent_session_info(db: Session, customer_id: str) -> dict:
    """Get customer session info including human agent details if assigned"""
    human_agent_info = {}
    session_repo = SessionToAgentRepository(db)
    sessions = session_repo.get_customer_sessions(customer_id, SessionStatus.OPEN)
    
    if sessions and len(sessions) > 0:
        session_model,user_full_name, user_profile_pic = sessions[0]
        
        if user_full_name:  # If there's a human agent assigned
            # HumanAgentResponse signs human_agent_profile_pic on serialization.

            # Get human agent info from session
            human_agent_info = {
                "human_agent_name": user_full_name,
                "human_agent_profile_pic": user_profile_pic,
            }
    
    return human_agent_info

@router.get("/{widget_id}", response_model=WidgetResponse)
async def get_widget_data(
    widget_id: str,
    response: Response,
    email: Optional[str] = None,
    source: Optional[str] = Query(None),
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    """Get widget data including agent customization"""
    logger.info(f"Getting widget data for widget_id {widget_id}, email {email}, has_token {bool(authorization)}")

    widget = db.query(Widget).filter(Widget.id == widget_id).first()
    if not widget:
        raise HTTPException(status_code=404, detail="Widget not found")
    
    agent_repo = AgentRepository(db)
    agent = agent_repo.get_by_id(widget.agent_id)
    if not agent:
        raise HTTPException(status_code=404, detail="Agent not found")

    require_token_auth = getattr(agent, 'require_token_auth', False)
    customer_id = None
    token = None
    old_token_source = None
    
    # Try to validate existing token if provided
    if authorization and authorization.startswith('Bearer '):
        token = authorization.split(' ')[1]
        try:
            token_data = verify_conversation_token(token)
            if token_data and token_data.get("widget_id") == widget_id:
                customer_id = token_data.get("sub")
                old_token_source = token_data.get("source")
        except (JWTError, ValueError):
            token = None
    
    # SECURITY: If token auth required, must have valid token with customer_id
    if require_token_auth:
        if not token or customer_id is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Unauthorized - Token required")

    # Check if agent has workflow enabled
    agent_has_workflow = bool(agent.use_workflow and agent.active_workflow_id)
    
    # Check if agent has ASK_ANYTHING chat style
    is_ask_anything_style = (agent.customization and
                           agent.customization.chat_style and
                           agent.customization.chat_style.value == "ASK_ANYTHING")

    # Email is optional unless the agent explicitly opts into collecting it before chat.
    # When not collecting email we bypass the gate (anonymous customer + token), like
    # ASK_ANYTHING / workflow agents already do. NOTE: this runs AFTER the require_token_auth
    # 401 check above, so token-protected widgets are unaffected.
    email_bypass = not bool(agent.customization and getattr(agent.customization, 'collect_email', False))

    # For workflow agents, ASK_ANYTHING style, or email-optional agents, create a customer with a
    # blank email if none exists. Only email-collecting regular agents require email up front.
    should_create_customer = (customer_id == "None" or customer_id is None) and (email or agent_has_workflow or is_ask_anything_style or email_bypass)

    logger.debug(f"should_create_customer={should_create_customer}, customer_id={customer_id}, require_token_auth={require_token_auth}")
    
    customer_repo = CustomerRepository(db)
    human_agent_info = {}
    
    # Flag to track if we generated a new token
    token_was_generated = False
    
    if should_create_customer:
        logger.debug(f"Creating new customer for email: {email}")
        # Generate unique email if no email provided
        if email:
            customer_email = email
        else:
            # Generate unique email with timestamp for anonymous access
            timestamp = int(time.time() * 1000)  # milliseconds for better uniqueness
            customer_email = f"{timestamp}@noemail.com"
        
        # Try to get existing customer first (only if email is provided)
        customer = None
        if email:
            customer = customer_repo.get_customer_by_email(email, widget.organization_id)
        
        if not customer:
            # Create new customer if doesn't exist
            customer = customer_repo.create_customer(customer_email, widget.organization_id)
        
        # Get session info for existing customer
        if customer:
            human_agent_info = await get_human_agent_session_info(db, str(customer.id))
        
        # Generate new token with customer_id and preserve source if applicable.
        # Prefer the fresh `source` query param (first-visit Explore flow) and
        # fall back to any source already captured in a prior token.
        new_token_extra_data = {}
        if widget_id == settings.EXPLORE_WIDGET_ID:
            effective_source = source or old_token_source
            if effective_source:
                new_token_extra_data["source"] = effective_source

        new_token = create_conversation_token(
            customer_id=str(customer.id),
            widget_id=widget_id,
            **new_token_extra_data
        )
        token_was_generated = True
        
        # photo_url is signed by AgentCustomizationResponse on serialization.
        customization = agent.customization

        return {
            "id": widget.id,
            "organization_id": widget.organization_id,
            "customer_id": str(customer.id),
            "human_agent": human_agent_info,
            "agent": {
                "id": agent.id,
                "name": agent.name,
                "display_name": agent.display_name,
                "customization": customization,
                "workflow": bool(agent.use_workflow and agent.active_workflow_id),
                "allow_attachments": agent.allow_attachments,
                "allowed_attachment_mime_types": _attachment_mime_types(agent),
                "voice_enabled": _voice_enabled(db, widget.organization_id, customization)
            },
            "token": new_token
        }
    else:
        # If workflow / ASK_ANYTHING / email-optional and no customer_id, create anonymous customer
        if (customer_id == "None" or customer_id is None) and (agent_has_workflow or is_ask_anything_style or email_bypass):
            # Generate unique email with timestamp for workflow agents and ASK_ANYTHING style
            timestamp = int(time.time() * 1000)  # milliseconds for better uniqueness
            anonymous_email = f"{timestamp}@noemail.com"

            # Create anonymous customer for workflow or ASK_ANYTHING style
            customer = customer_repo.create_customer(anonymous_email, widget.organization_id)

            # Generate new token with customer_id
            new_token = create_conversation_token(
                customer_id=str(customer.id),
                widget_id=widget_id
            )

            # Create a copy of customization to modify photo_url
            customization = agent.customization

            # photo_url is signed by AgentCustomizationResponse on serialization.

            return {
                "id": widget.id,
                "organization_id": widget.organization_id,
                "customer_id": str(customer.id),
                "human_agent": {},
                "agent": {
                    "id": agent.id,
                    "name": agent.name,
                    "display_name": agent.display_name,
                    "customization": customization,
                    "workflow": bool(agent.use_workflow and agent.active_workflow_id),
                    "allow_attachments": agent.allow_attachments,
                    "allowed_attachment_mime_types": _attachment_mime_types(agent),
                    "voice_enabled": _voice_enabled(db, widget.organization_id, customization)
                },
                "token": new_token
            }
        elif customer_id == "None" or customer_id is None:
            # Regular agent without email/customer_id - return 401
            raise HTTPException(
                status_code=401,
                detail="Unauthorized"
            )

        # Existing customer with valid token - get session info
        logger.debug(f"Using existing token for customer_id: {customer_id}")
        human_agent_info = await get_human_agent_session_info(db, customer_id)

    # Create a copy of customization to modify photo_url
    customization = agent.customization

    # photo_url is signed by AgentCustomizationResponse on serialization.

    return {
        "id": widget.id,
        "organization_id": widget.organization_id,
        "customer_id": customer_id,
        "human_agent": human_agent_info,
        "agent": {
            "id": agent.id,
            "name": agent.name,
            "display_name": agent.display_name,
            "customization": customization,
            "workflow": bool(agent.use_workflow and agent.active_workflow_id),
            "allow_attachments": agent.allow_attachments,
            "allowed_attachment_mime_types": _attachment_mime_types(agent),
            "voice_enabled": _voice_enabled(db, widget.organization_id, customization)
        }
    }


@router.websocket("/{widget_id}/voice")
async def widget_voice_call(websocket: WebSocket, widget_id: str):
    """Secure Gemini Live relay for the web widget.

    The tenant key never reaches the browser. Browser audio is PCM16/16 kHz;
    Gemini returns PCM16/24 kHz. Knowledge lookup remains server-side and is
    exposed to the Live model as a single, tightly scoped function.
    """
    await websocket.accept()
    try:
        auth_message = await asyncio.wait_for(websocket.receive_json(), timeout=10)
    except Exception:
        await websocket.close(code=4401, reason="Voice authentication required")
        return
    token = auth_message.get("token", "") if auth_message.get("type") == "auth" else ""
    token_data = verify_conversation_token(token) if token else None
    if not token_data or token_data.get("widget_id") != widget_id:
        await websocket.close(code=4401, reason="Invalid conversation token")
        return

    from app.database import SessionLocal
    from app.repositories.ai_config import AIConfigRepository
    from app.core.security import decrypt_api_key
    from app.tools.knowledge_search_byagent import KnowledgeSearchByAgent
    from app.models.ai_config import AIModelType

    with SessionLocal() as db:
        widget = db.query(Widget).filter(Widget.id == widget_id).first()
        if not widget:
            await websocket.close(code=4404, reason="Widget not found")
            return
        agent = AgentRepository(db).get_by_id(widget.agent_id)
        ai_config = AIConfigRepository(db).get_active_config(widget.organization_id)
        voice = (ai_config.settings or {}).get("voice", {}) if ai_config else {}
        if (
            not agent
            or not ai_config
            or not voice.get("enabled")
            or not _voice_button_allowed(agent.customization)
        ):
            await websocket.close(code=4403, reason="Voice calling is not enabled")
            return
        encrypted_voice_key = voice.get("encrypted_api_key")
        if not encrypted_voice_key and ai_config.model_type == AIModelType.GOOGLE:
            encrypted_voice_key = ai_config.encrypted_api_key
        if not encrypted_voice_key:
            await websocket.close(code=4403, reason="Voice API key is not configured")
            return
        api_key = decrypt_api_key(encrypted_voice_key)
        model_name = voice.get("model_name", "gemini-3.8-live")
        voice_name = voice.get("voice_name", "Aoede")
        agent_id = str(agent.id)
        org_id = agent.organization_id
        system_text = build_voice_system_prompt(agent)
        greeting_prompt = build_voice_greeting_prompt(agent)

    try:
        from google import genai
        from google.genai import types
    except ImportError:
        await websocket.send_json({"type": "error", "message": "Voice runtime is not installed"})
        await websocket.close(code=1011)
        return

    knowledge = KnowledgeSearchByAgent(agent_id=agent_id, org_id=org_id)
    live_config = {
        "response_modalities": ["AUDIO"],
        "speech_config": {"voice_config": {"prebuilt_voice_config": {"voice_name": voice_name}}},
        "system_instruction": {"parts": [{"text": system_text}]},
        "input_audio_transcription": {},
        "output_audio_transcription": {},
        "tools": [{"function_declarations": [KNOWLEDGE_TOOL_DECLARATION]}],
    }

    client = genai.Client(api_key=api_key, http_options={"api_version": "v1beta"})
    try:
        async with client.aio.live.connect(model=model_name, config=live_config) as session:
            await asyncio.sleep(voice_ringback_seconds())
            await websocket.send_json({"type": "ready"})
            await session.send_client_content(
                turns=types.Content(role="user", parts=[types.Part(text=greeting_prompt)]),
                turn_complete=True,
            )

            async def browser_to_gemini():
                while True:
                    message = await websocket.receive()
                    if message.get("bytes") is not None:
                        await session.send_realtime_input(
                            audio=types.Blob(data=message["bytes"], mime_type="audio/pcm;rate=16000")
                        )
                    elif message.get("text"):
                        data = json.loads(message["text"])
                        if data.get("type") == "audio_stream_end":
                            await session.send_realtime_input(audio_stream_end=True)

            async def gemini_to_browser():
                while True:
                    async for response in session.receive():
                        if response.tool_call and response.tool_call.function_calls:
                            tool_responses = []
                            for call in response.tool_call.function_calls:
                                query = (call.args or {}).get("query", "")
                                result = await asyncio.to_thread(knowledge.search_knowledge_base, query)
                                logger.info(
                                    "Voice knowledge lookup completed agent=%s found=%s",
                                    agent_id,
                                    not result.startswith(("No knowledge", "No relevant", "Error searching")),
                                )
                                tool_responses.append(types.FunctionResponse(
                                    name=call.name,
                                    id=call.id,
                                    response={"result": result},
                                ))
                            await session.send_tool_response(function_responses=tool_responses)
                            continue
                        content = response.server_content
                        if not content:
                            continue
                        if content.interrupted:
                            await websocket.send_json({"type": "interrupted"})
                        if content.turn_complete:
                            await websocket.send_json({"type": "listening"})
                        if content.input_transcription and content.input_transcription.text:
                            await websocket.send_json({"type": "transcript", "role": "user", "text": content.input_transcription.text})
                        if content.output_transcription and (
                            content.output_transcription.text or content.output_transcription.finished
                        ):
                            await websocket.send_json({
                                "type": "transcript",
                                "role": "assistant",
                                "text": content.output_transcription.text,
                                "finished": bool(content.output_transcription.finished),
                            })
                        if content.model_turn:
                            for part in content.model_turn.parts or []:
                                if part.inline_data and part.inline_data.data:
                                    await websocket.send_bytes(part.inline_data.data)

            await asyncio.gather(browser_to_gemini(), gemini_to_browser())
    except WebSocketDisconnect:
        pass
    except Exception as exc:
        logger.exception("Widget voice call failed: %s", exc)
        try:
            await websocket.send_json({"type": "error", "message": "Voice call ended unexpectedly"})
            await websocket.close(code=1011)
        except Exception:
            pass


@router.post("/{widget_id}/end-chat")
async def end_chat_acknowledgment(
    widget_id: str,
    session_id: str,
    reason: Optional[str] = None,
    description: Optional[str] = None,
    authorization: Optional[str] = Header(None),
    db: Session = Depends(get_db)
):
    """Acknowledge end_chat event from widget and close session on backend"""
    try:
        logger.info(f"End chat request received: widget_id={widget_id}, session_id={session_id}, reason={reason}, has_token={bool(authorization)}")

        # A conversation token is REQUIRED. This used to validate the token only
        # when one was sent, so a request with no Authorization header fell
        # straight through and closed any session by id, unauthenticated.
        if not authorization or not authorization.startswith('Bearer '):
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")

        try:
            token_data = verify_conversation_token(authorization.split(' ')[1])
        except Exception:
            token_data = None
        if not token_data:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

        customer_id = token_data.get("sub")
        if token_data.get("widget_id") != widget_id:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Widget mismatch")

        # The token proves who the caller is, not that this session is theirs —
        # without this any visitor could close another customer's conversation.
        session_repo = SessionToAgentRepository(db)
        session = session_repo.get_session(session_id)
        if not session or str(session.customer_id) != str(customer_id):
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")

        success = session_repo.close_session(
            session_id=session_id,
            reason=reason,
            description=description
        )

        if success:
            logger.info(f"End chat acknowledged: widget_id={widget_id}, session_id={session_id}, reason={reason}")
            return {
                "success": True,
                "message": "Chat session closed",
                "session_id": session_id,
                "closed_at": datetime.utcnow().isoformat()
            }
        else:
            logger.warning(f"Failed to close session: widget_id={widget_id}, session_id={session_id}")
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")
    
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error in end_chat_acknowledgment: {str(e)}")
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail="Failed to process end chat")


@router.get("", response_model=List[WidgetResponse])
def list_widgets(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    """List all widgets for the organization"""
    widget_repo = WidgetRepository(db)
    return widget_repo.get_widgets(current_user.organization_id)


@router.get("/agent/{agent_id}", response_model=List[WidgetResponse])
def get_widgets_by_agent(
    agent_id: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    """Get all widgets for a specific agent"""
    widget_repo = WidgetRepository(db)
    widgets = widget_repo.get_widgets_by_agent(agent_id)
    
    # Verify the agent belongs to the user's organization
    agent_repo = AgentRepository(db)
    agent = agent_repo.get_by_id(agent_id)
    if not agent or str(agent.organization_id) != str(current_user.organization_id):
        raise HTTPException(status_code=404, detail="Agent not found")
    
    return widgets


@router.delete("/{widget_id}")
def remove_widget(
    widget_id: str,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    """Delete a widget"""
    widget_repo = WidgetRepository(db)
    widget = widget_repo.get_widget(widget_id)
    if not widget or widget.organization_id != current_user.organization_id:
        raise HTTPException(status_code=404, detail="Widget not found")
    widget_repo.delete_widget(widget_id)
    return {"message": "Widget deleted"}

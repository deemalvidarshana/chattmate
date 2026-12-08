from types import SimpleNamespace
from uuid import uuid4

from app.services.voice_grounding import (
    KNOWLEDGE_TOOL_DECLARATION,
    VOICE_RINGBACK_MAX_SECONDS,
    VOICE_RINGBACK_MIN_SECONDS,
    build_voice_greeting_prompt,
    build_voice_system_prompt,
    voice_ringback_seconds,
)


def _agent(**overrides):
    values = {
        "id": uuid4(),
        "organization_id": uuid4(),
        "name": "Support Agent",
        "display_name": "Checkfunnel Assistant",
        "agent_type": SimpleNamespace(value="customer_support"),
        "description": "Answers Checkfunnel customer questions",
        "topic_scope": None,
        "guardrail_prompt": "Only answer questions about {org}.",
        "guardrail_enabled": True,
        "instructions": ["Be friendly and concise."],
        "organization": SimpleNamespace(name="Checkfunnel", domain="checkfunnel.com"),
    }
    values.update(overrides)
    return SimpleNamespace(**values)


def test_voice_prompt_carries_identity_guardrail_and_mandatory_grounding():
    prompt = build_voice_system_prompt(_agent())

    assert "You are Checkfunnel Assistant" in prompt
    assert "Never identify yourself as Gemini" in prompt
    assert "MUST call search_knowledge_base" in prompt
    assert "Only answer questions about Checkfunnel." in prompt
    assert "Be friendly and concise." in prompt
    assert "PLATFORM POLICY" in prompt


def test_voice_knowledge_tool_requests_the_complete_question():
    assert KNOWLEDGE_TOOL_DECLARATION["name"] == "search_knowledge_base"
    description = KNOWLEDGE_TOOL_DECLARATION["description"]
    query = KNOWLEDGE_TOOL_DECLARATION["parameters"]["properties"]["query"]

    assert "Required lookup" in description
    assert query["description"] == "The customer's complete latest question"


def test_voice_prompt_defaults_to_business_identity_without_org_relation():
    prompt = build_voice_system_prompt(_agent(organization=None, display_name=None))

    assert "Support Agent" in prompt
    assert "this business" in prompt


def test_voice_greeting_uses_current_company_and_agent_identity():
    greeting = build_voice_greeting_prompt(_agent())

    assert "Checkfunnel" in greeting
    assert "Checkfunnel Assistant" in greeting
    assert "AI assistant" in greeting
    assert "In English" in greeting
    assert "Do not read brackets, placeholders" in greeting


def test_voice_answer_delay_is_varied_within_requested_range():
    assert VOICE_RINGBACK_MIN_SECONDS == 4.2
    assert VOICE_RINGBACK_MAX_SECONDS == 12.0
    delays = [voice_ringback_seconds() for _ in range(20)]

    assert all(VOICE_RINGBACK_MIN_SECONDS <= delay <= VOICE_RINGBACK_MAX_SECONDS for delay in delays)
    assert len(set(delays)) > 1

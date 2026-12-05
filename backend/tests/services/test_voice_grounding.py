from types import SimpleNamespace
from uuid import uuid4

from app.services.voice_grounding import (
    KNOWLEDGE_TOOL_DECLARATION,
    VOICE_RINGBACK_SECONDS,
    build_voice_greeting_prompt,
    build_voice_system_prompt,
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

    assert "You've reached Checkfunnel" in greeting
    assert "I'm Checkfunnel Assistant, the AI assistant" in greeting
    assert "How may I assist you today?" in greeting
    assert "in English" in greeting
    assert VOICE_RINGBACK_SECONDS == 1.0

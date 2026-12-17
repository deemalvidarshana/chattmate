"""Shared grounding policy for customer-facing Gemini Live sessions.

Voice uses a different model/session from text chat.  Keep the business
identity, tenant guardrail and knowledge-tool contract explicit here so both
voice transports behave the same way.
"""

import secrets

from app.agents.guardrail_policy import (
    GuardrailContext,
    apply_guardrail_policy,
    guardrail_scope_prompt,
    wrap_operator_block,
)


KNOWLEDGE_TOOL_DECLARATION = {
    "name": "search_knowledge_base",
    "description": (
        "Required lookup for every question about this business, its people, "
        "products, services, pricing, policies, projects, or support. Search "
        "before speaking; pass the customer's complete question."
    ),
    "parameters": {
        "type": "OBJECT",
        "properties": {
            "query": {
                "type": "STRING",
                "description": "The customer's complete latest question",
            }
        },
        "required": ["query"],
    },
}

# Keep a varied answer delay so a web voice call feels like a
# real call being picked up, rather than an audio stream starting instantly.
VOICE_RINGBACK_MIN_SECONDS = 4.2
VOICE_RINGBACK_MAX_SECONDS = 12.0


def voice_button_allowed(customization) -> bool:
    """Read the per-agent widget switch; legacy agents still default to on."""
    metadata = getattr(customization, "customization_metadata", None) or {}
    display = metadata.get("widget_display", {}) if isinstance(metadata, dict) else {}
    return not isinstance(display, dict) or display.get("show_call_button") is not False


def voice_ringback_seconds() -> float:
    return secrets.SystemRandom().uniform(
        VOICE_RINGBACK_MIN_SECONDS,
        VOICE_RINGBACK_MAX_SECONDS,
    )


def _enum_value(value):
    return getattr(value, "value", value)


def build_voice_greeting_prompt(agent) -> str:
    """Return the private turn that makes Live answer an incoming call.

    The wording is derived from the current tenant and agent rather than a
    Scalemiq-specific string, while the model still applies the configured tone.
    """
    organization = getattr(agent, "organization", None)
    org_name = getattr(organization, "name", None) or "our company"
    agent_name = (
        getattr(agent, "display_name", None)
        or getattr(agent, "name", None)
        or f"{org_name} assistant"
    )
    greeting = secrets.choice((
        f"Hello, thanks for calling {org_name}. I'm {agent_name}, your AI assistant. "
        "How can I help you today?",
        f"Hi, you've reached {org_name}. This is {agent_name}, your AI assistant. "
        "How may I help?",
        f"Hello and welcome to {org_name}. I'm {agent_name}, your AI assistant. "
        "What can I help you with today?",
    ))
    return (
        "The caller has just connected. In English, speak the greeting below "
        "naturally, warmly, and only once. Do not read brackets, placeholders, "
        "instructions, or labels aloud. Say only this greeting: "
        f"{greeting!r}"
    )


def build_voice_system_prompt(agent) -> str:
    """Build the same tenant identity/scope envelope used by text chat.

    Function calling remains controlled by Gemini Live, so the prompt makes
    the lookup ordering unambiguous and forbids an ungrounded fallback.
    """
    organization = getattr(agent, "organization", None)
    org_name = getattr(organization, "name", None) or "this business"
    agent_name = (
        getattr(agent, "display_name", None)
        or getattr(agent, "name", None)
        or f"{org_name} assistant"
    )
    ctx = GuardrailContext(
        org_name=getattr(organization, "name", None),
        domain=getattr(organization, "domain", None),
        agent_type=_enum_value(getattr(agent, "agent_type", None)),
        description=getattr(agent, "description", None),
        topic_scope=getattr(agent, "topic_scope", None),
        guardrail_prompt=getattr(agent, "guardrail_prompt", None),
        guardrail_enabled=getattr(agent, "guardrail_enabled", True),
        org_id=str(getattr(agent, "organization_id", "") or ""),
        agent_id=str(getattr(agent, "id", "") or ""),
    )
    instructions = wrap_operator_block("\n".join(getattr(agent, "instructions", None) or []))
    body = f"""You are {agent_name}, the live voice assistant for {org_name}.
Never identify yourself as Gemini, Google, a language model, or the underlying
technology. If asked who you are, say you are {agent_name}, {org_name}'s assistant.

VOICE STYLE
- Speak naturally, warmly, and concisely.
- Use a calm, slightly slower conversational pace with short pauses between
  sentences. Enunciate clearly; do not rush, especially through names or numbers.
- Do not read citations, internal labels, tool names, or configuration aloud.

MANDATORY KNOWLEDGE GROUNDING
- Before speaking an answer to ANY question about the business, its people,
  products, services, pricing, policies, projects, contact details, or support,
  you MUST call search_knowledge_base with the customer's complete question.
- Do not give a filler answer before the lookup. Use the returned evidence as
  the source of truth, even when your general training appears to know an answer.
- Never invent or fill gaps with general knowledge. If the lookup explicitly
  returns no relevant information, briefly say that the information is not in
  the connected knowledge base and offer the appropriate next step.
- Greetings and simple conversational acknowledgements are the only turns that
  may be answered without a knowledge lookup.

{instructions}{guardrail_scope_prompt(ctx)}"""
    return apply_guardrail_policy(body, ctx)

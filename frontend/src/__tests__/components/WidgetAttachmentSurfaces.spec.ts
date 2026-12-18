import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { ref } from 'vue'
import WidgetBuilder from '@/webclient/WidgetBuilder.vue'
import AgentChatPreviewPanel from '@/components/agent/AgentChatPreviewPanel.vue'

const socket = vi.hoisted(() => ({ connect: vi.fn(), send: vi.fn(), takeover: vi.fn(), seedHistory: false, freshVisitor: false }))
vi.mock('@/composables/useWidgetSocket', async () => {
  const { ref } = await import('vue')
  const fn = vi.fn
  return {
    useWidgetSocket: () => ({
      messages: ref(socket.seedHistory ? [{
        message: 'An existing message', message_type: 'user', created_at: '2026-12-18T00:00:00Z', session_id: 'session',
      }] : []), loading: ref(false), loadingHistory: ref(false), errorMessage: ref(''), showError: ref(false),
      hasStartedChat: ref(!socket.freshVisitor), connectionStatus: ref('connected'), humanAgent: ref({}),
      currentForm: ref(null), currentSessionId: ref('session'), sendMessage: socket.send,
      connect: socket.connect, onTakeover: socket.takeover, setToken: fn(), setWidgetId: fn(), cleanup: fn(),
      endChat: fn(), loadChatHistory: fn(), submitRating: fn(), submitForm: fn(), getWorkflowState: fn(),
      proceedWorkflow: fn(), onWorkflowState: fn(), onWorkflowProceeded: fn(), startVoice: fn(),
      sendVoiceAudio: fn(), stopVoice: fn(), sendFileAttachments: fn(),
    }),
  }
})
vi.mock('webfontloader', () => ({ default: { load: () => {} } }))
vi.mock('@/composables/useAgentChat', () => ({
  useAgentChat: () => ({
    messages: ref([]), currentInput: ref(''), isLoading: ref(false),
    initChat: vi.fn(), cleanup: vi.fn(),
  }),
}))

const request = vi.fn()
const mounts: VueWrapper[] = []
const widgetId = 'local-widget-fixture'
const clip = '[aria-label="Add attachment"]'
const response = (
  enabled: boolean, chatStyle = 'CHATBOT', human = false, mimeTypes = ['text/plain'],
  preferences: { allow_new_chat?: boolean; show_ai_disclaimer?: boolean; collect_email?: boolean } = {},
) => ({
  ok: true, status: 200, json: async () => ({
    token: 'fixture-session',
    agent: { name: "Fixture Agent", allow_attachments: enabled,
      allowed_attachment_mime_types: enabled ? mimeTypes : [],
      customization: { chat_style: chatStyle, collect_email: false, ...preferences } },
    ...(human ? { human_agent: { human_agent_name: 'Support' } } : {}),
  }),
})

async function renderWidget(
  enabled: boolean, chatStyle: string, preview = false, human = false,
  preferences: { allow_new_chat?: boolean; show_ai_disclaimer?: boolean; collect_email?: boolean } = {},
) {
  // The dashboard iframe and the public script embed both mount WidgetBuilder.
  window.history.replaceState(null, '', preview ? '/?dashboard_preview=1' : '/')
  window.__INITIAL_DATA__ = { widgetId, agentName: "Fixture Agent", allowAttachments: enabled, customization: { chat_style: chatStyle } }
  request.mockResolvedValueOnce(response(enabled, chatStyle, human, undefined, preferences))
  const wrapper = mount(WidgetBuilder, { props: { widgetId, token: 'fixture-session' }, attachTo: document.body })
  mounts.push(wrapper)
  await flushPromises()
  return wrapper
}

function visibility(open: boolean) {
  window.dispatchEvent(new MessageEvent('message', { source: window.parent, data: { type: 'WIDGET_VISIBILITY', open } }))
}

describe('scoped visitor attachments across preview and live widget', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    request.mockReset()
    socket.seedHistory = false
    socket.freshVisitor = false
    socket.connect.mockResolvedValue(true)
    socket.send.mockResolvedValue(undefined)
    vi.stubGlobal('fetch', request)
    vi.spyOn(window, 'postMessage').mockImplementation(() => {})
  })
  afterEach(() => {
    for (const wrapper of mounts.splice(0)) wrapper.unmount()
    window.history.replaceState(null, '', '/')
    window.localStorage.clear()
    delete window.__INITIAL_DATA__
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it.each([
    { chatStyle: 'CHATBOT', preview: false, human: false },
    { chatStyle: 'ASK_ANYTHING', preview: true, human: false },
    { chatStyle: 'AURORA', preview: false, human: true },
  ])('renders and sends a real local fixture in $chatStyle (dashboard=$preview, human=$human)', async ({ chatStyle, preview, human }) => {
    const wrapper = await renderWidget(true, chatStyle, preview, human)
    expect(wrapper.find('.askai').exists()).toBe(chatStyle !== 'CHATBOT')
    expect(wrapper.get<HTMLButtonElement>(clip).element.disabled).toBe(false)
    await wrapper.get(clip).trigger('click')
    expect(wrapper.get('[aria-label="Attachment options"]').text()).toContain('Attach file')
    const files = wrapper.get<HTMLInputElement>('input[aria-label="Choose files"]')
    expect(files.attributes('accept')).toBe('text/plain')
    Object.defineProperty(files.element, 'files', { value: [new File(['Hello'], 'test.txt', { type: 'text/plain' })] })
    await files.trigger('change')
    await vi.waitFor(() => expect(wrapper.get('[aria-label="Files ready to send"]').text()).toContain('test.txt'))
    await wrapper.get(chatStyle === 'CHATBOT' ? '.send-button' : '[aria-label="Send attachment"]').trigger('click')
    expect(socket.send).toHaveBeenCalledWith('', '', [
      { content: 'SGVsbG8=', filename: 'test.txt', content_type: 'text/plain', size: 5 },
    ])
  })

  it.each(['CHATBOT', 'ASK_ANYTHING', 'AURORA'])('hides attachments when saved OFF in %s', async (chatStyle) => {
    const wrapper = await renderWidget(false, chatStyle, true)
    expect(wrapper.find(clip).exists()).toBe(false)
    expect(wrapper.find('input[type=file]').exists()).toBe(false)
    expect(socket.send).not.toHaveBeenCalled()
  })

  it('refreshes the warm embed without reconnecting and ignores older or failed requests', async () => {
    const wrapper = await renderWidget(true, 'ASK_ANYTHING')
    const draft = wrapper.get<HTMLInputElement>('input.askai__input')
    await draft.setValue('keep this draft')
    let oldReply!: (payload: unknown) => void
    request.mockReturnValueOnce(new Promise(resolve => { oldReply = resolve }))
    visibility(false); visibility(true)
    await flushPromises()
    expect(wrapper.find(clip).exists()).toBe(true)
    request.mockResolvedValueOnce(response(false, 'ASK_ANYTHING'))
    visibility(false); visibility(true)
    await flushPromises()
    expect(wrapper.find(clip).exists()).toBe(false)
    oldReply(response(true, 'ASK_ANYTHING'))
    await flushPromises()
    expect(wrapper.find(clip).exists()).toBe(false)
    request.mockRejectedValueOnce(new Error('Offline'))
    visibility(false); visibility(true)
    await flushPromises()
    expect(wrapper.find(clip).exists()).toBe(false)
    expect(draft.element.value).toBe('keep this draft')
    expect(socket.connect).toHaveBeenCalledTimes(1)
    expect(request.mock.calls[1][1]).toMatchObject({
      cache: 'no-store', headers: { Authorization: 'Bearer fixture-session' },
    })
  })

  it.each(['GLASS', 'ASK_ANYTHING', 'AURORA'])('refreshes the New chat and disclosure switches in a warm %s widget', async (chatStyle) => {
    socket.seedHistory = true
    const off = { allow_new_chat: false, show_ai_disclaimer: false }
    const on = { allow_new_chat: true, show_ai_disclaimer: true }
    const wrapper = await renderWidget(true, chatStyle, false, false, off)
    const newChat = '[aria-label="Start a new chat"]'
    const disclaimer = 'AI can make mistakes. Check important info.'
    expect(wrapper.find(newChat).exists()).toBe(false)
    expect(wrapper.text()).not.toContain(disclaimer)

    request.mockResolvedValueOnce(response(true, chatStyle, false, undefined, on))
    visibility(false); visibility(true)
    await flushPromises()
    expect(wrapper.find(newChat).exists()).toBe(true)
    expect(wrapper.text()).toContain(disclaimer)
    expect(wrapper.text()).toContain('An existing message')

    request.mockResolvedValueOnce(response(true, chatStyle, false, undefined, off))
    visibility(false); visibility(true)
    await flushPromises()
    expect(wrapper.find(newChat).exists()).toBe(false)
    expect(wrapper.text()).not.toContain(disclaimer)
    expect(socket.connect).toHaveBeenCalledTimes(1)
  })

  it('labels an active handoff and keeps both controls hidden after refreshing saved ON values', async () => {
    socket.seedHistory = true
    const on = { allow_new_chat: true, show_ai_disclaimer: true }
    const wrapper = await renderWidget(true, 'GLASS', false, true, on)
    // Reopening the iframe must not replace the current human assignment
    // with a stale or empty assignment from the preferences response.
    request.mockResolvedValueOnce(response(true, 'GLASS', false, undefined, on))
    visibility(false); visibility(true)
    await flushPromises()
    expect(wrapper.get('.cm-presence').text()).toBe('Human support')
    expect(wrapper.find('[aria-label="Start a new chat"]').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('AI can make mistakes.')
    expect(socket.connect).toHaveBeenCalledTimes(1)
  })

  it('clears pending attachments on OFF and enables the picker again after a later save', async () => {
    const wrapper = await renderWidget(true, 'ASK_ANYTHING')
    const input = wrapper.get<HTMLInputElement>('input[aria-label="Choose files"]')
    Object.defineProperty(input.element, 'files', { value: [new File(['Hello'], 'pending.txt', { type: 'text/plain' })] })
    await input.trigger('change')
    await vi.waitFor(() => expect(wrapper.get('[aria-label="Files ready to send"]').text()).toContain('pending.txt'))
    request.mockResolvedValueOnce(response(false, 'ASK_ANYTHING'))
    visibility(false); visibility(true)
    await flushPromises()
    expect(wrapper.find(clip).exists()).toBe(false)
    expect(wrapper.find('[aria-label="Files ready to send"]').exists()).toBe(false)
    expect(socket.send).not.toHaveBeenCalled()
    request.mockResolvedValueOnce(response(true, 'ASK_ANYTHING', false, ['application/pdf']))
    visibility(false); visibility(true)
    await flushPromises()
    expect(wrapper.find(clip).exists()).toBe(true)
    expect(wrapper.get('input[aria-label="Choose files"]').attributes('accept')).toBe('application/pdf')
    expect(wrapper.find('[aria-label="Files ready to send"]').exists()).toBe(false)
  })

  it.each(['CHATBOT', 'ASK_ANYTHING', 'AURORA'])('requires email before opening a fresh %s chat when opted in', async (chatStyle) => {
    socket.freshVisitor = true
    const preferences = { collect_email: true, allow_new_chat: true }
    window.__INITIAL_DATA__ = { widgetId, customization: { chat_style: chatStyle, ...preferences } }
    request.mockResolvedValueOnce({ ok: false, status: 401, json: async () => ({ detail: 'Unauthorized' }) })

    const wrapper = mount(WidgetBuilder, { props: { widgetId, token: 'fixture-session' }, attachTo: document.body })
    mounts.push(wrapper)
    await flushPromises()

    expect(wrapper.find('.cm-email-gate').exists()).toBe(true)
    expect(wrapper.find('.askai').exists()).toBe(false)
    expect(wrapper.find('.chat-input').exists()).toBe(false)
    expect(socket.connect).not.toHaveBeenCalled()

    await wrapper.get('.cm-email-gate-input').setValue('invalid')
    await wrapper.get('.cm-email-gate-btn').trigger('click')
    expect(wrapper.get('.cm-email-gate-error').text()).toContain('valid email')
    expect(request).toHaveBeenCalledTimes(1)

    request.mockResolvedValueOnce(response(false, chatStyle, false, undefined, preferences))
    await wrapper.get('.cm-email-gate-input').setValue('fixture@example.com')
    await wrapper.get('.cm-email-gate-btn').trigger('click')
    await flushPromises()

    expect(new URL(request.mock.calls[1][0]).searchParams.get('email')).toBe('fixture@example.com')
    expect(socket.connect).toHaveBeenCalledTimes(1)
    expect(wrapper.find('.cm-email-gate').exists()).toBe(false)
  })

  it('keeps the open conversation for a returning visitor when email is required', async () => {
    socket.seedHistory = true
    const wrapper = await renderWidget(true, 'CHATBOT', false, false, { collect_email: true })
    expect(wrapper.find('.cm-email-gate').exists()).toBe(false)
    expect(wrapper.text()).toContain('An existing message')
  })

  it('shows the staged draft setting in the styling preview without enabling uploads there', async () => {
    const wrapper = mount(AgentChatPreviewPanel, {
      props: { agentId: 'agent-fixture', agentType: 'customer_support', agentName: 'Fixture',
        isActive: true, customization: { id: 1, agent_id: 'agent-fixture', chat_style: 'AURORA' },
        fileUploadsEnabled: false },
      global: { stubs: { 'font-awesome-icon': true } },
    })
    mounts.push(wrapper)
    expect(wrapper.find(clip).exists()).toBe(false)
    await wrapper.setProps({ fileUploadsEnabled: true })
    expect(wrapper.get<HTMLButtonElement>(clip).element.disabled).toBe(true)
    expect(wrapper.find('input[type=file]').exists()).toBe(false)
    await wrapper.setProps({ fileUploadsEnabled: false })
    expect(wrapper.find(clip).exists()).toBe(false)
    expect(request).not.toHaveBeenCalled()
  })
})
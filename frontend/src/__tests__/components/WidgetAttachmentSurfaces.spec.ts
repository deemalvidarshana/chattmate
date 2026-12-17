import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { ref } from 'vue'
import WidgetBuilder from '@/webclient/WidgetBuilder.vue'
import AgentChatPreviewPanel from '@/components/agent/AgentChatPreviewPanel.vue'

const socket = vi.hoisted(() => ({ connect: vi.fn(), send: vi.fn(), takeover: vi.fn() }))
vi.mock('@/composables/useWidgetSocket', async () => {
  const { ref } = await import('vue')
  const fn = vi.fn
  return {
    useWidgetSocket: () => ({
      messages: ref([]), loading: ref(false), loadingHistory: ref(false), errorMessage: ref(''), showError: ref(false),
      hasStartedChat: ref(true), connectionStatus: ref('connected'), humanAgent: ref({}),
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
const response = (enabled: boolean, chatStyle = 'CHATBOT', human = false, mimeTypes = ['text/plain']) => ({
  ok: true, status: 200, json: async () => ({
    token: 'fixture-session',
    agent: { name: "Fixture Agent", allow_attachments: enabled,
      allowed_attachment_mime_types: enabled ? mimeTypes : [],
      customization: { chat_style: chatStyle, collect_email: false } },
    ...(human ? { human_agent: { human_agent_name: 'Support' } } : {}),
  }),
})

async function renderWidget(enabled: boolean, chatStyle: string, preview = false, human = false) {
  // The dashboard iframe and the public script embed both mount WidgetBuilder.
  window.history.replaceState(null, '', preview ? '/?dashboard_preview=1' : '/')
  window.__INITIAL_DATA__ = { widgetId, agentName: "Fixture Agent", allowAttachments: enabled, customization: { chat_style: chatStyle } }
  request.mockResolvedValueOnce(response(enabled, chatStyle, human))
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
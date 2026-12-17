import { mount, flushPromises } from '@vue/test-utils'
import { describe, expect, it, vi, beforeEach } from 'vitest'
import AgentAdvancedTab from '@/components/agent/AgentAdvancedTab.vue'
import type { Agent } from '@/types/agent'
import { agentService } from '@/services/agent'

vi.mock('@/services/agent', () => ({ agentService: { updateAgent: vi.fn() } }))
vi.mock('vue-sonner', () => ({ toast: { error: vi.fn(), success: vi.fn() } }))
const mockUpdate = vi.mocked(agentService.updateAgent)
const agent = { id: 'agent-1', enable_rate_limiting: false, overall_limit_per_ip: 240, requests_per_sec: 3, allow_attachments: false, require_token_auth: false } as Agent

describe('Advanced settings persistence', () => {
  beforeEach(() => mockUpdate.mockReset())

  it('keeps widget authentication at its saved value on failure and commits only on success', async () => {
    const label = 'Widget authentication'
    const key = 'require_token_auth'
    const inputAgent = { ...agent }
    const wrapper = mount(AgentAdvancedTab, { props: { agent: inputAgent } })
    const control = wrapper.get<HTMLInputElement>('input[aria-label="' + label + '"]')
    mockUpdate.mockRejectedValueOnce(new Error('network unavailable'))
    control.element.click()
    await flushPromises()
    expect(mockUpdate).toHaveBeenCalledWith(agent.id, { [key]: true })
    expect(control.element.checked).toBe(false)
    expect(wrapper.emitted('update')).toBeUndefined()

    mockUpdate.mockResolvedValueOnce({ ...agent, [key]: true })
    control.element.click()
    await flushPromises()
    expect(control.element.checked).toBe(true)
    expect(wrapper.emitted('update')).toHaveLength(1)
    expect(inputAgent.require_token_auth).toBe(false)
  })

  it.each([true, false])('allows type setup with uploads=%s but has no second switch', async (enabled) => {
    const wrapper = mount(AgentAdvancedTab, { props: { agent: { ...agent, allow_attachments: enabled } } })
    expect(wrapper.find('input[aria-label="File attachments"]').exists()).toBe(false)
    expect(wrapper.find('input[aria-label="File uploads"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('5 MB per image and 10 MB per other file')
    const images = wrapper.findAll('button.file-type-chip').find(button => button.text() === 'Images')!
    expect(images.attributes('aria-pressed')).toBe('true')
    const allowedTypes = ['documents', 'office', 'text']
    mockUpdate.mockResolvedValueOnce({ ...agent, allow_attachments: enabled, allowed_attachment_types: allowedTypes })
    await images.trigger('click')
    await flushPromises()
    expect(mockUpdate).toHaveBeenCalledTimes(1)
    expect(mockUpdate).toHaveBeenCalledWith(agent.id, { allowed_attachment_types: allowedTypes })
    expect(images.attributes('aria-pressed')).toBe('false')
    expect(wrapper.emitted('update')?.[0][0]).toMatchObject({ allow_attachments: enabled })
  })

  it('preserves configured limits when rate limiting is enabled again', async () => {
    const wrapper = mount(AgentAdvancedTab, { props: { agent: { ...agent } } })
    mockUpdate.mockResolvedValueOnce({ ...agent, enable_rate_limiting: true })
    const control = wrapper.get<HTMLInputElement>('input[aria-label="Rate limiting"]')
    control.element.click()
    await flushPromises()
    expect(mockUpdate).toHaveBeenCalledWith(agent.id, { enable_rate_limiting: true })
    expect(control.element.checked).toBe(true)
    expect(wrapper.findAll('input[type=number]').map(field => (field.element as HTMLInputElement).value)).toEqual(['240', '3'])
  })
})

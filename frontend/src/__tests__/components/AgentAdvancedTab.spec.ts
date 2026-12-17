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

  it.each([
    ['Widget authentication', 'require_token_auth'],
    ['File attachments', 'allow_attachments']
  ])('keeps %s at its saved value on failure and commits only on success', async (label, key) => {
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
    expect(inputAgent[key as 'allow_attachments' | 'require_token_auth']).toBe(false)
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

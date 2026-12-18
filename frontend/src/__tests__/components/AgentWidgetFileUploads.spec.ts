import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AgentCustomizationView from '@/components/agent/AgentCustomizationView.vue'
import type { AgentWithCustomization } from '@/types/agent'
import { agentService } from '@/services/agent'
import { toast } from 'vue-sonner'

vi.mock('vue-sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }))
vi.mock('@/services/agent', () => ({ agentService: { updateCustomization: vi.fn() } }))
vi.mock('@/config/api', () => ({ getGoogleFontsApiKey: () => '' }))
vi.mock('@/utils/storage', () => ({ useSubscriptionStorage: () => ({}) }))
vi.mock('@/composables/useEnterpriseFeatures', () => ({
  useEnterpriseFeatures: () => ({ hasEnterpriseModule: false }),
}))

const save = vi.mocked(agentService.updateCustomization)
const fixture = { id: 'agent-1', allow_attachments: false } as AgentWithCustomization

describe('Widget features is the only visitor file upload switch', () => {
  beforeEach(() => {
    save.mockReset()
    vi.mocked(toast.success).mockClear()
    vi.mocked(toast.error).mockClear()
  })

  it.each([true, false])('saves uploads=%s without using Advanced', async (enabled) => {
    save.mockImplementation(async (_id, customization, allowAttachments) =>
      ({ ...customization, allow_attachments: allowAttachments }))
    const wrapper = mount(AgentCustomizationView, {
      props: { agent: { ...fixture, allow_attachments: !enabled } },
    })
    const control = wrapper.get<HTMLInputElement>('input[aria-label="File uploads"]')
    expect(control.element.checked).toBe(!enabled)
    await control.setValue(enabled)
    expect(save).not.toHaveBeenCalled()
    await wrapper.get('.save-button').trigger('click')
    await flushPromises()
    expect(save).toHaveBeenCalledTimes(1)
    expect(save).toHaveBeenCalledWith(fixture.id, expect.anything(), enabled)
    expect(wrapper.emitted('settings-saved')?.[0][1]).toBe(enabled)
    expect(toast.success).toHaveBeenCalledWith('Customization saved successfully!', {
      duration: 4000, closeButton: true,
    })
    expect(toast.error).not.toHaveBeenCalled()
    expect(wrapper.find('.save-message').exists()).toBe(false)
    wrapper.unmount()
  })

  it('shows failed saves in the standard toast and keeps the form usable', async () => {
    save.mockRejectedValueOnce(new Error('Could not save'))
    const wrapper = mount(AgentCustomizationView, { props: { agent: fixture } })
    await wrapper.get('.save-button').trigger('click')
    await flushPromises()
    expect(toast.error).toHaveBeenCalledWith('Could not save', {
      duration: 4000, closeButton: true,
    })
    expect(toast.success).not.toHaveBeenCalled()
    expect(wrapper.find('.save-message').exists()).toBe(false)
    expect(wrapper.emitted('settings-saved')).toBeUndefined()
    expect(wrapper.get<HTMLButtonElement>('.save-button').element.disabled).toBe(false)
    wrapper.unmount()
  })

  it('omits an unchanged switch from customization writes, preserving newer stored state on reload', async () => {
    save.mockImplementation(async (_id, customization) => ({ ...customization, allow_attachments: true }))
    const wrapper = mount(AgentCustomizationView, { props: { agent: fixture } })
    await wrapper.get('.save-button').trigger('click')
    await flushPromises()
    expect(save).toHaveBeenCalledWith(fixture.id, expect.anything(), undefined)
    expect(wrapper.get<HTMLInputElement>('input[aria-label="File uploads"]').element.checked).toBe(true)
    const [customization, enabled] = wrapper.emitted('settings-saved')![0] as
      [AgentWithCustomization['customization'], boolean]
    await wrapper.setProps({ agent: { ...fixture, customization, allow_attachments: enabled } })
    wrapper.unmount()
    const reopened = mount(AgentCustomizationView, {
      props: { agent: { ...fixture, customization, allow_attachments: enabled } },
    })
    expect(reopened.get<HTMLInputElement>('input[aria-label="File uploads"]').element.checked).toBe(true)
    reopened.unmount()
  })
})

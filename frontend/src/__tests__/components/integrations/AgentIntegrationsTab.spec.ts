// @vitest-environment jsdom
import { flushPromises, shallowMount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AgentIntegrationsTab from '@/components/agent/AgentIntegrationsTab.vue'
import { checkShopifyConnection, getAgentShopifyConfig, saveAgentShopifyConfig } from '@/services/shopify'
import channels from '@/services/channels'

vi.mock('@/services/shopify', () => ({
  checkShopifyConnection: vi.fn(), getAgentShopifyConfig: vi.fn(), saveAgentShopifyConfig: vi.fn(),
}))
vi.mock('@/services/channels', () => ({
  default: { listAccounts: vi.fn(), clearAccountAgent: vi.fn(), setAccountAgent: vi.fn() },
}))

const render = (jiraConnected = true) => shallowMount(AgentIntegrationsTab, {
  props: {
    agentId: 'agent-1', jiraConnected, jiraLoading: false, createTicketEnabled: false,
    jiraProjects: [], jiraIssueTypes: [], selectedProject: '', selectedIssueType: '',
    loadingProjects: false, loadingIssueTypes: false,
  },
  global: { stubs: ['RouterLink', 'font-awesome-icon'], directives: { tooltip: () => {} } },
})

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(channels.listAccounts).mockResolvedValue([])
  vi.mocked(checkShopifyConnection).mockResolvedValue({ connected: true, shop_domain: 'fixture.myshopify.com' })
  vi.mocked(getAgentShopifyConfig).mockResolvedValue({ enabled: false })
})

describe('Agent integration readiness', () => {
  it('emits native ticketing and Jira configuration events only from available controls', async () => {
    const wrapper = render()
    const actions = wrapper.findAll<HTMLInputElement>('input[type="checkbox"]')
    await actions[0].setValue(false)
    await actions[1].setValue(true)
    expect(wrapper.emitted('toggle-ticketing')).toHaveLength(1)
    expect(wrapper.emitted('toggle-create-ticket')).toHaveLength(1)
    await wrapper.setProps({ ticketingLocked: true })
    expect(actions[0].element.disabled).toBe(true)
    wrapper.unmount()
  })

  it('reads the saved Shopify config and waits for confirmed setting', async () => {
    const wrapper = render()
    await flushPromises()
    expect(getAgentShopifyConfig).toHaveBeenCalledWith('agent-1')
    const checkbox = wrapper.get<HTMLInputElement>('[aria-label="Enable Shopify features"]')
    let finish!: (v: { enabled: boolean }) => void
    vi.mocked(saveAgentShopifyConfig).mockReturnValue(new Promise(resolve => { finish = resolve }))
    await checkbox.setValue(true)
    expect(saveAgentShopifyConfig).toHaveBeenCalledWith('agent-1', { enabled: true })
    expect(checkbox.element.checked).toBe(false)
    expect(checkbox.element.disabled).toBe(true)
    finish({ enabled: true })
    await flushPromises()
    expect(checkbox.element.checked).toBe(true)
    expect(checkbox.element.disabled).toBe(false)
    wrapper.unmount()
  })

  it('keeps Shopify state unchanged when saving fails', async () => {
    const wrapper = render()
    await flushPromises()
    vi.mocked(saveAgentShopifyConfig).mockRejectedValue(new Error('save failed'))
    const checkbox = wrapper.get<HTMLInputElement>('[aria-label="Enable Shopify features"]')
    await checkbox.setValue(true)
    await flushPromises()
    expect(checkbox.element.checked).toBe(false)
    expect(wrapper.text()).toContain('Shopify setting was not saved')
    wrapper.unmount()
  })

  it('leaves a messaging account unrouted when its save fails', async () => {
    vi.mocked(channels.listAccounts).mockResolvedValue([
      { id: 'page-1', channel_type: 'messenger', display_name: 'Fixture page', external_account_id: 'fixture', is_active: true },
    ])
    vi.mocked(channels.setAccountAgent).mockRejectedValue(new Error('update denied'))
    const wrapper = render()
    await flushPromises()
    const checkbox = wrapper.get<HTMLInputElement>('[aria-label="Route Fixture page to this agent"]')
    await checkbox.setValue(true)
    await flushPromises()
    expect(channels.setAccountAgent).toHaveBeenCalledWith('page-1', 'agent-1')
    expect(checkbox.element.checked).toBe(false)
    expect(wrapper.text()).toContain('Routing was not saved')
    wrapper.unmount()
  })

  it('does not confuse disconnected with failed connection checks', async () => {
    vi.mocked(checkShopifyConnection).mockRejectedValue(new Error('not authorized'))
    vi.mocked(channels.listAccounts).mockRejectedValue(new Error('not authorized'))
    const wrapper = render(false)
    await flushPromises()
    expect(wrapper.text()).toContain('Could not verify Shopify status')
    expect(wrapper.text()).toContain('Could not check messaging channels')
    expect(wrapper.text()).not.toContain('No messaging channels connected')
    expect(wrapper.find('[aria-label="Enable Shopify features"]').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('Create Jira Tickets')
    wrapper.unmount()
  })
})

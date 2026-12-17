// @vitest-environment jsdom
import { flushPromises, shallowMount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import AgentList from '@/components/agent/AgentList.vue'
import { agentService } from '@/services/agent'
import type { Agent } from '@/types/agent'

vi.mock('@/services/agent', () => ({
  agentService: { getOrganizationAgents: vi.fn(), getAgentSummary: vi.fn() }
}))
vi.mock('@/utils/storage', () => ({
  useAgentStorage: () => ({ getAgents: () => [] }),
  useSubscriptionStorage: () => ({ getCurrentSubscription: () => null, getPlanLimits: () => ({ maxAgents: null }), isSubscriptionActive: () => false })
}))
vi.mock('@/utils/permissions', () => ({
  permissionChecks: { canManageAgents: () => false }
}))
vi.mock('@/services/widget', () => ({ widgetService: { getWidgets: async () => [] } }))
vi.mock('@/services/user', () => ({ userService: { getCurrentUser: () => ({ organization_id: 'org1' }) } }))
vi.mock('@/composables/useEnterpriseFeatures', () => ({ useEnterpriseFeatures: () => ({ hasEnterpriseModule: false }) }))
vi.mock('@/composables/useOnboardingState', () => ({
  useOnboardingState: () => ({ get: () => ({ completedSteps: [] }), hasUnfinishedRun: () => false, ONBOARDING_STEPS: [] })
}))
vi.mock('@/components/agent/AgentDetail.vue', () => ({ default: { template: '<div />' } }))
vi.mock('@/components/agent/CreateAgentModal.vue', () => ({ default: { template: '<div />' } }))

const agents = [
  { id: 'one', name: 'One', is_active: true, knowledge: [] },
  { id: 'two', name: 'Two', is_active: false, knowledge: [] },
] as Agent[]
const mountList = () => shallowMount(AgentList, { global: { stubs: ['font-awesome-icon'] } })

beforeEach(() => {
  vi.mocked(agentService.getOrganizationAgents).mockResolvedValue(agents)
})
afterEach(() => vi.resetAllMocks())

describe('AI Agents dashboard metrics', () => {
  it('renders tenant metrics and counts enabled agents, not all agents', async () => {
    vi.mocked(agentService.getAgentSummary).mockResolvedValue({
      conversations: 15, closed_conversations: 10, resolution_rate: 70, human_handoffs: 4,
    })
    const wrapper = mountList()
    await flushPromises()
    expect(wrapper.findAll('.kpi-value').map(e => e.text())).toEqual(['1', '15', '70%', '4'])
    expect(wrapper.text()).toContain('of 2 configured')
    expect(wrapper.text()).toContain('AI-resolved / closed')
    await wrapper.get('input[placeholder="Search agents..."]').setValue('Two')
    expect(wrapper.findAll('.kpi-value').map(e => e.text())).toEqual(['1', '15', '70%', '4'])
    wrapper.unmount()
  })

  it('renders real zeros for an empty reporting window', async () => {
    vi.mocked(agentService.getAgentSummary).mockResolvedValue({
      conversations: 0, closed_conversations: 0, resolution_rate: null, human_handoffs: 0,
    })
    const wrapper = mountList()
    await flushPromises()
    expect(wrapper.findAll('.kpi-value').map(e => e.text())).toEqual(['1', '0', '—', '0'])
    wrapper.unmount()
  })

  it('shows a verified zero resolution rate and uses teal rather than red for handoffs', async () => {
    vi.mocked(agentService.getOrganizationAgents).mockResolvedValue(
      agents.map(agent => ({ ...agent, is_active: false })),
    )
    vi.mocked(agentService.getAgentSummary).mockResolvedValue({
      conversations: 5, closed_conversations: 3, resolution_rate: 0, human_handoffs: 3,
    })
    const wrapper = mountList()
    await flushPromises()
    expect(wrapper.findAll('.kpi-value').map(e => e.text())).toEqual(['0', '5', '0%', '3'])
    const handoffs = wrapper.findAll('.kpi-card')[3]
    expect(handoffs.find('.kpi-sub').classes()).toContain('kpi-teal')
    expect(handoffs.find('.kpi-sub').classes()).not.toContain('kpi-coral')
    wrapper.unmount()
  })

  it('keeps resolution unavailable if closed outcomes could not be verified', async () => {
    vi.mocked(agentService.getAgentSummary).mockResolvedValue({
      conversations: 5, closed_conversations: 3, resolution_rate: null, human_handoffs: 0,
    })
    const wrapper = mountList()
    await flushPromises()
    expect(wrapper.findAll('.kpi-value').map(e => e.text())).toEqual(['1', '5', '\u2014', '0'])
    expect(wrapper.text()).toContain('Not enough verified resolutions')
    wrapper.unmount()
  })

  it('labels restricted reports without inventing zero counts', async () => {
    vi.mocked(agentService.getAgentSummary).mockRejectedValue({ response: { status: 403 } })
    const wrapper = mountList()
    expect(wrapper.text()).toContain('Loading')
    await flushPromises()
    expect(wrapper.findAll('.kpi-value').map(e => e.text())).toEqual(['1', '—', '—', '—'])
    expect(wrapper.text()).toContain('Analytics access required')
    wrapper.unmount()
  })

  it('lets the user retry a temporary analytics failure', async () => {
    vi.mocked(agentService.getAgentSummary).mockRejectedValueOnce(new Error('network')).mockResolvedValueOnce({
      conversations: 3, closed_conversations: 1, resolution_rate: 100, human_handoffs: 0,
    })
    const wrapper = mountList()
    await flushPromises()
    expect(wrapper.text()).toContain('Could not load data')
    const retry = wrapper.findAll('button').find(button => button.text() === 'Retry analytics')!
    await retry.trigger('click')
    await flushPromises()
    expect(wrapper.findAll('.kpi-value').map(e => e.text())).toEqual(['1', '3', '100%', '0'])
    wrapper.unmount()
  })
})

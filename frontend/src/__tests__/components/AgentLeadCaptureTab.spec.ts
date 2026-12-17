import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import AgentLeadCaptureTab from '@/components/agent/AgentLeadCaptureTab.vue'
import { leadCaptureService } from '@/services/leadCapture'
import crmService from '@/services/crm'
import { toast } from 'vue-sonner'
import type { LeadCaptureConfig } from '@/types/leadCapture'

vi.mock('@/services/leadCapture', () => ({
    leadCaptureService: { getConfig: vi.fn(), updateConfig: vi.fn() },
}))
vi.mock('@/services/crm', () => ({ default: { listConnections: vi.fn() } }))
vi.mock('vue-sonner', () => ({ toast: { success: vi.fn(), error: vi.fn() } }))

const stored: LeadCaptureConfig = {
    agent_id: 'mock-agent',
    enabled: false,
    require_consent: true,
    guidance: 'Ask after answering the question.',
    fields: [{ key: 'email', standard: true, enabled: false, required: false }],
    assignment_mode: 'specific_person',
    assignment_target_user_id: 'mock-assignee',
    crm_sync_target: 'none',
    slack_notify_enabled: false,
}

beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(leadCaptureService.getConfig).mockImplementation(async () => structuredClone(stored))
    vi.mocked(leadCaptureService.updateConfig).mockImplementation(async (id, payload) => ({ agent_id: id, ...payload }))
    vi.mocked(crmService.listConnections).mockResolvedValue([])
})

describe('Lead Capture settings', () => {
    it('saves enabled and disabled states without clearing other saved settings', async () => {
        const tab = mount(AgentLeadCaptureTab, { props: { agentId: 'mock-agent' }, global: { stubs: { RouterLink: true } } })
        await flushPromises()
        expect(tab.get('.lc-preview-mode').text()).toBe('Answers only')
        expect(tab.text()).not.toContain('could I grab your email')
        const toggle = tab.get('button[aria-label="Enable lead capture"]')
        await toggle.trigger('click')
        expect(tab.get('.lc-preview-mode').text()).toBe('In conversation')
        expect(tab.text()).toContain('could I grab your email')
        expect(tab.text()).toContain('ok if someone reaches out')
        const email = tab.findAll('button.lc-chip').find(button => button.text().startsWith('Email'))
        expect(email?.attributes()).toHaveProperty('disabled')
        await tab.get('button.lc-save').trigger('click')
        await flushPromises()
        expect(leadCaptureService.updateConfig).toHaveBeenLastCalledWith('mock-agent', expect.objectContaining({
            enabled: true, require_consent: true, assignment_target_user_id: 'mock-assignee',
            fields: [expect.objectContaining({ key: 'email', enabled: true, required: true })],
        }))
        expect(toast.success).toHaveBeenCalledWith('Lead capture settings saved')
        await toggle.trigger('click')
        await tab.get('button.lc-save').trigger('click')
        await flushPromises()
        expect(leadCaptureService.updateConfig).toHaveBeenLastCalledWith('mock-agent', expect.objectContaining({
            enabled: false, require_consent: true, guidance: stored.guidance,
        }))
        tab.unmount()
    })

    it('does not allow overwriting config when loading fails, and can retry', async () => {
        vi.mocked(leadCaptureService.getConfig).mockRejectedValueOnce(new Error('temporary failure'))
        const tab = mount(AgentLeadCaptureTab, { props: { agentId: 'mock-agent' }, global: { stubs: { RouterLink: true } } })
        await flushPromises()
        expect(tab.get('[role=alert]').text()).toContain('saved settings have not been changed')
        expect(tab.find('button[aria-label="Enable lead capture"]').exists()).toBe(false)
        expect(leadCaptureService.updateConfig).not.toHaveBeenCalled()
        await tab.get('button.lc-save').trigger('click')
        await flushPromises()
        expect(tab.get('button[aria-label="Enable lead capture"]').exists()).toBe(true)
        expect(leadCaptureService.updateConfig).not.toHaveBeenCalled()
        tab.unmount()
    })

    it('does not claim save success if the API rejects a change', async () => {
        vi.mocked(leadCaptureService.updateConfig).mockRejectedValueOnce(new Error('temporary failure'))
        const tab = mount(AgentLeadCaptureTab, { props: { agentId: 'mock-agent' }, global: { stubs: { RouterLink: true } } })
        await flushPromises()
        await tab.get('button[aria-label="Enable lead capture"]').trigger('click')
        await tab.get('button.lc-save').trigger('click')
        await flushPromises()
        expect(toast.success).not.toHaveBeenCalled()
        expect(toast.error).toHaveBeenCalledWith('Failed to save lead capture settings')
        expect(tab.get('button.lc-save').attributes()).not.toHaveProperty('disabled')
        tab.unmount()
    })
})

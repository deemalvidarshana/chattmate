/*
Copyright 2024-2026 ChatterMate

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import AgentMCPToolsTab from '@/components/agent/AgentMCPToolsTab.vue'
import { useMCPTools } from '@/composables/useMCPTools'
import { mcpService } from '@/services/mcp'

vi.mock('@/services/mcp', () => ({
  mcpService: {
    testMCPTool: vi.fn(),
    createMCPTool: vi.fn(),
    getAgentMCPTools: vi.fn(),
    getOrganizationMCPTools: vi.fn(),
    addMCPToolToAgent: vi.fn(),
    removeMCPToolFromAgent: vi.fn(),
    deleteMCPTool: vi.fn(),
  },
}))
vi.mock('vue-sonner', () => ({ toast: { error: vi.fn(), success: vi.fn() } }))

describe('useMCPTools connection test', () => {
  beforeEach(() => {
    vi.mocked(mcpService.testMCPTool).mockReset()
  })

  it('stores the probe result per tool id', async () => {
    vi.mocked(mcpService.testMCPTool).mockResolvedValue({
      success: true,
      functions: ['search', 'get_index'],
      error: null,
    })
    const { testMCPTool, testResults, testingToolId } = useMCPTools('agent1')

    await testMCPTool(7)

    expect(testResults.value[7]).toEqual({
      success: true,
      functions: ['search', 'get_index'],
      error: null,
    })
    expect(testingToolId.value).toBeNull()
  })

  it('turns a request failure into a failed result for the tool', async () => {
    vi.mocked(mcpService.testMCPTool).mockRejectedValue({
      response: { data: { detail: 'MCP tool not found' } },
    })
    const { testMCPTool, testResults, testingToolId } = useMCPTools('agent1')

    await testMCPTool(9)

    expect(testResults.value[9]).toEqual({
      success: false,
      functions: [],
      error: 'MCP tool not found',
    })
    expect(testingToolId.value).toBeNull()
  })

  it('marks the tool as testing while the probe runs', async () => {
    let resolveProbe: (v: any) => void = () => {}
    vi.mocked(mcpService.testMCPTool).mockReturnValue(
      new Promise((resolve) => {
        resolveProbe = resolve
      }),
    )
    const { testMCPTool, testingToolId } = useMCPTools('agent1')

    const probe = testMCPTool(3)
    expect(testingToolId.value).toBe(3)
    resolveProbe({ success: true, functions: [], error: null })
    await probe
    expect(testingToolId.value).toBeNull()
  })
})


const tool = {
  id: 9,
  name: 'Sample',
  enabled: true,
  transport_type: 'http' as const,
  organization_id: 'org1',
  created_at: '2026-12-17',
  updated_at: '2026-12-17',
}
const association = { id: 1, mcp_tool_id: 9, agent_id: 'agent1', created_at: '2026-12-17', mcp_tool: tool }

describe('useMCPTools agent management', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(mcpService.getAgentMCPTools).mockResolvedValue({ id: 'agent1', name: 'Sample agent', mcp_tools: [] })
  })

  it('distinguishes a denied list from an empty list and retries safely', async () => {
    vi.mocked(mcpService.getOrganizationMCPTools)
      .mockRejectedValueOnce({ response: { data: { detail: 'Not enough permissions' } } })
      .mockResolvedValueOnce([tool])
    const tools = useMCPTools('agent1')

    await tools.fetchAvailableMCPTools()
    expect(tools.availableError.value).toBe('Not enough permissions')
    expect(tools.availableMCPTools.value).toEqual([])
    expect(tools.isLoadingAvailable.value).toBe(false)
    await tools.fetchAvailableMCPTools()
    expect(tools.availableError.value).toBeNull()
    expect(tools.availableMCPTools.value).toEqual([tool])
  })

  it('blocks incomplete or duplicate creates and retries the original association after a link failure', async () => {
    vi.mocked(mcpService.createMCPTool).mockResolvedValue(tool)
    vi.mocked(mcpService.addMCPToolToAgent)
      .mockRejectedValueOnce({ response: { data: { detail: 'Please try again' } } })
      .mockResolvedValueOnce(association)
    const tools = useMCPTools('agent1')
    tools.showCreateModal.value = true
    tools.createForm.name = 'Sample'
    tools.createForm.transport_type = 'http'

    await tools.createMCPTool()
    expect(mcpService.createMCPTool).not.toHaveBeenCalled()
    tools.createForm.url = 'https://example.invalid/mcp'
    await Promise.all([tools.createMCPTool(), tools.createMCPTool()])
    expect(mcpService.createMCPTool).toHaveBeenCalledTimes(1)
    expect(mcpService.addMCPToolToAgent).toHaveBeenCalledTimes(1)
    expect(tools.createError.value).toContain('saved to your workspace')
    expect(tools.showCreateModal.value).toBe(true)

    await tools.createMCPTool()
    expect(mcpService.createMCPTool).toHaveBeenCalledTimes(1)
    expect(mcpService.addMCPToolToAgent).toHaveBeenCalledTimes(2)
    expect(mcpService.addMCPToolToAgent).toHaveBeenLastCalledWith(9, 'agent1')
    expect(tools.showCreateModal.value).toBe(false)
  })

  it('suppresses duplicate link clicks and refreshes the agent list', async () => {
    vi.mocked(mcpService.addMCPToolToAgent).mockResolvedValue(association)
    vi.mocked(mcpService.getAgentMCPTools).mockResolvedValue({ id: 'agent1', name: 'Sample agent', mcp_tools: [tool] })
    const tools = useMCPTools('agent1')

    await Promise.all([tools.linkMCPTool(9), tools.linkMCPTool(9)])
    await tools.linkMCPTool(9)
    expect(mcpService.addMCPToolToAgent).toHaveBeenCalledTimes(1)
    expect(tools.agentMCPTools.value).toEqual([tool])
  })

  it('unlinks from this agent without deleting the tool from the organization', async () => {
    const tools = useMCPTools('agent1')
    tools.confirmUnlink(9)
    await tools.unlinkConfirmedTool()

    expect(mcpService.removeMCPToolFromAgent).toHaveBeenCalledWith(9, 'agent1')
    expect(mcpService.deleteMCPTool).not.toHaveBeenCalled()
    expect(tools.showUnlinkConfirm.value).toBe(false)
  })
})


describe('MCP Tools tab', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(mcpService.getAgentMCPTools).mockResolvedValue({ id: 'agent1', name: 'Sample agent', mcp_tools: [] })
  })

  it('opens Create Tool and only submits after transport fields are valid', async () => {
    vi.mocked(mcpService.createMCPTool).mockResolvedValue(tool)
    vi.mocked(mcpService.addMCPToolToAgent).mockResolvedValue(association)
    const tab = mount(AgentMCPToolsTab, { props: { agentId: 'agent1' } })
    await flushPromises()
    await tab.get('.header-actions button').trigger('click')
    await tab.get('#tool-name').setValue('Sample')
    const submit = tab.get('.modal-footer .primary-button')
    expect(submit.attributes()).toHaveProperty('disabled')
    await tab.get('#command').setValue('fixture-command')
    expect(submit.attributes()).not.toHaveProperty('disabled')
    await submit.trigger('click')
    await flushPromises()
    expect(mcpService.createMCPTool).toHaveBeenCalledTimes(1)
    expect(mcpService.addMCPToolToAgent).toHaveBeenCalledWith(9, 'agent1')
    expect(tab.find('.modal-content').exists()).toBe(false)
  })

  it('distinguishes a failed Link Existing load from an empty workspace', async () => {
    vi.mocked(mcpService.getOrganizationMCPTools)
      .mockRejectedValueOnce({ response: { data: { detail: 'Not enough permissions' } } })
      .mockResolvedValueOnce([])
    const tab = mount(AgentMCPToolsTab, { props: { agentId: 'agent1' } })
    await flushPromises()
    await tab.get('.header-actions .secondary').trigger('click')
    await flushPromises()
    expect(tab.get('.modal-body [role=alert]').text()).toBe('Not enough permissions')
    expect(tab.find('.modal-empty').exists()).toBe(false)
    await tab.get('.modal-body .error-state button').trigger('click')
    await flushPromises()
    expect(tab.get('.modal-empty').text()).toContain('No tools available')
  })
})

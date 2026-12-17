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

import { computed, ref, reactive } from 'vue'
import { mcpService } from '@/services/mcp'
import type { MCPTool, MCPToolCreate, MCPToolUpdate, MCPToolTestResult, MCPTransportType } from '@/types/mcp'
import { toast } from 'vue-sonner'

export function useMCPTools(agentId: string) {
  // State
  const agentMCPTools = ref<MCPTool[]>([])
  const availableMCPTools = ref<MCPTool[]>([])
  const isLoading = ref(false)
  const isLoadingAvailable = ref(false)
  const error = ref<string | null>(null)
  const availableError = ref<string | null>(null)
  const createError = ref<string | null>(null)
  const isCreating = ref(false)
  const linkingToolId = ref<number | null>(null)
  const pendingCreatedTool = ref<MCPTool | null>(null)

  const requestError = (err: unknown, fallback: string): string => {
    const detail = (err as { response?: { data?: { detail?: unknown } } })?.response?.data?.detail
    return typeof detail === 'string' && detail ? detail : fallback
  }
  const showCreateModal = ref(false)
  const showLinkModal = ref(false)
  const showUnlinkConfirm = ref(false)
  const unlinkTargetId = ref<number | null>(null)

  // Form state for creating MCP tools
  const createForm = reactive<MCPToolCreate>({
    name: '',
    description: '',
    transport_type: 'stdio' as MCPTransportType,
    enabled: true,
    command: '',
    args: [],
    env_vars: {},
    url: '',
    headers: {},
    timeout: 30,
    sse_read_timeout: 60,
    terminate_on_close: true
  })

  const canCreate = computed(() => {
    if (pendingCreatedTool.value) return true
    return Boolean(createForm.name.trim() && (createForm.transport_type === 'stdio'
      ? createForm.command?.trim()
      : createForm.url?.trim()))
  })

  // Transport type options
  const transportTypes = [
    { value: 'stdio', label: 'STDIO', description: 'Standard input/output communication' },
    { value: 'sse', label: 'Server-Sent Events', description: 'HTTP streaming communication' },
    { value: 'http', label: 'HTTP', description: 'Request/response communication' }
  ]

  // Common MCP tool presets
  const mcpPresets = [
    {
      name: 'File System',
      description: 'Access and manage files and directories',
      transport_type: 'stdio' as MCPTransportType,
      command: 'npx',
      args: ['-y','@modelcontextprotocol/server-filesystem'],
      env_vars: { ALLOWED_DIRECTORIES: '/path/to/allowed/directory' }
    },
    {
      name: 'Weather',
      description: 'Get weather information',
      transport_type: 'stdio' as MCPTransportType,
      command: 'uvx',
      args: ["--from", "git+https://github.com/adhikasp/mcp-weather.git", "mcp-weather"],
      env_vars: { ACCUWEATHER_API_KEY: 'your-api-key' }
    }
  ]

  // Fetch agent's MCP tools
  const fetchAgentMCPTools = async () => {
    isLoading.value = true
    error.value = null
    
    try {
      const response = await mcpService.getAgentMCPTools(agentId)
      agentMCPTools.value = response.mcp_tools
    } catch (err: any) {
      error.value = requestError(err, 'Failed to fetch MCP tools')
      console.error('Error fetching agent MCP tools:', err)
    } finally {
      isLoading.value = false
    }
  }

  // Fetch available MCP tools for linking
  const fetchAvailableMCPTools = async () => {
    if (isLoadingAvailable.value) return
    isLoadingAvailable.value = true
    availableError.value = null
    availableMCPTools.value = []
    
    try {
      const tools = await mcpService.getOrganizationMCPTools(true)
      availableMCPTools.value = tools
    } catch (err: any) {
      availableError.value = requestError(err, 'Failed to load available MCP tools.')
    } finally {
      isLoadingAvailable.value = false
    }
  }

  // Preserve a tool already saved to the workspace if its separate agent link fails.
  const createMCPTool = async () => {
    if (isCreating.value || !canCreate.value) return
    isCreating.value = true
    createError.value = null

    try {
      const tool = pendingCreatedTool.value ?? await mcpService.createMCPTool({
        ...createForm,
        name: createForm.name.trim()
      })
      pendingCreatedTool.value = tool
      await mcpService.addMCPToolToAgent(tool.id, agentId)

      await fetchAgentMCPTools()
      resetCreateForm()
      showCreateModal.value = false
      toast.success('MCP tool created and linked successfully')
    } catch (err: unknown) {
      createError.value = pendingCreatedTool.value
        ? 'The tool was saved to your workspace but was not linked. ' +
          requestError(err, 'Try linking it again.')
        : requestError(err, 'Failed to create MCP tool. Check the tool details and try again.')
    } finally {
      isCreating.value = false
    }
  }

  const linkMCPTool = async (toolId: number) => {
    if (linkingToolId.value !== null || isToolLinked(toolId)) return
    linkingToolId.value = toolId
    try {
      await mcpService.addMCPToolToAgent(toolId, agentId)
      await fetchAgentMCPTools()
      toast.success('MCP tool linked successfully')
    } catch (err: unknown) {
      toast.error(requestError(err, 'Failed to link MCP tool'))
    } finally {
      linkingToolId.value = null
    }
  }

  // Unlink MCP tool from agent
  const unlinkMCPTool = async (toolId: number) => {
    try {
      await mcpService.removeMCPToolFromAgent(toolId, agentId)
      await fetchAgentMCPTools()
      toast.success('MCP tool unlinked successfully')
      return true
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to unlink MCP tool'
      toast.error(errorMessage)
      return false
    }
  }

  // Unlink from this agent only
  const unlinkConfirmedTool = async () => {
    if (unlinkTargetId.value === null) return
    if (await unlinkMCPTool(unlinkTargetId.value)) cancelUnlink()
  }

  // Connection test results, per tool id. A tool that saves fine can still be
  // dead at runtime (missing npx, bad key, unreachable server) — the Test
  // button surfaces that instead of a silent 0-tool run.
  const testResults = ref<Record<number, MCPToolTestResult>>({})
  const testingToolId = ref<number | null>(null)

  const testMCPTool = async (toolId: number) => {
    testingToolId.value = toolId
    try {
      testResults.value = { ...testResults.value, [toolId]: await mcpService.testMCPTool(toolId) }
    } catch (err: any) {
      const errorMessage = err.response?.data?.detail || 'Failed to test MCP tool'
      testResults.value = { ...testResults.value, [toolId]: { success: false, functions: [], error: errorMessage } }
    } finally {
      testingToolId.value = null
    }
  }

  // Apply preset to form
  const applyPreset = (preset: typeof mcpPresets[0]) => {
    Object.assign(createForm, {
      ...preset,
      enabled: true
    })
  }

  // Reset create form
  const resetCreateForm = () => {
    pendingCreatedTool.value = null
    createError.value = null
    Object.assign(createForm, {
      name: '',
      description: '',
      transport_type: 'stdio' as MCPTransportType,
      enabled: true,
      command: '',
      args: [],
      env_vars: {},
      url: '',
      headers: {},
      timeout: 30,
      sse_read_timeout: 60,
      terminate_on_close: true
    })
  }

  // Confirm unlink
  const confirmUnlink = (toolId: number) => {
    unlinkTargetId.value = toolId
    showUnlinkConfirm.value = true
  }

  // Cancel unlink
  const cancelUnlink = () => {
    unlinkTargetId.value = null
    showUnlinkConfirm.value = false
  }

  // Add argument to args array
  const addArg = (arg: string) => {
    if (arg.trim()) {
      createForm.args = [...(createForm.args || []), arg.trim()]
    }
  }

  // Remove argument from args array
  const removeArg = (index: number) => {
    createForm.args = createForm.args?.filter((_, i) => i !== index) || []
  }

  // Add environment variable
  const addEnvVar = (key: string, value: string) => {
    if (key.trim() && value.trim()) {
      createForm.env_vars = {
        ...createForm.env_vars,
        [key.trim()]: value.trim()
      }
    }
  }

  // Remove environment variable
  const removeEnvVar = (key: string) => {
    const newEnvVars = { ...createForm.env_vars }
    delete newEnvVars[key]
    createForm.env_vars = newEnvVars
  }

  // Add header
  const addHeader = (key: string, value: string) => {
    if (key.trim() && value.trim()) {
      createForm.headers = {
        ...createForm.headers,
        [key.trim()]: value.trim()
      }
    }
  }

  // Remove header
  const removeHeader = (key: string) => {
    const newHeaders = { ...createForm.headers }
    delete newHeaders[key]
    createForm.headers = newHeaders
  }

  // Check if tool is linked to agent
  const isToolLinked = (toolId: number): boolean => {
    return agentMCPTools.value.some(tool => tool.id === toolId)
  }

  // Get transport type display info
  const getTransportTypeInfo = (type: MCPTransportType) => {
    return transportTypes.find(t => t.value === type) || transportTypes[0]
  }

  // Format date
  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return {
    // State
    agentMCPTools,
    availableMCPTools,
    isLoading,
    isLoadingAvailable,
    error,
    availableError,
    createError,
    isCreating,
    linkingToolId,
    pendingCreatedTool,
    canCreate,
    showCreateModal,
    showLinkModal,
    showUnlinkConfirm,
    createForm,
    transportTypes,
    mcpPresets,

    // Methods
    fetchAgentMCPTools,
    fetchAvailableMCPTools,
    createMCPTool,
    linkMCPTool,
    unlinkMCPTool,
    unlinkConfirmedTool,
    testMCPTool,
    testResults,
    testingToolId,
    applyPreset,
    resetCreateForm,
    confirmUnlink,
    cancelUnlink,
    addArg,
    removeArg,
    addEnvVar,
    removeEnvVar,
    addHeader,
    removeHeader,
    isToolLinked,
    getTransportTypeInfo,
    formatDate
  }
} 
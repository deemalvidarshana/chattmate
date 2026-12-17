import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { setupPWA } from '@/pwa/register'
import type { RegisterSWOptions } from 'virtual:pwa-register'

const { register, updateWorker, showToast } = vi.hoisted(() => ({
  register: vi.fn(),
  updateWorker: vi.fn(),
  showToast: vi.fn(),
}))

vi.mock('virtual:pwa-register', () => ({ registerSW: register }))
vi.mock('vue-sonner', () => ({ toast: { info: showToast } }))

function start(path: string) {
  window.history.replaceState(null, '', path)
  const reload = vi.fn()
  setupPWA(reload)
  const options = register.mock.calls[0][0] as RegisterSWOptions
  return { reload, options }
}

describe('service-worker updates in agent settings', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    updateWorker.mockResolvedValue(undefined)
    register.mockReturnValue(updateWorker)
    Object.defineProperty(navigator, 'serviceWorker', {
      configurable: true,
      value: { getRegistrations: vi.fn().mockResolvedValue([]) },
    })
  })

  afterEach(() => {
    Reflect.deleteProperty(navigator, 'serviceWorker')
    window.history.replaceState(null, '', '/')
  })

  it('holds updates in the open agent editor and reloads only after the user accepts', async () => {
    const { options, reload } = start('/ai-agents?agent=fixture&tab=customization')
    options.onNeedRefresh?.()
    window.history.replaceState(null, '', '/ai-agents?agent=fixture&tab=knowledge')
    options.onNeedRefresh?.()
    options.onNeedReload?.()
    await flushPromises()

    expect(showToast).toHaveBeenCalledTimes(1)
    expect(updateWorker).not.toHaveBeenCalled()
    expect(reload).not.toHaveBeenCalled()

    const action = showToast.mock.calls[0][1].action
    expect(action.label).toBe('Reload')
    action.onClick()
    await flushPromises()
    expect(updateWorker).toHaveBeenCalledTimes(1)
    expect(reload).toHaveBeenCalledTimes(1)

    // Workbox may also signal that the new controller took over.
    options.onNeedReload?.()
    expect(reload).toHaveBeenCalledTimes(1)
  })

  it('never reloads the agent list/creation route when a different tab takes over', async () => {
    const { options, reload } = start('/ai-agents')
    options.onNeedReload?.()
    await flushPromises()
    expect(showToast).toHaveBeenCalledTimes(1)
    expect(updateWorker).not.toHaveBeenCalled()
    expect(reload).not.toHaveBeenCalled()
  })

  it('does not interrupt edits opened while an automatic update is already pending', async () => {
    let finish = () => {}
    updateWorker.mockReturnValue(new Promise<void>((resolve) => { finish = resolve }))
    const { options, reload } = start('/analytics')
    options.onNeedRefresh?.()
    expect(updateWorker).toHaveBeenCalledTimes(1)
    window.history.replaceState(null, '', '/ai-agents/?agent=fixture&tab=advanced')
    options.onNeedReload?.()
    finish()
    await flushPromises()
    expect(showToast).toHaveBeenCalledTimes(1)
    expect(reload).not.toHaveBeenCalled()
  })

  it('keeps the normal automatic update outside agent settings without double reloading', async () => {
    const { options, reload } = start('/analytics')
    options.onNeedRefresh?.()
    await flushPromises()
    options.onNeedReload?.()
    expect(updateWorker).toHaveBeenCalledTimes(1)
    expect(reload).toHaveBeenCalledTimes(1)
    expect(showToast).not.toHaveBeenCalled()
  })
})

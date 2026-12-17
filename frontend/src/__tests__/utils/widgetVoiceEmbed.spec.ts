import { expect, it, vi } from 'vitest'
import loader from '@/webclient/chattermate.js?raw'

it('keeps a validated embedded voice call visible until it ends', async () => {
  vi.useFakeTimers()
  const host = document.createElement('iframe')
  document.body.append(host)
  const page = host.contentDocument!
  const view = host.contentWindow!
  const viewConfig = view as Window & { chattermateId: string; ChatterMate: { open(): void; close(): void } }
  viewConfig.chattermateId = 'voice-widget-fixture'
  const fetchWidget = vi.fn().mockResolvedValue({
    status: 200, ok: true, text: async () => '<main>Widget fixture</main>',
  })
  try {
    if (page.readyState === 'loading') {
      await new Promise<void>(resolve => page.addEventListener('DOMContentLoaded', () => resolve(), { once: true }))
    }
    new Function('window', 'document', 'navigator', 'fetch', 'localStorage', 'sessionStorage', 'CustomEvent',
      loader)(view, page, view.navigator, fetchWidget, view.localStorage, view.sessionStorage, CustomEvent)
    await vi.advanceTimersByTimeAsync(0)

    const box = page.getElementById('chattermate-container')!
    const frame = box.querySelector('iframe')!
    const postState = (active: boolean, source: MessageEventSource | null) =>
      view.dispatchEvent(new MessageEvent('message', { data: { type: 'WIDGET_VOICE_FULLSCREEN', active }, source }))
    const launcher = page.getElementById('chattermate-button')!
    const activeClass = 'chattermate-voice-active'

    expect(frame.getAttribute('allow')).toBe('microphone; autoplay')
    viewConfig.ChatterMate.open()
    expect(box.classList.contains('active')).toBe(true)
    postState(true, view)
    expect(box.classList.contains(activeClass)).toBe(false)

    // If a host click closes the panel just before the frame sends its voice
    // transition, a validated call reopens the frame instead of talking invisibly.
    viewConfig.ChatterMate.close()
    expect(box.classList.contains('active')).toBe(false)
    postState(true, frame.contentWindow)
    expect(box.classList.contains(activeClass)).toBe(true)
    // Active calls use the surrounding widget's normal bounds at every viewport.
    expect(page.getElementById('chattermate-styles')?.textContent).not.toContain(activeClass)
    expect(box.classList.contains('active')).toBe(true)

    launcher.click()
    page.getElementById('chattermate-mobile-close')!.click()
    page.getElementById('chattermate-backdrop')!.click()
    viewConfig.ChatterMate.close()
    expect(box.classList.contains('active')).toBe(true)

    postState(false, frame.contentWindow)
    expect(box.classList.contains(activeClass)).toBe(false)
    expect(box.classList.contains('active')).toBe(true)
    launcher.click()
    expect(box.classList.contains('active')).toBe(false)
  } finally {
    host.remove()
    vi.clearAllTimers()
    vi.useRealTimers()
  }
})

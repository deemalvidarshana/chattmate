import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import AgentWidgetPreview from '@/components/agent/AgentWidgetPreview.vue'

const origin = 'https://chat.example.com'
const mountPreview = () => mount(AgentWidgetPreview, {
  props: { src: origin + '/api/v1/widgets/widget/data?preview=true' },
  attachTo: document.body,
})
const announce = (source: Window | null, from: string) => {
  window.dispatchEvent(new MessageEvent('message', {
    source, origin: from, data: { type: 'SCALEMIQ_PREVIEW_READY' },
  }))
}

afterEach(() => vi.useRealTimers())

describe('Chat Preview', () => {
  it('keeps a visible loading state until the expected iframe reports mounting', async () => {
    const wrapper = mountPreview()
    const frame = wrapper.get('iframe').element
    expect(wrapper.get('[role=status]').text()).toContain('Loading widget preview')
    announce(frame.contentWindow, 'https://other.example.com')
    announce(window, origin)
    await nextTick()
    expect(wrapper.find('[role=status]').exists()).toBe(true)
    announce(frame.contentWindow, origin)
    await nextTick()
    expect(wrapper.find('[role=status]').exists()).toBe(false)
    expect(wrapper.get('iframe').attributes('aria-hidden')).toBe('false')
    wrapper.unmount()
  })
  it('shows an explicit failure and reloads the frame on Retry', async () => {
    vi.useFakeTimers()
    const wrapper = mountPreview()
    const firstFrame = wrapper.get('iframe').element
    await vi.advanceTimersByTimeAsync(15_000)
    expect(wrapper.get('[role=alert]').text()).toContain("didn't load")
    await wrapper.get('button').trigger('click')
    const secondFrame = wrapper.get('iframe').element
    expect(secondFrame).not.toBe(firstFrame)
    expect(wrapper.get('[role=status]').exists()).toBe(true)
    announce(secondFrame.contentWindow, origin)
    await nextTick()
    expect(wrapper.find('[role=alert]').exists()).toBe(false)
    expect(wrapper.get('iframe').attributes('aria-hidden')).toBe('false')
    wrapper.unmount()
  })
})

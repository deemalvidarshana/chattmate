import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import VoiceCallScreen from '../../webclient/VoiceCallScreen.vue'
import { speechLevel } from '../../webclient/voice-activity'

const props = {
    agentName: 'Scalemiq Support',
    status: 'Calling…',
    connected: false,
    micMuted: false,
    speakerMuted: false,
    audioLevel: 0,
}

afterEach(() => vi.useRealTimers())

describe('outgoing voice call screen', () => {
    it('offers only a cancel button until the call connects', async () => {
        const widget = mount(VoiceCallScreen, { props })
        expect(widget.get('[role="status"]').text()).toBe('Calling…')
        expect(widget.findAll('button').map(button => button.text())).toEqual(['Cancel call'])
        await widget.get('button').trigger('click')
        expect(widget.emitted('end')).toHaveLength(1)
        widget.unmount()
    })

    it('starts the timer on connect and exposes independent mute controls', async () => {
        vi.useFakeTimers()
        const widget = mount(VoiceCallScreen, { props })
        await widget.setProps({ connected: true, status: 'Listening…' })
        await flushPromises()
        await vi.advanceTimersByTimeAsync(24300)
        expect(widget.get('time').text()).toBe('00:24')
        const [speaker, mic, end] = widget.findAll('button')
        expect(end.text()).toBe('End call')
        await speaker.trigger('click')
        await mic.trigger('click')
        expect(widget.emitted('toggle-speaker')).toHaveLength(1)
        expect(widget.emitted('toggle-mic')).toHaveLength(1)
        await widget.setProps({ micMuted: true, speakerMuted: true })
        expect(mic.text()).toBe('Unmute')
        expect(speaker.attributes('aria-pressed')).toBe('true')
        widget.unmount()
        expect(vi.getTimerCount()).toBe(0)
    })

    it('shows idle bars for silence and expands them with audio', async () => {
        const widget = mount(VoiceCallScreen, { props: { ...props, connected: true } })
        const peak = widget.findAll('.voice-scene__wave i')[7]
        expect(peak.attributes('style')).toContain('0.12')
        await widget.setProps({ audioLevel: 1 })
        expect(peak.attributes('style')).toContain('--amplitude: 1')
        expect(speechLevel(new Uint8Array(32).fill(128))).toBe(0)
        expect(speechLevel(new Uint8Array([144, 112, 144, 112]))).toBeGreaterThan(0)
        widget.unmount()
    })
})

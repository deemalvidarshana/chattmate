import { afterEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import VoiceCallScreen from '../../webclient/VoiceCallScreen.vue'
import { createVoiceAudioContext, resumeVoiceAudio, watchVoiceWorkletFailure } from '../../webclient/voice-sound'

afterEach(() => vi.useRealTimers())

describe('voice audio recovery', () => {
    it('calls resume during the click and reports running afterwards', async () => {
        const context: Pick<AudioContext, 'state' | 'resume'> = {
            state: 'suspended',
            resume: vi.fn(async () => { context.state = 'running' }),
        }
        const attempt = resumeVoiceAudio(context)
        expect(context.resume).toHaveBeenCalledTimes(1)
        expect(await attempt).toBe(true)
    })
    it('does not get stuck when resume never resolves and allows retry', async () => {
        vi.useFakeTimers()
        const resume = vi.fn<() => Promise<void>>().mockImplementationOnce(() => new Promise(() => {}))
        const context: Pick<AudioContext, 'state' | 'resume'> = { state: 'suspended', resume }
        const attempt = resumeVoiceAudio(context, 100)
        await vi.advanceTimersByTimeAsync(100)
        expect(await attempt).toBe(false)
        resume.mockImplementationOnce(async () => { context.state = 'running' })
        expect(await resumeVoiceAudio(context)).toBe(true)
    })
    it('supports the prefixed AudioContext when it is the only constructor', () => {
        class LegacyAudioContext {
            state = 'running'
        }
        const browser = { webkitAudioContext: LegacyAudioContext } as unknown as Window
        expect(createVoiceAudioContext(browser)).toBeInstanceOf(LegacyAudioContext)
    })
    it('triggers compatibility fallback once, and unbinds it on teardown', () => {
        const recover = vi.fn()
        const worklet = new EventTarget()
        const detach = watchVoiceWorkletFailure(worklet, recover)
        worklet.dispatchEvent(new Event('processorerror'))
        worklet.dispatchEvent(new Event('processorerror'))
        expect(recover).toHaveBeenCalledTimes(1)
        const workletNext = new EventTarget()
        const detachNext = watchVoiceWorkletFailure(workletNext, recover)
        detach()
        detachNext()
        workletNext.dispatchEvent(new Event('processorerror'))
        expect(recover).toHaveBeenCalledTimes(1)
    })
    it('gives the user a recovery action while keeping call controls available', async () => {
        const wrapper = mount(VoiceCallScreen, { props: {
            agentName: 'Test Agent', connected: true, status: 'Listening…', micMuted: false,
            speakerMuted: false, audioPaused: true, audioLevel: 0,
        } })
        const resume = wrapper.findAll('button').find(button => button.text() === 'Resume audio')
        expect(resume).toBeDefined()
        await resume?.trigger('click')
        expect(wrapper.emitted('resume-audio')).toHaveLength(1)
        expect(wrapper.text()).toContain('End call')
        await wrapper.setProps({ audioPaused: false })
        await flushPromises()
        expect(wrapper.text()).not.toContain('Resume audio')
        wrapper.unmount()
    })
})

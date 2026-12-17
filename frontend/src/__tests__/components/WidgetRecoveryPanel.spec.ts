import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import WidgetRecoveryPanel from '../../webclient/WidgetRecoveryPanel.vue'

describe('widget recovery card', () => {
    it('formats microphone denial and offers two separate actions', async () => {
        const wrapper = mount(WidgetRecoveryPanel, {
            props: { kind: 'mic-blocked', accent: '#ff684e', background: '#ffffff', foreground: '#ffffff' },
        })
        expect(wrapper.get('[role=alert]').text()).toContain('Allow microphone access in your browser')
        const [retry, dismiss] = wrapper.findAll('button')
        expect(retry.text()).toBe('Try again')
        expect(dismiss.text()).toBe('Use chat instead')
        await retry.trigger('click')
        await dismiss.trigger('click')
        expect(wrapper.emitted('retry')).toHaveLength(1)
        expect(wrapper.emitted('use-chat')).toHaveLength(1)
        expect(wrapper.attributes('style')).toContain('--recovery-text: rgb(0, 0, 0)')
        expect(wrapper.attributes('style')).toContain('--recovery-on-accent: rgb(0, 0, 0)')
        wrapper.unmount()
    })

    it('shows Reconnect for disconnection and drops it only during a retry', async () => {
        const wrapper = mount(WidgetRecoveryPanel, {
            props: { kind: 'disconnected', accent: '#46e1d2', background: '#0a2342', foreground: '#222222' },
        })
        expect(wrapper.text()).toContain('Chat disconnected')
        expect(wrapper.get('button').text()).toBe('Reconnect')
        await wrapper.get('button').trigger('click')
        expect(wrapper.emitted('retry')).toHaveLength(1)
        expect(wrapper.attributes('style')).toContain('--recovery-text: rgb(255, 255, 255)')
        await wrapper.setProps({ kind: 'connecting' })
        expect(wrapper.get('[role=status]').text()).toContain('Connecting')
        expect(wrapper.find('button').exists()).toBe(false)
        await wrapper.setProps({ kind: 'disconnected' })
        expect(wrapper.get('button').text()).toBe('Reconnect')
        wrapper.unmount()
    })
})

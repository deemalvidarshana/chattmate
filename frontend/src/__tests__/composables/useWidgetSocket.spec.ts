import { EventEmitter } from 'node:events'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useWidgetSocket } from '@/composables/useWidgetSocket'

const { mockIo } = vi.hoisted(() => ({ mockIo: vi.fn() }))
vi.mock('socket.io-client', () => ({ io: mockIo }))

class MockSocket extends EventEmitter {
    io = new EventEmitter()
    active = true
    connected = false
    disconnect() { this.active = false; this.connected = false; this.emit('disconnect') }
    markConnected() { this.connected = true; this.emit('connect') }
}

let mock: MockSocket
beforeEach(() => {
    mock = new MockSocket()
    mockIo.mockReturnValue(mock)
})
afterEach(() => vi.useRealTimers())

describe('widget connection recovery', () => {
    it('marks terminal socket errors failed without waiting for impossible retries', async () => {
        const client = useWidgetSocket()
        expect(client.connectionStatus.value).toBe('idle')
        const pending = client.connect()
        expect(client.connectionStatus.value).toBe('connecting')
        mock.active = false
        mock.emit('connect_error')
        expect(await pending).toBe(false)
        expect(client.connectionStatus.value).toBe('failed')
        client.cleanup()
    })

    it('signals terminal disconnect and retries only while Auto Reconnect is active', async () => {
        const client = useWidgetSocket()
        const pending = client.connect()
        mock.markConnected()
        expect(await pending).toBe(true)
        mock.connected = false
        mock.emit('disconnect')
        expect(client.connectionStatus.value).toBe('connecting')
        mock.io.emit('reconnect_failed')
        expect(client.connectionStatus.value).toBe('failed')
        mock.markConnected()
        mock.disconnect()
        expect(client.connectionStatus.value).toBe('failed')
        client.cleanup()
    })

    it('does not stay on Connecting forever when the socket never responds', async () => {
        vi.useFakeTimers()
        const client = useWidgetSocket()
        const pending = client.connect()
        await vi.advanceTimersByTimeAsync(20000)
        expect(await pending).toBe(false)
        expect(client.connectionStatus.value).toBe('failed')
        client.cleanup()
    })
})

describe('widget conversation continuity', () => {
    beforeEach(() => localStorage.clear())

    it('stores the server proof for this widget and sends it after refresh', async () => {
        const first = useWidgetSocket()
        first.setWidgetId('widget-one')
        const connected = first.connect()
        mock.markConnected()
        await connected
        mock.emit('session_initialized', { session_id: 'session-one', resume_token: 'proof-one' })
        expect(localStorage.getItem('cm-resume:widget-one')).toBe('proof-one')
        first.cleanup()

        mock = new MockSocket()
        mockIo.mockReturnValue(mock)
        const refreshed = useWidgetSocket()
        refreshed.setWidgetId('widget-one')
        const pending = refreshed.connect()
        expect(mockIo.mock.lastCall?.[1].auth.resume_token).toBe('proof-one')
        mock.markConnected()
        await pending
        refreshed.cleanup()

        mock = new MockSocket()
        mockIo.mockReturnValue(mock)
        const other = useWidgetSocket()
        other.setWidgetId('widget-two')
        const otherPending = other.connect()
        expect(mockIo.mock.lastCall?.[1].auth.resume_token).toBeUndefined()
        mock.markConnected()
        await otherPending
        other.cleanup()
    })

    it('discards the proof only after the matching New Chat acknowledgement', async () => {
        const client = useWidgetSocket()
        client.setWidgetId('widget-one')
        const connected = client.connect()
        mock.markConnected()
        await connected
        mock.emit('session_initialized', { session_id: 'session-one', resume_token: 'proof-one' })
        const send = vi.fn()
        mock.on('end_chat', send)

        const reset = client.endChat()
        expect(send).toHaveBeenCalledWith({ reason: 'CUSTOMER_REQUEST', new_chat: true })
        mock.emit('chat_ended', { session_id: 'different-session' })
        expect(localStorage.getItem('cm-resume:widget-one')).toBe('proof-one')
        mock.emit('chat_ended', { session_id: 'session-one' })
        await reset
        expect(localStorage.getItem('cm-resume:widget-one')).toBeNull()
        client.cleanup()
    })
})

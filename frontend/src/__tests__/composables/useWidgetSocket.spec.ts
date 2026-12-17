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

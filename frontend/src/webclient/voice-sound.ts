export function createVoiceAudioContext(browser: Window) {
    const { AudioContext, webkitAudioContext } = browser as Window & {
        AudioContext?: typeof globalThis.AudioContext
        webkitAudioContext?: typeof globalThis.AudioContext
    }
    const Context = AudioContext || webkitAudioContext
    if (!Context) throw new Error('Web Audio is unavailable')
    return new Context({ latencyHint: 'interactive' })
}

/** Call resume synchronously within the user gesture. Some browsers leave its
 * promise pending while playback is blocked; signaling must not hang forever. */
export async function resumeVoiceAudio(
    context: Pick<AudioContext, 'state' | 'resume'>, timeoutMs = 1250,
): Promise<boolean> {
    if (context.state === 'running') return true
    if (context.state === 'closed') return false
    let timer: ReturnType<typeof setTimeout> | undefined
    try {
        await Promise.race([
            context.resume(),
            new Promise<void>((resolve) => { timer = setTimeout(resolve, timeoutMs) }),
        ])
    } catch (_) {
        // Keep the call UI available; a fresh user gesture can retry.
    } finally {
        clearTimeout(timer)
    }
    return (context.state as string) === 'running'
}

export function watchVoiceWorkletFailure(node: EventTarget, recover: () => void): () => void {
    node.addEventListener('processorerror', recover, { once: true })
    return () => node.removeEventListener('processorerror', recover)
}

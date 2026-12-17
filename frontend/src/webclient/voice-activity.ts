/** A passive audio tap: visual telemetry only, never records or transmits audio. */
export function speechLevel(samples: Uint8Array): number {
    let sum = 0
    for (const sample of samples) sum += ((sample - 128) / 128) ** 2
    return Math.min(1, Math.max(0, (Math.sqrt(sum / (samples.length || 1)) - 0.022) * 5))
}

export function createVoiceActivityMeter(
    context: AudioContext,
    mic: AudioNode,
    playback: AudioNode,
    getInputs: () => { mic: boolean; playback: boolean },
    onLevel: (level: number) => void,
) {
    const micTap = context.createAnalyser()
    const playbackTap = context.createAnalyser()
    micTap.fftSize = playbackTap.fftSize = 512
    const input = new Uint8Array(micTap.fftSize)
    const output = new Uint8Array(playbackTap.fftSize)
    mic.connect(micTap)
    playback.connect(playbackTap)
    let frame = 0
    let level = 0
    let lastSample = 0
    const step = (time: number) => {
        if (time - lastSample >= 32) {
            lastSample = time
            const inputs = getInputs()
            if (inputs.mic) micTap.getByteTimeDomainData(input)
            if (inputs.playback) playbackTap.getByteTimeDomainData(output)
            const next = Math.max(inputs.mic ? speechLevel(input) : 0, inputs.playback ? speechLevel(output) : 0)
            const smoothed = next > level ? next : level * 0.65 + next * 0.35
            level = smoothed > .025 ? smoothed : 0
            onLevel(level)
        }
        frame = requestAnimationFrame(step)
    }
    frame = requestAnimationFrame(step)

    return {
        stop() {
            cancelAnimationFrame(frame)
            mic.disconnect(micTap)
            playback.disconnect(playbackTap)
            onLevel(0)
        },
    }
}

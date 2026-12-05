import { describe, it, expect } from 'vitest'
import vm from 'node:vm'
import processorSource from '../../webclient/voice-audio-processor.js?raw'

function create(rate = 48000) {
  let Processor: any
  class Base {
    port = { onmessage: null as any, postMessage: (...args: any[]) => sent.push(args[0]) }
  }
  const sent: any[] = []
  vm.runInNewContext(processorSource, {
    AudioWorkletProcessor: Base, sampleRate: rate, Float32Array, Math,
    registerProcessor: (_: string, value: any) => { Processor = value },
  })
  const instance = new Processor()
  return {
    instance, sent,
    message: (data: any) => instance.port.onmessage({ data }),
    render: (blocks: number) => {
      const result: number[] = []
      for (let i = 0; i < blocks; i++) {
        const output = new Float32Array(128)
        instance.process([], [[output]])
        result.push(...output)
      }
      return result
    },
  }
}

describe('continuous voice audio processor', () => {
  it.each([44100, 48000])('preserves the waveform across arbitrary packet boundaries at %i Hz', (rate) => {
    const signal = Float32Array.from({ length: 12000 }, (_, i) => 0.5 * Math.sin(2 * Math.PI * 440 * i / 24000))
    const whole = create(rate)
    whole.message({ type: 'audio', samples: signal })
    const split = create(rate)
    for (let i = 0; i < signal.length; i += 317) {
      split.message({ type: 'audio', samples: signal.slice(i, i + 317) })
    }
    const expected = whole.render(160)
    const actual = split.render(160)
    expect(actual).toEqual(expected)
    expect(Math.max(...actual.map(Math.abs))).toBeLessThanOrEqual(0.5)
    // No packet-edge dips, inserted silence or high-frequency discontinuities.
    expect(Math.max(...actual.slice(1).map((x, i) => Math.abs(x - actual[i])))).toBeLessThan(0.04)
  })

  it('buffers jitter, flushes a short final response, and clears interrupted audio', () => {
    const audio = create()
    audio.message({ type: 'audio', samples: new Float32Array(800).fill(0.4) })
    expect(audio.render(2).every(x => x === 0)).toBe(true)
    audio.message({ type: 'flush' })
    expect(audio.render(2).some(x => x > 0)).toBe(true)
    audio.message({ type: 'clear' })
    const tail = audio.render(3)
    expect(audio.instance.count).toBe(0)
    expect(Math.abs(tail[tail.length - 1])).toBeLessThan(0.00001)
  })

  it('keeps playing continuously when a later packet arrives during rendering', () => {
    const signal = Float32Array.from({ length: 12000 }, (_, i) => 0.3 * Math.sin(i / 10))
    const reference = create(44100)
    reference.message({ type: 'audio', samples: signal })
    const streamed = create(44100)
    streamed.message({ type: 'audio', samples: signal.slice(0, 5000) })
    expect(streamed.render(20)).toEqual(reference.render(20))
    streamed.message({ type: 'audio', samples: signal.slice(5000) })
    expect(streamed.render(100)).toEqual(reference.render(100))
  })

  it('respects the answer tone hold and captures microphone audio only after answer', () => {
    const audio = create()
    audio.message({ type: 'audio', samples: new Float32Array(4000).fill(0.25) })
    audio.message({ type: 'hold', seconds: 0.44 })
    expect(audio.render(100).every(x => x === 0)).toBe(true)
    audio.message({ type: 'capture', enabled: true })
    for (let i = 0; i < 16; i++) audio.instance.process([[new Float32Array(128).fill(0.1)]], [[new Float32Array(128)]])
    expect(audio.sent).toHaveLength(1)
    expect(audio.sent[0].samples.length).toBe(2048)
    expect(audio.sent[0].samples[0]).toBeCloseTo(0.1)
  })
})

// Runs on the audio rendering thread, independently of page/layout work.
class VoiceAudioProcessor extends AudioWorkletProcessor {
  constructor() {
    super()
    this.buffer = new Float32Array(24000 * 30)
    this.read = 0
    this.count = 0
    this.phase = 0
    this.playing = false
    this.flushed = false
    this.hold = 0
    this.last = 0
    this.fade = 0
    this.capture = false
    this.input = new Float32Array(2048)
    this.inputLength = 0
    this.port.onmessage = ({ data }) => {
      if (data.type === 'audio') {
        for (const sample of data.samples) {
          if (this.count === this.buffer.length) break
          this.buffer[(this.read + this.count) % this.buffer.length] = sample
          this.count++
        }
      } else if (data.type === 'clear') {
        this.read = this.count = this.phase = 0
        this.playing = this.flushed = false
        this.fade = 0
      } else if (data.type === 'flush') {
        this.flushed = true
      } else if (data.type === 'hold') {
        this.hold = Math.round(data.seconds * sampleRate)
      } else if (data.type === 'capture') {
        this.capture = data.enabled
        this.inputLength = 0
      }
    }
  }

  process(inputs, outputs) {
    const incoming = inputs[0]?.[0]
    if (this.capture && incoming) {
      for (const sample of incoming) {
        this.input[this.inputLength++] = sample
        if (this.inputLength === this.input.length) {
          this.port.postMessage({ type: 'microphone', samples: this.input }, [this.input.buffer])
          this.input = new Float32Array(2048)
          this.inputLength = 0
        }
      }
    }
    const output = outputs[0][0]
    const step = 24000 / sampleRate
    for (let i = 0; i < output.length; i++) {
      if (this.hold > 0) { this.hold--; continue }
      if (!this.playing && (this.count >= 2880 || (this.flushed && this.count > 0))) {
        this.playing = true
        this.fade = 0
      }
      if (!this.playing || this.count === 0) {
        this.playing = false
        this.last *= 0.9
        output[i] = this.last
        continue
      }
      const a = this.buffer[this.read]
      const b = this.count > 1 ? this.buffer[(this.read + 1) % this.buffer.length] : a
      const value = a + (b - a) * this.phase
      this.fade = Math.min(1, this.fade + 1 / 64)
      output[i] = this.last = value * this.fade
      this.phase += step
      const consumed = Math.min(this.count, Math.floor(this.phase))
      this.read = (this.read + consumed) % this.buffer.length
      this.count -= consumed
      this.phase -= consumed
      if (this.count === 0) {
        this.phase = 0
        this.playing = this.flushed = false
      }
    }
    return true
  }
}
registerProcessor('growmiq-voice-audio', VoiceAudioProcessor)

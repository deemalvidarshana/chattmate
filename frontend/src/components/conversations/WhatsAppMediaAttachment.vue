<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = workerUrl

const props = defineProps<{
  filename: string
  contentType: string
  fileSize: number
  previewUrl: string
  downloadUrl: string
  expanded?: boolean
}>()
const emit = defineEmits<{ (event: 'open'): void }>()

const isPdf = computed(() => props.contentType === 'application/pdf')
const isImage = computed(() => props.contentType.startsWith('image/'))
const isAudio = computed(() => props.contentType.startsWith('audio/'))
const canvas = ref<HTMLCanvasElement | null>(null)
const pageCount = ref<number | null>(null)
const audio = ref<HTMLAudioElement | null>(null)
const playing = ref(false)
const currentTime = ref(0)
const duration = ref(0)
let generation = 0

const progress = computed(() => duration.value > 0 ? currentTime.value / duration.value : 0)
const bars = Array.from({ length: 38 }, (_, index) => 7 + ((index * 17 + index * index * 7) % 24))

function sizeLabel(bytes: number) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function timeLabel(seconds: number) {
  if (!Number.isFinite(seconds)) return '0:00'
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

async function loadPdfThumbnail() {
  if (!isPdf.value || !props.previewUrl) return
  const current = ++generation
  pageCount.value = null
  try {
    const response = await fetch(props.previewUrl)
    if (!response.ok) return
    const bytes = new Uint8Array(await response.arrayBuffer())
    if (current !== generation) return
    const task = getDocument({ data: bytes, isEvalSupported: false })
    const pdf = await task.promise
    try {
      if (current !== generation) return
      pageCount.value = pdf.numPages
      const page = await pdf.getPage(1)
      const target = canvas.value
      const context = target?.getContext('2d')
      if (!target || !context || current !== generation) return
      const viewport = page.getViewport({ scale: 0.7 })
      target.width = Math.ceil(viewport.width)
      target.height = Math.ceil(viewport.height)
      await page.render({ canvas: target, canvasContext: context, viewport }).promise
    } finally {
      await pdf.destroy()
    }
  } catch {
    // The filename and View action still work if the thumbnail cannot render.
  }
}

watch(() => [props.previewUrl, props.contentType], () => void loadPdfThumbnail(), { immediate: true })
onBeforeUnmount(() => { ++generation })

async function toggleAudio() {
  if (!audio.value) return
  if (audio.value.paused) {
    try { await audio.value.play() } catch { playing.value = false }
  } else {
    audio.value.pause()
  }
}

function seekAudio(event: Event) {
  if (!audio.value || !duration.value) return
  audio.value.currentTime = Number((event.target as HTMLInputElement).value) * duration.value / 1000
}
</script>

<template>
  <div v-if="isPdf" class="wa-media wa-document">
    <button type="button" class="wa-document-preview" :aria-label="`View ${filename}`" @click="emit('open')">
      <canvas ref="canvas" />
      <span class="wa-document-preview-shade" aria-hidden="true" />
      <span class="wa-document-zoom" aria-hidden="true">⤢</span>
    </button>
    <div class="wa-document-details">
      <span class="wa-pdf-icon" aria-hidden="true">PDF</span>
      <div class="wa-document-text">
        <strong :title="filename">{{ filename }}</strong>
        <small>{{ pageCount ? `${pageCount} ${pageCount === 1 ? 'page' : 'pages'} · ` : '' }}PDF · {{ sizeLabel(fileSize) }}</small>
      </div>
    </div>
    <div class="wa-document-actions">
      <button type="button" @click="emit('open')">View</button>
      <a :href="downloadUrl" :download="filename">Save as…</a>
    </div>
  </div>

  <button v-else-if="isImage" type="button" class="wa-media wa-image"
    :aria-label="`Enlarge ${filename}`" @click="emit('open')">
    <img :src="previewUrl" :alt="filename" loading="lazy" />
    <span class="wa-image-zoom" aria-hidden="true">⤢</span>
  </button>

  <div v-else-if="isAudio" class="wa-media wa-voice" :class="{ expanded }">
    <audio ref="audio" :src="previewUrl" preload="metadata"
      @loadedmetadata="duration = audio?.duration || 0"
      @timeupdate="currentTime = audio?.currentTime || 0"
      @play="playing = true" @pause="playing = false" @ended="playing = false" />
    <button type="button" class="wa-voice-play" :aria-label="playing ? 'Pause voice message' : 'Play voice message'"
      @click="toggleAudio">{{ playing ? 'Ⅱ' : '▶' }}</button>
    <div class="wa-voice-track">
      <div class="wa-waveform" aria-hidden="true">
        <i v-for="(height, index) in bars" :key="index"
          :class="{ active: index / bars.length <= progress }" :style="{ height: `${height}px` }" />
      </div>
      <input type="range" min="0" max="1000" :value="Math.round(progress * 1000)"
        aria-label="Seek voice message" @input="seekAudio" />
      <div class="wa-voice-meta"><span>{{ timeLabel(currentTime) }}</span><span>{{ timeLabel(duration) }}</span></div>
    </div>
    <button v-if="!expanded" type="button" class="wa-voice-expand" :aria-label="`Expand ${filename}`" @click="emit('open')">⤢</button>
  </div>
</template>

<style scoped>
.wa-media { width: min(340px, 100%); overflow: hidden; border-radius: 12px; border: 1px solid color-mix(in srgb, var(--accent-solid) 62%, var(--border-color)); background: var(--bg2); color: var(--text); font: inherit; }
.wa-document-preview { position: relative; width: 100%; height: 118px; display: flex; justify-content: center; overflow: hidden; background: linear-gradient(155deg, #0d1836, #1b2444); border: 0; padding: 0; cursor: zoom-in; }
.wa-document-preview canvas { height: auto; max-width: 90%; align-self: flex-start; box-shadow: 0 2px 15px #0008; }
.wa-document-preview-shade { position: absolute; inset: 65% 0 0; background: linear-gradient(transparent, #0d183699); pointer-events: none; }
.wa-document-zoom, .wa-image-zoom { position: absolute; right: 10px; top: 9px; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 7px; background: #0009; color: white; font-size: 20px; opacity: 0; transition: opacity .15s; }
.wa-document-preview:hover .wa-document-zoom, .wa-image:hover .wa-image-zoom, .wa-document-preview:focus-visible .wa-document-zoom, .wa-image:focus-visible .wa-image-zoom { opacity: 1; }
.wa-document-details { display: flex; align-items: center; gap: 10px; min-height: 66px; padding: 10px 13px; }
.wa-pdf-icon { flex: 0 0 auto; display: grid; place-items: end center; width: 30px; height: 36px; padding-bottom: 4px; background: #d81445; color: white; font-size: 10px; font-weight: 800; border-radius: 3px; }
.wa-document-text { min-width: 0; display: flex; flex-direction: column; gap: 3px; }
.wa-document-text strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 13px; line-height: 1.3; }
.wa-document-text small { color: var(--muted); font-size: 11px; }
.wa-document-actions { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--border-color); }
.wa-document-actions button, .wa-document-actions a { display: grid; place-items: center; min-height: 39px; border: 0; background: color-mix(in srgb, var(--accent-solid) 15%, var(--bg2)); color: var(--primary-color); font: inherit; font-size: 12px; font-weight: 700; text-decoration: none; cursor: pointer; }
.wa-document-actions button { border-right: 1px solid var(--border-color); }
.wa-document-actions button:hover, .wa-document-actions a:hover { background: color-mix(in srgb, var(--accent-solid) 26%, var(--bg2)); }
.wa-image { position: relative; display: block; padding: 0; cursor: zoom-in; }
.wa-image img { display: block; width: 100%; max-height: 380px; object-fit: contain; background: #101722; }
.wa-voice { display: flex; align-items: center; gap: 9px; min-height: 76px; padding: 11px 12px; }
.wa-voice.expanded { width: min(520px, calc(100% - 36px)); min-height: 100px; margin: auto; }
.wa-voice-play { flex: 0 0 auto; border: 0; width: 35px; height: 35px; border-radius: 50%; background: var(--accent-solid); color: var(--on-accent-solid); font-size: 14px; cursor: pointer; }
.wa-voice-track { min-width: 0; flex: 1; position: relative; }
.wa-waveform { display: flex; align-items: center; height: 32px; gap: 2px; overflow: hidden; }
.wa-waveform i { flex: 1 0 2px; max-width: 3px; border-radius: 3px; background: var(--muted); opacity: .55; }
.wa-waveform i.active { background: var(--accent-solid); opacity: 1; }
.wa-voice-track input { position: absolute; inset: 0 0 14px; width: 100%; margin: 0; opacity: 0; cursor: pointer; }
.wa-voice-meta { display: flex; justify-content: space-between; color: var(--muted); font-size: 10px; line-height: 1.3; }
.wa-voice-expand { flex: 0 0 auto; width: 26px; height: 26px; border: 0; border-radius: 6px; background: transparent; color: var(--primary-color); font-size: 20px; cursor: pointer; }
</style>

<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { getDocument, GlobalWorkerOptions, type PDFDocumentProxy } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'

GlobalWorkerOptions.workerSrc = workerUrl

const props = defineProps<{ url: string }>()
const canvas = ref<HTMLCanvasElement | null>(null)
const pageNumber = ref(1)
const pageCount = ref(0)
const loading = ref(true)
const error = ref('')
const nativePreviewUrl = ref('')
let document: PDFDocumentProxy | null = null
let loadingTask: ReturnType<typeof getDocument> | null = null
let renderTask: ReturnType<Awaited<ReturnType<PDFDocumentProxy['getPage']>>['render']> | null = null
let pdfBytes: Uint8Array | null = null
let generation = 0

function clearNativePreview() {
  if (nativePreviewUrl.value) URL.revokeObjectURL(nativePreviewUrl.value)
  nativePreviewUrl.value = ''
}

function showNativePreview() {
  if (!pdfBytes) {
    error.value = 'Could not preview this PDF. Use Download to open it.'
  } else {
    // Chrome's built-in PDF viewer is a useful fallback when PDF.js cannot
    // start its worker or render a PDF that the browser can otherwise open.
    clearNativePreview()
    nativePreviewUrl.value = URL.createObjectURL(new Blob([pdfBytes], { type: 'application/pdf' }))
  }
  loading.value = false
}

async function renderPage() {
  if (!document || !canvas.value) return
  renderTask?.cancel()
  const current = ++generation
  loading.value = true
  try {
    const page = await document.getPage(pageNumber.value)
    if (current !== generation || !canvas.value) return
    const base = page.getViewport({ scale: 1 })
    const scale = Math.min(2, Math.max(0.5, (canvas.value.parentElement?.clientWidth || 800) / base.width))
    const viewport = page.getViewport({ scale })
    const context = canvas.value.getContext('2d')
    if (!context) throw new Error('Canvas is unavailable')
    canvas.value.width = Math.floor(viewport.width)
    canvas.value.height = Math.floor(viewport.height)
    renderTask = page.render({ canvas: canvas.value, canvasContext: context, viewport })
    await renderTask.promise
    if (current === generation) loading.value = false
  } catch (cause) {
    if (current === generation && !(cause instanceof Error && cause.name === 'RenderingCancelledException')) {
      showNativePreview()
    }
  }
}

async function loadDocument() {
  ++generation
  await loadingTask?.destroy()
  document = null
  pdfBytes = null
  clearNativePreview()
  pageNumber.value = 1
  pageCount.value = 0
  loading.value = true
  error.value = ''
  const current = generation
  try {
    const response = await fetch(props.url)
    if (!response.ok) throw new Error(`PDF request failed: ${response.status}`)
    const bytes = new Uint8Array(await response.arrayBuffer())
    if (current !== generation) return
    if (new TextDecoder().decode(bytes.subarray(0, 5)) !== '%PDF-') {
      throw new Error('The file is not a PDF')
    }
    pdfBytes = bytes
    loadingTask = getDocument({ data: bytes.slice(), isEvalSupported: false })
    const loaded = await loadingTask.promise
    if (current !== generation) return
    document = loaded
    pageCount.value = loaded.numPages
    await nextTick()
    await renderPage()
  } catch {
    if (current === generation) {
      showNativePreview()
    }
  }
}

function changePage(delta: number) {
  const next = pageNumber.value + delta
  if (next < 1 || next > pageCount.value) return
  pageNumber.value = next
  void renderPage()
}

watch(() => props.url, () => void loadDocument(), { immediate: true })
onBeforeUnmount(() => {
  ++generation
  renderTask?.cancel()
  void loadingTask?.destroy()
  clearNativePreview()
})
</script>

<template>
  <div class="pdf-preview">
    <div v-if="pageCount > 1 && !nativePreviewUrl" class="pdf-controls">
      <button type="button" :disabled="pageNumber === 1" @click="changePage(-1)">Previous</button>
      <span>Page {{ pageNumber }} of {{ pageCount }}</span>
      <button type="button" :disabled="pageNumber === pageCount" @click="changePage(1)">Next</button>
    </div>
    <div class="pdf-page">
      <p v-if="loading && !error">Loading PDF…</p>
      <p v-if="error" role="alert">{{ error }}</p>
      <iframe v-if="nativePreviewUrl" :src="nativePreviewUrl" title="PDF preview" class="pdf-native" />
      <canvas ref="canvas" :style="{ visibility: loading || error || nativePreviewUrl ? 'hidden' : 'visible' }" />
    </div>
  </div>
</template>

<style scoped>
.pdf-preview { flex: 1; min-height: 0; display: flex; flex-direction: column; background: #444; }
.pdf-controls { display: flex; justify-content: center; align-items: center; gap: 16px; padding: 8px; color: #fff; }
.pdf-controls button { border: 0; border-radius: 5px; padding: 5px 10px; cursor: pointer; }
.pdf-controls button:disabled { opacity: .45; cursor: default; }
.pdf-page { flex: 1; min-height: 0; overflow: auto; text-align: center; color: #fff; padding: 16px; }
.pdf-page canvas { display: block; max-width: 100%; height: auto; margin: 0 auto; box-shadow: 0 2px 12px #222; }
.pdf-native { width: 100%; height: 100%; min-height: 60vh; border: 0; }
</style>

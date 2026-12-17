<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps<{ src: string }>()
const frame = ref<HTMLIFrameElement | null>(null)
const phase = ref<'loading' | 'ready' | 'failed'>('loading')
const attempt = ref(0)
let timeout: number | undefined

function start() {
  window.clearTimeout(timeout)
  phase.value = 'loading'
  timeout = window.setTimeout(() => { phase.value = 'failed' }, 15_000)
}

function retry() {
  start()
  attempt.value += 1
}

function onMessage(event: MessageEvent) {
  if (!frame.value?.contentWindow || event.source !== frame.value.contentWindow) return
  if (event.origin !== new URL(props.src, window.location.href).origin) return
  if (event.data?.type !== 'SCALEMIQ_PREVIEW_READY') return
  window.clearTimeout(timeout)
  phase.value = 'ready'
}

onMounted(() => {
  window.addEventListener('message', onMessage)
  start()
})
onBeforeUnmount(() => {
  window.clearTimeout(timeout)
  window.removeEventListener('message', onMessage)
})
watch(() => props.src, start)
</script>

<template>
  <section class="preview-frame" :aria-busy="phase === 'loading'">
    <iframe
      ref="frame"
      :key="attempt"
      :src="src"
      title="Widget Preview"
      allow="clipboard-write; microphone; autoplay"
      :class="{ pending: phase !== 'ready' }"
      :aria-hidden="phase !== 'ready'"
    />
    <div v-if="phase === 'loading'" class="preview-state" role="status">
      Loading widget preview…
    </div>
    <div v-else-if="phase === 'failed'" class="preview-state">
      <p role="alert">The widget preview didn't load.</p>
      <button type="button" @click="retry">Retry preview</button>
    </div>
  </section>
</template>

<style scoped>
.preview-frame {
  position: relative;
  width: 100%;
  max-width: 384px;
  height: 560px;
  border-radius: var(--radius-lg);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  overflow: hidden;
}
iframe { width: 100%; height: 100%; border: 0; display: block; }
.pending { visibility: hidden; }
.preview-state {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 12px;
  padding: 24px;
  text-align: center;
  color: var(--text-muted);
  background: var(--background-alt);
}
.preview-state button {
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  color: var(--text-color);
  background: var(--background);
  padding: 8px 16px;
  cursor: pointer;
}
</style>

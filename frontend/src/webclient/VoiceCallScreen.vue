<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps<{
    agentName: string
    avatarUrl?: string
    status: string
    connected: boolean
    micMuted: boolean
    speakerMuted: boolean
    audioLevel: number
    audioPaused?: boolean
}>()
const emit = defineEmits<{
    end: []
    'toggle-mic': []
    'toggle-speaker': []
    'resume-audio': []
}>()

const exit = ref<HTMLButtonElement | null>(null)
const seconds = ref(0)
let timer: ReturnType<typeof setInterval> | undefined
const duration = computed(() =>
    [Math.floor(seconds.value / 60), seconds.value % 60].map(n => String(n).padStart(2, '0')).join(':'))
watch(() => props.connected, (connected) => {
    clearInterval(timer)
    if (!connected) return
    seconds.value = 0
    const started = Date.now()
    timer = setInterval(() => { seconds.value = Math.floor((Date.now() - started) / 1000) }, 250)
}, { immediate: true })
onMounted(() => nextTick(() => exit.value?.focus({ preventScroll: true })))
onUnmounted(() => clearInterval(timer))
const bars = [0.18, 0.27, 0.43, 0.71, 0.39, 0.64, 0.84, 1, 0.55, 0.76, 0.58, 0.41, 0.55, 0.28, 0.17]
</script>

<template>
    <section class="voice-scene" aria-label="Voice call">
        <div class="voice-scene__header">
            <span class="voice-scene__presence"></span> Voice call
        </div>
        <div class="voice-scene__body">
            <div class="voice-scene__avatar" :class="{ 'is-dialing': !connected }">
                <img v-if="avatarUrl" :src="avatarUrl" alt="" />
                <span v-else aria-hidden="true">{{ (agentName || 'AI').slice(0, 2).toUpperCase() }}</span>
            </div>
            <h2>{{ agentName || 'AI Agent' }}</h2>
            <p class="voice-scene__status" role="status">{{ status }}</p>
            <time v-if="connected" :datetime="'PT' + seconds + 'S'">{{ duration }}</time>
            <div v-if="connected" class="voice-scene__wave" aria-hidden="true">
                <i v-for="(weight, index) in bars" :key="index"
                    :style="{ '--amplitude': 0.12 + Math.min(1, Math.max(0, audioLevel)) * weight * .88 }" />
            </div>
            <div v-if="audioPaused" class="voice-scene__recovery">
                <p role="status">Call audio is paused by the browser.</p>
                <button type="button" @click="emit('resume-audio')">Resume audio</button>
            </div>
            <div class="voice-scene__controls">
                <button v-if="connected" type="button" :aria-pressed="speakerMuted" @click="emit('toggle-speaker')">
                    <span class="voice-scene__icon">
                        <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
                            <path d="M11 4.5 5.5 9H3v6h2.5l5.5 4.5z" />
                            <path v-if="speakerMuted" d="m16 10 5 5m0-5-5 5" />
                            <path v-else d="M15 8a5.6 5.6 0 0 1 0 8m3-10a8.5 8.5 0 0 1 0 12" />
                        </svg>
                    </span><span>{{ speakerMuted ? 'Sound off' : 'Speaker' }}</span>
                </button>
                <button v-if="connected" type="button" :aria-pressed="micMuted" @click="emit('toggle-mic')">
                    <span class="voice-scene__icon">
                        <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
                            <rect x="9" y="3" width="6" height="12" rx="3" />
                            <path d="M5 11v1a7 7 0 0 0 14 0v-1m-7 8v3m-3 0h6" />
                            <path v-if="micMuted" d="M3 3l18 18" />
                        </svg>
                    </span><span>{{ micMuted ? 'Unmute' : 'Mute' }}</span>
                </button>
                <button ref="exit" type="button" class="voice-scene__end" @click="emit('end')">
                    <span class="voice-scene__icon">
                        <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
                            <path d="M3 16v-2a4 4 0 0 1 2.4-3.6 16 16 0 0 1 13.2 0A4 4 0 0 1 21 14v2h-5v-3a12 12 0 0 0-8 0v3z" />
                        </svg>
                    </span><span>{{ connected ? 'End call' : 'Cancel call' }}</span>
                </button>
            </div>
        </div>
        <div class="voice-scene__footer">Powered by <strong>Scalemiq mini</strong></div>
    </section>
</template>

<style scoped>
.voice-scene {
    z-index: 12; position: absolute; inset: 0; display: flex; flex-direction: column;
    padding: max(16px, env(safe-area-inset-top)) max(18px, env(safe-area-inset-right))
        max(12px, env(safe-area-inset-bottom)) max(18px, env(safe-area-inset-left));
    color: var(--cm-text, #eef5ff); background: var(--cm-card, #091a38);
    box-sizing: border-box; overflow: auto; overscroll-behavior: contain;
}
.voice-scene__header { display: flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 650; }
.voice-scene__presence { width: 7px; height: 7px; border-radius: 50%; background: var(--cm-accent, #47dbc9); }
.voice-scene__body {
    min-height: min-content; flex: 1 0 auto; display: flex; align-items: center;
    justify-content: center; flex-direction: column; gap: 9px; padding: 18px 0;
}
.voice-scene__avatar {
    width: clamp(67px, 14vh, 113px); aspect-ratio: 1; display: grid; place-items: center;
    position: relative; isolation: isolate; margin: 10px 0 8px; border-radius: 50%;
    background: var(--cm-agent-bg, #1a3152); font-size: 28px; font-weight: 700;
}
.voice-scene__avatar::before, .voice-scene__avatar::after {
    content: ''; position: absolute; inset: -7px; border: 1px solid var(--cm-accent, #47dbc9);
    border-radius: inherit; opacity: .25; z-index: -1;
}
.voice-scene__avatar::after { inset: -15px; opacity: .13; }
.voice-scene__avatar.is-dialing::after { animation: call-ring 1.7s ease-out infinite; }
@keyframes call-ring { 0% { transform: scale(.86); opacity: .45; } 100% { transform: scale(1.18); opacity: 0; } }
.voice-scene__avatar img { width: 100%; height: 100%; border-radius: inherit; object-fit: cover; }
.voice-scene h2 { margin: 0; text-align: center; font-size: clamp(20px, 4.6vw, 31px); line-height: 1.2; font-weight: 750; color: inherit; }
.voice-scene__status, .voice-scene__footer { margin: 0; color: var(--cm-muted, #adc3e6); text-align: center; font-size: 13px; }
.voice-scene time { font-size: 14px; font-variant-numeric: tabular-nums; }
.voice-scene__wave { display: flex; gap: 3px; align-items: center; min-height: 40px; }
.voice-scene__wave i {
    width: 3px; height: 35px; border-radius: 99px; background: var(--cm-accent, #47dbc9);
    transform: scaleY(var(--amplitude, .12)); transition: transform .10s linear;
}
.voice-scene__recovery { display: grid; justify-items: center; gap: 2px; text-align: center; font-size: 13px; }
.voice-scene__recovery p { margin: 0; }
.voice-scene__recovery button {
    border: 1px solid var(--cm-border, #456284); border-radius: 14px; background: var(--cm-accent, #47dbc9);
    color: var(--cm-on-accent, #071424); min-height: 44px; padding: 0 15px; font: inherit;
    font-weight: 650; cursor: pointer;
}
.voice-scene__controls { margin-top: 6px; display: flex; justify-content: center; align-items: flex-start; gap: clamp(9px, 3vw, 22px); }
.voice-scene__controls button {
    display: flex; align-items: center; flex-direction: column; gap: 5px; min-width: 58px; padding: 0 2px;
    color: inherit; background: transparent; border: none; cursor: pointer; font-family: inherit;
    font-size: 12px; font-weight: 650;
}
.voice-scene__icon {
    display: grid; place-items: center; width: clamp(44px, 8vh, 56px); aspect-ratio: 1;
    border-radius: 50%; background: var(--cm-agent-bg, #1a3152); border: 1px solid var(--cm-border, #456284);
}
.voice-scene__controls button:hover .voice-scene__icon { filter: brightness(1.15); }
.voice-scene__controls button[aria-pressed="true"] .voice-scene__icon {
    background: var(--cm-accent, #47dbc9); color: var(--cm-on-accent, #071424);
}
.voice-scene__controls button:focus-visible { outline: 2px solid var(--cm-accent, #47dbc9); outline-offset: 5px; border-radius: 14px; }
.voice-scene__end .voice-scene__icon { background: #d62647; color: white; border-color: transparent; }
@media (prefers-reduced-motion: reduce) {
    .voice-scene__avatar.is-dialing::after { animation: none; }
    .voice-scene__wave i { transform: scaleY(.12); transition: none; }
}
</style>

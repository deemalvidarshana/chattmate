<script setup lang="ts">
import { computed, nextTick, onMounted, ref } from 'vue'

export type WidgetRecoveryKind = 'mic-blocked' | 'call-unavailable' | 'disconnected' | 'connecting'

const props = defineProps<{
    kind: WidgetRecoveryKind
    accent?: string
    background?: string
    foreground?: string
    detail?: string
    focusHeading?: boolean
}>()
const emit = defineEmits<{ retry: []; 'use-chat': [] }>()
const heading = ref<HTMLElement | null>(null)

const title = computed(() => ({
    'mic-blocked': 'Microphone access blocked',
    'call-unavailable': 'Voice call unavailable',
    disconnected: 'Chat disconnected',
    connecting: 'Connecting…',
}[props.kind]))

const description = computed(() => ({
    'mic-blocked': 'Allow microphone access in your browser, then try again.',
    'call-unavailable': props.detail || 'Try the call again or continue by chat.',
    disconnected: 'Reconnect to continue.',
    connecting: 'Trying to connect to chat.',
}[props.kind]))
const callError = computed(() => props.kind === 'mic-blocked' || props.kind === 'call-unavailable')

type Rgb = [number, number, number]
function rgb(hex: string | undefined, fallback: Rgb): Rgb {
    if (!hex || !/^#[0-9a-f]{6}$/i.test(hex)) return fallback
    return [1, 3, 5].map(start => Number.parseInt(hex.slice(start, start + 2), 16)) as Rgb
}
function mix(base: Rgb, tint: Rgb, weight: number): Rgb {
    return base.map((channel, index) => Math.round(channel + (tint[index] - channel) * weight)) as Rgb
}
function contrast(a: Rgb, b: Rgb) {
    const luminance = (color: Rgb) => color.reduce((value, channel, index) => {
        const level = channel / 255
        const linear = level <= .04045 ? level / 12.92 : ((level + .055) / 1.055) ** 2.4
        return value + linear * [0.2126, 0.7152, 0.0722][index]
    }, 0)
    const l1 = luminance(a)
    const l2 = luminance(b)
    return (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05)
}
const black: Rgb = [0, 0, 0]
const white: Rgb = [255, 255, 255]
const legible = (base: Rgb, preferred = black) => contrast(base, preferred) >= 4.5
    ? preferred
    : (contrast(base, white) > contrast(base, black) ? white : black)
const cssRgb = (value: Rgb) => `rgb(${value.join(', ')})`
const colors = computed(() => {
    const bg = rgb(props.background, [12, 31, 53])
    const accent = rgb(props.accent, [71, 219, 201])
    const panel = mix(bg, accent, .07)
    const icon = mix(bg, accent, .21)
    return {
        '--recovery-panel': cssRgb(panel),
        '--recovery-text': cssRgb(legible(panel, rgb(props.foreground, white))),
        '--recovery-border': cssRgb(mix(bg, accent, .57)),
        '--recovery-icon': cssRgb(icon),
        '--recovery-icon-text': cssRgb(legible(icon, accent)),
        '--recovery-accent': cssRgb(accent),
        '--recovery-on-accent': cssRgb(legible(accent)),
    }
})
onMounted(() => {
    if (props.focusHeading) void nextTick(() => heading.value?.focus({ preventScroll: true }))
})
</script>

<template>
    <section class="widget-recovery" :style="colors" :aria-label="title">
        <div :role="kind === 'connecting' ? 'status' : 'alert'">
            <div class="widget-recovery__icon" aria-hidden="true">
                <svg v-if="callError" width="25" height="25" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9 9V6a3 3 0 0 1 6 0v6m-6 0a3 3 0 0 0 4.6 2.5M5 11v1a7 7 0 0 0 11 5.7m3-4.6V11m-7 8v3m-3 0h6M3 3l18 18" />
                </svg>
                <svg v-else-if="kind === 'disconnected'" width="25" height="25" viewBox="0 0 24 24" fill="none"
                    stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 9a15 15 0 0 1 18 0M6.5 12.5a9 9 0 0 1 10.9 0M10 16a3 3 0 0 1 4 0M12 20h.01M3 3l18 18" />
                </svg>
                <span v-else class="widget-recovery__spinner"></span>
            </div>
            <h2 ref="heading" tabindex="-1">{{ title }}</h2>
            <p>{{ description }}</p>
        </div>
        <div v-if="kind !== 'connecting'" class="widget-recovery__actions">
            <button type="button" class="widget-recovery__primary" @click="emit('retry')">
                {{ callError ? 'Try again' : 'Reconnect' }}
            </button>
            <button v-if="callError" type="button" class="widget-recovery__secondary" @click="emit('use-chat')">
                Use chat instead
            </button>
        </div>
    </section>
</template>

<style scoped>
.widget-recovery {
    box-sizing: border-box;
    flex: 0 0 auto;
    width: min(calc(100% - 32px), 360px);
    margin: clamp(10px, 2.5vh, 18px) auto;
    padding: 13px clamp(12px, 4vw, 18px) 15px;
    border: 1px solid var(--recovery-border);
    border-radius: 16px;
    background: var(--recovery-panel);
    color: var(--recovery-text);
    text-align: center;
}
.widget-recovery__icon {
    width: 44px; height: 44px; margin: 0 auto 8px;
    display: grid; place-items: center; border-radius: 50%;
    color: var(--recovery-icon-text); background: var(--recovery-icon);
}
.widget-recovery h2 { margin: 0 0 4px; color: inherit; font-size: 17px; font-weight: 750; line-height: 1.25; }
.widget-recovery p { margin: 0; color: inherit; font-size: 14px; line-height: 1.4; }
.widget-recovery__actions { display: flex; justify-content: center; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
.widget-recovery__actions button {
    max-width: 100%;
    min-height: 44px;
    padding: 7px 12px;
    border-radius: 10px;
    border: 1px solid transparent;
    font: inherit;
    font-size: 13px;
    line-height: 1.2;
    font-weight: 700;
    cursor: pointer;
}
.widget-recovery__primary { min-width: min(100%, 100px); background: var(--recovery-accent); color: var(--recovery-on-accent); }
.widget-recovery__actions button:only-child { min-width: min(100%, 135px); }
.widget-recovery__actions .widget-recovery__secondary { color: inherit; background: transparent; border-color: var(--recovery-border); }
.widget-recovery__actions button:focus-visible, .widget-recovery h2:focus-visible {
    outline: 2px solid var(--recovery-text);
    outline-offset: 3px;
}
.widget-recovery__spinner {
    box-sizing: border-box; width: 21px; height: 21px; border: 2px solid currentColor;
    border-right-color: transparent; border-radius: 50%; animation: widget-recovery-spin .8s linear infinite;
}
@keyframes widget-recovery-spin { to { transform: rotate(1turn); } }
@media (prefers-reduced-motion: reduce) { .widget-recovery__spinner { animation: none; } }
</style>

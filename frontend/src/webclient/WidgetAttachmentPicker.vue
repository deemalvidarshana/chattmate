<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
    accept?: string
    photos?: string
    disabled?: boolean
    preview?: boolean
    menuBelow?: boolean
}>()
const emit = defineEmits<{ (e: 'select', event: Event): void }>()

const file = ref<HTMLInputElement | null>(null)
const photo = ref<HTMLInputElement | null>(null)
const toggle = ref<HTMLButtonElement | null>(null)
const open = ref(false)
const close = (focus = false) => {
    open.value = false
    if (focus) toggle.value?.focus()
}
const choose = (photoOnly = false) => {
    if (props.disabled || props.preview) return
    close(true)
    const picker = photoOnly ? photo.value : file.value
    picker?.click()
}
const checkFocus = (event: FocusEvent) => {
    if (!(event.currentTarget as HTMLElement).contains(event.relatedTarget as Node | null)) close()
}
watch(() => [props.disabled, props.accept, props.photos], () => close())
</script>

<template>
    <div class="cm-attach-slot" @keydown.esc.stop="close(true)" @focusout="checkFocus">
        <input v-if="!preview" ref="file" type="file" :accept="accept" aria-label="Choose files"
            multiple hidden @change="emit('select', $event)" />
        <input v-if="!preview && photos" ref="photo" type="file" :accept="photos" aria-label="Choose photos"
            multiple hidden @change="emit('select', $event)" />
        <button ref="toggle" type="button" class="cm-attach-toggle"
            aria-label="Add attachment" :aria-expanded="open"
            :title="preview ? 'Attachment control preview' : 'Add attachment'"
            :disabled="disabled || preview" @click="open = !open">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>
        </button>
        <div v-if="open" class="cm-attach-choices" :class="{ 'cm-attach-choices--below': menuBelow }"
            aria-label="Attachment options">
            <button type="button" @click="choose(false)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10zM13 3v7h7M8 15h8"/></svg>Attach file
            </button>
            <button v-if="photos" type="button" @click="choose(true)">
                <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>Choose photo
            </button>
        </div>
    </div>
</template>

<style scoped>
/* The attachment picker sits above the composer, like the approved mockup. */
.cm-attach-slot { position: relative; flex: 0 0 auto; }
.cm-attach-toggle, .cm-attach-choices button {
    display: flex; align-items: center; gap: 10px; cursor: pointer;
    color: var(--cm-text, #f1f5ff); background: transparent;
}
.cm-attach-toggle {
    justify-content: center; width: 44px; min-height: 44px; padding: 0;
    border: 1px solid var(--cm-border, #274777); border-radius: 12px;
    background: var(--cm-agent-bg, #142649);
}
.cm-attach-toggle:disabled { opacity: .45; cursor: not-allowed; }
.cm-attach-toggle:focus-visible, .cm-attach-choices button:focus-visible {
    outline: 2px solid var(--cm-accent, #4485ff); outline-offset: 2px;
}
.cm-attach-choices {
    position: absolute; z-index: 5; inset-inline-start: 0; bottom: calc(100% + 9px);
    width: max-content; max-width: min(70vw, 210px); padding: 5px;
    color: var(--cm-text, #f1f5ff); background: var(--cm-card, #0d1d37);
    border: 1px solid var(--cm-border, #274777); border-radius: 12px;
    box-shadow: 0 8px 25px #0004;
}
.cm-attach-choices button {
    width: 100%; min-height: 44px; border: 0; border-radius: 8px;
    padding: 7px 10px; font: inherit; white-space: nowrap; text-align: start;
}
.cm-attach-choices button:hover { background: var(--cm-agent-bg, #142649); }
.cm-attach-slot svg { width: 18px; height: 18px; flex: 0 0 auto;
    fill: none; stroke: currentColor; stroke-width: 1.8;
    stroke-linecap: round; stroke-linejoin: round;
}
.cm-attach-choices--below { top: calc(100% + 7px); bottom: auto; }
</style>

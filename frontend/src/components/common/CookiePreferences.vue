<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'

const key = 'scalemiq-cookie-preferences-v1'
const lifespan = 180 * 24 * 60 * 60 * 1000
const visible = ref(false)
const expanded = ref(false)
const heading = ref<HTMLElement>()
const detailsButton = ref<HTMLButtonElement>()
let previousFocus: HTMLElement | null = null

onMounted(() => {
  let hasChoice = false
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
    hasChoice = typeof saved?.optional === 'boolean' && Number.isFinite(saved.expires) && saved.expires > Date.now()
  } catch {
    // If storage is unavailable, ask again on the next visit.
  }
  visible.value = !hasChoice
})

function returnFocus() {
  if (previousFocus?.isConnected) previousFocus.focus()
  previousFocus = null
}

function choose(optional: boolean) {
  try {
    localStorage.setItem(key, JSON.stringify({ optional, expires: Date.now() + lifespan }))
  } catch {
    // Respect the choice on this visit even if it cannot be saved.
  }
  dismissBanner()
}

async function openBanner() {
  const active = document.activeElement
  if (active instanceof HTMLElement && active.closest('.cookie-panel') === null) previousFocus = active
  visible.value = true
  expanded.value = false
  await nextTick()
  heading.value?.focus()
}

async function openPreferences() {
  expanded.value = true
  await nextTick()
  heading.value?.focus()
}

async function closePreferences() {
  expanded.value = false
  await nextTick()
  detailsButton.value?.focus()
}

function dismissBanner() {
  expanded.value = false
  visible.value = false
  returnFocus()
}

defineExpose({ openBanner })
</script>

<template>
  <Teleport to="body">
    <aside v-if="visible" class="cookie-panel" aria-labelledby="scalemiq-cookies-title" @keydown.esc="expanded ? closePreferences() : dismissBanner()">
      <button type="button" class="cookie-close" aria-label="Dismiss cookie banner" @click="dismissBanner"><span aria-hidden="true">&times;</span></button>
      <div>
        <h2 id="scalemiq-cookies-title" ref="heading" tabindex="-1">{{ expanded ? 'Cookie preferences' : 'Your cookie choices' }}</h2>
        <p>Scalemiq uses essential cookies and browser storage to keep things working and remember your choices.</p>
        <div v-if="expanded" class="cookie-categories">
          <p><strong>Essential · Always on</strong><br>Supports core features such as sign-in, security, and remembering your cookie choice.</p>
          <p><strong>Optional</strong><br>We do not currently enable optional analytics or advertising cookies on this homepage.</p>
        </div>
      </div>
      <div class="scalemiq-preference-decisions">
        <button type="button" class="scalemiq-preference-decision" @click="choose(true)">Accept all</button>
        <button type="button" class="scalemiq-preference-decision" @click="choose(false)">Reject optional</button>
      </div>
      <div class="cookie-links">
        <button v-if="expanded" type="button" class="cookie-link" @click="closePreferences">Back</button>
        <button v-else type="button" ref="detailsButton" class="cookie-link" @click="openPreferences">Consent details</button>
        <a href="https://chat.growmiq.io/privacy.html#local-storage">Read about cookies</a>
      </div>
    </aside>
  </Teleport>
</template>

<style scoped>
.cookie-panel {
  box-sizing: border-box; position: fixed; z-index: 90;
  inset-inline-start: max(16px, env(safe-area-inset-left));
  bottom: max(16px, env(safe-area-inset-bottom));
  width: min(460px, calc(100% - 2 * max(16px, env(safe-area-inset-left), env(safe-area-inset-right))));
  display: grid; gap: 13px;
  padding: 19px 20px; border: 1px solid #d6ded5; border-radius: 14px;
  overflow: auto; max-height: 82dvh; color: #171a18; background: #fff;
  box-shadow: 0 12px 44px #171a1825; font: 15px/1.45 'Instrument Sans', system-ui, sans-serif;
}
.cookie-panel h2 { color: #171a18; margin: 0; padding-inline-end: 24px; line-height: 1.2; font-size: 19px; font-weight: 650; }
.cookie-close { position: absolute; inset-block-start: 5px; inset-inline-end: 6px; width: 36px; height: 36px; border: 0; border-radius: 6px; background: transparent; color: #171a18; font-size: 24px; line-height: 1; cursor: pointer; }
.cookie-close:hover { background: #eff3ee; }
.cookie-panel p { margin: 6px 0 0; }
.cookie-panel a, .cookie-link { color: #365a49; text-decoration: underline; text-underline-offset: 3px; }
.cookie-categories { margin-top: 12px; padding-top: 7px; border-top: 1px solid #d6ded5; }
.cookie-categories p + p { margin-top: 10px; }
.scalemiq-preference-decisions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 9px; }
.cookie-links { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 20px; }
.scalemiq-preference-decisions button, .cookie-link { font: inherit; font-weight: 600; cursor: pointer; min-height: 44px; }
.cookie-panel .scalemiq-preference-decision {
  appearance: none; display: flex; align-items: center; justify-content: center;
  box-sizing: border-box; min-width: 0; min-height: 44px;
  border: 1px solid #26342d; color: #fff; background-color: #26342d;
  padding: 8px 5px; border-radius: 7px; line-height: 1.25; text-align: center;
}
.cookie-panel .scalemiq-preference-decision:hover { background-color: #365a49; }
@media (forced-colors: active) {
  .cookie-panel .scalemiq-preference-decision,
  .cookie-panel .scalemiq-preference-decision:hover {
    color: ButtonText; background-color: ButtonFace; border-color: ButtonText;
  }
}
.cookie-link { border: 0; background: transparent; padding: 0; }
.cookie-panel :focus-visible { outline: 2px solid #365a49; outline-offset: 3px; }
@media (max-width: 420px) {
  .cookie-panel { padding: 15px; }
}
</style>

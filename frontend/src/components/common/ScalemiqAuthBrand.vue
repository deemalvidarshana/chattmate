<script setup lang="ts">
import { computed } from 'vue'
import ScalemiqLogo from './ScalemiqLogo.vue'

const props = defineProps<{ mode: 'login' | 'signup' }>()
const signup = computed(() => props.mode === 'signup')
</script>

<template>
  <aside class="auth-brand" aria-labelledby="auth-brand-title">
    <div class="brand-content">
      <div class="brand-symbol" aria-hidden="true"><ScalemiqLogo icon-only tone="light" /></div>
      <p class="brand-label">Scalemiq mini</p>
      <h2 id="auth-brand-title">{{ signup ? 'Build your AI support workspace.' : 'Better support starts with better answers.' }}</h2>
      <p class="brand-summary">{{ signup
        ? 'Connect your knowledge, try a few questions, and launch when you’re ready.'
        : 'Give customers answers from your knowledge base and bring your team in when they need a person.' }}</p>
      <ul class="brand-features" role="list">
        <li>{{ signup ? 'Add your first knowledge source' : 'Answers based on your own content' }}</li>
        <li>{{ signup ? 'Test your agent before you launch' : 'Manage conversations in one inbox' }}</li>
        <li>{{ signup ? 'Set up handoff to your team' : 'Pick up handoffs with conversation history' }}</li>
      </ul>
    </div>
  </aside>
</template>

<style scoped>
.auth-brand {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  display: grid;
  place-items: center;
  border-radius: 23px;
  background: #d9e4d8;
  color: #171a18;
  padding: clamp(36px, 5vw, 88px);
}
.auth-brand::before, .auth-brand::after {
  content: '';
  position: absolute;
  z-index: -1;
  width: 92%;
  aspect-ratio: 1;
  border: 1px solid #476b523b;
  border-radius: 50%;
  right: -38%;
  bottom: -42%;
  pointer-events: none;
}
.auth-brand::after {
  width: 64%;
  right: -24%;
  bottom: -29%;
  background: #b3c9b463;
}
.brand-content { width: min(100%, 460px); }
.brand-symbol {
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  margin-bottom: clamp(22px, 4vh, 44px);
  border-radius: 17px;
  background: #f7faf5;
}
.brand-symbol :deep(.scalemiq-logo) { height: 34px; }
.brand-label {
  margin: 0 0 14px;
  font-size: .76rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  font-weight: 700;
  color: #3c5d49;
}
h2 {
  margin: 0;
  font-size: clamp(2.35rem, 4vw, 4.5rem);
  font-weight: 500;
  letter-spacing: -.064em;
  line-height: 1.02;
  text-wrap: balance;
}
.brand-summary {
  color: #3b5143;
  max-width: 42ch;
  font-size: clamp(1rem, 1.25vw, 1.18rem);
  line-height: 1.55;
  margin: 21px 0 26px;
}
.brand-features { list-style: none; padding: 0; margin: 0; }
.brand-features li {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid #293e3033;
  font-size: .95rem;
}
.brand-features li::before {
  content: '';
  flex: 0 0 6px;
  height: 6px;
  border-radius: 50%;
  background: #4b7358;
  align-self: center;
}
@media (max-width: 900px) { .auth-brand { display: none; } }
</style>

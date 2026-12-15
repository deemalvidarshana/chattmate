<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import messengerLogo from '@/assets/messenger-logo.svg'
import whatsappLogo from '@/assets/whatsapp-logo.svg'
import slackLogo from '@/assets/slack-logo.svg'
import instagramLogo from '@/assets/instagram-logo.svg'
import telegramLogo from '@/assets/telegram-logo.svg'
import shopifyLogo from '@/assets/shopify-logo.svg'
import jiraLogo from '@/assets/jira-logo.svg'
import emailLogo from '@/assets/email-logo.svg'
import smsLogo from '@/assets/sms-logo.svg'
import lineLogo from '@/assets/line-logo.svg'
import hubspotLogo from '@/assets/hubspot-logo.svg'
import pipedriveLogo from '@/assets/pipedrive-logo.svg'

const root = ref<HTMLElement>()
const menu = ref(false)
const video = ref<HTMLVideoElement>()
const heroCopy = ref<HTMLElement>()
const statement = ref<HTMLElement>()
const statementText = 'Scale with me. AI chat, web voice and a shared inbox in one platform, so customers get answers from your knowledge and your team can step in when needed.'
const statementWords = statementText.split(' ')
const sound = ref(false)
const videoError = ref(false)
const strip = ref<HTMLElement>()
const metrics = ref<HTMLElement>()
const carousel = ref<HTMLElement>()
const demoStep = ref(0)
const reduce = ref(false)
const stripPause = ref(false)
const stripHover = ref(false)
const progress = ref(0)
const assets = '/home/'
const headline = ['AI support that', 'knows your business']
const features = [
  { title: 'Knowledge base', body: 'Bring your documents, website pages and FAQs into one place.', art: 'scalemiq-photo-knowledge.webp', section: '#mini-demo', color: 'sage' },
  { title: 'AI agents', body: 'Set up and test an AI agent that answers from the sources you choose.', art: 'scalemiq-photo-agents.webp', section: '#mini-demo', color: 'dark' },
  { title: 'Website chat and AI voice', body: 'Let visitors chat or start an AI voice call in your website widget when voice is enabled.', art: 'scalemiq-photo-webchat.webp', section: '#mini-overview', color: 'pale' },
  { title: 'Team inbox', body: 'Follow conversations and let a human agent step in when needed.', art: 'scalemiq-photo-inbox.webp', section: '#mini-demo', color: 'sage' },
  { title: 'AI ticketing and leads', body: 'Turn issues into tickets and keep leads from support conversations organized.', art: 'scalemiq-photo-tickets.webp', section: '#mini-industries', color: 'dark' },
  { title: 'Analytics', body: 'See activity across your support workspace and understand what people ask.', art: 'scalemiq-photo-analytics.webp', section: '#mini-guides', color: 'pale' },
]
const integrations = [
  { name: 'Facebook Messenger', logo: messengerLogo },
  { name: 'WhatsApp', logo: whatsappLogo },
  { name: 'Slack', logo: slackLogo },
  { name: 'Instagram', logo: instagramLogo },
  { name: 'Telegram', logo: telegramLogo },
  { name: 'Shopify', logo: shopifyLogo },
  { name: 'Jira', logo: jiraLogo },
  { name: 'Email', logo: emailLogo },
  { name: 'SMS', logo: smsLogo },
  { name: 'LINE', logo: lineLogo },
  { name: 'HubSpot', logo: hubspotLogo },
  { name: 'Pipedrive', logo: pipedriveLogo },
]
const values = [
  { title: 'Start with the right sources', text: 'Give your agent current documents and website pages, not a generic script.' },
  { title: 'Chat or talk to an AI agent', text: 'Answer by chat, or enable browser voice calls from the website widget.' },
  { title: 'Bring in your team', text: 'Keep the conversation history available when a person takes over.' },
  { title: 'See what needs attention', text: 'Follow tickets, leads and activity without losing track of the conversation.' },
]
const steps = [
  { title: 'Connect a source', text: 'Add a policy PDF or a link to an existing help page.', label: 'Knowledge base', detail: 'Returns policy.pdf', state: 'Source ready' },
  { title: 'Ask a real question', text: 'Try a question that your team receives repeatedly.', label: 'Customer', detail: 'Can I return an unopened order?', state: 'Question received' },
  { title: 'Review the answer', text: 'Check the response against the information you supplied.', label: 'Scalemiq agent', detail: 'Let me check the returns policy for you.', state: 'Answer grounded in your source' },
  { title: 'Hand it to your team', text: 'For cases that need a person, keep the conversation with the handoff.', label: 'Team inbox', detail: 'Return request ready for your team.', state: 'Conversation history included' },
]
const industries = [
  { title: 'Online stores', text: 'Help shoppers with product, delivery and return questions.', art: 'case-billing-scene.svg', color: 'sage' },
  { title: 'Software teams', text: 'Give customers a starting point for setup and billing questions.', art: 'tile-scene-2.svg', color: 'pale' },
  { title: 'Service businesses', text: 'Explain your services and keep follow-up enquiries organized.', art: 'tile-scene-4.svg', color: 'dark' },
  { title: 'Support teams', text: 'Answer routine questions and keep harder cases with a person.', art: 'tile-scene-3.svg', color: 'sage' },
]
const questions = [
  { title: 'Can visitors talk to my AI agent?', text: 'Yes. When web voice is configured and the call button is enabled for your agent, visitors can start an AI voice call from the website widget. It is a browser call, not a public phone number.' },
  { title: 'What information can my agent use?', text: 'Add documents and website pages to your knowledge base and prepare FAQs for common questions.' },
  { title: 'Can a person take over a conversation?', text: 'Yes. Your team can review and respond to conversations in the inbox.' },
  { title: 'Where can I find integrations?', text: 'Open Integrations in your workspace settings. Available connections depend on your workspace and configuration.' },
  { title: 'Do I have to publish the widget immediately?', text: 'No. Start by setting up your sources and testing your agent’s answers in the workspace.' },
]
const guides = [
  { title: 'Prepare your knowledge base', art: 'guide-scene-0.svg', text: 'Start with your current policies and help pages. Give documents clear names and remove duplicates.' },
  { title: 'Test before you launch', art: 'guide-scene-1.svg', text: 'Try the questions customers ask most often. Compare the answer with the source and fix any gaps.' },
  { title: 'Plan for human handoff', art: 'guide-scene-2.svg', text: 'Agree on which questions need a person, then check that your team can find the conversation history.' },
]
let revealObserver: IntersectionObserver | undefined
let letterObserver: IntersectionObserver | undefined
let videoObserver: IntersectionObserver | undefined
let stripObserver: IntersectionObserver | undefined
let media: MediaQueryList | undefined
let stripFrame = 0
let scrollFrame = 0

let started = 0
let stripVisible = false
let stripPos = 0
let holdUntil = 0
let drag: { x: number; left: number } | undefined
function stripTick(now: number) {
  if (!stripVisible) return
  const el = strip.value
  const lap = el?.firstElementChild?.getBoundingClientRect().width || 0
  if (el && lap && !reduce.value && !stripPause.value && !stripHover.value && !drag && now > holdUntil && !el.contains(document.activeElement)) {
    stripPos = (stripPos + Math.min(now - started, 30) * 0.038) % lap
    el.scrollLeft = stripPos
  } else if (el) stripPos = el.scrollLeft
  started = now
  stripFrame = requestAnimationFrame(stripTick)
}
function startDrag(event: PointerEvent) {
  holdUntil = performance.now() + 3000
  if (event.pointerType !== 'mouse' || event.button !== 0 || !strip.value) return
  drag = { x: event.clientX, left: strip.value.scrollLeft }
  strip.value.setPointerCapture(event.pointerId)
}
function moveDrag(event: PointerEvent) {
  if (drag && strip.value) strip.value.scrollLeft = drag.left + drag.x - event.clientX
}
function stopDrag() { drag = undefined; holdUntil = performance.now() + 1600 }
function shiftStrip(event: KeyboardEvent) {
  if (event.key === ' ') {
    event.preventDefault()
    if (!event.repeat) stripPause.value = !stripPause.value
    return
  }
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
  event.preventDefault()
  holdUntil = performance.now() + 3000
  strip.value?.scrollBy({ left: event.key === 'ArrowLeft' ? -176 : 176, behavior: reduce.value ? 'instant' : 'smooth' })
}
function shiftCarousel(dir: number) {
  const el = carousel.value
  if (!el) return
  const card = el.firstElementChild?.getBoundingClientRect().width || 300
  const edge = el.scrollWidth - el.clientWidth
  const next = dir > 0 && el.scrollLeft >= edge - 4 ? 0 : dir < 0 && el.scrollLeft < 4 ? edge : el.scrollLeft + dir * (card + 16)
  el.scrollTo({ left: next, behavior: reduce.value ? 'instant' : 'smooth' })
}
function syncMotion() {
  reduce.value = media?.matches ?? false
  if (reduce.value && !sound.value) video.value?.pause()
  queueMetrics()
}
function measureMetrics() {
  scrollFrame = 0
  const t = metrics.value?.getBoundingClientRect().top ?? innerHeight
  progress.value = reduce.value ? 1 : Math.min(1, Math.max(0, (innerHeight * .85 - t) / (innerHeight * .66)))
  const statementEl = statement.value
  if (statementEl) {
    const top = statementEl.getBoundingClientRect().top
    const amount = reduce.value ? 1 : Math.min(1, Math.max(0, (innerHeight * (innerWidth < 661 ? .84 : .96) - top) / (innerHeight * (innerWidth < 661 ? .50 : .59))))
    statementEl.style.setProperty('--statement-progress', String(amount))
  }
  const copy = heroCopy.value
  if (!copy) return
  if (reduce.value || innerWidth < 992) {
    copy.style.removeProperty('--hero-out-y')
    copy.style.removeProperty('--hero-out-scale')
    copy.style.removeProperty('--hero-out-opacity')
    copy.removeAttribute('data-hero-obscured')
    return
  }
  // The copy stays near the start of the hero while the video scrolls above it.
  // Drive it directly from the scroll position so reversing scroll reverses the motion.
  const start = 70
  const finish = 640
  const amount = Math.min(1, Math.max(0, (scrollY - start) / (finish - start)))
  const alpha = Math.max(0, 1 - amount * 1.46)
  copy.style.setProperty('--hero-out-y', (-171 * amount) + 'px')
  copy.style.setProperty('--hero-out-scale', String(1 - .2 * amount))
  copy.style.setProperty('--hero-out-opacity', String(alpha))
  copy.toggleAttribute('data-hero-obscured', alpha < .05)
}
function queueMetrics() { if (!scrollFrame) scrollFrame = requestAnimationFrame(measureMetrics) }
async function playWithSound() {
  const player = video.value
  if (!player) return
  player.muted = false
  player.currentTime = 0
  sound.value = true
  try { await player.play() } catch { videoError.value = true }
}
function escapeMenu(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !menu.value) return
  menu.value = false
  root.value?.querySelector<HTMLButtonElement>('#mini-menu-button')?.focus()
}
onMounted(() => {
  media = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotion()
  media.addEventListener('change', syncMotion)
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('shown'); revealObserver?.unobserve(entry.target) }
    }), { threshold: .12 })
    root.value?.querySelectorAll('[data-motion]').forEach(el => { el.classList.add('motion-ready'); revealObserver?.observe(el) })
    letterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('letters-shown'); letterObserver?.unobserve(entry.target) }
    }), { rootMargin: '0px 0px -20% 0px', threshold: .05 })
    root.value?.querySelectorAll('[data-letter-motion]').forEach(el => {
      el.classList.add('letters-ready')
      letterObserver?.observe(el)
    })
    videoObserver = new IntersectionObserver(([entry]) => {
      if (!video.value || sound.value) return
      if (entry?.isIntersecting && !reduce.value) void video.value.play().catch(() => {})
      else video.value.pause()
    }, { threshold: .24 })
    if (video.value) videoObserver.observe(video.value)
    stripObserver = new IntersectionObserver(([entry]) => {
      stripVisible = Boolean(entry?.isIntersecting)
      cancelAnimationFrame(stripFrame)
      started = performance.now()
      if (stripVisible) stripFrame = requestAnimationFrame(stripTick)
    })
    if (strip.value) stripObserver.observe(strip.value)
  }
  queueMetrics()
  window.addEventListener('scroll', queueMetrics, { passive: true })
  window.addEventListener('resize', queueMetrics)
})
onUnmounted(() => {
  media?.removeEventListener('change', syncMotion)
  revealObserver?.disconnect(); letterObserver?.disconnect(); videoObserver?.disconnect(); stripObserver?.disconnect()
  cancelAnimationFrame(scrollFrame); cancelAnimationFrame(stripFrame)
  window.removeEventListener('scroll', queueMetrics); window.removeEventListener('resize', queueMetrics)
})
</script>

<template>
  <div ref="root" class="mini-home" @keydown="escapeMenu">
    <a href="#mini-content" class="skip">Skip to content</a>
    <header class="nav-shell">
      <nav class="wrap nav" aria-label="Main navigation">
        <RouterLink to="/" class="wordmark" aria-label="Scalemiq mini home">Scalemiq<span>mini</span></RouterLink>
        <button id="mini-menu-button" type="button" class="menu-button" :aria-expanded="menu" aria-controls="mini-menu" @click="menu = !menu">{{ menu ? 'Close' : 'Menu' }}</button>

        <div id="mini-menu" class="nav-links" :class="{ open: menu }">
          <a href="#mini-product" @click="menu = false">Product</a><a href="#mini-industries" @click="menu = false">Use cases</a><a href="#mini-guides" @click="menu = false">Resources</a><a href="#mini-faq" @click="menu = false">Help</a>
        </div>
        <div class="nav-actions"><RouterLink class="nav-login" to="/login">Sign in</RouterLink><RouterLink class="pill nav-start" to="/signup">Get started</RouterLink></div>
      </nav>
    </header>
    <main id="mini-content">
      <section class="hero">
        <div ref="heroCopy" class="hero-copy">
        <h1 :aria-label="headline.join(' ')">
          <span v-for="(line, row) in headline" :key="line" class="hero-line" aria-hidden="true">
            <span v-for="(word, index) in line.split(' ')" :key="word" class="hero-word"><span v-for="(letter, col) in [...word]" :key="col" class="hero-letter" :style="{ animationDelay: (row * 85 + index * 42 + col * 17) + 'ms' }">{{ letter }}</span>{{ index < line.split(' ').length - 1 ? '\u00a0' : '' }}</span>
          </span>
        </h1>
        <p class="intro">Answer from your own knowledge base, let customers reach you by chat or web voice, and hand off to your team when it matters.</p>
        <RouterLink to="/signup" class="pill hero-cta">Get started <span aria-hidden="true">↗</span></RouterLink>
        </div>
        <div class="showreel">
          <video ref="video" :muted="!sound" :controls="sound" :loop="!sound" playsinline preload="metadata" :poster="assets + 'scalemiq-demo-hd.webp'" :src="assets + 'scalemiq-demo-hd.mp4'" aria-label="Scalemiq mini overview video"></video>
          <button v-if="!sound" type="button" class="play" aria-label="Play the Scalemiq overview with sound" @click="playWithSound"><span aria-hidden="true">▶</span></button>
          <a v-if="videoError" class="video-link" :href="assets + 'scalemiq-demo-hd.mp4'">Open the overview video</a>
        </div>
      </section>
      <section id="mini-integrations" class="wrap proof" aria-label="Scalemiq integrations and features">
        <h2>Connect the tools your support team already uses.</h2>
        <div ref="strip" class="proof-window" tabindex="0" role="group" aria-label="Integrations. Use arrow keys to scroll or Space to pause or resume." aria-keyshortcuts="Space" @keydown="shiftStrip" @pointerdown="startDrag" @pointermove="moveDrag" @pointerup="stopDrag" @pointercancel="stopDrag" @mouseenter="stripHover = true" @mouseleave="stripHover = false">
          <div v-for="run in 2" :key="run" class="proof-row" :aria-hidden="run === 2 ? true : undefined"><span v-for="integration in integrations" :key="integration.name"><img :src="integration.logo" width="28" height="28" alt="" />{{ integration.name }}</span></div>
        </div>
      </section>
      <section class="wrap statement" ref="statement">
        <h2 :aria-label="statementText"><span v-for="(word, index) in statementWords" :key="index" class="statement-word" :style="{ '--word-start': (index / Math.max(1, statementWords.length - 1)) * .86 }" aria-hidden="true">{{ word }}{{ index < statementWords.length - 1 ? ' ' : '' }}</span></h2>
      </section>
      <section id="mini-knowledge" class="sage-band" aria-labelledby="mini-strength"><div class="strength-backdrop" aria-hidden="true"></div>
        <div class="wrap strength">
          <h2 id="mini-strength" data-motion>Put your knowledge<br />to work.</h2>
          <p class="strength-line" data-motion>A better support experience, built around your business.</p>
          <div class="benefit-grid">
            <article v-for="value in values" :key="value.title" data-motion><h3>{{ value.title }}</h3><p>{{ value.text }}</p></article>
          </div>
        </div>
      </section>
      <section id="mini-overview" class="wrap numbers" aria-labelledby="mini-numbers">
        <h2 id="mini-numbers" data-motion>From the first question to the right answer.</h2>
        <div ref="metrics" class="metrics" :style="{ '--outer': (.08 + .92 * progress) + 'fr', '--inner': (1 + 1.2 * (1 - progress)) + 'fr' }">
          <article class="metric sage"><span>Start with your knowledge</span><strong class="metric-word">Answer</strong><p>Add documents, FAQs and website pages.</p></article>
          <article class="metric dark image-metric"><img :src="assets + 'metric-knowledge.svg'" width="636" height="500" alt="" loading="lazy" /><p>Answers from your knowledge, with your team ready to help.</p></article>
          <article class="metric pale"><span>Keep your team in the loop</span><strong class="metric-word">Hand off</strong><p>Follow up in the inbox or organize work with tickets.</p></article>
        </div>
      </section>
      <section id="mini-product" class="wrap products">
        <h2 data-motion>The right tools for every support team.</h2>
        <div class="mosaic">
          <article v-for="(feature, i) in features" :key="feature.title" :class="[feature.color, 'feature-photo-' + i]" data-motion>
            <img :src="assets + feature.art" width="508" height="508" alt="" loading="lazy" />
            <div><h3><a :href="feature.section">{{ feature.title }} <span aria-hidden="true">↗</span></a></h3><p>{{ feature.body }}</p></div>
          </article>
        </div>
      </section>
      <section class="workflow gray" aria-labelledby="mini-demo">
        <div class="wrap workflow-grid">
          <div class="workflow-copy" data-motion><h2 id="mini-demo">See how support works.</h2><p class="workflow-intro">Try a sample conversation, from the first question to a human handoff.</p>

            <div class="steps" aria-label="Demo steps"><button v-for="(step, i) in steps" :key="step.title" type="button" :aria-pressed="i === demoStep" @click="demoStep = i"><span>0{{ i + 1 }}</span>{{ step.title }}</button></div>
          </div>
          <div class="demo" data-motion>
            <Transition name="demo-swap"><div :key="demoStep" class="demo-screen"><p class="demo-label">{{ steps[demoStep]?.label }}</p><h3>{{ steps[demoStep]?.detail }}</h3><p>{{ steps[demoStep]?.text }}</p><span class="demo-state">{{ steps[demoStep]?.state }}</span></div></Transition>
            <span class="sr" aria-live="polite">{{ steps[demoStep]?.title }}. {{ steps[demoStep]?.detail }}</span>
          </div>
        </div>
      </section>

      <details class="wrap upstream-example">
        <summary>See an example inbox handoff</summary>
        <figure><img :src="assets + 'chattermate-inbox-sample.webp'" width="1600" height="1000" alt="Sample ChatterMate inbox showing a chat handed from AI to a person, with the thread and notes visible" loading="lazy" /><figcaption>ChatterMate upstream demo, shown as an example. <a href="https://github.com/chattermate/chattermate.chat/blob/d057f587f34eeae8b087ff3510dfaac5f0adb571/.github/images/inbox-light.webp">Image source</a> · <a href="/home/ChatterMate-LICENSE.txt">Apache 2.0</a></figcaption></figure>
      </details>
      <section id="mini-industries" class="wrap industries">
        <h2 class="case-heading" data-letter-motion aria-label="Use cases."><span v-for="(word, row) in ['Use', 'cases.']" :key="word" class="case-word" aria-hidden="true"><span v-for="(letter, col) in [...word]" :key="col" class="case-letter" :style="{ '--letter-delay': (row * 60 + col * 17) + 'ms' }">{{ letter }}</span>{{ row === 0 ? '\u00a0' : '' }}</span></h2>
        <div ref="carousel" class="industry-track" tabindex="0" role="group" aria-label="Use cases, scroll horizontally">
          <article v-for="industry in industries" :key="industry.title" :class="industry.color"><img :src="assets + industry.art" width="636" height="385" alt="" loading="lazy" /><h3>{{ industry.title }}</h3><p>{{ industry.text }}</p></article>
        </div>
        <div class="arrows"><button type="button" aria-label="Previous use case" @click="shiftCarousel(-1)">←</button><button type="button" aria-label="Next use case" @click="shiftCarousel(1)">→</button></div>
      </section>
      <section id="mini-faq" class="gray"><div class="wrap faq">
        <img :src="assets + 'questions-settings.svg'" width="636" height="500" alt="" loading="lazy" data-motion />
        <div data-motion><h2>Agent settings and controls.</h2><details v-for="question in questions" :key="question.title"><summary>{{ question.title }}</summary><p>{{ question.text }}</p></details></div>
      </div></section>
      <section class="wrap setup">
        <h2 data-motion>Get started quickly.</h2>
        <p>Start with one set of questions. Test your answers, then launch when you’re ready.</p>
        <RouterLink to="/signup" class="pill">Create a workspace <span aria-hidden="true">↗</span></RouterLink>
        <div class="setup-grid">
          <article class="dark" data-motion><h3>Start in your workspace</h3><p>Build an agent and add your first knowledge source.</p><img :src="assets + 'setup-cloud.svg'" width="636" height="385" alt="" loading="lazy" /></article>
          <article class="sage" data-motion><h3>Connect your tools</h3><p>See which integrations are available in your workspace settings.</p><img :src="assets + 'setup-self-host.svg'" width="636" height="385" alt="" loading="lazy" /></article>
        </div>
      </section>
      <section id="mini-guides" class="wrap guides"><h2 data-motion>Guides for getting started.</h2>
        <div class="guide-grid"><article v-for="guide in guides" :key="guide.title" data-motion><img :src="assets + guide.art" width="636" height="385" alt="" loading="lazy" /><details><summary>{{ guide.title }}</summary><p>{{ guide.text }}</p></details></article></div>
      </section>
      <section class="gray"><div class="wrap closing" data-motion><div><h2>Make every support conversation count.</h2><p>Connect your knowledge and give customers a better place to ask for help.</p><RouterLink class="pill" to="/signup">Get started <span aria-hidden="true">↗</span></RouterLink></div><img :src="assets + 'closing-phone.svg'" width="340" height="340" alt="" loading="lazy" /></div></section>
    </main>
    <footer class="wrap footer"><RouterLink to="/" class="wordmark">Scalemiq<span>mini</span></RouterLink><a href="#mini-product">Product</a><a href="#mini-guides">Resources</a><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a><RouterLink to="/login">Sign in</RouterLink></footer>
  </div>
</template>

<style scoped src="./ScalemiqHome.css"></style>

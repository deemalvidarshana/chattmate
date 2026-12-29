<script setup lang="ts">
import CookiePreferences from '@/components/common/CookiePreferences.vue'
import ScalemiqLogo from '@/components/common/ScalemiqLogo.vue'
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { scalemiqAppNavigation } from '@/utils/scalemiqAppNavigation'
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

const appEntry = (path: '/login' | '/signup') => {
  const href = scalemiqAppNavigation(window.location.hostname, path, path)
  return href ? { component: 'a', props: { href } } : { component: RouterLink, props: { to: path } }
}
const signInEntry = appEntry('/login')
const signUpEntry = appEntry('/signup')

const cookiePreferences = ref<InstanceType<typeof CookiePreferences>>()
const root = ref<HTMLElement>()
const menu = ref(false)
const video = ref<HTMLVideoElement>()
const reelFrame = ref<HTMLElement>()
const reelPlay = ref<HTMLButtonElement>()
const reelSettings = ref<HTMLDetailsElement>()
const reelPaused = ref(true)
const reelTime = ref(0)
const reelDuration = ref(0)
const reelMuted = ref(false)
const reelCaptions = ref(false)
const reelRate = ref(1)
const reelFullscreen = ref(false)
const reelRates = [.5, .75, 1, 1.25, 1.5, 2]

function reelClock(seconds: number) {
  const value = Math.floor(seconds)
  return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0')
}
function syncReel() {
  const player = video.value
  if (!player) return
  reelPaused.value = player.paused
  reelTime.value = player.currentTime
  reelDuration.value = Number.isFinite(player.duration) ? player.duration : 0
  reelMuted.value = player.muted || player.volume === 0
  reelRate.value = player.playbackRate
}
function toggleReelPlayback() {
  const player = video.value
  if (!player) return
  if (player.paused) void player.play().catch(() => { videoError.value = true })
  else player.pause()
}
function seekReel(event: Event) {
  const player = video.value
  if (player && reelDuration.value > 0) {
    player.currentTime = Number((event.target as HTMLInputElement).value)
    syncReel()
  }
}
function toggleReelAudio() {
  const player = video.value
  if (!player) return
  if (player.volume === 0) player.volume = 1
  player.muted = !reelMuted.value
}
function toggleReelCaptions() {
  const track = video.value?.textTracks[0]
  if (!track) return
  track.mode = track.mode === 'showing' ? 'disabled' : 'showing'
  reelCaptions.value = track.mode === 'showing'
}
function setReelRate(rate: number) {
  if (video.value) video.value.playbackRate = rate
  closeReelSettings()
}
function closeReelSettings() {
  if (!reelSettings.value?.open) return
  reelSettings.value.open = false
  reelSettings.value.querySelector('summary')?.focus()
}
function syncReelFullscreen() {
  reelFullscreen.value = document.fullscreenElement === reelFrame.value
}
async function toggleReelFullscreen() {
  if (document.fullscreenElement) {
    await document.exitFullscreen().catch(() => {})
  } else {
    try {
      if (reelFrame.value?.requestFullscreen) {
        await reelFrame.value.requestFullscreen()
        return
      }
    } catch { /* Fall back to native mobile fullscreen. */ }
    const player = video.value as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | undefined
    player?.webkitEnterFullscreen?.()
  }
}
const heroCopy = ref<HTMLElement>()
const statement = ref<HTMLElement>()
const knowledgeHeading = ref<HTMLElement>()
const overviewHeading = ref<HTMLElement>()
const productsHeading = ref<HTMLElement>()
const setupHeading = ref<HTMLElement | null>(null)
const closingHeading = ref<HTMLElement | null>(null)
const productsWords = 'The right tools for every support team.'.split(' ')
const overviewSpread = ref(0)
const agentRailPhotos = [
  'scalemiq-laptop-chat.webp',
  'scalemiq-photo-webchat.webp',
  'scalemiq-photo-knowledge.webp',
  'scalemiq-photo-inbox.webp',
  'scalemiq-photo-agents.webp',
] as const
const agentRailArt = [...agentRailPhotos, ...agentRailPhotos]
const overviewWords = 'One conversation, from AI to your team'.split(' ')
const statementText = 'Scale with me. AI chat, web voice and a shared inbox in one platform, so customers get answers from your knowledge and your team can step in when needed.'
const statementWords = statementText.split(' ')
const sound = ref(false)
const videoError = ref(false)
const strip = ref<HTMLElement>()
const metrics = ref<HTMLElement>()
const carousel = ref<HTMLElement>()
const demoStep = ref(0)
const demoVideos = [
  { src: 'connected-channels-sage.mp4?v=scalemiq', poster: 'connected-channels-sage.webp?v=scalemiq', label: 'Mobile recording of the available Growmiq integrations' },
  { src: 'support-demo-start-sage.mp4?v=scalemiq', poster: 'support-demo-start-sage.webp?v=scalemiq', label: 'Edited demo: a customer starts a chat' },
  { src: 'support-demo-reply-sage.mp4?v=scalemiq', poster: 'support-demo-reply-sage.webp?v=scalemiq', label: 'Edited demo: Scalemiq AI replies in the chat' },
  { src: 'support-demo-handoff-sage.mp4?v=scalemiq', poster: 'support-demo-handoff-sage.webp?v=scalemiq', label: 'Edited demo: the team can take over in the shared inbox' },
]
const integrationVideo = ref<HTMLVideoElement>()
const integrationPlaying = ref(false)
function playIntegrationVideo() {
  if (integrationVideo.value) void integrationVideo.value.play().catch(() => {})
}
const reduce = ref(false)
watch([integrationVideo, reduce], ([player, reduced], _, onCleanup) => {
  if (!player) return
  if (reduced) {
    player.pause()
    return
  }
  const play = () => {
    player.muted = true
    void player.play().catch(() => {})
  }
  if (typeof IntersectionObserver === 'undefined') {
    play()
    return
  }
  const isChannels = demoStep.value === 0
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry) return
    if (!isChannels) {
      if (entry.isIntersecting) play()
      else player.pause()
      return
    }
    if (entry.intersectionRatio >= 0.7 && !player.ended && player.paused) play()
    else if (!entry.isIntersecting) player.pause()
  }, { threshold: isChannels ? [0, 0.7] : 0.35 })
  observer.observe(player)
  onCleanup(() => {
    observer.disconnect()
    player.pause()
  })
}, { flush: 'post' })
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
  { title: 'Analytics', body: 'See activity across your support workspace and understand what people ask.', art: 'scalemiq-photo-analytics.webp', section: '#mini-setup', color: 'pale' },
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
  { title: 'Start with the right sources', text: 'Add product pages, help articles, PDFs and policies to your knowledge base. Your agent can then answer common questions using your own information, not a generic script.' },
  { title: 'Chat or talk to an AI agent', text: 'Let visitors type a question or start a browser voice call from your website widget. Your agent draws on your knowledge base to help. You can enable voice when ready.' },
  { title: 'Bring in your team', text: 'Pass conversations that need a person to your team in the shared inbox. Teammates can see what the customer asked, what the AI already said, and where to pick up.' },
  { title: 'See what needs attention', text: 'Turn issues that need follow-up into tickets, keep track of new leads, and use analytics to review conversation activity. Your team can follow up with the chat context in view.' },
]
const steps = [
  { title: 'Connect your channels', text: 'Start with your website, then connect the tools your team already uses.', label: 'Integrations', detail: 'Connect your tools' },
  { title: 'Start a conversation', text: 'A customer starts a chat through a connected channel.', label: 'Website chat', detail: 'hello' },
  { title: 'Get an answer from your content', text: 'The AI uses the help articles and policies you give it.', label: 'AI agent', detail: 'Hello! Welcome to Scalemiq. How can I help you today?' },
  { title: 'Hand off to your team', text: 'When a person is needed, your team picks up in the shared inbox with the chat history.', label: 'Team inbox', detail: 'Your team can take over from the shared inbox.' },
]
const supportStories = [
  {
    category: 'Connected channels',
    title: 'Bring your support channels into one inbox',
    text: 'Give customers a way to reach you on your website or through connected channels. Keep the conversations together so your team can follow up.',
    art: 'support-editorial-v3-feature-inbox.webp', tone: 'sage', tools: true,
    panels: [
      { title: 'Connected channels', art: 'support-editorial-v3-visual-channels.webp' },
      { title: 'One shared inbox', art: 'support-editorial-v3-visual-inbox.webp' },
    ],
  },
  {
    category: 'AI chat answers',
    title: 'Answer questions from content you already have',
    text: 'Add help articles, website pages and policies. Your AI agent can use those sources to answer common customer questions.',
    art: 'support-editorial-v3-feature-answers.webp', tone: 'warm',
    panels: [
      { title: 'Your knowledge base', art: 'support-editorial-v3-visual-knowledge.webp' },
      { title: 'AI chat answers', art: 'support-editorial-v3-visual-answers.webp' },
    ],
    detailLabel: 'Example question', detail: 'How do I return an unopened order?',
  },
  {
    category: 'AI voice',
    title: 'Let customers talk to your AI agent',
    text: 'When web voice is enabled, visitors can start a call from your website widget and ask a question out loud.',
    art: 'support-editorial-v3-feature-voice.webp', tone: 'dark',
    panels: [
      { title: 'Website widget', art: 'support-editorial-v3-visual-widget.webp' },
      { title: 'Browser voice calls', art: 'support-editorial-v3-visual-voice.webp' },
    ],
    detailLabel: 'Where it works', detail: 'Right in the browser, without dialing a phone number.',
  },
  {
    category: 'Team handoff',
    title: 'Let your team pick up where AI left off',
    text: 'When a customer needs a person, your team can take over in the shared inbox without asking them to start again.',
    art: 'support-editorial-v3-feature-handoff.webp', tone: 'sage',
    panels: [
      { title: 'Shared context', art: 'support-editorial-v3-visual-context.webp' },
      { title: 'Human follow-up', art: 'support-editorial-v3-visual-handoff.webp' },
    ],
    detailLabel: 'What stays with the chat', detail: 'The conversation history and the customer question.',
  },
]
const questions = [
  { title: 'Can visitors talk to my AI agent?', text: 'Yes. When web voice is configured and the call button is enabled for your agent, visitors can start an AI voice call from the website widget. It is a browser call, not a public phone number.' },
  { title: 'What information can my agent use?', text: 'Add documents and website pages to your knowledge base and prepare FAQs for common questions.' },
  { title: 'Can a person take over a conversation?', text: 'Yes. Your team can review and respond to conversations in the inbox.' },
  { title: 'Where can I find integrations?', text: 'Open Integrations in your workspace settings. Available connections depend on your workspace and configuration.' },
  { title: 'Do I have to publish the widget immediately?', text: 'No. Start by setting up your sources and testing your agent’s answers in the workspace.' },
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
  const opening = Math.min(1, Math.max(0, (innerHeight * .60 - t) / (innerHeight * .52)))
  overviewSpread.value = reduce.value ? 0 : Math.pow(1 - opening, 2.25)
  metrics.value?.style.setProperty('--overview-viewport', document.documentElement.clientWidth + 'px')
  for (const heading of [knowledgeHeading.value, overviewHeading.value, productsHeading.value, setupHeading.value, closingHeading.value]) {
    if (heading && heading.getBoundingClientRect().top >= innerHeight) heading.classList.remove('letters-shown')
  }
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
  syncReel()
  void nextTick(() => reelPlay.value?.focus({ preventScroll: true }))
  try { await player.play() } catch { videoError.value = true }
}
function escapeMenu(event: KeyboardEvent) {
  if (event.key !== 'Escape' || !menu.value) return
  menu.value = false
  root.value?.querySelector<HTMLButtonElement>('#mini-menu-button')?.focus()
}
onMounted(() => {
  document.addEventListener('fullscreenchange', syncReelFullscreen)
  media = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncMotion()
  media.addEventListener('change', syncMotion)
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.target.classList.contains('feature-photo-1')) entry.target.classList.toggle('agent-rail-visible', entry.isIntersecting)
      if (entry.isIntersecting) {
        entry.target.classList.add('shown')
        if (!entry.target.hasAttribute('data-feature-motion')) revealObserver?.unobserve(entry.target)
      } else if (entry.target.hasAttribute('data-feature-motion') && entry.boundingClientRect.top >= innerHeight) {
        entry.target.classList.remove('shown')
      }
    }), { threshold: .12 })
    root.value?.querySelectorAll('[data-motion]').forEach(el => { el.classList.add('motion-ready'); revealObserver?.observe(el) })
    letterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('letters-shown')
        if (!entry.target.hasAttribute('data-letter-repeat')) letterObserver?.unobserve(entry.target)
      }
    }), { rootMargin: '0px 0px -20% 0px', threshold: .05 })
    root.value?.querySelectorAll('[data-letter-motion]').forEach(el => {
      el.classList.add('letters-ready')
      letterObserver?.observe(el)
    })
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    videoObserver = new IntersectionObserver(([entry]) => {
      if (!video.value || sound.value) return
      if (entry && entry.intersectionRatio >= .24 && !reduce.value && !saveData) void video.value.play().catch(() => {})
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
  document.removeEventListener('fullscreenchange', syncReelFullscreen)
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
        <RouterLink to="/" class="wordmark" aria-label="Scalemiq home"><ScalemiqLogo tone="light" /></RouterLink>
        <button id="mini-menu-button" type="button" class="menu-button" :aria-expanded="menu" aria-controls="mini-menu" @click="menu = !menu">{{ menu ? 'Close' : 'Menu' }}</button>

        <div id="mini-menu" class="nav-links" :class="{ open: menu }">
          <a href="#mini-product" @click="menu = false">Product</a><a href="#mini-industries" @click="menu = false">Support examples</a><a href="#mini-setup" @click="menu = false">Resources</a><a href="#mini-faq" @click="menu = false">Help</a>
        </div>
        <div class="nav-actions"><component :is="signInEntry.component" v-bind="signInEntry.props" class="nav-login">Sign in</component><component :is="signUpEntry.component" v-bind="signUpEntry.props" class="pill nav-start">Get started</component></div>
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
        <component :is="signUpEntry.component" v-bind="signUpEntry.props" class="pill hero-cta">Get started <span aria-hidden="true">↗</span></component>
        </div>
        <div ref="reelFrame" class="showreel">
          <video ref="video" :muted="!sound" :loop="!sound" playsinline preload="none" :poster="assets + 'scalemiq-overview-poster-v3.webp?v=scalemiq'" :src="assets + 'scalemiq-overview-1080-v3.mp4?v=scalemiq'" aria-label="Scalemiq overview video" @loadedmetadata="syncReel" @durationchange="syncReel" @timeupdate="syncReel" @play="syncReel" @pause="syncReel" @ended="syncReel" @volumechange="syncReel" @ratechange="syncReel" @error="videoError = true">
            <track kind="captions" srclang="en" label="English" :src="assets + 'scalemiq-overview-en-v2.vtt?v=scalemiq'" />
          </video>
          <button v-if="!sound" type="button" class="play" aria-label="Play the Scalemiq overview with sound" @click="playWithSound"><span aria-hidden="true">▶</span></button>
          <div v-if="sound && !videoError" class="reel-controls" role="group" aria-label="Video controls">
            <button ref="reelPlay" type="button" :aria-label="reelPaused ? 'Play' : 'Pause'" @click="toggleReelPlayback">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path v-if="reelPaused" d="M7 3.5a1 1 0 0 1 1.55-.83l12.3 8.5a1 1 0 0 1 0 1.66l-12.3 8.5A1 1 0 0 1 7 20.5Z"/><path v-else d="M6 4h4v16H6zm8 0h4v16h-4z"/></svg>
            </button>
            <span class="reel-time">{{ reelClock(reelTime) }}</span>
            <input class="reel-seek" type="range" aria-label="Seek video" :aria-valuetext="reelClock(reelTime) + ' of ' + reelClock(reelDuration)"
              :value="reelTime" :max="reelDuration || 1" min="0" step="0.1" :disabled="!reelDuration"
              :style="{ '--reel-progress': (reelDuration ? (reelTime / reelDuration) * 100 : 0) + '%' }" @input="seekReel" />
            <button type="button" aria-label="English captions" :aria-pressed="reelCaptions" @click="toggleReelCaptions">
              <svg viewBox="0 0 28 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="1.5" y="3" width="25" height="18" rx="3"/><path d="M12 9a3.3 3.3 0 1 0 0 6m8-6a3.3 3.3 0 1 0 0 6"/></svg>
            </button>
            <button type="button" :aria-label="reelMuted ? 'Unmute' : 'Mute'" @click="toggleReelAudio">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path fill="currentColor" stroke="none" d="M3 9h4l5-4v14l-5-4H3a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1Z"/><path v-if="reelMuted" d="m16 9 5 6m0-6-5 6"/><path v-else d="M16 7a8 8 0 0 1 0 10m3-13a12 12 0 0 1 0 16"/></svg>
            </button>
            <details ref="reelSettings" class="reel-settings" @keydown.esc.stop.prevent="closeReelSettings">
              <summary aria-label="Playback settings">
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><circle cx="12" cy="12" r="6"/><path d="M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3m0-14-3 3m-8 8-3 3"/></svg>
              </summary>
              <div class="reel-rate" role="group" aria-label="Playback speed">
                <strong>Playback speed</strong>
                <button v-for="rate in reelRates" :key="rate" type="button" :aria-pressed="reelRate === rate" @click="setReelRate(rate)">{{ rate }}×</button>
              </div>
            </details>
            <button type="button" :aria-label="reelFullscreen ? 'Exit fullscreen' : 'Fullscreen'" @click="toggleReelFullscreen">
              <svg viewBox="0 0 28 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="7" width="16" height="10" rx="2"/><path v-if="!reelFullscreen" d="M2 8V5a2 2 0 0 1 2-2h3m14 0h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-14 0H4a2 2 0 0 1-2-2v-3"/><path v-else d="M2 8h5V3m14 0v5h5m0 8h-5v5m-14 0v-5H2"/></svg>
            </button>
          </div>
          <a v-if="videoError" class="video-link" :href="assets + 'scalemiq-overview-1080-v3.mp4?v=scalemiq'">Open the overview video</a>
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
          <h2 id="mini-strength" ref="knowledgeHeading" class="knowledge-title" data-letter-motion data-letter-repeat aria-label="Put your knowledge to work.">
            <span v-for="(line, row) in ['Put your knowledge', 'to work.']" :key="line" class="knowledge-title-line" aria-hidden="true">
              <span v-for="(word, index) in line.split(' ')" :key="word" class="case-word"><span v-for="(letter, col) in [...word]" :key="col" class="case-letter" :style="{ '--letter-delay': (row * 122 + index * 52 + col * 16) + 'ms' }">{{ letter }}</span>{{ index < line.split(' ').length - 1 ? '\u00a0' : '' }}</span>
            </span>
          </h2>
          <p class="strength-line" data-motion>A better support experience, built around your business.</p>
          <div class="benefit-grid">
            <article v-for="value in values" :key="value.title" data-motion><h3>{{ value.title }}</h3><p>{{ value.text }}</p></article>
          </div>
        </div>
      </section>
      <section id="mini-overview" class="wrap numbers conversation-overview" aria-labelledby="mini-numbers">
        <h2 id="mini-numbers" ref="overviewHeading" class="overview-title" data-letter-motion data-letter-repeat aria-label="One conversation, from AI to your team">
          <template v-for="(word, index) in overviewWords" :key="index">
            <span class="case-word" aria-hidden="true"><span v-for="(letter, column) in [...word]" :key="column" class="case-letter" :style="{ '--letter-delay': (index * 34 + column * 11) + 'ms' }">{{ letter }}</span></span><span v-if="index < overviewWords.length - 1" aria-hidden="true">{{ ' ' }}</span>
          </template>
        </h2>
        <div ref="metrics" class="metrics conversation-panels" :style="{ '--outer': (.75 + .25 * progress) + 'fr', '--inner': (1.88 - .88 * progress) + 'fr', '--overview-spread': overviewSpread }">
          <article class="metric conversation-side conversation-start">
            <span class="conversation-tag">01 / CUSTOMER</span>
            <img class="conversation-photo" :src="assets + 'scalemiq-photo-webchat.webp'" width="508" height="508" alt="" loading="lazy" />
            <div><h3>Start a chat</h3><p>Customers can message you on your site or through a connected channel.</p></div>
          </article>
          <article class="metric conversation-side conversation-copy-card">
            <span class="conversation-tag">02 / YOUR AI AGENT</span>
            <img class="conversation-photo" :src="assets + 'scalemiq-laptop-chat.webp'" width="750" height="937" alt="" loading="lazy" />
            <div><h3>Answer with what you know</h3><p>Give customers answers from your website, help articles and product guides.</p></div>
          </article>
          <article class="metric conversation-side conversation-handoff">
            <span class="conversation-tag">03 / YOUR TEAM</span>
            <img class="conversation-photo" :src="assets + 'scalemiq-photo-inbox.webp'" width="508" height="508" alt="" loading="lazy" />
            <div><h3>Pick up where AI left off</h3><p>Your team sees the full chat in the shared inbox and can follow up with a ticket.</p></div>
          </article>
        </div>
      </section>
      <section id="mini-product" class="wrap products">
        <h2 id="mini-product-title" ref="productsHeading" class="products-title" data-letter-motion data-letter-repeat aria-label="The right tools for every support team.">
          <template v-for="(word, index) in productsWords" :key="index">
            <span class="case-word" aria-hidden="true"><span v-for="(letter, column) in [...word]" :key="column" class="case-letter" :style="{ '--letter-delay': (index * 34 + column * 11) + 'ms' }">{{ letter }}</span></span><span v-if="index < productsWords.length - 1" aria-hidden="true">{{ ' ' }}</span>
          </template>
        </h2>
        <div class="mosaic">
          <article v-for="(feature, i) in features" :key="feature.title" :class="[feature.color, 'feature-photo-' + i]" data-motion data-feature-motion :style="{ '--feature-delay': ((i % 2) * 65) + 'ms' }">
            <div v-if="feature.art === 'scalemiq-photo-agents.webp'" class="agent-image-window" aria-hidden="true">
              <div class="agent-image-track">
                <img v-for="(art, index) in agentRailArt" :key="index" :src="assets + art" width="750" height="750" alt="" loading="lazy" />
              </div>
            </div>
            <img v-else :src="assets + feature.art" width="508" height="508" alt="" loading="lazy" />
            <div><h3><a :href="feature.section">{{ feature.title }} <span aria-hidden="true">↗</span></a></h3><p>{{ feature.body }}</p></div>
          </article>
        </div>
      </section>
      <section class="workflow gray workflow-phone-demo" aria-labelledby="mini-demo">
        <div class="wrap workflow-grid">
          <div class="workflow-copy" data-motion>
            <h2 id="mini-demo">See how support works.</h2>
            <p class="sr">From connecting your channels to handing a conversation to your team.</p>
            <div class="steps" role="group" aria-label="Demo steps">
              <button v-for="(step, i) in steps" :key="step.title" type="button" :aria-pressed="i === demoStep" aria-controls="workflow-phone-preview" @click="demoStep = i; integrationPlaying = false">
                <span class="workflow-step-copy"><strong><span class="workflow-step-number">{{ i + 1 }}.</span> {{ step.title }}</strong><small v-if="i === demoStep">{{ step.text }}</small></span>
              </button>
            </div>
          </div>
          <div class="workflow-phone-stage" data-motion>
            <div class="workflow-phone" id="workflow-phone-preview">
              <div class="workflow-phone-status" aria-hidden="true">
                <span>9:41</span>
                <div class="workflow-phone-top"></div>
                <svg viewBox="0 0 58 14" width="50" height="13" fill="currentColor" aria-hidden="true">
                  <rect x="1" y="9" width="2.5" height="3" rx=".6"/><rect x="5" y="7" width="2.5" height="5" rx=".6"/><rect x="9" y="4" width="2.5" height="8" rx=".6"/><rect x="13" y="1" width="2.5" height="11" rx=".6"/>
                  <path d="M20 5a10 10 0 0 1 14 0m-11 3a6 6 0 0 1 8 0m-5 3a1.7 1.7 0 0 1 2 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                  <rect x="39" y="2" width="16" height="10" rx="2.6" fill="none" stroke="currentColor"/><rect x="41" y="4" width="12" height="6" rx="1"/><rect x="56" y="5" width="1.5" height="4" rx=".6"/>
                </svg>
              </div>
              <div class="workflow-phone-stack">
                <Transition name="demo-swap">
                  <div :key="demoStep" class="workflow-phone-screen" :class="{ 'workflow-phone-recording': demoVideos[demoStep] }">
                    <video v-if="demoVideos[demoStep]" ref="integrationVideo" class="workflow-integration-video"
                      :src="assets + demoVideos[demoStep].src"
                      :poster="assets + demoVideos[demoStep].poster"
                      muted playsinline preload="none" :controls="integrationPlaying"
                      @play="integrationPlaying = true" @pause="integrationPlaying = false" @ended="integrationPlaying = false"
                      :aria-label="demoVideos[demoStep].label">
                    </video>
                    <button v-if="demoVideos[demoStep] && !integrationPlaying" class="play workflow-integration-play" type="button"
                      :aria-label="'Play demo: ' + steps[demoStep].title" @click="playIntegrationVideo">
                      <span aria-hidden="true"><svg width="19" height="19" viewBox="0 0 20 20" fill="currentColor"><path d="M6 3.5v13l11-6.5z"/></svg></span>
                    </button>
                    <template v-if="!demoVideos[demoStep]">
                      <p class="workflow-phone-kicker">{{ steps[demoStep]?.label }}</p>
                      <h3>{{ demoStep === 1 ? 'Customer question' : demoStep === 2 ? 'An answer in the chat' : 'Your team takes over' }}</h3>
                      <p class="workflow-phone-bubble">{{ steps[1].detail }}</p>
                      <p v-if="demoStep >= 2" class="workflow-phone-bubble workflow-phone-reply">{{ steps[2].detail }}</p>
                      <p v-if="demoStep === 3" class="workflow-phone-state">{{ steps[3].detail }}</p>
                    </template>
                  </div>
                </Transition>
              </div>
              <span class="sr" aria-live="polite">{{ steps[demoStep]?.title }}. {{ steps[demoStep]?.detail }}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="mini-industries" class="wrap industries support-stories" aria-labelledby="support-stories-title">
        <header class="support-stories-heading">
          <div>
            <h2 id="support-stories-title" class="case-heading" data-letter-motion aria-label="Support in practice"><span v-for="(word, row) in ['Support', 'in', 'practice']" :key="word" class="case-word" aria-hidden="true"><span v-for="(letter, col) in [...word]" :key="col" class="case-letter" :style="{ '--letter-delay': (row * 60 + col * 17) + 'ms' }">{{ letter }}</span>{{ row < 2 ? '\u00a0' : '' }}</span></h2>
          </div>
          <div class="arrows support-stories-arrows">
            <button type="button" aria-label="Previous support example" aria-controls="support-example-cards" @click="shiftCarousel(-1)"><span aria-hidden="true">&#8592;</span></button>
            <button type="button" aria-label="Next support example" aria-controls="support-example-cards" @click="shiftCarousel(1)"><span aria-hidden="true">&#8594;</span></button>
          </div>
        </header>
        <div id="support-example-cards" ref="carousel" class="industry-track support-stories-track" tabindex="0" role="group" aria-label="Support examples">
          <article v-for="(story, index) in supportStories" :key="story.title" :class="'support-story-' + story.tone" :aria-labelledby="'support-story-' + index">
            <div class="support-story-copy">
              <span class="support-story-label">{{ story.category }}</span>
              <h3 :id="'support-story-' + index">{{ story.title }}</h3>
              <p>{{ story.text }}</p>
              <ul v-if="story.tools" class="support-story-tools" aria-label="Integrations shown">
                <li v-for="tool in integrations" :key="tool.name"><img :src="tool.logo" alt="" width="15" height="15" />{{ tool.name === 'Facebook Messenger' ? 'Messenger' : tool.name }}</li>
              </ul>
              <div v-else class="support-story-note"><small>{{ story.detailLabel }}</small><strong>{{ story.detail }}</strong></div>
            </div>
            <div v-for="(panel, panelIndex) in story.panels" :key="panel.title" class="support-story-panel" :class="'support-story-panel-' + panelIndex">
              <span>{{ panel.title }}</span>
              <img :src="assets + panel.art" alt="" width="280" height="152" loading="eager" decoding="async" />
            </div>
            <div class="support-story-visual"><img :src="assets + story.art" alt="" width="340" height="600" loading="eager" decoding="async" /></div>
          </article>
        </div>
      </section>
      <section id="mini-faq" aria-labelledby="mini-faq-title">
        <div class="wrap faq">
          <div class="faq-copy" data-motion>
            <h2 id="mini-faq-title">Agent settings and controls.</h2>
            <details v-for="(question, index) in questions" :key="question.title" name="scalemiq-agent-settings" :open="index === 0">
              <summary>{{ question.title }}<span class="faq-toggle" aria-hidden="true"></span></summary>
              <p>{{ question.text }}</p>
            </details>
            <a href="#mini-demo" class="faq-link">See how support works <span aria-hidden="true">&#8594;</span></a>
          </div>
          <img class="faq-photo" :src="assets + 'scalemiq-settings-user-approved.png'" width="1254" height="1254" alt="" loading="lazy" decoding="async" data-motion />
        </div>
      </section>
      <section id="mini-setup" class="setup-section" aria-labelledby="mini-setup-title"><div class="wrap setup">
        <h2 id="mini-setup-title" ref="setupHeading" data-letter-motion data-letter-repeat aria-label="Get started quickly">
          <template v-for="(word, index) in ['Get', 'started', 'quickly']" :key="index">
            <span class="case-word" aria-hidden="true"><span v-for="(letter, column) in [...word]" :key="column" class="case-letter" :style="{ '--letter-delay': (index * 65 + column * 22) + 'ms' }">{{ letter }}</span></span><span v-if="index < 2" aria-hidden="true">{{ ' ' }}</span>
          </template>
        </h2>
        <p>Start with one set of questions. Test your answers, then launch when you’re ready.</p>
        <component :is="signUpEntry.component" v-bind="signUpEntry.props" class="setup-cta">Create a workspace <span aria-hidden="true">&#8594;</span></component>
        <div class="setup-grid">
          <article class="dark" data-motion><h3>Start in your workspace</h3><p>Build an AI agent and add your help articles, FAQs, or policies. Test how it answers common customer questions before adding the chat widget to your site.</p><img :src="assets + 'setup-orbits-dark.svg'" width="794" height="729" alt="" loading="lazy" /></article>
          <article class="sage" data-motion><h3>Connect your tools</h3><p>Connect WhatsApp, Messenger, or Instagram to bring conversations into one shared inbox. Your team can see what the AI already said and take over when needed.</p><img :src="assets + 'setup-orbits-sage.svg'" width="794" height="729" alt="" loading="lazy" /></article>
        </div>
      </div></section>
      <section id="mini-close" aria-labelledby="mini-close-title">
        <div class="wrap closing">
          <h2 id="mini-close-title" ref="closingHeading" data-letter-motion data-letter-repeat aria-label="Make every support conversation count.">
            <template v-for="(word, index) in ['Make', 'every', 'support', 'conversation', 'count.']" :key="index">
              <span class="case-word" aria-hidden="true"><span v-for="(letter, column) in [...word]" :key="column" class="case-letter" :style="{ '--letter-delay': (index * 70 + column * 20) + 'ms' }">{{ letter }}</span></span><span v-if="index < 4" aria-hidden="true">{{ ' ' }}</span>
            </template>
          </h2>
          <div class="closing-actions" data-motion data-feature-motion>
            <p>Connect your knowledge and give customers a better place to ask for help.</p>
            <component :is="signUpEntry.component" v-bind="signUpEntry.props" class="pill">Get started <span aria-hidden="true">&#8594;</span></component>
          </div>
        </div>
          <div class="closing-phone-crop" aria-hidden="true">
            <div class="closing-handset" data-motion data-feature-motion>
              <div class="closing-handset-buttons"></div>
              <div class="closing-handset-screen">
                <span class="closing-handset-camera"></span>
                <span class="closing-handset-logo"><ScalemiqLogo tone="dark" /></span>
              </div>
            </div>
          </div>
      </section>
    </main>
    <footer class="wrap footer"><RouterLink to="/" class="wordmark"><ScalemiqLogo tone="light" /></RouterLink><a href="#mini-product">Product</a><a href="#mini-setup">Resources</a><a href="https://chat.growmiq.io/privacy.html">Privacy Policy</a><a href="https://chat.growmiq.io/terms.html">Terms of Service</a><button class="footer-cookie" type="button" @click="cookiePreferences?.openBanner()">Cookie preferences</button><component :is="signInEntry.component" v-bind="signInEntry.props">Sign in</component></footer>
    <CookiePreferences ref="cookiePreferences" />
  </div>
</template>

<style scoped src="./ScalemiqHome.css"></style>

<style scoped>
.footer-cookie{padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer;text-decoration:none}
</style>

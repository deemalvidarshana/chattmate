<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
const heroLines = ['Better support starts', 'with better answers.']
const activeNav = ref('')
const navItems = [
 {name:'Product',links:[{name:'Product overview',href:'#products'},{name:'See the demo',href:'#workflow'}]},
 {name:'Use cases',links:[{name:'Explore use cases',href:'#use-cases'},{name:'Example conversation',href:'#support-example'}]},
 {name:'About',links:[{name:'How Scalemiq mini works',href:'#overview'},{name:'Get started',href:'#get-started'}]},
 {name:'Resources',links:[{name:'Getting started guides',href:'#resources'}]},
 {name:'Help',links:[{name:'Setup questions',href:'#questions'},{name:'Privacy policy',href:'/privacy.html'}]},
]
const mobileOpen = ref(false)
const topNav = ref<HTMLElement>()
function closeNav() { activeNav.value = ''; mobileOpen.value = false }
function closeNavOutside(event: PointerEvent) {
  if (event.target instanceof Node && !topNav.value?.contains(event.target)) closeNav()
}
function onNavKey(event: KeyboardEvent) {
  if (event.key !== 'Escape') return
  const wasOpen = activeNav.value || mobileOpen.value
  const active = topNav.value?.querySelector<HTMLButtonElement>('[aria-expanded="true"].nav-mobile, [aria-expanded="true"].nav-trigger')
  closeNav()
  if (wasOpen) active?.focus()
}

const capabilities = [
  {label:'PDF documents', glyph:'M7 3h7l4 4v14H7z M14 3v5h4 M10 13h5 M10 17h5'},
  {label:'Website URLs', glyph:'M9 15l6-6 M8 16H6a4 4 0 010-8h4 M16 8h2a4 4 0 010 8h-4'},
  {label:'Knowledge base', glyph:'M3 6a3 3 0 013-3h5v17H6a3 3 0 00-3 1z M21 6a3 3 0 00-3-3h-5v17h5a3 3 0 013 1z'},
  {label:'AI answers', glyph:'m12 2 2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6z'},
  {label:'Website chat', glyph:'M3 5h18v12H10l-4 4v-4H3z M7 10h10 M7 13h6'},
  {label:'Team inbox', glyph:'M3 5h18l2 11v4H1v-4z M2 16h6l1 2h6l1-2h6'},
  {label:'Human handoff', glyph:'M4 12h16 M15 7l5 5-5 5 M8 7l-5 5 5 5'},
  {label:'Open MCP', glyph:'M9 4L4 9l5 5 M15 10l5 5-5 5 M7 17l10-10'},
]
const strip = ref<HTMLElement>()
const stripInView = ref(false)
const stripPaused = ref(false)
const stripViewport = ref<HTMLElement>()
let stripFrame = 0
let stripTime = 0
let stripPosition = 0
let stripHeld = false
let stripGesture = 0
let stripX = 0
let stripFrom = 0
function stripTick(now:number) {
  const el = stripViewport.value
  if (!el || !stripInView.value) { stripTime=0; return }
  const lap = el.firstElementChild?.firstElementChild?.getBoundingClientRect().width || 0
  if (stripPaused.value || stripHeld || el.matches(':hover,:focus') || now < stripGesture || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stripPosition = el.scrollLeft
    stripTime = now
  } else {
    if (!stripTime) stripPosition = el.scrollLeft
    stripPosition += Math.min(35,now-(stripTime||now)) * .039
    if (lap && stripPosition >= lap) stripPosition -= lap
    el.scrollLeft = stripPosition
    stripTime = now
  }
  stripFrame = requestAnimationFrame(stripTick)
}
function syncStrip(isVisible:boolean) {
  stripInView.value=isVisible
  if (stripFrame) cancelAnimationFrame(stripFrame)
  stripTime=0
  if (isVisible) stripFrame=requestAnimationFrame(stripTick)
}
function beginStripDrag(e:PointerEvent) {
  stripGesture=performance.now()+2800
  if (e.pointerType!=='mouse' || e.button!==0 || !stripViewport.value) return
  stripHeld=true
  stripX=e.clientX
  stripFrom=stripViewport.value.scrollLeft
  stripViewport.value.setPointerCapture(e.pointerId)
}
function moveStripDrag(e:PointerEvent) {
  if(stripHeld && stripViewport.value) stripViewport.value.scrollLeft=stripFrom+stripX-e.clientX
}
function endStripDrag() { stripHeld=false; stripGesture=performance.now()+1400 }
function keyStrip(e:KeyboardEvent) {
  if (!stripViewport.value || !['ArrowLeft','ArrowRight'].includes(e.key)) return
  e.preventDefault()
  stripGesture=performance.now()+1400
  stripViewport.value.scrollBy({left:e.key==='ArrowLeft'?-162:162,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
}
let stripObserver: IntersectionObserver | undefined
const benefits = [
 ['Answer from your own information', 'Add PDFs and website links so your agent can answer questions using the sources you choose.'],
 ['Help customers where they ask', 'Give website visitors a chat widget for questions about your products, policies, or services.'],
 ['Keep the conversation together', 'When a person needs to step in, pass the chat to your team with the context intact.'],
 ['Fit the way you work', 'Run Scalemiq mini in the cloud or self-host, and connect compatible agents over open MCP.'],
]
const solutions = [
 {name:'Knowledge base',text:'Add website links and documents to a collection your agent can use.',kind:'knowledge'},
 {name:'AI answers',text:'Give visitors answers grounded in the information you provide.',kind:'answer'},
 {name:'Website chat',text:'Put a support widget where customers are already browsing.',kind:'channel'},
 {name:'Team inbox',text:'Hand conversations to a human without losing the thread.',kind:'team'},
 {name:'Open MCP',text:'Let compatible AI agents work with the knowledge you make available.',kind:'mcp'},
 {name:'Cloud or self-host',text:'Set up the agent in the cloud or run it in your own environment.',kind:'hosting'},
]
const steps = [
 {name:'Add your sources',text:'Drop in a PDF or add a website URL.',line:'Billing help guide.pdf',sub:'Knowledge source added'},
 {name:'Ask a question',text:'Try a question a real customer might ask.',line:'Where can I find my invoice?',sub:'Customer question'},
 {name:'Get a grounded reply',text:'The agent uses your knowledge base to answer.',line:'Open Settings, then Billing.',sub:'From the billing help guide'},
 {name:'Hand off if needed',text:'Send the conversation to your team with its history.',line:'Assigned to your team',sub:'Conversation history included'},
]
const useCases = [
 {name:'Online stores',text:'Help shoppers find answers about products, delivery and returns.',image:'/home/reference-shop.webp'},
 {name:'Software teams',text:'Answer questions about setup, accounts and billing.',image:'/home/reference-phone.webp'},
 {name:'Service businesses',text:'Help customers understand what you offer before they contact you.',image:'/home/reference-team.webp'},
 {name:'Support teams',text:'Use your knowledge base for common questions and hand off more involved cases.',image:'/home/reference-hero.webp'},
  {name:'Membership services',text:'Help members find onboarding, account and billing answers in chat.',image:'/home/reference-membership.svg'},
]
const controls = [
 {name:'Choose your sources',text:'Add the documents and websites you want your AI agent to use.'},
 {name:'Check answers before launch',text:'Try sample customer questions in your workspace and adjust your sources if an answer needs work.'},
 {name:'Keep people in the loop',text:'Use human handoff when the question needs a closer look.'},
 {name:'Choose how you deploy',text:'Use the cloud version or self-host in your own environment.'},
]
const resources = [
 {name:'Prepare your knowledge base',text:'Start with current help pages and policy documents. Remove duplicates and use clear names for each source.',image:'/home/guide-scene-0.svg'},
 {name:'Test with real questions',text:'Pick a few questions your team hears often. Compare the AI’s answers with the sources it should use.',image:'/home/guide-scene-1.svg'},
 {name:'Plan a human handoff',text:'Decide which questions should go to your team and what context they will need to help.',image:'/home/guide-scene-2.svg'},
]
const manifestoText = 'Bring your knowledge, AI answers and human support together in one conversation, from the first question to the final reply.'
const metricsTrack = ref<HTMLElement>()
const demoCount = ref(4)
let numberObserver: IntersectionObserver | undefined
let countFrame = 0
function observeMetrics() {
  if (!metricsTrack.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  demoCount.value = 0
  numberObserver = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    numberObserver?.disconnect()
    const start = performance.now()
    const draw = (now: number) => {
      const progress = Math.min(1,(now-start)/880)
      demoCount.value = Math.round(4*(1-Math.pow(1-progress,3)))
      if (progress < 1) countFrame = requestAnimationFrame(draw)
    }
    countFrame = requestAnimationFrame(draw)
  }, {threshold:.56})
  numberObserver.observe(metricsTrack.value)
}
const step = ref(0)
const workflowZone = ref<HTMLElement>()
const workflowPaused = ref(false)
let workflowObserver: IntersectionObserver | undefined
let workflowTimer: number | undefined
let workflowVisible = false
function runWorkflow() {
  if (workflowTimer !== undefined) window.clearInterval(workflowTimer)
  workflowTimer = undefined
  if (!workflowVisible || workflowPaused.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  workflowTimer = window.setInterval(() => { step.value = (step.value+1)%steps.length }, 5500)
}
function chooseStep(i:number) { step.value = i; workflowPaused.value = true; runWorkflow() }
function toggleWorkflow() { workflowPaused.value = !workflowPaused.value; runWorkflow() }
function observeWorkflow() {
  if (!workflowZone.value || !('IntersectionObserver' in window)) return
  workflowObserver = new IntersectionObserver(([entry]) => { workflowVisible = entry?.isIntersecting ?? false; runWorkflow() }, {threshold:.27})
  workflowObserver.observe(workflowZone.value)
}
const carousel = ref<HTMLElement>()
const atCaseStart = ref(true)
const atCaseEnd = ref(false)
function syncCases() {
  const track = carousel.value
  if (!track) return
  atCaseStart.value = track.scrollLeft <= 4
  atCaseEnd.value = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4
}
const privacyPanel = ref(0)
const resourcePanel = ref(-1)
const root = ref<HTMLElement>()
const video = ref<HTMLVideoElement>()
const videoOpened = ref(false)
let heroPreviewObserver: IntersectionObserver | undefined
const activeStep = computed(() => steps[step.value])
let observer: IntersectionObserver | undefined
let previousTitle = ''

function moveCases(direction:number) {
  const track = carousel.value
  if (!track) return
  const stride = (track.firstElementChild?.getBoundingClientRect().width || 306) + (24)
  track.scrollTo({ left: track.scrollLeft + direction * stride, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
function pauseHeroPreview() {
  if (videoOpened.value) return
  video.value?.pause()
}
function watchHeroPreview() {
  const player = video.value
  if (!player || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  player.muted = true
  heroPreviewObserver = new IntersectionObserver(([entry]) => {
    if (videoOpened.value) return
    if (!entry?.isIntersecting) { pauseHeroPreview(); return }
    player.play().catch(() => { /* Keep the poster and playable overlay on restricted devices. */ })
  }, {threshold:.35})
  heroPreviewObserver.observe(player)
}
async function playOverview() {
  const player = video.value
  if (!player) return
  heroPreviewObserver?.disconnect()
  pauseHeroPreview()
  videoOpened.value = true
  player.loop = false
  if (player.readyState > 0) player.currentTime = 0
  player.defaultMuted = false
  player.muted = false
  try { await player.play() } catch { player.focus() }
}
onMounted(() => {
  watchHeroPreview()
  window.addEventListener('pointerdown',closeNavOutside)
  if (strip.value && 'IntersectionObserver' in window) {
    stripObserver = new IntersectionObserver(([entry]) => { syncStrip(entry?.isIntersecting ?? false) }, {threshold:.15})
    stripObserver.observe(strip.value)
  } else stripInView.value = true
  observeMetrics()
  observeWorkflow()
  window.addEventListener("resize",syncCases)
  requestAnimationFrame(syncCases)
  previousTitle = document.title
  document.title = 'Scalemiq mini | AI support for your business'
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer?.unobserve(entry.target) }
    }
  }, {threshold:.12})
  const belowFold = root.value.querySelectorAll('[data-reveal], [data-heading]')
  belowFold.forEach(el => { if (el.getBoundingClientRect().top >= window.innerHeight) { el.classList.add('awaiting'); observer?.observe(el) } })
})
onUnmounted(() => { heroPreviewObserver?.disconnect(); window.removeEventListener("pointerdown",closeNavOutside); window.removeEventListener("resize",syncCases); workflowObserver?.disconnect(); if(workflowTimer !== undefined) window.clearInterval(workflowTimer); numberObserver?.disconnect(); cancelAnimationFrame(countFrame); stripObserver?.disconnect(); cancelAnimationFrame(stripFrame); observer?.disconnect(); document.title = previousTitle })
</script>

<template>
<div ref="root" class="ref-home">
  <a href="#main-content" class="skip">Skip to content</a>
<header ref="topNav" class="top" @keydown="onNavKey">
    <nav class="shell nav" aria-label="Main navigation">
      <div class="nav-brand">
        <RouterLink to="/" class="brand" aria-label="Scalemiq mini home">Scalemiq <span>mini</span></RouterLink>
        <div class="nav-segment"><a href="#overview" aria-current="page">Overview</a><RouterLink to="/login">App</RouterLink></div>
      </div>
      <button type="button" class="nav-mobile" :aria-expanded="mobileOpen" aria-controls="home-nav-links" aria-label="Toggle homepage menu" @click="mobileOpen=!mobileOpen">
        <span>{{ mobileOpen ? 'Close' : 'Menu' }}</span><span aria-hidden="true">{{ mobileOpen ? '×' : '≡' }}</span>
      </button>
      <div id="home-nav-links" class="nav-links" :class="{'nav-links-open':mobileOpen}">
        <div v-for="(group,index) in navItems" :key="group.name" class="nav-group">
          <button type="button" class="nav-trigger" :aria-controls="'home-nav-'+index" :aria-expanded="activeNav===group.name" @click="activeNav=activeNav===group.name?'':group.name">
            {{group.name}} <svg viewBox="0 0 12 8" width="11" height="7" fill="none" aria-hidden="true"><path d="m1 1 5 5 5-5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <div v-show="activeNav===group.name" :id="'home-nav-'+index" class="nav-panel">
            <a v-for="item in group.links" :key="item.href" :href="item.href" @click="closeNav">{{item.name}} <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
      <div class="nav-actions"><RouterLink to="/login" class="nav-login">Log in</RouterLink><RouterLink class="btn" to="/signup" @click="closeNav">Get started</RouterLink></div>
    </nav>
  </header>
  <main id="main-content">
    <section id="overview" class="hero shell">
      <h1 aria-label="Better support starts with better answers.">
        <span v-for="(line,lineIndex) in heroLines" :key="line" class="hero-line" aria-hidden="true">
          <span v-for="(word,index) in line.split(' ')" :key="index" class="hero-word">
            <span v-for="(letter,i) in word" :key="i" class="hero-letter" :style="{ '--letter-delay': (lineIndex*19+line.split(' ').slice(0,index).join('').length+i)*15+'ms' }">{{ letter }}</span>{{ index < line.split(' ').length - 1 ? ' ' : '' }}
          </span>
        </span>
      </h1>
      <p>Put your company’s knowledge to work. Give customers clear answers in chat, and bring in your team when they need a human.</p>
      <RouterLink class="btn" to="/signup">Get started <span>→</span></RouterLink>
      <div class="video-shell">
        <video ref="video" :controls="videoOpened" :muted="!videoOpened" :loop="!videoOpened" playsinline preload="metadata" poster="/home/scalemiq-demo-hd.webp" aria-label="Scalemiq mini product overview" tabindex="-1">
          <source src="/home/scalemiq-demo-hd.mp4" type="video/mp4"/>
          <source src="/home/scalemiq-overview.webm" type="video/webm"/>
          <a href="/home/scalemiq-demo-hd.mp4">Download overview video</a>
        </video>
        <button v-if="!videoOpened" class="play" type="button" aria-label="Play overview video" @click="playOverview">
          <span class="hero-play-icon" aria-hidden="true"><svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor"><path d="M6 3.8a.9.9 0 0 1 1.4-.8l10 6.2a.9.9 0 0 1 0 1.6l-10 6.2a.9.9 0 0 1-1.4-.8z"/></svg></span>
        </button>
      </div>
    </section>
    <section ref="strip" class="proof shell" aria-label="How Scalemiq mini supports your team">
      <h2>Everything your support team needs in one place</h2>
      <div id="feature-strip" ref="stripViewport" class="proof-window" tabindex="0" role="region" aria-label="Scrollable product capabilities" @pointerdown="beginStripDrag" @pointermove="moveStripDrag" @pointerup="endStripDrag" @pointercancel="endStripDrag" @lostpointercapture="endStripDrag" @keydown="keyStrip">
        <div class="proof-track">
          <div v-for="group in 2" :key="group" class="proof-group" :aria-hidden="group===2?'true':undefined">
            <span v-for="item in capabilities" :key="item.label" class="proof-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path :d="item.glyph" /></svg>{{ item.label }}
            </span>
          </div>
        </div>
      </div>
      <button type="button" class="proof-control" aria-controls="feature-strip" :aria-pressed="stripPaused" :aria-label="stripPaused?'Resume feature animation':'Pause feature animation'" @click="stripPaused=!stripPaused">{{stripPaused?'▶':'Ⅱ'}}</button>
    </section>
    <section class="manifesto shell"><h2 :aria-label="manifestoText"><span v-for="(word,index) in manifestoText.split(' ')" :key="index" class="manifesto-word" :style="{ '--start': (40 + index * 1.45) + '%', '--end': (46 + index * 1.45) + '%' }">{{ word }}{{ ' ' }}</span></h2></section>
    <section class="strength">
      <img class="strength-image" src="/home/strength-chat-scene.svg" alt="" loading="lazy" width="1100" height="700"/>
      <div class="shell"><h2 data-heading aria-label="Put your knowledge to work."><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:0ms">P</span><span class="reveal-letter" style="--letter-delay:14ms">u</span><span class="reveal-letter" style="--letter-delay:28ms">t</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:42ms">y</span><span class="reveal-letter" style="--letter-delay:56ms">o</span><span class="reveal-letter" style="--letter-delay:70ms">u</span><span class="reveal-letter" style="--letter-delay:84ms">r</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:98ms">k</span><span class="reveal-letter" style="--letter-delay:112ms">n</span><span class="reveal-letter" style="--letter-delay:126ms">o</span><span class="reveal-letter" style="--letter-delay:140ms">w</span><span class="reveal-letter" style="--letter-delay:154ms">l</span><span class="reveal-letter" style="--letter-delay:168ms">e</span><span class="reveal-letter" style="--letter-delay:182ms">d</span><span class="reveal-letter" style="--letter-delay:196ms">g</span><span class="reveal-letter" style="--letter-delay:210ms">e</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:224ms">t</span><span class="reveal-letter" style="--letter-delay:238ms">o</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:252ms">w</span><span class="reveal-letter" style="--letter-delay:266ms">o</span><span class="reveal-letter" style="--letter-delay:280ms">r</span><span class="reveal-letter" style="--letter-delay:294ms">k</span><span class="reveal-letter" style="--letter-delay:308ms">.</span> </span></h2><p>Build a support experience around the questions your customers already ask.</p><div class="strength-grid"><article v-for="(item,index) in benefits" :key="item[0]" data-reveal :style="{ '--card-delay': (index * 95) + 'ms' }"><h3>{{ item[0] }}</h3><p>{{ item[1] }}</p></article></div></div>
    </section>
    <section class="stories metrics" aria-label="Scalemiq product walkthrough">
      <h2 data-heading aria-label="Meet customers where they need help."><span v-for="(word,index) in ['Meet','customers','where','they','need','help.']" :key="word" class="qa-word" aria-hidden="true"><span v-for="(glyph,i) in word" :key="i" class="qa-letter" :style="{'--qa-delay':([0,4,13,18,22,26][index]+i)*14+'ms'}">{{ glyph }}</span>{{ index < 5 ? ' ' : '' }}</span></h2>
      <div ref="metricsTrack" class="metric-grid" tabindex="0" role="region" aria-label="Product facts cards">
        <article class="metric-card metric-input">
          <div><p class="metric-kicker">Knowledge sources</p><h3><strong>2</strong> source types in the demo</h3><p>PDF documents and website URLs.</p></div>
          <img src="/home/metric-knowledge.svg" alt="" loading="lazy" width="428" height="350"/>
        </article>
        <article class="metric-card metric-network">
          <svg viewBox="0 0 430 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs><pattern id="scalemiq-proof-dots" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.6" fill="#56695b"/></pattern><radialGradient id="scalemiq-proof-glow"><stop stop-color="#142b20"/><stop offset="1" stop-color="#080b09"/></radialGradient></defs>
            <path fill="url(#scalemiq-proof-glow)" d="M0 0h430v520H0z"/>
            <path fill="url(#scalemiq-proof-dots)" opacity=".7" d="M-26 49q60-45 126-17l65 54-26 73-6 81-50 48-64-45zm178 134q45-45 77-39l51 47-26 60 37 69-48 73-62-34-24-69zm103-128 74-42 100 4 26 64-20 68-64 59-43-9-34-72zM304 271l68-59 65 38 26 88-65 61-58-14zm-106 121 59-13 60 41-39 99-84 10-30-64z"/>
            <g fill="#70e798" class="metric-points"><circle cx="72" cy="104" r="4"/><circle cx="109" cy="156" r="3"/><circle cx="188" cy="213" r="4"/><circle cx="222" cy="256" r="3"/><circle cx="241" cy="231" r="4"/><circle cx="298" cy="102" r="4"/><circle cx="347" cy="72" r="3"/><circle cx="366" cy="158" r="4"/><circle cx="382" cy="302" r="4"/><circle cx="345" cy="332" r="3"/><circle cx="240" cy="418" r="4"/><circle cx="68" cy="205" r="3"/></g>
          </svg>
          <p>Your knowledge, AI answers and human support stay connected in one conversation.</p>
        </article>
        <article class="metric-card metric-result">
          <p class="metric-kicker">Product walkthrough</p>
          <span class="metric-count" aria-hidden="true">{{ demoCount }}</span>
          <span class="metric-sr">Four</span>
          <p class="metric-caption">steps from adding a source to team handoff</p>
        </article>
      </div>
    </section>
    <section id="products" class="shell products">
      <h2 data-heading aria-label="The right tools for every conversation."><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:0ms">T</span><span class="reveal-letter" style="--letter-delay:14ms">h</span><span class="reveal-letter" style="--letter-delay:28ms">e</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:42ms">r</span><span class="reveal-letter" style="--letter-delay:56ms">i</span><span class="reveal-letter" style="--letter-delay:70ms">g</span><span class="reveal-letter" style="--letter-delay:84ms">h</span><span class="reveal-letter" style="--letter-delay:98ms">t</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:112ms">t</span><span class="reveal-letter" style="--letter-delay:126ms">o</span><span class="reveal-letter" style="--letter-delay:140ms">o</span><span class="reveal-letter" style="--letter-delay:154ms">l</span><span class="reveal-letter" style="--letter-delay:168ms">s</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:182ms">f</span><span class="reveal-letter" style="--letter-delay:196ms">o</span><span class="reveal-letter" style="--letter-delay:210ms">r</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:224ms">e</span><span class="reveal-letter" style="--letter-delay:238ms">v</span><span class="reveal-letter" style="--letter-delay:252ms">e</span><span class="reveal-letter" style="--letter-delay:266ms">r</span><span class="reveal-letter" style="--letter-delay:280ms">y</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:294ms">c</span><span class="reveal-letter" style="--letter-delay:308ms">o</span><span class="reveal-letter" style="--letter-delay:322ms">n</span><span class="reveal-letter" style="--letter-delay:336ms">v</span><span class="reveal-letter" style="--letter-delay:350ms">e</span><span class="reveal-letter" style="--letter-delay:364ms">r</span><span class="reveal-letter" style="--letter-delay:378ms">s</span><span class="reveal-letter" style="--letter-delay:392ms">a</span><span class="reveal-letter" style="--letter-delay:406ms">t</span><span class="reveal-letter" style="--letter-delay:420ms">i</span><span class="reveal-letter" style="--letter-delay:434ms">o</span><span class="reveal-letter" style="--letter-delay:448ms">n</span><span class="reveal-letter" style="--letter-delay:462ms">.</span> </span></h2>
      <div class="mosaic">
        <a v-for="(item,index) in solutions" :key="item.name" :href="['#workflow','#workflow','#workflow','#questions','#questions','#questions'][index]" class="product-tile" :class="'tile'+index" data-reveal :style="{ '--tile-delay': (index%2)*105+'ms' }">
          <img v-if="index!==1" class="product-photo product-art-v2" :src="'/home/tile-scene-'+index+'.svg'" alt="" loading="lazy" width="636" height="385"/>
          <div v-else class="tile-thumbnails" aria-hidden="true">
            <div class="thumb-track"><div v-for="g in 2" :key="g"><span><b>PDF</b> Billing help guide</span><span><b>✓</b> Source checked</span><span><b>AI</b> Answer in chat</span></div></div>
          </div>
          <div class="product-copy"><h3>{{ item.name }}</h3><p>{{ item.text }}</p></div>
          <span class="tile-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
    <section id="workflow" class="gray" ref="workflowZone">
      <div class="shell workflow" data-reveal>
        <div class="workflow-copy">
          <h2 data-heading aria-label="See how support works."><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:0ms">S</span><span class="reveal-letter" style="--letter-delay:14ms">e</span><span class="reveal-letter" style="--letter-delay:28ms">e</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:42ms">h</span><span class="reveal-letter" style="--letter-delay:56ms">o</span><span class="reveal-letter" style="--letter-delay:70ms">w</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:84ms">s</span><span class="reveal-letter" style="--letter-delay:98ms">u</span><span class="reveal-letter" style="--letter-delay:112ms">p</span><span class="reveal-letter" style="--letter-delay:126ms">p</span><span class="reveal-letter" style="--letter-delay:140ms">o</span><span class="reveal-letter" style="--letter-delay:154ms">r</span><span class="reveal-letter" style="--letter-delay:168ms">t</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:182ms">w</span><span class="reveal-letter" style="--letter-delay:196ms">o</span><span class="reveal-letter" style="--letter-delay:210ms">r</span><span class="reveal-letter" style="--letter-delay:224ms">k</span><span class="reveal-letter" style="--letter-delay:238ms">s</span><span class="reveal-letter" style="--letter-delay:252ms">.</span> </span></h2>
          <div class="step-list" aria-label="Product walkthrough steps">
            <div v-for="(item,index) in steps" :key="item.name" :class="{'step-active':step===index}">
              <button type="button" :aria-expanded="step===index" :aria-controls="'workflow-step-'+index" @click="chooseStep(index)"><span>{{ index+1 }}.</span> {{ item.name }}</button>
              <p v-show="step===index" :id="'workflow-step-'+index">{{ item.text }}</p>
            </div>
          </div>
          <button class="step-play" type="button" :aria-pressed="workflowPaused" @click="toggleWorkflow">{{workflowPaused?'Resume walkthrough':'Pause walkthrough'}}</button>
        </div>
        <div class="device-stage">
          <div class="device">
            <div class="notch" aria-hidden="true"></div>
            <div class="device-bar" aria-hidden="true"><span>9:41</span><span>▮▮▮</span></div>
            <div class="phone-pages"><Transition name="screen-shift">
              <div :key="step" class="screen">
                <div class="demo-app"><small>Scalemiq mini</small><span aria-hidden="true">≡</span></div>
                <template v-if="step===0"><div class="demo-section-title">Knowledge sources</div><div class="demo-source"><span>PDF</span><div><b>{{activeStep.line}}</b><small>{{activeStep.sub}}</small></div><i>✓</i></div><div class="demo-source"><span>URL</span><div><b>Company help centre</b><small>Website</small></div><i>✓</i></div></template>
                <template v-else-if="step===1"><div class="demo-section-title">Website chat</div><div class="demo-bubble incoming">Hi! How can I help?</div><div class="demo-bubble outgoing">{{activeStep.line}}</div><div class="demo-input">{{activeStep.sub}} <span aria-hidden="true">↑</span></div></template>
                <template v-else-if="step===2"><div class="demo-section-title">Website chat</div><div class="demo-bubble outgoing">Where can I find my invoice?</div><div class="demo-bubble incoming">{{activeStep.line}}</div><div class="demo-source"><span>PDF</span><div><b>{{activeStep.sub}}</b><small>Knowledge base</small></div><i>✓</i></div></template>
                <template v-else><div class="demo-section-title">Team inbox</div><div class="demo-source"><span>↗</span><div><b>{{activeStep.line}}</b><small>{{activeStep.sub}}</small></div><i>✓</i></div><div class="demo-bubble incoming">I can take it from here.</div></template>
              </div>
            </Transition></div>
          </div>
        </div>
      </div>
    </section>
    <section class="gray">
      <div class="shell case-section" id="support-example">
        <h2 data-heading aria-label="Support in action."><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:0ms">S</span><span class="reveal-letter" style="--letter-delay:14ms">u</span><span class="reveal-letter" style="--letter-delay:28ms">p</span><span class="reveal-letter" style="--letter-delay:42ms">p</span><span class="reveal-letter" style="--letter-delay:56ms">o</span><span class="reveal-letter" style="--letter-delay:70ms">r</span><span class="reveal-letter" style="--letter-delay:84ms">t</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:98ms">i</span><span class="reveal-letter" style="--letter-delay:112ms">n</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:126ms">a</span><span class="reveal-letter" style="--letter-delay:140ms">c</span><span class="reveal-letter" style="--letter-delay:154ms">t</span><span class="reveal-letter" style="--letter-delay:168ms">i</span><span class="reveal-letter" style="--letter-delay:182ms">o</span><span class="reveal-letter" style="--letter-delay:196ms">n</span><span class="reveal-letter" style="--letter-delay:210ms">.</span> </span></h2>
        <div class="case-grid">
          <article class="case-copy" data-reveal><span>ILLUSTRATIVE WORKFLOW</span><h3>Take a billing question from first reply to human handoff.</h3><p>A customer asks where to find an invoice. The agent checks the billing guide. If the invoice still isn’t there, your team picks up the same conversation.</p><a href="#workflow">See the walkthrough <span aria-hidden="true">↗</span></a></article>
          <article class="case-outcome case-one" data-reveal><span>AI answer</span><b>01</b><span>Find the answer in your guide</span></article>
          <article class="case-outcome light case-two" data-reveal><span>Team handoff</span><b>02</b><span>Continue with the full conversation</span></article>
          <img class="case-photo" src="/home/case-billing-scene.svg" alt="" width="284" height="526" loading="lazy" data-reveal/>
        </div>
      </div>
    </section>
    <section id="use-cases" class="gray"><div class="shell industries" data-reveal>
      <div class="section-head"><h2 data-heading aria-label="Use cases."><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:0ms">U</span><span class="reveal-letter" style="--letter-delay:14ms">s</span><span class="reveal-letter" style="--letter-delay:28ms">e</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:42ms">c</span><span class="reveal-letter" style="--letter-delay:56ms">a</span><span class="reveal-letter" style="--letter-delay:70ms">s</span><span class="reveal-letter" style="--letter-delay:84ms">e</span><span class="reveal-letter" style="--letter-delay:98ms">s</span><span class="reveal-letter" style="--letter-delay:112ms">.</span> </span></h2><div>
        <button class="circle-btn" type="button" aria-label="Previous use cases" aria-controls="home-use-case-cards" :disabled="atCaseStart" @click="moveCases(-1)">←</button>
        <button class="circle-btn" type="button" aria-label="Next use cases" aria-controls="home-use-case-cards" :disabled="atCaseEnd" @click="moveCases(1)">→</button>
      </div></div>
      <div id="home-use-case-cards" ref="carousel" class="industry-row" tabindex="0" aria-label="Use case cards" @scroll.passive="syncCases">
        <article v-for="(item,index) in useCases" :key="item.name">
          <a class="case-image-link" :href="index===0 || index===3 ? '#workflow' : '#questions'" :aria-label="'Explore '+item.name">
            <img :src="item.image" alt="" loading="lazy" width="600" height="600"/><span class="case-explore" aria-hidden="true">Explore more &#8599;</span>
          </a>
          <h3>{{item.name}}</h3><p>{{item.text}}</p>
        </article>
      </div>
    </div></section>
    <section id="questions" class="shell questions">
      <div class="questions-copy" data-reveal>
        <h2 data-heading aria-label="Choose how your agent works."><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:0ms">C</span><span class="reveal-letter" style="--letter-delay:14ms">h</span><span class="reveal-letter" style="--letter-delay:28ms">o</span><span class="reveal-letter" style="--letter-delay:42ms">o</span><span class="reveal-letter" style="--letter-delay:56ms">s</span><span class="reveal-letter" style="--letter-delay:70ms">e</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:84ms">h</span><span class="reveal-letter" style="--letter-delay:98ms">o</span><span class="reveal-letter" style="--letter-delay:112ms">w</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:126ms">y</span><span class="reveal-letter" style="--letter-delay:140ms">o</span><span class="reveal-letter" style="--letter-delay:154ms">u</span><span class="reveal-letter" style="--letter-delay:168ms">r</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:182ms">a</span><span class="reveal-letter" style="--letter-delay:196ms">g</span><span class="reveal-letter" style="--letter-delay:210ms">e</span><span class="reveal-letter" style="--letter-delay:224ms">n</span><span class="reveal-letter" style="--letter-delay:238ms">t</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:252ms">w</span><span class="reveal-letter" style="--letter-delay:266ms">o</span><span class="reveal-letter" style="--letter-delay:280ms">r</span><span class="reveal-letter" style="--letter-delay:294ms">k</span><span class="reveal-letter" style="--letter-delay:308ms">s</span><span class="reveal-letter" style="--letter-delay:322ms">.</span> </span></h2>
        <div v-for="(item,index) in controls" :key="item.name" class="question" :class="{'question-open':privacyPanel===index}">
          <button type="button" :aria-expanded="privacyPanel===index" :aria-controls="'home-question-'+index" @click="privacyPanel=privacyPanel===index?-1:index">{{ item.name }} <span aria-hidden="true">{{privacyPanel===index?'−':'+'}}</span></button>
          <div :id="'home-question-'+index" class="question-body" :aria-hidden="privacyPanel!==index"><div><p>{{ item.text }}</p></div></div>
        </div>
      </div>
      <img src="/home/questions-settings.svg" alt="" loading="lazy" width="526" height="526" data-reveal/>
    </section>
    <section id="get-started" class="gray"><div class="shell quick" data-reveal><div class="quick-intro"><h2 data-heading aria-label="Get started quickly."><span v-for="(word,index) in ['Get','started','quickly.']" :key="word" class="qa-word" aria-hidden="true"><span v-for="(glyph,i) in word" :key="i" class="qa-letter" :style="{'--qa-delay':([0,3,10][index]+i)*16+'ms'}">{{ glyph }}</span>{{ index < 2 ? ' ' : '' }}</span></h2><p>Choose how to run your chatbot, then connect the knowledge your team already uses.</p><a class="btn" href="#workflow">See the walkthrough <span aria-hidden="true">↗</span></a></div><div class="quick-grid"><article><img src="/home/setup-cloud.svg" alt="" loading="lazy" width="636" height="583"/><div class="quick-copy"><h3>Use the cloud app</h3><p>Create a workspace and add your first knowledge source.</p><RouterLink to="/signup">Create a workspace <span aria-hidden="true">↗</span></RouterLink></div></article><article><img src="/home/setup-self-host.svg" alt="" loading="lazy" width="636" height="583"/><div class="quick-copy"><h3>Self-host your agent</h3><p>Run Scalemiq mini in your own environment if you need control of your deployment.</p><a href="#questions">Explore setup options <span aria-hidden="true">↗</span></a></div></article></div></div></section>
    <section id="resources" class="gray"><div class="shell resources" data-reveal><div class="resource-head"><h2 data-heading aria-label="Guides for getting started."><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:0ms">G</span><span class="reveal-letter" style="--letter-delay:14ms">u</span><span class="reveal-letter" style="--letter-delay:28ms">i</span><span class="reveal-letter" style="--letter-delay:42ms">d</span><span class="reveal-letter" style="--letter-delay:56ms">e</span><span class="reveal-letter" style="--letter-delay:70ms">s</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:84ms">f</span><span class="reveal-letter" style="--letter-delay:98ms">o</span><span class="reveal-letter" style="--letter-delay:112ms">r</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:126ms">g</span><span class="reveal-letter" style="--letter-delay:140ms">e</span><span class="reveal-letter" style="--letter-delay:154ms">t</span><span class="reveal-letter" style="--letter-delay:168ms">t</span><span class="reveal-letter" style="--letter-delay:182ms">i</span><span class="reveal-letter" style="--letter-delay:196ms">n</span><span class="reveal-letter" style="--letter-delay:210ms">g</span> </span><span class="reveal-word" aria-hidden="true"><span class="reveal-letter" style="--letter-delay:224ms">s</span><span class="reveal-letter" style="--letter-delay:238ms">t</span><span class="reveal-letter" style="--letter-delay:252ms">a</span><span class="reveal-letter" style="--letter-delay:266ms">r</span><span class="reveal-letter" style="--letter-delay:280ms">t</span><span class="reveal-letter" style="--letter-delay:294ms">e</span><span class="reveal-letter" style="--letter-delay:308ms">d</span><span class="reveal-letter" style="--letter-delay:322ms">.</span> </span></h2><a class="btn" href="#guide-list">Browse guides <span aria-hidden="true">↘</span></a></div><div class="resource-grid" id="guide-list"><article v-for="(item,index) in resources" :key="item.name"><button type="button" class="guide-art-btn" :aria-label="(resourcePanel===index?'Hide guide: ':'Read guide: ')+item.name" :aria-expanded="resourcePanel===index" :aria-controls="'guide-'+index" @click="resourcePanel=resourcePanel===index?-1:index"><img :src="item.image" alt="" loading="lazy" width="636" height="385"/><span class="guide-art-badge" aria-hidden="true">{{resourcePanel===index?'Hide guide':'Read guide'}} &#8599;</span></button><h3>{{ item.name }}</h3><span class="resource-tag">{{ ['Knowledge base','Testing','Launch'][index] }}</span><p :id="'guide-'+index" v-show="resourcePanel===index">{{ item.text }}</p></article></div></div></section>
    <section class="gray closing-wrap"><div class="shell closing" data-reveal><div class="closing-copy"><h2 aria-label="Make every support conversation count."><span aria-hidden="true"><span class="closing-ink" style="--ink-start:29%;--ink-end:39%">Make every</span><br class="closing-break"/> <span class="closing-ink" style="--ink-start:34%;--ink-end:44%">support conversation</span><br class="closing-break"/> <span class="closing-ink" style="--ink-start:40%;--ink-end:50%">count.</span></span></h2><p>Connect a knowledge source, test the answers and launch your support agent when ready.</p><RouterLink class="btn" to="/signup">Get started <span aria-hidden="true">↗</span></RouterLink></div><img src="/home/closing-phone.svg" alt="" loading="lazy" width="340" height="340"/></div></section>
  </main>
  <footer class="footer"><div class="shell footer-shell"><p class="footer-statement">Better answers.<br/> Better support.</p><nav class="footer-groups" aria-label="Footer navigation"><div><h2>Product</h2><a href="#overview">Overview</a><a href="#products">Features</a><a href="#workflow">Walkthrough</a></div><div><h2>Use cases</h2><a href="#use-cases">Explore use cases</a><a href="#support-example">Support example</a></div><div><h2>Setup</h2><a href="#get-started">Hosting options</a><a href="#questions">Setup questions</a></div><div><h2>Resources</h2><a href="#resources">Getting started guides</a></div><div><h2>Help</h2><a href="#questions">Common questions</a><a href="#guide-list">Read a guide</a></div><div><h2>Legal</h2><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a></div><div><h2>Your account</h2><RouterLink to="/login">Log in</RouterLink><RouterLink to="/signup">Get started</RouterLink></div></nav><div class="footer-end"><RouterLink to="/" class="brand" aria-label="Scalemiq mini home">Scalemiq <span>mini</span></RouterLink><a href="#overview">Back to top <span aria-hidden="true">↑</span></a></div><p class="footer-note">Scalemiq mini · AI customer support</p></div></footer>
</div>
</template>

<style scoped>
.ref-home{--ink:#101110;--sage:#dbe5db;--gray:#f5f5f5;--green:#7ed19b;background:#fff;color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;min-height:100vh;overflow:clip}
.shell{width:min(100% - 64px,1280px);margin-inline:auto}
.ref-home :is(h1,h2,h3,p){margin:0}.ref-home a{color:inherit;text-decoration:none}.ref-home button{font:inherit;color:inherit;cursor:pointer}
.ref-home :is(a,button,video,[tabindex]):focus-visible{outline:3px solid #287749;outline-offset:4px}
.ref-home h2{font-size:clamp(42px,5vw,71px);line-height:1.01;font-weight:540;letter-spacing:-.065em}
.ref-home h3{font-size:clamp(23px,2.5vw,37px);line-height:1.08;font-weight:610;letter-spacing:-.045em}
.ref-home p{color:#414741}.ref-home img{display:block;object-fit:cover}
.ref-home [id]{scroll-margin-top:92px}
.skip{position:absolute;z-index:8;top:10px;left:10px;background:var(--sage);padding:12px;clip-path:inset(50%)}.skip:focus{clip-path:none}
.top{position:sticky;top:0;z-index:5;background:#fffffff4;border-bottom:1px solid #e7e7e7;backdrop-filter:blur(10px)}
.nav,.footer-inner{display:flex;align-items:center;justify-content:space-between;gap:24px;min-height:74px}
.brand{font-weight:810;letter-spacing:-.06em;font-size:24px;white-space:nowrap}.brand span{font-weight:520}
.nav-links,.nav-actions,.footer-inner>div{display:flex;align-items:center;gap:clamp(13px,2.6vw,39px);font-size:14px;font-weight:620}
.nav-links a:hover,.nav-actions>a:not(.btn):hover,.footer a:hover{text-decoration:underline}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:#080908;color:#fff!important;min-height:46px;padding:11px 22px;border-radius:100px;font-weight:680;white-space:nowrap}.btn span{color:var(--green);font-size:20px;line-height:1}.btn:hover{background:#28342b}.btn.light{background:#fff;color:#101110!important}
.hero{text-align:center;padding-top:clamp(62px,7.8vw,116px);padding-bottom:36px}
.hero h1{font-size:clamp(56px,7.4vw,107px);line-height:.98;font-weight:545;letter-spacing:-.08em;animation:intro .65s ease both}
.hero>p{max-width:58ch;margin:34px auto;font-size:clamp(17px,1.5vw,23px);animation:intro .7s .08s ease both}
.hero>.btn{animation:intro .7s .14s ease both}
.video-shell{margin-top:clamp(40px,5vw,72px);position:relative;aspect-ratio:16/9;border-radius:clamp(20px,2.5vw,38px);overflow:hidden;background:#080a08;border:2px solid #edeeeb}
.video-shell video{width:100%;height:100%;object-fit:cover;display:block}
.play{position:absolute;inset:50% auto auto 50%;transform:translate(-50%,-50%);border:1px solid #ffffff78;border-radius:50%;width:84px;height:84px;background:#0809088f;color:white!important;font-size:24px!important;backdrop-filter:blur(4px)}.play:hover{background:#080908}
.proof{text-align:center;padding:48px 0 62px}.proof h2{font-size:17px;letter-spacing:0;margin-bottom:22px}.proof>div{display:flex;justify-content:center;gap:clamp(14px,4vw,55px);flex-wrap:wrap}.proof span{font-weight:750;color:#5c645d;font-size:clamp(14px,2vw,21px)}
.manifesto{text-align:center;padding:clamp(65px,9vw,130px) 0}.manifesto h2{max-width:18.5ch;margin:auto}
.strength{background:#dbe5db url('/home/reference-phone.webp') center 45% / cover no-repeat;padding:clamp(55px,8vw,108px) 0;position:relative;isolation:isolate}
.strength:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#dbe5dbed,#dbe5db55 65%,#dbe5db35)}
.strength h2,.strength>.shell>p{text-align:center}.strength>.shell>p{font-size:19px;margin:17px auto 0}.strength-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:clamp(140px,21vw,295px)}
.strength-grid article{border-radius:18px;background:#313a30d9;color:white;min-height:190px;padding:25px;backdrop-filter:blur(8px)}.strength-grid h3{font-size:23px}.strength-grid p{color:#f4f6ef;margin-top:10px}
.stories{text-align:center;padding:clamp(62px,8vw,110px) 0;overflow:hidden}.stories h2{max-width:18ch;margin:0 auto 35px}
.wide-slide{width:min(100% - 64px,1280px);margin:auto;position:relative}.wide-slide:before,.wide-slide:after{content:"";position:absolute;top:0;bottom:0;width:100%;background:#d8ded8;border-radius:26px}.wide-slide:before{right:calc(100% + 24px)}.wide-slide:after{left:calc(100% + 24px);background:#171c17}
.feature-slide{text-align:left;color:white;min-height:clamp(360px,41vw,590px);display:flex;flex-direction:column;justify-content:center;align-items:flex-start;background-color:#101410;background-size:cover;background-position:center;border-radius:25px;padding:clamp(25px,6vw,90px);animation:intro .35s ease both}
.feature-slide strong{font-size:clamp(52px,7vw,98px);line-height:.98;letter-spacing:-.07em;margin:18px 0}.feature-slide p{color:#f2f6f1;max-width:32ch;font-size:20px}
.dots{display:flex;justify-content:center;gap:9px;margin-top:18px}.dots button,.circle-btn{background:#fff;border:1px solid #d3dad3;border-radius:50%;min-width:42px;height:42px}.dots button[aria-pressed=true]{background:#0e100e;color:white}
.products,.workflow,.case-section,.industries,.questions,.quick,.resources{padding-block:clamp(55px,7vw,105px)}
.products h2,.workflow h2,.resources h2{max-width:17ch;margin:0 auto 35px;text-align:center}
.mosaic{display:grid;grid-template-columns:repeat(6,1fr);gap:18px}.mosaic article{grid-column:span 3;border-radius:22px;background:var(--gray);overflow:hidden;min-width:0}.mosaic article:nth-child(3n+1){grid-column:span 2}.mosaic article:nth-child(3n+2){grid-column:span 4}.mosaic article:nth-child(3n){grid-column:span 6;display:grid;grid-template-columns:1.12fr 1fr;align-items:center}
.tile-art{min-height:clamp(180px,25vw,340px);display:grid;place-items:center;background:radial-gradient(circle at 65% 45%,#aabdad,#dbe6da);padding:20px}.tile-art[data-kind=answer],.tile-art[data-kind=team]{background:radial-gradient(circle at 65% 45%,#364738,#111712)}.tile-art[data-kind=mcp],.tile-art[data-kind=hosting]{background:radial-gradient(circle at 65% 45%,#e6f6d8,#c6ddc6)}
.tile-ui{width:min(100%,280px);padding:21px;background:#fefefe;border-radius:16px;box-shadow:0 17px 46px #1020183a;transform:rotate(-7deg)}.tile-ui i{display:block;margin-top:13px;background:#e1eadf;height:10px;border-radius:8px;width:84%}.tile-ui i:last-child{width:62%}.mini-dot{width:9px;height:9px;background:#75bc89;display:inline-block;border-radius:50%;margin-right:9px}.tile-copy{padding:24px}.tile-copy p{margin-top:9px}
.gray{background:var(--gray)}
.workflow-grid,.questions{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:clamp(26px,6vw,86px)}
.step-list>div,.question{border-bottom:1px solid #cbd2cb}.step-list button,.question button{width:100%;border:0;background:none;text-align:left;padding:20px 0;font-size:clamp(19px,2vw,27px);font-weight:625;display:flex;align-items:center;gap:12px}.step-list button span:last-child,.question button span{margin-left:auto}.step-list p,.question p{padding:0 0 20px 0;font-size:17px}
.device-stage{background:radial-gradient(at 58% 45%,#afc6b0,#dbe5db);min-height:430px;border-radius:22px;display:grid;place-items:center;padding:25px}.device{width:min(100%,225px);background:#151915;border:6px solid #161916;overflow:hidden;border-radius:34px;min-height:350px;position:relative;box-shadow:0 16px 38px #1118;animation:intro .42s ease both}.notch{width:78px;height:21px;margin:auto;background:#161916;border-radius:0 0 15px 15px;position:absolute;left:50%;transform:translateX(-50%);z-index:1}.screen{padding:34px 16px 24px;background:#fbfcfa;min-height:349px;display:flex;flex-direction:column;justify-content:center;gap:16px}.screen strong{font-size:20px;line-height:1.15;background:#dbe5db;padding:13px;border-radius:11px}.screen span,.screen small{font-size:13px;color:#37463a}
.case-section>h2{margin-bottom:32px}.case-grid{display:grid;gap:16px;grid-template-columns:1.65fr .92fr .92fr 1.15fr}.case-grid>*{min-width:0;min-height:420px;border-radius:20px;overflow:hidden}.case-copy{padding:32px;background:#dbe5db}.case-copy span{font-size:11px;letter-spacing:.10em;font-weight:730}.case-copy h3{margin:18px 0}.case-outcome{background:#101711;color:#fff;padding:24px;display:flex;flex-direction:column;justify-content:flex-end}.case-outcome b{font-size:clamp(40px,5.5vw,78px);letter-spacing:-.07em;line-height:1.1}.case-outcome.light{background:#dbe5db;color:#111}.case-grid img{width:100%;height:100%}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:15px;margin-bottom:30px}.section-head .circle-btn{margin-left:5px}.industry-row{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(235px,29.5%);gap:17px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin;padding-bottom:9px}.industry-row article{background:#fff;border-radius:16px;overflow:hidden;scroll-snap-align:start}.industry-row img,.resource-grid img{width:100%;height:clamp(170px,21vw,300px)}.industry-row h3,.industry-row p{padding:14px 18px 0}.industry-row p{padding-bottom:18px}
.questions>img{width:100%;max-height:520px;aspect-ratio:1;object-fit:cover;border-radius:20px}.questions h2{margin-bottom:24px}.quick-grid,.resource-grid{display:grid;gap:18px}.quick-grid{grid-template-columns:1fr 1fr}.quick-grid article,.resource-grid article{background:#fff;border-radius:18px;overflow:hidden}.quick-art{min-height:260px;display:grid;place-items:center;font-size:125px;color:#1a291d;background:#dbe5db}.quick-art.host{background:#111712;color:#fff}.quick-grid h3,.quick-grid p,.quick-grid a,.resource-grid h3,.resource-grid button,.resource-grid p{padding:14px 22px 0}.quick-grid a,.resource-grid button{display:inline-block;padding-bottom:21px;font-weight:680}.resource-grid{grid-template-columns:repeat(3,1fr)}.resource-grid button{background:none;border:0}.resource-grid p{padding-bottom:22px}
.closing-wrap{padding:24px 0 70px}.closing{display:grid;grid-template-columns:1.15fr .85fr;gap:35px;align-items:center;padding:clamp(28px,7vw,95px);border-radius:24px;background:#0f1711;color:#fff}.closing p{color:#dbe5db;margin:20px 0}.closing img{width:100%;height:320px;border-radius:16px;object-fit:cover}.footer{background:#dbe5db}.footer-inner{padding:22px 0;min-height:105px}
.awaiting{opacity:0;transform:translateY(35px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.3,1)}.awaiting.revealed{opacity:1;transform:none}
@keyframes intro{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:translateY(0)}}
@media(max-width:900px){.nav-links{display:none}.strength-grid,.case-grid{grid-template-columns:1fr 1fr}.case-grid>*{min-height:270px}.resource-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:660px){.shell,.wide-slide{width:calc(100% - 34px)}.nav{min-height:64px;gap:10px}.brand{font-size:19px}.nav-actions{gap:12px;font-size:12px}.nav-actions .btn{min-height:38px;padding:8px 12px}.hero{padding-top:56px}.hero h1{font-size:clamp(49px,12vw,74px)}.hero>p{margin-block:22px}.play{width:60px;height:60px}.proof{padding:32px 0}.mosaic{grid-template-columns:1fr 1fr}.mosaic article:nth-child(n){display:block;grid-column:span 1}.tile-art{min-height:145px}.tile-ui{padding:11px;font-size:13px}.tile-copy{padding:14px}.tile-copy h3{font-size:19px}.tile-copy p,.strength-grid p{font-size:14px}.strength-grid{margin-top:70px;gap:10px}.strength-grid article{padding:15px;min-height:175px}.strength-grid h3{font-size:19px}.workflow-grid,.questions,.closing,.quick-grid{grid-template-columns:1fr}.device-stage{min-height:370px}.case-grid{gap:9px}.case-grid>*{min-height:180px}.case-copy{padding:17px;grid-column:span 2}.case-grid img{grid-column:span 2;height:225px}.resource-grid{grid-template-columns:1fr}.closing img{height:230px}.section-head,.footer-inner{flex-wrap:wrap}.footer-inner>div{flex-wrap:wrap}.feature-slide{min-height:350px}.hero h1 br{display:none}}
@media(prefers-reduced-motion:reduce){.awaiting,.awaiting.revealed{opacity:1;transform:none;transition:none}.hero h1,.hero>p,.hero>.btn,.feature-slide,.device{animation:none}}
@supports(animation-timeline: view()){
  .manifesto{view-timeline-name:--manifesto;view-timeline-axis:block}
  .manifesto-word{animation:word-ink linear both;animation-timeline:--manifesto;animation-range:cover var(--start) cover var(--end)}
  @keyframes word-ink{from{color:#969e96}to{color:var(--ink)}}
}
@media(prefers-reduced-motion:reduce){.manifesto-word{animation:none;color:var(--ink)}}
.ref-home h1,.ref-home h2,.ref-home h3{color:inherit}
.ref-home .hero h1{color:var(--ink)}
.industry-row{display:flex;min-width:0}
.industry-row article{flex:0 0 min(84%,380px);min-width:0}
/* Measured hero only; subsequent sections keep their current styles. */
.ref-home .hero{width:min(84.7%,1288px);padding-top:77px;padding-bottom:84px;color:#070707}
.ref-home .hero h1{max-width:854px;margin-inline:auto;font-family:Arial,sans-serif;font-size:clamp(48px,6.59vw,105px);line-height:.9;font-weight:400;letter-spacing:-.03em;color:#070707;animation:none}
.hero-line{display:block;min-height:1em;overflow:hidden;padding-bottom:.06em}
.hero-word{display:inline-block;white-space:pre;animation:hero-word-in .68s var(--word-delay) cubic-bezier(.22,1,.36,1) both}
@keyframes hero-word-in{from{transform:translateY(112%);opacity:0}to{transform:translateY(0);opacity:1}}
.ref-home .hero>p{max-width:854px;min-height:65px;margin:24px auto 33px;font-family:Arial,sans-serif;font-size:20.25px;line-height:1.3;font-weight:400;color:#474747;animation:intro .65s .3s ease both}
.ref-home .hero>.btn{min-height:60px;min-width:168px;padding:0 23px;font-family:Arial,sans-serif;font-size:19px;font-weight:500;background:#070707;animation:intro .65s .42s ease both}
.ref-home .hero .video-shell{margin-top:69px;border-radius:36px;border:3px solid #e9ece8;box-shadow:0 0 0 1px #f1f2f0;animation:intro .65s .54s ease both}
.video-shell .play{width:82px;height:82px;background:#151615b3;border:1px solid #ffffff91;transition:background .2s ease,scale .24s ease}
.video-shell .play:hover{scale:1.08;background:#070707}
@media(max-width:860px){.ref-home .hero{width:calc(100% - 40px)}}
@media(max-width:660px){
 .ref-home .hero{padding-top:59px;padding-bottom:46px}
 .ref-home .hero h1{font-size:clamp(37px,11vw,58px);line-height:.98;letter-spacing:-.047em}
 .hero-line{min-height:0}
 .ref-home .hero>p{margin:22px auto 24px;min-height:0;font-size:17px;line-height:1.48}
 .ref-home .hero>.btn{min-height:53px;font-size:16px}
 .ref-home .hero .video-shell{margin-top:43px;border-width:2px;border-radius:22px}
 .video-shell .play{height:60px;width:60px}
}
@media(prefers-reduced-motion:reduce){
 .ref-home .hero .hero-word,.ref-home .hero h1,.ref-home .hero>p,.ref-home .hero>.btn,.ref-home .hero .video-shell{animation:none;opacity:1;transform:none}
 .video-shell .play{transition:none}
}
/* Second section: moving product markers, not borrowed customer logos. */
.ref-home .proof{position:relative;width:min(100% - 64px,1296px);padding:48px 0;min-height:219px;text-align:center}
.ref-home .proof h2{font-family:Arial,sans-serif;font-size:16.2px;line-height:24px;font-weight:400;letter-spacing:normal;margin:0 0 49px;color:#070707}
.ref-home .proof>.proof-window{display:block;overflow:hidden;min-height:49px;mask-image:linear-gradient(90deg,transparent,#000 5%,#000 95%,transparent)}
.proof-track{display:flex;width:max-content;animation:proof-slide 29s linear infinite;animation-play-state:paused}
.proof-running .proof-track{animation-play-state:running}
.proof-window:hover .proof-track,.proof-window:focus-within .proof-track{animation-play-state:paused}
.proof-group{display:flex;flex:none;gap:16px;padding-right:16px;align-items:center}
.ref-home .proof-item{flex:0 0 162px;display:inline-flex;justify-content:center;align-items:center;gap:8px;height:49px;color:#101110;font:650 16px/1.1 Arial,sans-serif;white-space:nowrap}
.proof-item svg{width:21px;height:21px;flex:none}
.ref-home .proof-control{position:absolute;right:0;top:43px;border:1px solid #e1e5e1;background:white;padding:0;border-radius:50%;width:30px;height:30px;font-size:12px}
.proof-control:hover{background:#f5f7f5}
@keyframes proof-slide{from{transform:translate3d(0,0,0)}to{transform:translate3d(-50%,0,0)}}
@media(max-width:660px){.ref-home .proof{width:calc(100% - 34px);min-height:172px;padding:36px 0}.ref-home .proof h2{padding:0 35px;margin-bottom:30px}.ref-home .proof-control{top:33px}.ref-home .proof-item{flex-basis:144px;font-size:14px}}
@media(prefers-reduced-motion:reduce){
 .proof-track{animation:none;transform:none}
 .proof-group[aria-hidden=true]{display:none}
 .ref-home .proof>.proof-window{overflow-x:auto;mask-image:none}
 .ref-home .proof-control{display:none}
}
/* Third section: a left-aligned statement that inks in as the page scrolls. */
.ref-home .manifesto{width:min(100% - 64px,1076px);min-height:453px;padding:64px 0;display:flex;align-items:center;text-align:left}
.ref-home .manifesto h2{width:100%;max-width:none;margin:0;font-family:Arial,sans-serif;font-size:clamp(35px,4.22vw,66px);line-height:.9;font-weight:400;letter-spacing:-.045em;color:#070707}
.manifesto-word{white-space:normal}
@supports(animation-timeline: view()){
 .ref-home .manifesto-word{animation-name:manifesto-ink-v2;animation-timing-function:linear;animation-fill-mode:both;animation-timeline:--manifesto;animation-range:cover var(--start) cover var(--end)}
 @keyframes manifesto-ink-v2{from{color:#b1b2b1}to{color:#070707}}
}
@media(max-width:660px){
 .ref-home .manifesto{width:calc(100% - 38px);min-height:0;padding:68px 0}
 .ref-home .manifesto h2{font-size:clamp(34px,8.2vw,48px);line-height:.98}
}
@media(prefers-reduced-motion:reduce){.ref-home .manifesto-word{animation:none;color:#070707}}
/* Fourth section: reference-sized image field and staggered glass-card row. */
.ref-home .strength{padding:113px 0;background:#dbe5db;isolation:isolate}
.ref-home .strength::before{background:none}
.strength-image{position:absolute;inset:0;z-index:-1;width:100%;height:100%;display:block;object-fit:contain;object-position:center 74%;opacity:.86;mix-blend-mode:multiply;mask-image:radial-gradient(ellipse 54% 66% at 52% 70%,#000 40%,#0009 65%,transparent 100%)}
.ref-home .strength>.shell{width:min(100% - 64px,1296px)}
.ref-home .strength h2{width:min(100%,636px);min-height:129px;margin:0 auto;font:400 clamp(39px,4.22vw,66px)/.9 Arial,sans-serif;letter-spacing:-.035em}
.ref-home .strength>.shell>p{width:min(100%,445px);min-height:82px;margin:25px auto 0;color:#070707;font:400 18.2px/27.3px Arial,sans-serif}
.ref-home .strength-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:20px;margin-top:65px}
.ref-home .strength-grid article{min-height:274px;padding:24px;border-radius:16px;background:rgba(0,0,0,.5);color:#fff;backdrop-filter:blur(32px);transition-delay:var(--card-delay,0ms)}
.ref-home .strength-grid h3{min-height:72px;font:400 24.3px/1.3 Arial,sans-serif;letter-spacing:-.022em}
.ref-home .strength-grid p{margin:32px 0 0;color:#fff;font:400 16.2px/24.3px Arial,sans-serif}
@supports(animation-timeline:view()){
 .strength{view-timeline-name:--strength;view-timeline-axis:block}
 .strength-image{animation:strength-image-travel linear both;animation-timeline:--strength;animation-range:cover 6% cover 82%}
 @keyframes strength-image-travel{from{transform:translateY(72px) scale(.95);opacity:0}to{transform:translateY(-8px) scale(1);opacity:.86}}
}
@media(max-width:950px){.ref-home .strength-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ref-home .strength-grid article{min-height:220px}}
@media(max-width:660px){
 .ref-home .strength{padding:66px 0}
 .ref-home .strength>.shell{width:calc(100% - 34px)}
 .ref-home .strength h2,.ref-home .strength>.shell>p{min-height:0}
 .ref-home .strength>.shell>p{margin-top:16px;font-size:16.2px}
 .ref-home .strength-grid{gap:12px;margin-top:60px}
 .ref-home .strength-grid article{min-height:170px;padding:16px}
 .ref-home .strength-grid h3{min-height:0;font-size:20px}
 .ref-home .strength-grid p{margin-top:14px;font-size:14px;line-height:1.48}
 .strength-image{object-fit:cover;object-position:center}
}
@media(prefers-reduced-motion:reduce){.strength-image{animation:none;transform:none;opacity:.86}.ref-home .strength-grid article{transition-delay:0ms}}
/* Fifth section: the scrolling three-panel composition and real product counts. */
.ref-home .metrics{min-height:822px;padding:65px 0 64px;overflow:hidden;text-align:center;view-timeline-name:--metrics;view-timeline-axis:block}
.ref-home .metrics h2{width:min(100% - 40px,856px);max-width:none;min-height:129px;margin:0 auto 49px;font:400 clamp(42px,4.22vw,66px)/.9 Arial,sans-serif;letter-spacing:-.035em;color:#070707}
.metric-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:min(100% - 48px,1332px);gap:24px;margin:auto}
.metric-card{position:relative;min-width:0;min-height:515px;overflow:hidden;border-radius:24px;text-align:left;background:#070707;color:#fff}
.metric-card h3{font:400 24.3px/1.28 Arial,sans-serif;letter-spacing:-.025em}
.metric-card .metric-kicker{margin-bottom:15px;font:400 18.2px/27px Arial,sans-serif;color:#474747}
.metric-card p{font:400 18.2px/1.45 Arial,sans-serif}
.metric-input{background:#d2d5d0;color:#070707}
.metric-input>div{padding:24px;position:relative;z-index:1}
.metric-input>div>p:last-child{margin-top:9px}
.metric-input img{position:absolute;inset:auto 0 0;width:100%;height:68%;object-fit:cover;object-position:55% center}
.metric-network{background:#000;isolation:isolate}
.metric-network svg{position:absolute;inset:0;width:100%;height:100%;z-index:-1}
.metric-network p{position:absolute;bottom:54px;left:30px;color:#fff;max-width:270px}
.metric-result{padding:24px}
.metric-result .metric-kicker{color:#45ed7d}
.metric-count{display:block;margin:14px 0 8px;color:#fbfbfb;font:400 clamp(55px,5.1vw,82px)/1 Arial,sans-serif;letter-spacing:-.065em;font-variant-numeric:tabular-nums}
.ref-home .metric-caption{color:#fbfbfb;font-size:24.3px;line-height:1.3;max-width:17ch}
.metric-sr{position:absolute;clip-path:inset(50%);overflow:hidden;width:1px;height:1px}
.metric-points{animation:metric-signal 3.1s ease-in-out infinite alternate}
@keyframes metric-signal{from{opacity:.38}to{opacity:1}}
@supports(animation-timeline:view()){
 @media(min-width:861px){
  .metric-grid{animation:metric-columns linear both;animation-timeline:--metrics;animation-range:cover 10% cover 48%}
  @keyframes metric-columns{from{grid-template-columns:minmax(0,.08fr) minmax(0,1fr) minmax(0,.08fr)}to{grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr)}}
  .metric-input>div,.metric-input img,.metric-result>*{animation:metric-content linear both;animation-timeline:--metrics;animation-range:cover 25% cover 49%}
  @keyframes metric-content{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
 }
}
@media(max-width:860px){.ref-home .metrics{min-height:0;padding:59px 0}.ref-home .metrics h2{min-height:0;margin-bottom:30px}.metric-grid{width:calc(100% - 34px);gap:12px}.metric-card{min-height:395px}.metric-input>div,.metric-result{padding:17px}.metric-network p{bottom:19px;left:14px;right:14px}}
@media(max-width:660px){.metric-grid{grid-template-columns:1fr}.metric-card{min-height:330px}.metric-network{min-height:370px}.metric-input img{height:59%}}
@media(prefers-reduced-motion:reduce){.metric-grid,.metric-input>div,.metric-input img,.metric-result>*,.metric-points{animation:none}}
/* Sixth section: the measured small/wide, wide/small, small/wide product grid. */
.ref-home .products{width:min(100% - 64px,1076px);padding:90px 0 112px}
.ref-home .products h2{width:min(100%,856px);min-height:129px;max-width:none;margin:0 auto 89px;text-align:center;font:400 clamp(40px,4.22vw,66px)/.9 Arial,sans-serif;letter-spacing:-.035em;color:#070707}
.ref-home .products .mosaic{grid-template-columns:repeat(5,minmax(0,1fr));gap:24px}
.ref-home .product-tile{position:relative;grid-column:span 2;display:block;min-height:385px;min-width:0;overflow:hidden;isolation:isolate;border-radius:24px;background:#f5f5f5;color:#070707;transition-delay:var(--tile-delay,0ms)}
.ref-home .product-tile:is(.tile1,.tile2,.tile5){grid-column:span 3}
.product-tile:is(.tile1,.tile2,.tile5){color:#fff}
.product-tile.tile1{background:#232522}.product-tile.tile2{background:#3f463f}.product-tile.tile3{background:#dbe5db}.product-tile.tile5{background:#131711}
.product-photo{position:absolute;inset:0;z-index:-2;width:100%;height:100%;object-fit:cover;object-position:center;transition:transform .55s cubic-bezier(.2,.65,.3,1)}
.product-tile.tile0 .product-photo{top:auto;height:75%;object-position:56% 70%}
.product-tile.tile0:before,.product-tile.tile2:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,#f5f5f5 12%,#f5f5f5e8 27%,transparent 62%)}
.product-tile.tile2:before{background:linear-gradient(108deg,#3f463f 0%,#3f463fbd 44%,transparent 87%)}
.product-tile:hover .product-photo,.product-tile:focus-visible .product-photo{transform:scale(1.05)}
.product-copy{padding:31px 32px;max-width:395px;position:relative;z-index:1}
.ref-home .product-copy h3{font:400 28.4px/1.2 Arial,sans-serif;letter-spacing:-.03em}
.ref-home .product-copy p{margin-top:12px;font:400 16.2px/24.3px Arial,sans-serif;color:inherit;max-width:33ch}
.product-tile.tile1 .product-copy,.product-tile.tile5 .product-copy{max-width:min(68%,420px)}
.tile-arrow{position:absolute;bottom:31px;left:32px;display:grid;place-items:center;width:40px;height:40px;background:#fff;border-radius:50%;color:#070707;font-size:21px;transition:transform .22s ease}
.product-tile:is(:hover,:focus-visible) .tile-arrow{transform:translate(3px,-3px)}
.tile-thumbnails{position:absolute;right:32px;top:0;bottom:0;width:25%;overflow:hidden;z-index:-1}
.thumb-track{animation:mini-tile-loop 12s linear infinite;animation-play-state:paused}
.revealed .thumb-track{animation-play-state:running}
.thumb-track>div{display:grid;gap:9px;padding-bottom:9px}
.thumb-track span{display:grid;place-items:center;aspect-ratio:1;border-radius:9px;background:#dbe5db;color:#17271d;font:600 14px/1.15 Arial,sans-serif;text-align:center;padding:5px}
.thumb-track span:nth-child(2){background:#e1d9ca}.thumb-track span:nth-child(3){background:#b4c2b6}
@keyframes mini-tile-loop{to{transform:translateY(-50%)}}
.tile-device{position:absolute;right:8%;bottom:-28px;width:47%;max-width:227px;min-height:240px;border-radius:27px;padding:21px 14px;background:#fcfdfb;border:5px solid #222b22;color:#18231a;box-shadow:0 15px 30px #13201846;transform:rotate(-10deg);z-index:-1}
.tile-device span{display:block;background:#dbe5db;margin:12px 0;padding:7px;border-radius:6px;font:600 13px/1.25 Arial,sans-serif}.tile-device i{display:block;width:77%;height:8px;margin:11px 0;background:#e0e6df;border-radius:8px}.tile-device i:nth-of-type(2){width:62%}
.tile-links{position:absolute;inset:auto 0 0;width:100%;height:78%;z-index:-1}
@media(max-width:760px){
 .ref-home .products{width:calc(100% - 34px);padding:64px 0 76px}
 .ref-home .products h2{min-height:0;margin-bottom:32px}
 .ref-home .products .mosaic{grid-template-columns:1fr;gap:14px}
 .ref-home .product-tile:nth-child(n){grid-column:span 1;min-height:300px}
 .product-copy{padding:23px}.ref-home .product-copy h3{font-size:25px}.ref-home .product-copy p{font-size:15px;line-height:1.4}
 .tile-arrow{left:23px;bottom:23px}.tile-thumbnails{right:15px}
}
@media(prefers-reduced-motion:reduce){.thumb-track{animation:none}.tile-arrow,.product-photo{transition:none}}
/* Seventh section: the measured number rail paired with a responsive device view. */
.ref-home .workflow{width:min(100% - 64px,1296px);padding:113px 0 116px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,632px);column-gap:74px;align-items:start;min-height:863px}
.workflow-copy{padding-left:49px}
.ref-home .workflow h2{max-width:507px;min-height:49px;margin:0 0 81px;text-align:left;font:400 clamp(35px,3.16vw,50px)/.9 Arial,sans-serif;letter-spacing:-.042em;color:#070707}
.workflow .step-list{border-left:1px solid #d6ded6}
.workflow .step-list>div{min-height:72px;border:0;border-left:2px solid transparent;margin-left:-1px;padding:14px 0 14px 46px}
.workflow .step-list>.step-active{min-height:96px;border-left-color:#45ed7d}
.ref-home .workflow .step-list button{display:block;padding:0;font:400 clamp(20px,2.05vw,29px)/1.25 Arial,sans-serif;color:#687468;text-align:left;letter-spacing:-.025em}
.ref-home .workflow .step-list .step-active button{color:#070707}
.ref-home .workflow .step-list p{font:400 16.2px/24.3px Arial,sans-serif;margin-top:6px;padding:0;color:#474747}
.ref-home .step-play{border:0;background:none;text-decoration:underline;text-underline-offset:3px;margin:14px 0 0 48px;color:#354c3b;font:400 13px Arial,sans-serif}
.ref-home .workflow .device-stage{position:relative;min-height:0;height:auto;aspect-ratio:1;border-radius:24px;padding:0;overflow:hidden;background:transparent;display:grid;place-items:start center;margin-top:2px;isolation:isolate}
.workflow .device-stage::before{content:"";position:absolute;inset:29% 0 0;background:#e8eee8;border-radius:24px;z-index:-1}
.ref-home .workflow .device{width:min(67%,422px);min-height:0;height:110%;margin:0;transform:none;border-radius:53px;border:9px solid #101510;background:#f5f6f3;box-shadow:0 0 0 3px #c5cbc1;animation:none;overflow:hidden;position:relative}
.workflow .notch{width:126px;height:27px;background:#101510;border-radius:0 0 17px 17px}
.device-bar{display:flex;justify-content:space-between;align-items:center;padding:13px 23px 0;color:#253126;font:700 12px Arial,sans-serif}
.ref-home .workflow .screen{padding:15px 20px;min-height:0;background:#f6f7f4;display:block;height:100%}
.demo-app{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #d7ded5;padding:9px 0 17px}
.ref-home .demo-app small{font:740 20px Arial,sans-serif;color:#111411;letter-spacing:-.04em}
.demo-section-title{font:680 18px/1.17 Arial,sans-serif;letter-spacing:-.02em;margin:21px 0 13px;color:#182418}
.demo-source{background:#fff;display:flex;align-items:center;gap:9px;padding:14px 11px;border-radius:13px;border:1px solid #e2e7df;margin:10px 0}
.ref-home .demo-source>span{padding:5px;background:#dbe5db;color:#223726;border-radius:5px;font:700 10px Arial,sans-serif}
.demo-source b,.ref-home .demo-source small{display:block;font:680 13px/1.25 Arial,sans-serif;color:#172417}
.ref-home .demo-source small{font-size:11px;font-weight:400;color:#4c654f}
.demo-source i{font-style:normal;color:#1e6936;margin-left:auto}
.ref-home .demo-bubble{font:400 14px/1.36 Arial,sans-serif;color:#142216;margin:11px 0;padding:12px 13px;border-radius:13px;width:fit-content;max-width:88%;background:#e2eadf}
.ref-home .demo-bubble.outgoing{background:#d3ead7;margin-left:auto}
.demo-input{background:#fff;border:1px solid #d7e0d7;border-radius:10px;margin-top:25px;padding:10px 12px;font:400 12px Arial,sans-serif;color:#536856;display:flex;justify-content:space-between}
.screen-shift-enter-active,.screen-shift-leave-active{transition:opacity .23s ease,transform .27s cubic-bezier(.2,.7,.3,1)}
.screen-shift-enter-from{opacity:0;transform:translateY(11px)}.screen-shift-leave-to{opacity:0;transform:translateY(-8px)}
@media(max-width:1050px){.ref-home .workflow{min-height:0;grid-template-columns:1fr 1fr;gap:30px;padding:80px 0}.workflow-copy{padding-left:12px}.ref-home .workflow h2{margin-bottom:41px}.workflow .step-list>div{padding-left:17px}.ref-home .step-play{margin-left:18px}}
@media(max-width:660px){.ref-home .workflow{width:calc(100% - 34px);grid-template-columns:1fr;gap:25px;padding:59px 0}.workflow-copy{padding-left:0}.ref-home .workflow h2{min-height:0;margin-bottom:30px}.workflow .step-list>div{min-height:59px}.workflow .step-list>.step-active{min-height:78px}.ref-home .workflow .device{width:min(78%,280px);border-radius:36px;border-width:6px}.workflow .notch{width:85px;height:19px}.ref-home .workflow .screen{padding-inline:13px}.demo-section-title{margin-top:16px}.demo-source{padding:9px}.device-bar{padding-inline:16px}}
@media(prefers-reduced-motion:reduce){.screen-shift-enter-active,.screen-shift-leave-active{transition:none}}
/* Eighth section: dark frame, one wide story, two stacked markers, one tall photo. */
.ref-home .case-section{width:min(100% - 64px,1296px);padding:81px 0;min-height:881px}
.ref-home .case-section>h2{width:min(100%,856px);min-height:65px;margin:0 0 64px;font:400 clamp(42px,4.22vw,66px)/.9 Arial,sans-serif;letter-spacing:-.035em;color:#070707}
.ref-home .case-section .case-grid{display:grid;grid-template-columns:minmax(0,2.1127fr) repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(247px,auto));padding:32px;gap:32px;background:#000;border-radius:24px;min-height:590px}
.ref-home .case-grid>*{min-height:0;border-radius:24px}
.ref-home .case-grid .case-copy{grid-column:1;grid-row:1 / 3;background:#232522;color:#fff;padding:clamp(23px,3.2vw,52px);display:flex;flex-direction:column;align-items:flex-start}
.ref-home .case-copy>span{font:650 11px/1.2 Arial,sans-serif;letter-spacing:.11em}
.ref-home .case-copy h3{margin:35px 0 19px;max-width:18ch;font:400 clamp(30px,3.3vw,49px)/1.05 Arial,sans-serif;letter-spacing:-.04em}
.ref-home .case-copy p{max-width:39ch;color:#f4f5f4;font:400 18.2px/1.55 Arial,sans-serif}
.ref-home .case-copy a{display:inline-flex;gap:10px;align-items:center;margin-top:auto;padding-top:25px;color:#fff;font:550 15px Arial,sans-serif}
.case-copy a:hover{text-decoration:underline}
.ref-home .case-grid .case-outcome{display:flex;justify-content:flex-end;padding:24px;background:#111112;color:#fff;transition-delay:100ms}
.ref-home .case-grid .case-outcome.light{background:#dbe5db;color:#070707;transition-delay:190ms}
.case-one{grid-column:2;grid-row:1}.case-two{grid-column:2;grid-row:2}
.ref-home .case-outcome>b{font:400 clamp(43px,5vw,75px)/1 Arial,sans-serif;letter-spacing:-.06em;margin:8px 0}
.ref-home .case-outcome>span:first-child{font-size:13px}.ref-home .case-outcome>span:last-child{font-size:17px}
.ref-home .case-grid .case-photo{grid-column:3;grid-row:1 / 3;width:100%;height:100%;object-fit:cover;object-position:47% center;transition-delay:265ms}
@media(max-width:900px){
 .ref-home .case-section{min-height:0;padding:73px 0}
 .ref-home .case-section>h2{min-height:0;margin-bottom:40px}
 .ref-home .case-section .case-grid{grid-template-columns:1fr 1fr;grid-template-rows:auto auto auto;min-height:0;gap:14px;padding:18px}
 .ref-home .case-grid .case-copy{grid-column:1 / 3;grid-row:1}
 .case-one{grid-column:1;grid-row:2}.case-two{grid-column:2;grid-row:2}
 .ref-home .case-grid .case-photo{grid-column:1 / 3;grid-row:3;height:clamp(220px,52vw,400px)}
}
@media(max-width:660px){.ref-home .case-section{width:calc(100% - 34px);padding:59px 0}.ref-home .case-section .case-grid{gap:10px;padding:11px}.ref-home .case-grid .case-outcome{padding:15px}}
@media(prefers-reduced-motion:reduce){.ref-home .case-grid>*{transition-delay:0ms}}
/* Ninth section: image-first square cards with captions and controlled horizontal scrolling. */
.ref-home .industries{width:min(100% - 64px,1296px);padding:81px 0 25px;min-height:708px}
.ref-home .industries .section-head{min-height:84px;margin-bottom:65px;align-items:flex-start}.ref-home .industries .section-head>div{align-self:center}
.ref-home .industries h2{font:400 clamp(42px,4.22vw,66px)/.9 Arial,sans-serif;letter-spacing:-.035em;color:#070707}
.ref-home .industries .circle-btn{background:#fff;border:1px solid #dfe3df;width:46px;height:46px;font-size:20px}
.ref-home .industries .circle-btn:disabled{opacity:.34;cursor:default}
.ref-home .industry-row{display:flex;align-items:flex-start;width:calc(100% + max(0px,(100vw - 1296px)/2));gap:24px;padding:0 24px 13px 0;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.ref-home .industry-row article{flex:0 0 306px;min-width:0;scroll-snap-align:start;background:transparent;border-radius:0}
.case-image-link{position:relative;display:block;aspect-ratio:1;border-radius:22px;overflow:hidden;background:#dbe5db}
.ref-home .case-image-link img{width:100%;height:100%;object-fit:cover;transition:transform .55s cubic-bezier(.2,.65,.3,1)}
.case-image-link:is(:hover,:focus-visible) img{transform:scale(1.07)}
.case-image-link span{position:absolute;display:grid;place-items:center;bottom:15px;right:15px;border-radius:50%;background:#fff;width:40px;height:40px;font:400 29px/1 Arial,sans-serif;color:#070707;transition:transform .22s ease}
.case-image-link:is(:hover,:focus-visible) span{transform:rotate(12deg)}
.ref-home .industry-row h3{margin:15px 0 0;padding:0;font:400 28.4px/1.15 Arial,sans-serif;letter-spacing:-.03em}
.ref-home .industry-row p{margin:15px 0 0;padding:0;font:400 17px/1.4 Arial,sans-serif;color:#474747}
@media(max-width:660px){.ref-home .industries{width:calc(100% - 34px);padding:59px 0;min-height:0}.ref-home .industries .section-head{min-height:0;margin-bottom:32px}.ref-home .industries .industry-row{width:calc(100% + 17px);gap:13px}.ref-home .industry-row article{flex-basis:min(77vw,306px)}}
@media(prefers-reduced-motion:reduce){.case-image-link img,.case-image-link span{transition:none}}
/* Tenth section: left questions, right square editorial image. */
.ref-home .questions{width:min(100% - 64px,1296px);min-height:753px;padding:113px 0 114px;display:grid;grid-template-columns:minmax(0,603px) minmax(0,526px);align-items:start;justify-content:space-between;gap:30px}
.ref-home .questions-copy{padding-top:7px}
.ref-home .questions h2{width:min(100%,445px);min-height:98px;margin:0 0 49px;font:400 clamp(35px,3.16vw,50px)/.9 Arial,sans-serif;letter-spacing:-.04em;color:#070707}
.ref-home .questions>img{width:100%;height:auto;max-height:none;aspect-ratio:1;object-position:55% center;border-radius:24px;transition-delay:120ms}
.ref-home .question{border-bottom:1px solid #dfe4df}
.ref-home .question button{font:400 18.2px/27px Arial,sans-serif;color:#070707;padding:13px 0;min-height:53px}
.ref-home .question:first-of-type button{padding-top:0;min-height:43px}
.ref-home .question button span{display:grid;place-items:center;border-radius:100%;width:29px;height:29px;background:#eef3ed;font-size:18px}
.ref-home .question-body{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .28s ease,opacity .24s ease}
.ref-home .question-open .question-body{grid-template-rows:1fr;opacity:1}
.question-body>div{overflow:hidden}
.ref-home .question-body p{font:400 16.2px/24.3px Arial,sans-serif;color:#686662;padding:0 0 16px}
@media(max-width:850px){.ref-home .questions{min-height:0;padding:76px 0;gap:25px}.ref-home .questions h2{margin-bottom:30px}}
@media(max-width:660px){.ref-home .questions{width:calc(100% - 34px);grid-template-columns:1fr;padding:59px 0}.ref-home .questions h2{min-height:0;margin-bottom:27px}}
@media(prefers-reduced-motion:reduce){.ref-home .question-body,.ref-home .questions>img{transition:none}}
.quick{width:min(100% - 96px,1296px);padding:81px 0;font-family:Arial,sans-serif}.quick-intro{min-height:269px;text-align:center}.quick-intro h2{font-size:clamp(40px,4.26vw,64.8px);font-weight:600;line-height:1;letter-spacing:-.065em}.quick-intro p{max-width:445px;margin:16px auto 0;font-size:18px;line-height:24px}.quick-intro .btn{margin-top:24px;min-height:54px}.quick-grid{gap:24px}.quick-grid article{position:relative;isolation:isolate;min-height:clamp(410px,38.33vw,583px);display:flex;align-items:flex-start;border-radius:22px;background:#dbe5db;color:#080908}.quick-grid article:first-child{background:#202b24;color:white}.quick-grid article::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(#dbe5db 5%,#dbe5dbf5 19%,#dbe5db00 65%)}.quick-grid article:first-child::after{background:linear-gradient(#131d17 5%,#131d17ee 19%,#131d1700 65%)}.quick-grid article img{position:absolute;z-index:-2;width:100%;height:100%;inset:0;object-fit:cover;object-position:50% 66%}.quick-copy{padding:32px}.quick-grid .quick-copy h3,.quick-grid .quick-copy p,.quick-grid .quick-copy a{padding:0}.quick-grid .quick-copy h3{font-size:28.35px;font-weight:600;line-height:1.12}.quick-grid .quick-copy p{font-size:16.2px;line-height:1.45;max-width:413px;margin:22px 0 15px;color:inherit}.quick-grid .quick-copy a{display:inline-flex;gap:7px;padding-block:6px;border-bottom:1px solid currentColor}.quick-grid .quick-copy a:hover{text-decoration:underline}@media(max-width:660px){.quick{width:calc(100% - 34px);padding:54px 0}.quick-intro{min-height:230px}.quick-grid article{min-height:430px}.quick-copy{padding:22px}}
.resources{width:min(100% - 96px,1296px);padding:113px 0 114px;font-family:Arial,sans-serif}.resource-head{display:flex;align-items:center;justify-content:space-between;gap:20px;min-height:65px;margin-bottom:65px}.resources .resource-head h2{font-size:clamp(39px,4.26vw,64.8px);font-weight:600;line-height:1;letter-spacing:-.065em;max-width:856px;text-align:left;margin:0}.resource-head .btn{min-height:43px}.resource-grid{gap:24px}.resource-grid article{background:transparent;border-radius:0;min-height:456px;display:flex;flex-direction:column;align-items:flex-start;min-width:0;overflow:visible}.resource-grid article>img{width:100%;height:auto;aspect-ratio:416/249;border-radius:16px;object-fit:cover}.resource-grid article>h3{font-size:clamp(22px,2.13vw,32px);font-weight:600;line-height:1.04;min-height:78px;padding:0;margin:16px 0 0}.resource-grid article>button{border:0;padding:6px 0;margin-top:38px;text-align:left;font-weight:600}.resource-grid article>button:hover{text-decoration:underline}.resource-tag{border:1px solid #c4c9c4;border-radius:100px;padding:2px 8px;margin-top:12px;font-size:13px}.resource-grid article>p{padding:12px 0 0;margin:0}@media(max-width:660px){.resources{width:calc(100% - 34px);padding:55px 0}.resource-head{margin-bottom:26px;display:grid}.resource-head .btn{justify-self:start}.resource-grid article{min-height:0}.resource-grid article>h3{min-height:0}.resource-grid article>button{margin-top:10px}.resource-grid{gap:36px}}
.closing-wrap{padding:0;overflow:hidden}.closing{display:block;text-align:center;padding:113px 0 0;background:transparent;color:var(--ink);border-radius:0;font-family:Arial,sans-serif;min-height:947px}.closing-copy h2{font-size:clamp(44px,5.33vw,81px);line-height:1;letter-spacing:-.07em;font-weight:600;max-width:770px;margin:0 auto}.closing-copy p{margin:25px auto 0;max-width:636px;min-height:69px;line-height:1.28;font-size:18.22px;color:var(--ink)}.closing-copy>.btn{min-width:168px;min-height:60px;margin-top:49px}.closing>img{width:340px;height:340px;object-fit:cover;object-position:50% 50%;margin:48px auto 0;border-radius:22px 22px 0 0;transition:transform .75s cubic-bezier(.16,1,.3,1);transform:translateY(100%)}.closing.revealed>img{transform:translateY(0)}@media(max-width:660px){.closing{min-height:0;padding-top:65px;width:calc(100% - 34px)}.closing-copy p{min-height:0}.closing-copy>.btn{margin-top:28px}.closing-break{display:none}.closing>img{width:min(100%,340px);height:auto;aspect-ratio:1;margin-top:32px}}@media(prefers-reduced-motion:reduce){.closing>img{transition:none;transform:none}}
.nav-brand{display:flex;align-items:center;gap:17px;white-space:nowrap}
.ref-home .top .brand{font-family:Arial,sans-serif;font-size:23px;letter-spacing:-.052em}
.nav-segment{display:flex;align-items:center;gap:2px;border:1px solid #e5e7e5;box-shadow:0 0 0 2px #f8f8f8;border-radius:999px;padding:3px;font:600 13px/1.1 Arial,sans-serif}
.nav-segment a{padding:8px 12px;border-radius:999px}
.nav-segment a[aria-current]{background:#dbe5db}
.ref-home .top .nav-links,.ref-home .top .nav-actions{gap:clamp(11px,1.7vw,28px);font:500 14px/1.25 Arial,sans-serif}
.nav-group{position:relative}
.ref-home .nav-trigger,.ref-home .nav-mobile{background:none;border:0;padding:10px 0;display:flex;align-items:center;gap:8px;white-space:nowrap}
.nav-trigger[aria-expanded=true] svg{transform:rotate(180deg)}
.nav-trigger svg{transition:transform .2s ease}
.ref-home .nav-mobile{display:none}
.nav-panel{position:absolute;top:100%;left:-14px;z-index:8;min-width:202px;background:white;border:1px solid #e5e8e5;border-radius:16px;padding:5px;box-shadow:0 14px 32px #0d24171a;animation:nav-reveal .2s ease both}
@keyframes nav-reveal{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}
.nav-panel a{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:9px 11px;border-radius:10px;text-decoration:none!important}
.nav-panel a:hover,.nav-panel a:focus-visible{background:#eef3ee}
.ref-home .top .nav-actions>.btn{height:43px;min-height:43px;padding:0 16px;font:600 14px/1.25 Arial,sans-serif;background:#070707}

.ref-home .top .nav{width:min(100% - 96px,1296px);gap:18px}.ref-home .top .nav-links{margin-inline:auto}.ref-home .top .nav-actions{gap:16px}.ref-home .nav-trigger:hover{text-decoration:underline}.nav-panel a>span{color:#38704c}
@media(max-width:1150px){.nav-segment{display:none}}
@media(max-width:860px){.ref-home .top .nav{width:calc(100% - 34px);min-height:65px;gap:10px}.ref-home .nav-mobile{display:flex;order:3;font-size:14px}.ref-home .top .nav-links{display:none;position:absolute;top:100%;left:0;right:0;max-height:75vh;overflow:auto;background:white;padding:10px 20px 18px;border-bottom:1px solid #e7e7e7}.ref-home .top .nav-links-open{display:block}.ref-home .nav-trigger{width:100%;justify-content:space-between;padding:12px 0}.nav-panel{position:static;box-shadow:none}.ref-home .top .nav-actions{margin-left:auto;gap:10px}}
@media(max-width:660px){.ref-home .top .brand{font-size:19px}.ref-home .nav-mobile span:first-child{display:none}.ref-home .nav-mobile span:last-child{font-size:23px}.ref-home .top .nav-actions>.btn{height:38px;min-height:38px;padding:0 11px;font-size:12px}}
@media(prefers-reduced-motion:reduce){.nav-panel{animation:none}.nav-trigger svg{transition:none}}
.footer{background:#f5f5f5;color:#1a1a1a;font-family:Arial,sans-serif}.footer-shell{width:min(100% - 96px,1296px);padding-top:65px;min-height:843px}.footer .footer-statement{font-size:clamp(34px,3.2vw,48.6px);line-height:1;letter-spacing:-.055em;font-weight:600;max-width:526px;min-height:146px;color:#1a1a1a}.footer-groups{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:24px;margin-top:81px;min-height:385px}.footer-groups>div{display:flex;flex-direction:column;align-items:flex-start;gap:12px}.footer .footer-groups h2{font:600 14px/18px Arial,sans-serif;letter-spacing:0;color:#656261;margin:0 0 14px}.footer-groups a,.footer-end>a:last-child{font-size:14px;line-height:1.3}.footer-end{display:flex;justify-content:space-between;align-items:center;padding:26px 0 20px;border-top:1px solid #dadada}.footer .footer-note{border-top:1px solid #dadada;padding:20px 0 24px;color:#656261;font-size:13px}@media(max-width:860px){.footer-shell{width:calc(100% - 34px);min-height:0;padding-top:50px}.footer .footer-statement{min-height:0}.footer-groups{grid-template-columns:repeat(3,minmax(0,1fr));gap:29px 16px;margin:45px 0;min-height:0}}@media(max-width:420px){.footer-groups{grid-template-columns:repeat(2,minmax(0,1fr))}}
.quick-intro p{min-height:49px;font-size:16.2px;line-height:24.3px}.quick-intro .btn{margin-top:32px;min-height:43px;height:43px;width:172px;padding:0 14px;font-size:14px;font-weight:500;line-height:1.2}.quick-grid article{border-radius:12px}.quick-grid article:first-child{background:#1a1a1a}.quick-grid article::after{content:none}.quick-grid article img{object-position:center;object-fit:cover}.quick-grid .quick-copy h3{font-weight:500}.quick-grid .quick-copy a{font-size:14px}.quick .qa-word{display:inline-block;white-space:pre;clip-path:inset(-.12em -.04em -.13em)}.quick .qa-letter{display:inline-block}.quick [data-heading].awaiting:not(.revealed) .qa-letter{transform:translateY(108%)}.quick [data-heading].awaiting.revealed .qa-letter{animation:setup-letter-rise .68s cubic-bezier(.22,.75,.25,1) both;animation-delay:var(--qa-delay)}@keyframes setup-letter-rise{from{transform:translateY(108%)}to{transform:translateY(0)}}@media(max-width:660px){.quick-grid article img{object-fit:contain;object-position:center bottom}}@media(prefers-reduced-motion:reduce){.quick .qa-letter{transform:none!important;animation:none!important}}
.ref-home .hero-line{white-space:nowrap;clip-path:inset(-.08em -.02em -.1em)}.ref-home .hero-word{animation:none;overflow:hidden;vertical-align:baseline}.hero-letter{display:inline-block;animation:hero-letter-up .72s cubic-bezier(.19,.79,.26,1) both;animation-delay:var(--letter-delay,0ms)}@keyframes hero-letter-up{from{transform:translateY(112%)}to{transform:translateY(0)}}.ref-home .hero .video-shell video{object-fit:contain;background:#16231c}.ref-home .hero .video-shell .play{position:absolute;inset:0;width:100%;height:100%;transform:none;scale:none;border:0;border-radius:0;background:transparent;backdrop-filter:none;display:grid;place-items:center;padding:0}.ref-home .hero .video-shell .play:focus-visible{outline-offset:-7px}.hero-play-icon{display:grid;place-items:center;width:61px;height:61px;border:1px solid #b8c5b9;border-radius:50%;background:#1a231ca6;backdrop-filter:blur(24px);color:#fff;transition:background .2s ease,scale .2s ease}.ref-home .hero .play:hover .hero-play-icon{background:#151b16;scale:1.06}@media(max-width:660px){.ref-home .hero h1{font-size:clamp(25px,8.6vw,52px);line-height:.98;letter-spacing:-.044em}.hero-play-icon{width:52px;height:52px}}@media(prefers-reduced-motion:reduce){.hero-letter{animation:none;transform:none}.hero-play-icon{transition:none}}
.metric-grid{width:min(100% - 48px,1296px);gap:6px;container-type:inline-size}.metric-input{background:#dce3da}.metric-input img{height:68%;object-fit:cover;object-position:center bottom}.metric-input>div{padding:33px 25px}.metric-input>div>p:last-child{font-size:16px;margin-top:6px}.metric-input .metric-kicker{margin-bottom:16px}.metric-input h3 strong{font-weight:500}.metric-result{padding:37px 0}.metric-result>*:not(.metric-sr){margin-left:25px;margin-right:25px}.metric-count{font-size:clamp(54px,4.26vw,64.8px);line-height:1.1;margin:22px 0 16px}.metric-result .metric-kicker{color:#57e886}.metric-network p{bottom:35px;left:33px;max-width:259px;font-size:18.2px;line-height:1.5}.metric-network svg{object-fit:cover}.metrics .qa-word{display:inline-block;white-space:pre;clip-path:inset(-.12em -.04em -.13em)}.metrics .qa-letter{display:inline-block}.metrics [data-heading].awaiting:not(.revealed) .qa-letter{transform:translateY(108%)}.metrics [data-heading].awaiting.revealed .qa-letter{animation:setup-letter-rise .7s cubic-bezier(.22,.75,.25,1) both;animation-delay:var(--qa-delay)}@supports(animation-timeline:view()){@media(min-width:861px){.metric-grid{animation:metric-panels-refined linear both;animation-timeline:--metrics;animation-range:cover 15% cover 48%}.metric-input>div,.metric-result>*{width:calc((100cqw - 12px)/3 - 50px);box-sizing:content-box}.metric-input>div,.metric-input img,.metric-result>*,.metric-network p{animation:metric-ink-in linear both;animation-timeline:--metrics;animation-range:cover 26% cover 48%}}}@keyframes metric-panels-refined{from{grid-template-columns:minmax(0,0fr) minmax(0,1fr) minmax(0,0fr);gap:0}to{grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:6px}}@keyframes metric-ink-in{from{opacity:0;transform:translateY(10%)}to{opacity:1;transform:translateY(0)}}@media(max-width:860px){.metric-grid{gap:12px;container-type:normal}.metric-input>div,.metric-result{padding:20px}.metric-result>*:not(.metric-sr){margin-left:0;margin-right:0}.metric-network p{bottom:20px;left:20px}}@media(prefers-reduced-motion:reduce){.metrics .qa-letter,.metric-grid,.metric-input>div,.metric-input img,.metric-result>*,.metric-network p{animation:none!important;transform:none!important;opacity:1!important}}
.ref-home .proof>.proof-window{overflow-x:auto;overflow-y:hidden;scrollbar-width:none;overscroll-behavior-inline:contain;touch-action:pan-x pan-y;cursor:grab;user-select:none}.ref-home .proof>.proof-window:active{cursor:grabbing}.ref-home .proof>.proof-window::-webkit-scrollbar{display:none}.proof-window .proof-track{animation:none!important;transform:none!important}.ref-home .proof-item{font-size:17.5px;min-width:0;gap:7px;letter-spacing:-.035em;color:#252a25}.proof-window .proof-item svg{width:28px;height:28px}@media(max-width:660px){.ref-home .proof-item{font-size:16px}.proof-window .proof-item svg{width:25px;height:25px}}
.ref-home .strength h2[data-heading].awaiting,.ref-home [data-heading].awaiting:not(.revealed){opacity:1;transform:none}.ref-home .reveal-word{display:inline-block;white-space:pre;clip-path:inset(-.12em -.04em -.13em)}.ref-home .reveal-letter{display:inline-block}.ref-home [data-heading].awaiting:not(.revealed) .reveal-letter{transform:translateY(108%)}.ref-home [data-heading].awaiting.revealed .reveal-letter{animation:setup-letter-rise .7s cubic-bezier(.22,.75,.25,1) both;animation-delay:var(--letter-delay)}.strength-image{object-fit:contain;object-position:50% 78%;mask-image:radial-gradient(ellipse 59% 71% at 50% 68%,#000 45%,#0008 69%,transparent 100%)}@media(max-width:660px){.ref-home .manifesto{padding-block:32px;min-height:288px}.ref-home .manifesto h2{font-size:32px;line-height:.96}.ref-home .strength{padding:64px 0;min-height:1094px}.ref-home .strength>.shell{width:calc(100% - 32px);max-width:343px}.ref-home .strength h2{font-size:32px;min-height:70px;line-height:.96}.ref-home .strength>.shell>p{min-height:48px;margin-top:16px;font-size:16px;line-height:23px;max-width:325px}.ref-home .strength-grid{grid-template-columns:1fr;gap:16px;margin-top:50px}.ref-home .strength-grid article{min-height:183px;padding:21px}.ref-home .strength-grid h3{font-size:22px}.ref-home .strength-grid p{font-size:16px;line-height:23px;margin-top:15px}.strength-image{height:620px;inset:155px 0 auto;object-fit:cover;object-position:48% center;mask-image:radial-gradient(ellipse 79% 64% at 50% 58%,#000 47%,transparent 100%)}}@media(prefers-reduced-motion:reduce){.ref-home [data-heading] .reveal-letter{animation:none!important;transform:none!important}}
@media(max-width:660px){.ref-home .metrics{padding:32px 0;min-height:568px}.ref-home .metrics h2{font-size:32px;min-height:64px;margin-bottom:56px;line-height:.96}.metrics .metric-grid{display:grid;grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:256px;gap:16px;width:calc(100% - 32px);padding-right:16px;overflow-x:auto;overflow-y:hidden;overscroll-behavior-inline:contain;scroll-snap-type:x mandatory;scrollbar-width:none}.metrics .metric-grid::-webkit-scrollbar{display:none}.metrics .metric-card{min-height:384px;scroll-snap-align:start}.metrics .metric-network{min-height:384px}.metrics .metric-count{font-size:49px}.metrics .metric-grid,.metrics .metric-network p,.metrics .metric-input img,.metrics .metric-result>*{animation:none}}
.ref-home .product-tile .product-art-v2{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:62% center;filter:none}.ref-home .product-tile.tile2{background:#3f463f;color:white}.ref-home .product-tile.tile1{background:#232522;color:white}.ref-home .product-tile.tile3{background:#dbe5db;color:#070707}.ref-home .product-tile.tile4,.ref-home .product-tile.tile0{background:#f5f5f5;color:#070707}.ref-home .product-tile.tile5{background:#dbe5db;color:#070707}.ref-home .product-tile .product-copy p{font-size:16.2px;line-height:24.3px}.ref-home .product-tile:is(.tile1,.tile2) .product-copy p{color:#e8e5e3}.ref-home .product-tile:not(.tile1,.tile2) .product-copy p{color:#474747}.tile-thumbnails{width:34%;right:23px}.thumb-track span>b{margin-right:7px;color:#a6d8b2;font-size:11px}@media(max-width:660px){.ref-home .products{width:calc(100% - 32px);max-width:343px;padding:64px 0}.ref-home .products h2{min-height:64px;margin-bottom:32px;font-size:32px;line-height:.96}.ref-home .products .mosaic{grid-template-columns:1fr;gap:16px}.ref-home .product-tile:nth-child(n){grid-column:1;min-height:343px}.ref-home .product-tile .product-art-v2{object-position:57% center}.ref-home .product-tile .product-copy p{max-width:25ch;font-size:15px;line-height:21px}}
.workflow .phone-pages{display:grid;overflow:hidden}.workflow .phone-pages>.screen{grid-area:1/1}.workflow .phone-pages .screen-shift-enter-active,.workflow .phone-pages .screen-shift-leave-active{transition:transform .35s cubic-bezier(.22,.7,.28,1),opacity .29s ease}.workflow .phone-pages .screen-shift-enter-from{opacity:0;transform:translateY(26px)}.workflow .phone-pages .screen-shift-leave-to{opacity:0;transform:translateY(-20px)}.workflow .phone-pages .screen-shift-leave-active{pointer-events:none}@media(max-width:660px){.ref-home .workflow{width:calc(100% - 32px);padding:64px 0;gap:24px;min-height:815px}.workflow-copy{min-height:305px}.ref-home .workflow h2{font-size:32px;min-height:36px;margin-bottom:24px}.ref-home .workflow .step-list button{font-size:19px}.workflow .step-list>div{min-height:50px}.workflow .step-list>.step-active{min-height:70px}.ref-home .step-play{margin-top:7px}.ref-home .workflow .device-stage{margin:0;width:100%}}@media(prefers-reduced-motion:reduce){.workflow .phone-pages .screen-shift-enter-active,.workflow .phone-pages .screen-shift-leave-active{transition:none}}
.ref-home .case-grid .case-photo{object-position:center;object-fit:cover}.case-image-link .case-explore{display:flex;align-items:center;justify-content:center;gap:5px;width:auto;padding:0 12px;right:12px;bottom:12px;font:600 12px/1 Arial,sans-serif;transform:translateY(6px);opacity:0;transition:opacity .18s ease,transform .22s ease}.case-image-link:is(:hover,:focus-visible) .case-explore{opacity:1;transform:none}@media(max-width:660px){.ref-home .case-section{width:calc(100% - 32px);max-width:343px;padding:48px 0;min-height:759px}.ref-home .case-section>h2{min-height:32px;font-size:32px;margin-bottom:32px}.ref-home .case-section .case-grid{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:auto auto;gap:12px;padding:16px;min-height:0}.ref-home .case-grid .case-copy{grid-column:1/-1;grid-row:1;min-height:380px;padding:24px}.ref-home .case-grid .case-outcome{grid-row:2;min-height:151px;padding:14px}.ref-home .case-grid .case-outcome.case-one{grid-column:1}.ref-home .case-grid .case-outcome.case-two{grid-column:2}.ref-home .case-grid .case-photo{display:none}.ref-home .industries{display:flex;flex-direction:column;min-height:590px;width:calc(100% - 32px);padding:48px 0}.ref-home .industries .section-head{display:contents}.ref-home .industries .section-head h2{order:0;min-height:42px;margin:0 0 32px;font-size:32px;line-height:1}.ref-home .industries .industry-row{order:1;gap:24px;width:calc(100% + 16px);margin-bottom:32px;min-height:340px}.ref-home .industry-row article{flex-basis:238px}.ref-home .industries .section-head>div{order:2;display:flex;gap:12px}.ref-home .industries .circle-btn{width:48px;height:48px}}@media(hover:none){.case-image-link .case-explore{opacity:1;transform:none}}
@media(max-width:660px){.ref-home .workflow .step-list>div{padding-block:11px}.ref-home .questions{width:calc(100% - 32px);max-width:343px;padding:64px 0;min-height:973px;gap:32px}.ref-home .questions>img{grid-row:1;width:100%;height:381px;object-fit:cover}.ref-home .questions-copy{grid-row:2;padding-top:0}.ref-home .questions h2{font-size:32px;line-height:.96;min-height:64px;margin-bottom:27px}.ref-home .question button{min-height:58px}.ref-home .question:first-of-type button{min-height:53px}}
.resource-grid article>.guide-art-btn{display:block;position:relative;width:100%;height:auto;aspect-ratio:416/249;padding:0;margin:0;overflow:hidden;border-radius:16px;background:#dbe5db;isolation:isolate}.guide-art-btn img{width:100%;height:100%;object-fit:cover;transition:transform .4s ease}.guide-art-btn:is(:hover,:focus-visible) img{transform:scale(1.045)}.guide-art-badge{position:absolute;right:12px;bottom:12px;background:#fff;color:#171a17;border-radius:30px;padding:8px 12px;font:600 13px Arial,sans-serif;opacity:.96}.resource-grid article>.resource-tag{margin-top:90px}.closing>img{object-fit:contain;border-radius:0}.closing-wrap{view-timeline-name:--prefooter}.closing-ink{display:inline}@supports(animation-timeline:view()){.closing-ink{animation:closing-dim-in linear both;animation-timeline:--prefooter;animation-range:cover var(--ink-start) cover var(--ink-end)}@keyframes closing-dim-in{from{opacity:.32}to{opacity:1}}}@media(max-width:660px){.quick{width:calc(100% - 32px);max-width:343px;padding:48px 0;min-height:962px}.quick-intro{min-height:224px}.quick-intro h2{font-size:32px}.quick-intro p{min-height:72px}.quick-intro .btn{margin-top:16px}.quick-grid{gap:16px}.quick-grid article{min-height:288px}.quick-grid article:nth-child(2){min-height:320px}.quick-grid article img{height:192px;top:auto;bottom:0}.quick-grid article:nth-child(2) img{height:224px}.quick-copy{padding:20px}.quick-grid .quick-copy p{margin-top:10px}.resources{display:flex;flex-direction:column;width:calc(100% - 32px);max-width:343px;padding:64px 0;min-height:1388px}.resource-head{display:contents}.resources .resource-head h2{order:0;font-size:32px;margin-bottom:32px}.resource-grid{order:1;gap:16px}.resource-grid article{min-height:371px}.resources .resource-head .btn{order:2;align-self:flex-start;margin-top:8px}.resource-grid article>.guide-art-btn{height:206px}.resource-grid article>h3{font-size:25px;margin-top:16px}.resource-grid article>.resource-tag{margin-top:26px}.closing{padding-top:64px;min-height:699px}.closing-copy h2{font-size:42px;line-height:1;min-height:168px}.closing-copy p{min-height:72px;margin-top:24px}.closing-copy>.btn{margin-top:35px;min-height:56px;min-width:156px}.closing>img{width:256px;height:256px;margin-top:24px}}@media(prefers-reduced-motion:reduce){.closing-ink,.guide-art-btn img{animation:none;transition:none}}
@media(max-width:660px){.ref-home .step-play{margin-top:0}.ref-home .case-section .case-grid{min-height:599px;grid-template-rows:380px 151px;align-content:start}.ref-home .industries .industry-row{height:340px;min-height:340px;overflow-y:hidden}.ref-home .industry-row h3{font-size:22px;line-height:1.1;margin-top:14px}.ref-home .industry-row p{font-size:15px;line-height:20px;margin-top:8px}.ref-home .questions{align-content:start}.quick-intro{min-height:242px}.resources .resource-head .btn{min-height:42px;height:42px;width:151px;line-height:1;padding:0 10px;font-size:13px;gap:4px}.closing{width:calc(100% - 32px);max-width:343px}.closing-copy p{font-size:17px;line-height:1.35}}
</style>

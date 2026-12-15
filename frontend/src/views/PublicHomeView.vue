<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
const capabilities = ['Knowledge base', 'AI answers', 'Website chat', 'Team inbox', 'Open MCP']
const benefits = [
 ['Answer from your own information', 'Add PDFs and website links so your agent can answer questions using the sources you choose.'],
 ['Help customers where they ask', 'Give website visitors a chat widget for questions about your products, policies, or services.'],
 ['Keep the conversation together', 'When a person needs to step in, pass the chat to your team with the context intact.'],
 ['Fit the way you work', 'Run Scalemiq mini in the cloud or self-host, and connect compatible agents over open MCP.'],
]
const stats = [
 { label:'What it learns from', value:'PDFs + URLs', text:'Give the agent the documents and website pages your team already uses.', image:'/home/reference-phone.webp' },
 { label:'Where the answer goes', value:'One chat', text:'Give visitors answers on your site and let your team pick up the same conversation when needed.', image:'/home/reference-team.webp' },
 { label:'How your team can run it', value:'Cloud or self-host', text:'Choose the deployment that fits your team.', image:'/home/reference-shop.webp' },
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
 {name:'Support teams',text:'Use your knowledge base for common questions and hand off more involved cases.',image:'/home/reference-phone.webp'},
]
const controls = [
 {name:'Choose your sources',text:'Add the documents and websites you want your AI agent to use.'},
 {name:'Check answers before launch',text:'Try sample customer questions in your workspace and adjust your sources if an answer needs work.'},
 {name:'Keep people in the loop',text:'Use human handoff when the question needs a closer look.'},
 {name:'Choose how you deploy',text:'Use the cloud version or self-host in your own environment.'},
]
const resources = [
 {name:'Prepare your knowledge base',text:'Start with current help pages and policy documents. Remove duplicates and use clear names for each source.',image:'/home/reference-phone.webp'},
 {name:'Test with real questions',text:'Pick a few questions your team hears often. Compare the AI’s answers with the sources it should use.',image:'/home/reference-team.webp'},
 {name:'Plan a human handoff',text:'Decide which questions should go to your team and what context they will need to help.',image:'/home/reference-shop.webp'},
]
const manifestoText = 'Bring your knowledge, AI answers and human support together in one conversation, from the first question to the final reply.'
const slide = ref(0)
const step = ref(0)
const carousel = ref<HTMLElement>()
const privacyPanel = ref(0)
const resourcePanel = ref(-1)
const root = ref<HTMLElement>()
const video = ref<HTMLVideoElement>()
const videoOpened = ref(false)
const activeStep = computed(() => steps[step.value])
let observer: IntersectionObserver | undefined
let previousTitle = ''
function rotate(direction: number) { slide.value = (slide.value + direction + stats.length) % stats.length }
function moveCases(direction:number) {
  const track = carousel.value
  if (!track) return
  const stride = (track.firstElementChild?.getBoundingClientRect().width || 260) + 17
  track.scrollTo({ left: track.scrollLeft + direction * stride, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
async function playOverview() {
  videoOpened.value = true
  try { await video.value?.play() } catch { video.value?.focus() }
}
onMounted(() => {
  previousTitle = document.title
  document.title = 'Scalemiq mini | AI support for your business'
  if (!root.value || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer?.unobserve(entry.target) }
    }
  }, {threshold:.12})
  const belowFold = root.value.querySelectorAll('[data-reveal]')
  belowFold.forEach(el => { if (el.getBoundingClientRect().top >= window.innerHeight) { el.classList.add('awaiting'); observer?.observe(el) } })
})
onUnmounted(() => { observer?.disconnect(); document.title = previousTitle })
</script>

<template>
<div ref="root" class="ref-home">
  <a href="#main-content" class="skip">Skip to content</a>
  <header class="top"><nav class="shell nav" aria-label="Main navigation"><RouterLink to="/" class="brand">Scalemiq <span>mini</span></RouterLink><div class="nav-links"><a href="#products">Product</a><a href="#use-cases">Use cases</a><a href="#resources">Resources</a><a href="#questions">Help</a></div><div class="nav-actions"><RouterLink to="/login">Log in</RouterLink><RouterLink class="btn" to="/signup">Get started</RouterLink></div></nav></header>
  <main id="main-content">
    <section class="hero shell">
      <h1>Better support starts <br/>with better answers.</h1>
      <p>Put your company’s knowledge to work. Give customers clear answers in chat, and bring in your team when they need a human.</p>
      <RouterLink class="btn" to="/signup">Get started <span>→</span></RouterLink>
      <div class="video-shell">
        <video ref="video" :controls="videoOpened" playsinline preload="none" poster="/home/reference-hero.webp" aria-label="Scalemiq mini product overview">
          <source src="/home/scalemiq-overview.webm" type="video/webm"/>
          <a href="/home/scalemiq-overview.webm">Download overview video</a>
        </video>
        <button v-if="!videoOpened" class="play" type="button" aria-label="Play overview video" @click="playOverview">▶</button>
      </div>
    </section>
    <section class="proof shell"><h2>Everything your support team needs in one place</h2><div><span v-for="item in capabilities" :key="item">{{ item }}</span></div></section>
    <section class="manifesto shell" data-reveal><h2 :aria-label="manifestoText"><span v-for="(word,index) in manifestoText.split(' ')" :key="index" class="manifesto-word" :style="{ '--start': (2 + index * 2.55) + '%', '--end': (10 + index * 2.55) + '%' }">{{ word }}{{ ' ' }}</span></h2></section>
    <section class="strength">
      <div class="shell" data-reveal><h2>Put your knowledge to work.</h2><p>Build a support experience around the questions your customers already ask.</p><div class="strength-grid"><article v-for="item in benefits" :key="item[0]"><h3>{{ item[0] }}</h3><p>{{ item[1] }}</p></article></div></div>
    </section>
    <section class="stories" data-reveal><h2>Meet customers where they need help.</h2>
      <div class="wide-slide"><article class="feature-slide" :key="slide" :style="{ backgroundImage: 'linear-gradient(90deg,#000e 0%,#0009 49%,#0001 84%), url(' + stats[slide].image + ')' }"><span>{{ stats[slide].label }}</span><strong>{{ stats[slide].value }}</strong><p>{{ stats[slide].text }}</p></article></div>
      <div class="dots"><button type="button" aria-label="Previous feature" @click="rotate(-1)">←</button><button v-for="(s,index) in stats" :key="s.label" type="button" :aria-label="s.label" :aria-pressed="slide === index" @click="slide=index">{{ index+1 }}</button><button type="button" aria-label="Next feature" @click="rotate(1)">→</button></div>
    </section>
    <section id="products" class="shell products" data-reveal><h2>The right tools for every conversation.</h2><div class="mosaic"><article v-for="(item,index) in solutions" :key="item.name" :class="'tile'+index"><div class="tile-art" :data-kind="item.kind" aria-hidden="true"><div class="tile-ui"><span class="mini-dot"></span><b>{{ item.name }}</b><i></i><i></i></div></div><div class="tile-copy"><h3>{{ item.name }}</h3><p>{{ item.text }}</p></div></article></div></section>
    <section id="workflow" class="gray"><div class="shell workflow" data-reveal><h2>Support built for the way you work.</h2><div class="workflow-grid"><div class="step-list"><div v-for="(item,index) in steps" :key="item.name"><button type="button" :aria-expanded="step===index" @click="step=index"><span>{{ index+1 }}.</span> {{ item.name }}<span>{{ step===index?'−':'+' }}</span></button><p v-if="step===index">{{ item.text }}</p></div></div><div class="device-stage"><div :key="step" class="device"><div class="notch"></div><div class="screen"><small>Scalemiq mini</small><strong>{{ activeStep.line }}</strong><span>{{ activeStep.sub }}</span></div></div></div></div></div></section>
    <section class="gray"><div class="shell case-section" data-reveal><h2>Support in action.</h2><div class="case-grid"><article class="case-copy"><span>ILLUSTRATIVE WORKFLOW</span><h3>Take a billing question from first reply to human handoff.</h3><p>A customer asks where to find an invoice. The agent checks the billing guide. If the invoice still isn’t there, your team picks up the same conversation.</p></article><article class="case-outcome"><b>AI</b><span>Answers routine questions</span></article><article class="case-outcome light"><b>Team</b><span>Handles the exceptions</span></article><img src="/home/reference-team.webp" alt="" loading="lazy" width="720" height="480"/></div></div></section>
    <section id="use-cases" class="gray"><div class="shell industries" data-reveal><div class="section-head"><h2>Use cases.</h2><div><button class="circle-btn" type="button" aria-label="Previous use cases" @click="moveCases(-1)">←</button><button class="circle-btn" type="button" aria-label="Next use cases" @click="moveCases(1)">→</button></div></div><div ref="carousel" class="industry-row" tabindex="0" aria-label="Use case cards"><article v-for="item in useCases" :key="item.name"><img :src="item.image" alt="" loading="lazy" width="720" height="480"/><h3>{{ item.name }}</h3><p>{{ item.text }}</p></article></div></div></section>
    <section id="questions" class="shell questions" data-reveal><img src="/home/reference-shop.webp" alt="" loading="lazy" width="720" height="480"/><div><h2>Choose how your agent works.</h2><div v-for="(item,index) in controls" :key="item.name" class="question"><button type="button" :aria-expanded="privacyPanel===index" @click="privacyPanel=privacyPanel===index?-1:index">{{ item.name }} <span>{{ privacyPanel===index?'−':'+' }}</span></button><p v-if="privacyPanel===index">{{ item.text }}</p></div></div></section>
    <section class="gray"><div class="shell quick" data-reveal><div class="section-head"><h2>Get started quickly.</h2><p>Choose a setup that fits your team.</p></div><div class="quick-grid"><article><div class="quick-art cloud" aria-hidden="true">☁</div><h3>Use the cloud app</h3><p>Create a workspace and add your first knowledge source.</p><RouterLink to="/signup">Create a workspace →</RouterLink></article><article><div class="quick-art host" aria-hidden="true">⌘</div><h3>Self-host your agent</h3><p>Run Scalemiq mini in your own environment if you need control of your deployment.</p><a href="#questions">Explore setup options →</a></article></div></div></section>
    <section id="resources" class="gray"><div class="shell resources" data-reveal><h2>Guides for getting started.</h2><div class="resource-grid"><article v-for="(item,index) in resources" :key="item.name"><img :src="item.image" alt="" loading="lazy" width="720" height="480"/><h3>{{ item.name }}</h3><button type="button" :aria-expanded="resourcePanel===index" @click="resourcePanel=resourcePanel===index?-1:index">{{resourcePanel===index?'Hide guide':'Read guide'}} →</button><p v-if="resourcePanel===index">{{ item.text }}</p></article></div></div></section>
    <section class="gray closing-wrap"><div class="shell closing" data-reveal><div><h2>Make every support conversation count.</h2><p>Start with the information you already have.</p><RouterLink class="btn light" to="/signup">Get started <span>→</span></RouterLink></div><img src="/home/reference-phone.webp" alt="" loading="lazy" width="720" height="480"/></div></section>
  </main>
  <footer class="footer"><div class="shell footer-inner"><RouterLink to="/" class="brand">Scalemiq <span>mini</span></RouterLink><div><a href="#products">Product</a><a href="#resources">Resources</a><RouterLink to="/login">Log in</RouterLink><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a></div></div></footer>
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
</style>

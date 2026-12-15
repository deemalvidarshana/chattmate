<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'

const steps = [
  { number: '01', label: 'KNOWLEDGE BASE', title: 'Start with what you know.', text: 'Add a PDF or website URL to your knowledge base so your AI agent has the right information to work from.', visual: 'knowledge' },
  { number: '02', label: 'AI ANSWERS', title: 'Give customers a useful answer.', text: 'Answer questions in your chat widget using the information you provide. Keep support consistent, even when your team is busy.', visual: 'answer' },
  { number: '03', label: 'HUMAN HANDOFF', title: 'Bring your team in when it matters.', text: 'Send conversations to a human when a question needs their attention. The conversation goes with it, so the customer doesn’t have to start again.', visual: 'handoff' },
] as const

let previousTitle = ''
onMounted(() => {
  previousTitle = document.title
  document.title = 'Scalemiq mini | AI support for your business'
})
onUnmounted(() => { document.title = previousTitle })
</script>

<template>
  <div class="public-home">
    <a class="skip" href="#main-content">Skip to content</a>
    <header class="home-header">
      <nav class="wrap nav" aria-label="Main navigation">
        <RouterLink class="brand" to="/">Scalemiq <span>mini</span></RouterLink>
        <a class="nav-story" href="#how-it-works">How it works</a>
        <div class="nav-actions"><RouterLink to="/login">Log in</RouterLink><RouterLink class="pill pill-light" to="/signup">Get started</RouterLink></div>
      </nav>
    </header>
    <main id="main-content">
      <section class="hero">
        <div class="wrap hero-grid">
          <div class="hero-copy">
            <p class="kicker"><span></span> AI CUSTOMER SUPPORT</p>
            <h1>Good answers.<br/>Better <em>support.</em></h1>
            <p>Give customers useful answers from your own knowledge base. Bring in your team when a conversation needs a human.</p>
<div class="hero-actions"><RouterLink class="pill pill-accent" to="/signup">Get started <span aria-hidden="true">↗</span></RouterLink><a class="watch" href="#overview"><span aria-hidden="true">▶</span> Watch overview</a></div>
          </div>
          <div class="hero-art" aria-label="Illustration of a support answer grounded in a company help guide" role="img">
            <svg class="orbit" viewBox="0 0 530 500" fill="none" aria-hidden="true">
              <ellipse cx="280" cy="243" rx="218" ry="108" transform="rotate(-34 280 243)" stroke="currentColor"/>
              <ellipse cx="280" cy="243" rx="218" ry="108" transform="rotate(32 280 243)" stroke="currentColor"/>
              <circle cx="278" cy="243" r="149" stroke="currentColor"/>
              <circle cx="140" cy="126" r="6" fill="currentColor"/><circle cx="429" cy="348" r="5" fill="currentColor"/>
            </svg>
            <div class="floating source-chip"><span aria-hidden="true">↳</span><div><b>Knowledge base</b><small>Help guide connected</small></div></div>
            <div class="floating hero-card">
              <div class="card-top"><span class="status-dot"></span> SUPPORT CONVERSATION <span class="tag">Example</span></div>
              <div class="question">Where can I find my invoice?</div>
              <div class="reply">Open <b>Settings → Billing</b> to view and download your invoices.</div>
              <div class="card-source"><span aria-hidden="true">↳</span> Source: Billing help guide</div>
            </div>
            <div class="floating handoff-chip"><span class="status-dot"></span> Team handoff available</div>
          </div>
        </div>
      </section>
      <div class="capabilities"><div class="wrap capability-row"><span>YOUR KNOWLEDGE</span><i aria-hidden="true"></i><span>AI-POWERED ANSWERS</span><i aria-hidden="true"></i><span>YOUR TEAM, IN THE LOOP</span></div></div>
      <section id="overview" class="overview">
        <div class="wrap overview-grid">
          <div>
            <p class="kicker"><span></span> PRODUCT OVERVIEW</p>
            <h2>See the whole handoff.</h2>
            <p>From your documents to AI answers, and then to your team when needed.</p>
          </div>
          <video controls playsinline preload="none" poster="/home/scalemiq-overview.webp" aria-label="Scalemiq mini product overview with background music">
            <source src="/home/scalemiq-overview.webm" type="video/webm" />
            <a href="/home/scalemiq-overview.webm">Download the overview video</a>
          </video>
        </div>
      </section>
      <section id="how-it-works" class="story">
        <div class="wrap">
          <div class="story-heading"><p class="kicker"><span></span> HOW IT WORKS</p><h2>From your docs<br/>to better answers.</h2></div>
          <article v-for="step in steps" :key="step.number" class="story-step" :class="step.visual">
            <div class="step-copy"><p class="step-label"><span>{{ step.number }}</span> {{ step.label }}</p><h3>{{ step.title }}</h3><p>{{ step.text }}</p></div>
            <div class="step-visual" aria-hidden="true">
              <div v-if="step.visual === 'knowledge'" class="ui-panel">
                <b>Knowledge sources</b><div class="ui-line"><span>PDF</span><div><b>Billing help guide</b><small>Document</small></div><i>✓</i></div>
                <div class="ui-line"><span>URL</span><div><b>Help center</b><small>Website</small></div><i>✓</i></div>
              </div>
              <div v-else-if="step.visual === 'answer'" class="ui-panel"><b>Customer conversation</b><div class="question">Can I download an invoice?</div><div class="reply">Yes. Open <b>Settings → Billing</b> and choose an invoice to download.</div><small>↳ Billing help guide</small></div>
              <div v-else class="ui-panel"><b>Team inbox</b><div class="ui-line"><span>↗</span><div><b>Escalated to your team</b><small>Conversation history included</small></div><i>✓</i></div><div class="reply">“I can help from here.”</div></div>
            </div>
          </article>
        </div>
      </section>
      <section class="closing"><div class="wrap closing-inner"><div><p class="kicker"><span></span> YOUR NEXT STEP</p><h2>Build your support agent.</h2></div><RouterLink class="pill pill-accent" to="/signup">Get started <span aria-hidden="true">↗</span></RouterLink></div></section>
    </main>
    <footer class="footer"><div class="wrap footer-inner"><RouterLink class="brand" to="/">Scalemiq <span>mini</span></RouterLink><div><RouterLink to="/login">Log in</RouterLink><a href="/privacy.html">Privacy</a><a href="/terms.html">Terms</a></div></div></footer>
  </div>
</template>

<style scoped>
.public-home{--black:#101210;--ink:#171b16;--paper:#f7f8f2;--lime:#d4f970;--line:#dfe3d5;--muted:#4c5549;background:var(--paper);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif;min-height:100vh}
.public-home :is(h1,h2,h3,p){margin:0}
.public-home a{color:inherit;text-decoration:none}
.public-home a:focus-visible{outline:3px solid #77a924;outline-offset:5px}
.wrap{width:min(100% - 64px,1224px);margin-inline:auto}
.skip{position:absolute;top:8px;left:8px;clip-path:inset(50%);background:var(--lime);padding:10px;z-index:5}.skip:focus{clip-path:none}
.home-header{background:var(--black);color:white;border-bottom:1px solid #333931}
.nav,.footer-inner{display:flex;justify-content:space-between;align-items:center;min-height:75px;gap:20px}
.brand{font-weight:800;font-size:clamp(18px,3vw,23px);letter-spacing:-.065em;white-space:nowrap}.brand span{font-weight:500;opacity:.72}
.nav-actions,.footer-inner>div{display:flex;align-items:center;gap:clamp(12px,3vw,30px)}
.nav-story,.nav-actions>a,.footer a:not(.brand){font-size:14px;font-weight:600;white-space:nowrap}
.nav-story:hover,.nav-actions>a:not(.pill):hover,.footer a:hover{text-decoration:underline}
.pill{display:inline-flex;align-items:center;justify-content:center;gap:14px;min-height:42px;padding:10px 19px;border-radius:999px;font-weight:750;white-space:nowrap}
.public-home .pill-light{background:#f7f9f3;color:var(--black)}.public-home .pill-accent{background:var(--lime);color:var(--black);min-height:49px;padding-inline:24px}.pill:hover{filter:brightness(.9)}
.hero{background:var(--black);color:#f8fbf4;overflow:hidden}
.hero-grid{display:grid;grid-template-columns:1.03fr 1fr;align-items:center;min-height:630px;gap:20px;padding-block:64px}
.kicker{font-size:12px;font-weight:750;letter-spacing:.14em;display:flex;align-items:center;gap:9px}.kicker span,.status-dot{width:8px;height:8px;border-radius:50%;background:#a6d641;display:inline-block;flex-shrink:0}
.hero h1,.story h2,.closing h2{font-weight:760;line-height:.96;letter-spacing:-.075em}
.hero h1{font-size:clamp(58px,7.3vw,108px);margin:22px 0 23px}.hero h1 em{font-style:normal;color:var(--lime)}
.hero-copy>p:not(.kicker){font-size:clamp(17px,1.8vw,21px);max-width:42ch;color:#cfdbca;margin-bottom:28px}
.hero-art{position:relative;min-width:0;height:450px;isolation:isolate;background:radial-gradient(ellipse at 54% 55%,#2b491f 0%,transparent 68%)}
.orbit{position:absolute;inset:0;width:100%;height:100%;color:#81b449;opacity:.68}
.floating{position:absolute;z-index:1;border-radius:16px;box-shadow:0 16px 60px #0005}
.hero-card{background:#f8faf5;color:var(--ink);width:min(82%,370px);left:10%;top:27%;padding:20px}
.card-top{display:flex;align-items:center;gap:8px;letter-spacing:.085em;font-size:10px;font-weight:800;margin-bottom:16px}.tag{margin-left:auto;background:#e6ecdc;padding:3px 7px;border-radius:10px;letter-spacing:0}
.question,.reply{font-size:14px;border-radius:11px;padding:11px 13px;margin-top:8px;line-height:1.45}.question{background:#eef0ea}.reply{background:#e2f6b2}
.card-source{font-size:12px;color:var(--muted);margin-top:12px}
.source-chip,.handoff-chip{display:flex;gap:10px;align-items:center;padding:10px 14px;background:#243421;color:#f8fbf4;border:1px solid #6c8a48;font-size:13px}
.source-chip{right:8%;top:11%}.source-chip small{display:block;color:#ccdfbc}.handoff-chip{right:5%;bottom:15%}
.capabilities{background:var(--lime)}.capability-row{min-height:64px;display:flex;align-items:center;justify-content:space-between;gap:16px;font-size:11px;font-weight:850;letter-spacing:.11em}.capability-row i{height:1px;background:#8eab43;flex:1;margin-inline:3vw}
.story{padding-block:clamp(55px,9vw,115px);scroll-margin-top:20px}
.story-heading{margin-bottom:45px}.story h2,.closing h2{font-size:clamp(43px,6.6vw,86px);margin-top:15px}
.story-step{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:clamp(22px,6vw,85px);padding-block:24px;border-top:1px solid var(--line);min-height:350px}
.story-step:last-child{border-bottom:1px solid var(--line)}
.story-step:nth-of-type(even) .step-copy{order:2}
.step-label{font-size:12px;font-weight:800;letter-spacing:.12em}.step-label span{background:#e5ebdb;padding:4px 7px;border-radius:4px;margin-right:7px}
.step-copy h3{font-size:clamp(33px,4.3vw,58px);line-height:1;letter-spacing:-.065em;margin:17px 0 14px;font-weight:760}
.step-copy>p:last-child{color:var(--muted);max-width:39ch;font-size:17px}
.step-visual{display:grid;place-items:center;min-height:290px;border-radius:18px;padding:22px;background:radial-gradient(at 80% 10%,#effac4,#cde998)}
.story-step.answer,.story-step.knowledge,.story-step.handoff{background:none;margin:0;border-radius:0;font-size:inherit;padding-inline:0}
.story-step.answer .step-visual{background:radial-gradient(at 70% 0,#435e34,#172416)}
.story-step.handoff .step-visual{background:radial-gradient(at 85% 10%,#f5f8e6,#e2e8cf)}
.ui-panel{background:white;width:min(100%,340px);border-radius:16px;padding:19px;box-shadow:0 15px 45px #15221c24;line-height:1.4}
.ui-panel>small{display:block;margin-top:9px;color:var(--muted)}
.ui-line{display:flex;align-items:center;gap:10px;background:#f0f3eb;padding:10px;border-radius:9px;margin-top:10px;font-size:13px}.ui-line>span{background:#d5ef9c;border-radius:6px;padding:5px;font-size:10px;font-weight:800}.ui-line small{display:block;color:var(--muted)}.ui-line i{margin-left:auto;color:#386717;font-style:normal}
.closing,.footer{background:var(--black);color:#f8fbf4}
.closing-inner{min-height:300px;display:flex;align-items:center;justify-content:space-between;gap:25px;padding-block:48px}
.footer{border-top:1px solid #333931}.footer-inner{min-height:83px}
@media(max-width:760px){.wrap{width:calc(100% - 36px)}.nav-story{display:none}.hero-grid,.story-step{grid-template-columns:1fr}.hero-grid{min-height:auto;padding-block:48px 16px;gap:0}.hero-art{height:335px}.hero-card{top:25%}.hero h1{font-size:clamp(48px,11vw,78px)}.capability-row{font-size:9px;letter-spacing:.05em;gap:8px;text-align:center}.capability-row i{margin:0;min-width:5px}.story-heading{margin-bottom:22px}.story-step,.story-step:nth-of-type(even) .step-copy{order:initial}.step-visual{min-height:225px}.closing-inner{align-items:flex-start;justify-content:center;flex-direction:column}.footer-inner{flex-wrap:wrap;padding-block:16px}.nav-actions{gap:10px}.nav-actions .pill{padding-inline:12px}}
@media(max-width:350px){.hero h1{font-size:44px}.hero-art{height:315px}.hero-card{padding:12px;left:5%;width:90%}.brand{font-size:16px}.nav{gap:8px}.nav-actions>a{font-size:12px}}
.hero-actions{display:flex;flex-wrap:wrap;align-items:center;gap:12px 21px}.watch{font-size:14px;font-weight:650}.watch:hover{text-decoration:underline}.watch span{font-size:12px;color:var(--lime);margin-right:5px}
.overview{background:#171d15;color:#f8fbf4;padding-block:clamp(34px,6vw,78px);scroll-margin-top:0}
.overview-grid{display:grid;grid-template-columns: .7fr 1fr;align-items:center;gap:clamp(22px,6vw,78px)}
.overview h2{font-size:clamp(36px,5vw,66px);font-weight:760;line-height:.98;letter-spacing:-.07em;margin:14px 0}
.overview-grid>div>p:last-child{max-width:36ch;color:#ced9c8}
.overview video{width:100%;aspect-ratio:16/9;display:block;border:1px solid #4e6542;border-radius:16px;background:#101210}
@media(max-width:760px){.overview-grid{grid-template-columns:1fr}}
</style>

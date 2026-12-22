<script setup lang="ts">
import { NOW_ROLES } from '~/data/home'

// The real time in Copenhagen, refreshed every 15 seconds.
const time = ref('--:--')
const zone = ref('CET')
let timer: number | undefined
function tick() {
  try {
    const now = new Date()
    time.value = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Copenhagen', hour: '2-digit', minute: '2-digit' }).format(now)
    const z = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Copenhagen', timeZoneName: 'short' }).formatToParts(now).find(x => x.type === 'timeZoneName')
    if (z) zone.value = z.value
  } catch { /* Intl without time zones */ }
}
onMounted(() => { tick(); timer = window.setInterval(tick, 15000) })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <section id="now" class="ch g2" data-folio="I · Now">
    <div class="ch__wrap now__grid">
      <div class="sc-stack reveal-group">
        <div class="ch-head" data-sc-act="flow"><h2 class="ch-title"><span class="ch-num">I</span><span data-sc-cue="0.02 1 0.16 0" data-sc-kinetic="words">Now</span></h2></div>
        <p id="clock" class="now__clock" aria-live="off">{{ time }}</p>
        <p class="now__where mono">Copenhagen, Denmark · <span id="clock-zone">{{ zone }}</span></p>
        <p class="lead">Most of my week belongs to a Master's in Computer Science &amp; Engineering at DTU. The rest goes to AccTech AI, where I work part-time as a software engineer.</p>
        <ul class="now__roles">
          <li v-for="r in NOW_ROLES" :key="r.org"><span class="when mono">{{ r.when }}</span><span><strong>{{ r.org }}</strong><br><span class="role" v-html="r.role" /></span></li>
        </ul>
        <p class="now__status mono">Open to student jobs, projects, internships and summer roles</p>
        <p class="onward"><NuxtLink class="ink-link" to="/now/">What I'm working on this quarter</NuxtLink><NuxtLink class="ink-link" to="/education/">The MSc, and what came before</NuxtLink></p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { GUIDED_REGIONS } from '~/data/home'

/* VI · Off the trail: three contours draw in as you read, then a dashed
   route climbs to the trig point, echoing the title page. */

const ridge = useTemplateRef<SVGSVGElement>('ridge')
const trig = useTemplateRef<SVGSVGElement>('trig')
let lens: number[] = []
let lastP = -1
let reduce = false

const paths = () => Array.from(ridge.value!.querySelectorAll('path'))

function build() {
  lens = paths().map(p => p.getTotalLength())
  const box = ridge.value!.getBoundingClientRect(), host = (trig.value!.parentNode as HTMLElement).getBoundingClientRect()
  trig.value!.style.left = (box.left - host.left + box.width * 0.69) + 'px'
  trig.value!.style.top = (box.top - host.top + box.height * (8 / 120)) + 'px'
  lastP = -1
}

function frame(force: boolean) {
  let p = 1
  if (!reduce) {
    const r = ridge.value!.getBoundingClientRect()
    p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.75)))
  }
  if (!force && Math.abs(p - lastP) < 0.0005) return
  lastP = p
  paths().forEach((path, i) => {
    const isRoute = path.classList.contains('route')
    const f = isRoute ? segment(p, 0.35, 0.95) : segment(p, 0.05 + i * 0.08, 0.6 + i * 0.08)
    if (isRoute) {
      path.style.strokeDasharray = '5 6'
      path.style.clipPath = 'inset(0 ' + ((1 - f) * 100).toFixed(2) + '% 0 0)'
    } else {
      const L = lens[i]!
      path.style.strokeDasharray = L.toFixed(1)
      path.style.strokeDashoffset = (L * (1 - f)).toFixed(1)
    }
  })
  trig.value!.style.setProperty('--tt', p >= 0.96 ? '1' : '0')
}

useScrollLoop({
  frame: () => { frame(false) },
  resize: () => { build(); frame(true) },
  fontsReady: () => { build(); frame(true) },
})

onMounted(() => {
  reduce = prefersReducedMotion()
  build()
  frame(true)
})
</script>

<template>
  <section id="trail" class="ch trail g1" data-folio="VI · Off the trail">
    <div class="ch__wrap trail__grid">
      <div class="sc-stack reveal-group">
        <h2 class="ch-title"><span class="ch-num">VI</span>Off the trail</h2>
        <p class="lead">From 2015 to 2019 I guided groups through the hills of Bangladesh. The job was the same on every trail: figure out what the terrain actually is, then write it down for whoever comes next.</p>
        <p class="lead soft">The hills are still where I go to think. These days the trails wait while I study.</p>
        <p class="onward"><NuxtLink class="ink-link" to="/about/">From the trail to software</NuxtLink></p>
      </div>
      <ul class="hills__places mono reveal-group" aria-label="Where I guided">
        <li v-for="r in GUIDED_REGIONS" :key="r">{{ r }}</li>
      </ul>
    </div>
    <div class="ch__wrap trail__wrapR" aria-hidden="true">
      <svg ref="ridge" class="trail__ridge" viewBox="0 0 1000 120" preserveAspectRatio="none">
        <path class="c3" d="M0 112 C110 108 170 80 250 82 S380 104 470 96 S600 58 690 56 S840 92 1000 84" />
        <path class="c2" d="M0 104 C110 100 170 62 250 64 S380 94 470 84 S600 34 690 32 S840 78 1000 68" />
        <path class="c1" d="M0 96 C110 92 170 44 250 46 S380 84 470 72 S600 10 690 8 S840 64 1000 52" />
        <path class="route" d="M0 120 C60 116 140 100 200 84 S330 90 400 92 S540 40 600 30 S665 12 690 10" />
      </svg>
      <svg ref="trig" class="trail__trig" viewBox="0 0 14 12"><path d="M7 1 L13 11 L1 11 Z" fill="none" stroke="currentColor" stroke-width="1.4" /></svg>
    </div>
  </section>
</template>

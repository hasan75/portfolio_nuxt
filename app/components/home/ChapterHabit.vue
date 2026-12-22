<script setup lang="ts">
import { HABIT_LINES } from '~/data/home'

/* II · The habit, the page's peak: thirteen hill lines flatten into notebook
   rules as the act scrolls, then a margin draws and three lines are written in. */

const NS = 'http://www.w3.org/2000/svg'
const section = useTemplateRef<HTMLElement>('section')
const stage = useTemplateRef<HTMLElement>('stage')
const svg = useTemplateRef<SVGSVGElement>('svg')
const hills = useTemplateRef<SVGGElement>('hills')
const margin = useTemplateRef<SVGLineElement>('margin')
const lines = useTemplateRef<HTMLOListElement>('lines')

interface HillLine { el: SVGPathElement; rule: number; dy: number[][]; delay: number }
const S = { lines: [] as HillLine[], W: 0, H: 0, len: 0, lastP: -1 }
let reduce = false

function build() {
  const r = stage.value!.getBoundingClientRect(), W = Math.round(r.width), H = Math.round(innerHeight)
  const narrow = W < 700, N = 13
  const T = H * (narrow ? 0.26 : 0.27), B = H * 0.95, G = (B - T) / (N - 1)
  // The margin rule lines up with the text column of the next chapter.
  const colEl = document.querySelector<HTMLElement>('#work .ch__wrap')
  const colLeft = colEl ? colEl.getBoundingClientRect().left + parseFloat(getComputedStyle(colEl).paddingLeft) : W * 0.05
  const M = Math.max(20, colLeft)
  S.W = W; S.H = H; S.lines = []
  svg.value!.setAttribute('viewBox', `0 0 ${W} ${H}`)
  lines.value!.style.setProperty('--T', T.toFixed(1) + 'px')
  lines.value!.style.setProperty('--G', G.toFixed(1) + 'px')
  lines.value!.style.setProperty('--M', M.toFixed(1) + 'px')
  hills.value!.textContent = ''
  const step = Math.max(6, W / 160)
  for (let i = 0; i < N; i++) {
    const depth = i / (N - 1), rr = rng(101 + i * 7)
    const peaks: number[][] = []
    const count = narrow ? 2 : 3
    for (let k = 0; k < count; k++) peaks.push([(k + 0.2 + rr() * 0.6) / count, 0.5 + rr() * 0.5, 0.05 + rr() * 0.07])
    const amp = G * (1.2 + 2.6 * depth)
    const f = ridgeProfile(W, 1, { seed: 300 + i, base: 0, noise: 0.06, peaks })
    const dy: number[][] = []
    for (let x = 0; x <= W + step; x += step) dy.push([x, f(x) * amp])
    const p = document.createElementNS(NS, 'path')
    p.setAttribute('class', 'hill')
    hills.value!.appendChild(p)
    S.lines.push({ el: p, rule: T + G * i, dy, delay: (N - 1 - i) * 0.012 })
  }
  const m = margin.value!
  m.setAttribute('x1', String(M)); m.setAttribute('x2', String(M))
  m.setAttribute('y1', String(T - G * 0.8)); m.setAttribute('y2', String(H))
  S.len = H - (T - G * 0.8)
  m.setAttribute('stroke-dasharray', S.len.toFixed(1))
  S.lastP = -1
}

function frame(force: boolean) {
  const p = reduce ? 1 : pinProgress(section.value!)
  if (!force && Math.abs(p - S.lastP) < 0.0005) return
  S.lastP = p
  for (const L of S.lines) {
    const f = easeOut((p - 0.04 - L.delay) / 0.4), keep = 1 - f
    let d = 'M' + L.dy[0]![0]!.toFixed(1) + ' ' + (L.rule + L.dy[0]![1]! * keep).toFixed(1)
    for (let j = 1; j < L.dy.length; j++) d += 'L' + L.dy[j]![0]!.toFixed(1) + ' ' + (L.rule + L.dy[j]![1]! * keep).toFixed(1)
    d += 'L' + (S.W + 20) + ' ' + (S.H + 20) + 'L-20 ' + (S.H + 20) + 'Z'
    L.el.setAttribute('d', d)
    L.el.style.strokeOpacity = (0.62 - 0.42 * f).toFixed(3)
  }
  const m = easeOut((p - 0.38) / 0.16)
  margin.value!.setAttribute('stroke-dashoffset', (S.len * (1 - m)).toFixed(1))
  lines.value!.style.setProperty('--hp', p.toFixed(4))
  // Report what actually paints, for the verification harness.
  let flat = 0
  for (const L of S.lines) flat += easeOut((p - 0.04 - L.delay) / 0.4)
  const txt = [0.50, 0.64, 0.78].map(a => Math.max(0, Math.min(1, (p - a) * 9)).toFixed(2)).join(',')
  stage.value!.setAttribute('data-sc-verify-state', 'flat=' + (flat / S.lines.length).toFixed(2) + ';margin=' + m.toFixed(2) + ';text=' + txt)
  if (p >= 0.9) stage.value!.setAttribute('data-sc-verify-hold', 'true')
  else stage.value!.removeAttribute('data-sc-verify-hold')
}

useScrollLoop({
  frame: () => { frame(false) },
  resize: () => { build(); frame(true) },
  fontsReady: () => frame(true),
})

onMounted(() => {
  reduce = prefersReducedMotion()
  if (reduce) {
    // A static, finished frame instead of a pinned act (before the engine mounts).
    section.value!.removeAttribute('data-sc-act')
    section.value!.removeAttribute('data-sc-span')
    stage.value!.removeAttribute('data-sc-stage')
    stage.value!.style.height = '100svh'
  }
  build()
  frame(true)
})
</script>

<template>
  <section id="habit" ref="section" class="ch habit g1" data-folio="II · The habit" data-sc-act="pin" data-sc-span="3.4">
    <div ref="stage" class="habit__stage" data-sc-stage>
      <div class="habit__head">
        <h2 class="ch-title habit__title"><span class="ch-num">II</span>The habit</h2>
        <p class="habit__from mono">Learned on trails in Bangladesh, used on every codebase since.</p>
      </div>
      <svg ref="svg" class="habit__svg" aria-hidden="true"><g ref="hills" class="hills"></g><line ref="margin" class="margin" /></svg>
      <ol ref="lines" class="habit__lines">
        <li v-for="l in HABIT_LINES" :key="l.row" :style="`--row:${l.row}; --at:${l.at.toFixed(2)}`">{{ l.text }}</li>
      </ol>
    </div>
  </section>
</template>

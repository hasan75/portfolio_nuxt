<script setup lang="ts">
import { CV_URL, EMAIL } from '~/data/contact'
import type { RidgeSpec } from '~/utils/relief'

/* Title page: three relief plates with the name between mid and near.
   Scroll moves each plane at its own rate; a fine pointer leans them. */

const NS = 'http://www.w3.org/2000/svg'
const far = useTemplateRef<SVGSVGElement>('far')
const mid = useTemplateRef<SVGSVGElement>('mid')
const near = useTemplateRef<SVGSVGElement>('near')
const mist = useTemplateRef<HTMLDivElement>('mist')
const fig = useTemplateRef<HTMLElement>('fig')

type PlateSpec = RidgeSpec & { k: number; gap: number; trail?: [number, number]; trig?: number }
const PORTRAIT: Record<'far' | 'mid' | 'near', PlateSpec> = {
  far: { seed: 11, base: 0.60, noise: 0.006, peaks: [[0.2, 0.07, 0.16], [0.62, 0.10, 0.14], [0.95, 0.06, 0.12]], k: 4, gap: 0.016 },
  mid: { seed: 23, base: 0.71, noise: 0.006, peaks: [[0.05, 0.05, 0.14], [0.45, 0.08, 0.16], [0.82, 0.12, 0.14]], k: 5, gap: 0.016 },
  near: { seed: 37, base: 0.86, noise: 0.005, peaks: [[0.75, 0.16, 0.18], [0.12, 0.07, 0.14]], k: 6, gap: 0.016, trail: [0.45, 1.02], trig: 0.75 },
}
const LANDSCAPE: Record<'far' | 'mid' | 'near', PlateSpec> = {
  far: { seed: 11, base: 0.60, noise: 0.008, peaks: [[0.16, 0.09, 0.08], [0.43, 0.15, 0.10], [0.70, 0.11, 0.07], [0.92, 0.14, 0.08]], k: 5, gap: 0.014 },
  mid: { seed: 23, base: 0.73, noise: 0.007, peaks: [[0.07, 0.08, 0.07], [0.30, 0.07, 0.09], [0.60, 0.16, 0.08], [0.86, 0.10, 0.09]], k: 6, gap: 0.014 },
  near: { seed: 37, base: 0.90, noise: 0.006, peaks: [[0.72, 0.22, 0.09], [0.94, 0.15, 0.07], [0.02, 0.05, 0.05]], k: 7, gap: 0.013, trail: [0.52, 1.0], trig: 0.72 },
}

let lastW = 0, lastH = 0
let apexY = 0 // top of the summit marker, in section coordinates with no scroll or lean

function buildPlates() {
  const plates = { far: far.value!, mid: mid.value!, near: near.value! }
  const box = plates.far.getBoundingClientRect()
  const W = Math.round(box.width), H = Math.round(box.height)
  if (!W || !H) return
  lastW = window.innerWidth; lastH = window.innerHeight
  const spec = W / H < 0.9 ? PORTRAIT : LANDSCAPE
  for (const name of ['far', 'mid', 'near'] as const) {
    const svg = plates[name], o = spec[name], f = ridgeProfile(W, H, o), step = Math.max(6, W / 220)
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`)
    const top: number[][] = []
    for (let x = 0; x <= W + step; x += step) top.push([x, f(x)])
    svg.querySelector('.fill')!.setAttribute('d', pathFrom(top) + 'L' + (W + step) + ' ' + (H + 10) + 'L0 ' + (H + 10) + 'Z')
    const g = svg.querySelector('.lines')!
    g.textContent = ''
    const lineAt = (k: number) => (x: number) => { const y0 = f(x); return y0 + k * o.gap * H + (o.base * H - y0) * (k / (o.k + 2)) }
    for (let k = 1; k <= o.k; k++) {
      const lf = lineAt(k), pts: number[][] = []
      for (let x = 0; x <= W + step; x += step) pts.push([x, lf(x)])
      const p = document.createElementNS(NS, 'path'); p.setAttribute('d', pathFrom(pts)); g.appendChild(p)
    }
    if (o.trail && o.trig !== undefined) {
      const tf = lineAt(1), tp: number[][] = []
      for (let x = o.trail[0] * W; x <= o.trail[1] * W; x += step) tp.push([x, tf(x) + 2])
      svg.querySelector('.trail')!.setAttribute('d', pathFrom(tp))
      const tx = o.trig * W, ty = f(tx) - 10, s = 7
      if (name === 'near') apexY = ty - s * 0.8 // the plates' top edge is the section's top edge
      svg.querySelector('.trig')!.setAttribute('d', 'M' + (tx - s) + ' ' + (ty + s * 0.9) + 'L' + tx + ' ' + (ty - s * 0.8) + 'L' + (tx + s) + ' ' + (ty + s * 0.9) + 'Z')
    }
  }
}

/* Desktop: the portrait's caption shares a line with the kicker, and the frame
   stops just above the summit, so the marker sits under it like a pin and never
   crosses the photo. Phones use the CSS layout, the small frame above the name. */
const FIG_GAP = 12, FIG_MAX_W = 336, FIG_MIN_W = 192
function placeFig() {
  const el = fig.value!, copy = el.parentElement!.querySelector<HTMLElement>('.title__copy')!
  if (window.innerWidth <= 860 || !apexY) { el.style.top = el.style.bottom = el.style.width = ''; return }
  const cap = el.querySelector('figcaption')!, capH = cap.offsetHeight + parseFloat(getComputedStyle(cap).marginBottom)
  const top = copy.offsetTop, frameH = apexY - FIG_GAP - top - capH
  const w = Math.max(FIG_MIN_W, Math.min(FIG_MAX_W, frameH / 1.25))
  el.style.top = top + 'px'; el.style.bottom = 'auto'; el.style.width = w + 'px'
  el.classList.add('is-placed')
}

// Depth: pointer lean, eased toward the target each frame.
let mx = 0, my = 0, tx = 0, ty = 0
function onPointer(e: PointerEvent) {
  tx = (e.clientX / innerWidth - 0.5) * 2
  ty = (e.clientY / innerHeight - 0.5) * 2
}

function heroFrame() {
  const vh = innerHeight, y = Math.min(window.scrollY, vh * 1.3)
  mx += (tx - mx) * 0.07; my += (ty - my) * 0.07
  far.value!.style.transform = 'translate3d(' + (mx * -6).toFixed(2) + 'px,' + (y * 0.40 + my * -3).toFixed(2) + 'px,0) scale(' + (1 + y / vh * 0.03).toFixed(4) + ')'
  mist.value!.style.transform = 'translate3d(' + (mx * -10).toFixed(2) + 'px,' + (y * 0.30).toFixed(2) + 'px,0)'
  mid.value!.style.transform = 'translate3d(' + (mx * -13).toFixed(2) + 'px,' + (y * 0.20 + my * -5).toFixed(2) + 'px,0)'
  near.value!.style.transform = 'translate3d(' + (mx * -24).toFixed(2) + 'px,' + (y * -0.14 + my * -8).toFixed(2) + 'px,0)'
  // The portrait stands between the mid and near ridges, so it leans by an amount between theirs.
  fig.value!.style.transform = 'translate3d(' + (mx * -18).toFixed(2) + 'px,' + (y * 0.06 + my * -6).toFixed(2) + 'px,0)'
}

useScrollLoop({
  frame() {
    if (window.scrollY < innerHeight * 1.4 || Math.abs(tx - mx) > 0.002) heroFrame()
    return Math.abs(tx - mx) > 0.002 || Math.abs(ty - my) > 0.002
  },
  resize() {
    const desk = window.innerWidth > 860
    if (Math.abs(window.innerWidth - lastW) > 40 || (desk && Math.abs(window.innerHeight - lastH) > 40)) buildPlates()
    placeFig()
    heroFrame()
  },
  fontsReady: () => placeFig(),
})

const fine = ref(false)
// On a client-side visit the page stylesheet can arrive after mount, so measure
// again whenever the title section really changes size (styles in, viewport change).
let ro: ResizeObserver | null = null
let seen = ''
onMounted(() => {
  buildPlates()
  placeFig()
  const section = fig.value!.parentElement!
  ro = new ResizeObserver(() => {
    const r = section.getBoundingClientRect(), key = Math.round(r.width) + 'x' + Math.round(r.height)
    if (key === seen) return
    seen = key
    buildPlates(); placeFig(); heroFrame()
  })
  ro.observe(section)
  fine.value = matchMedia('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion()
  if (fine.value) window.addEventListener('pointermove', onPointer, { passive: true })
  heroFrame()
})
onBeforeUnmount(() => { window.removeEventListener('pointermove', onPointer); ro?.disconnect() })
</script>

<template>
  <section id="title" class="title g1" data-folio="Title page" aria-labelledby="name">
    <svg ref="far" class="plate plate--far" aria-hidden="true"><path class="fill" /><g class="lines"></g></svg>
    <div ref="mist" class="mist" aria-hidden="true"></div>
    <svg ref="mid" class="plate plate--mid" aria-hidden="true"><path class="fill" /><g class="lines"></g></svg>
    <div class="title__copy">
      <p class="title__kicker mono">Field Manual · Vol. 01 · Copenhagen</p>
      <h1 id="name" class="title__name">Hasan Ahmed</h1>
      <p class="title__sub">MSc student at DTU and software engineer, with three years on internal tools at Apple. Looking for a student developer job in Copenhagen.</p>
      <a class="title__cta ink-link" :href="CV_URL" target="_blank" rel="noopener">CV (PDF)</a>
      <a class="title__cta ink-link" :href="`mailto:${EMAIL}`">Write to me</a>
    </div>
    <figure ref="fig" class="title__fig">
      <div class="frame"><img src="/images/portrait-720.webp" width="720" height="720" alt="Hasan Ahmed, smiling, outdoors in front of a green field and trees." loading="eager" fetchpriority="high" decoding="async"></div>
      <figcaption class="mono">Fig. 1 · The author</figcaption>
    </figure>
    <svg ref="near" class="plate plate--near" aria-hidden="true"><path class="fill" /><g class="lines"></g><path class="trail" /><path class="trig" /></svg>
  </section>
</template>

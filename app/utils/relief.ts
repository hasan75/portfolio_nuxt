/** Seeded PRNG (mulberry32), so the drawn hills are the same on every visit. */
export function rng(seed: number) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed)
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t
    return ((t ^ t >>> 14) >>> 0) / 4294967296
  }
}

export interface RidgeSpec {
  seed: number
  base: number
  noise: number
  /** [x as fraction of W, height as fraction of H, width as fraction of W] */
  peaks: number[][]
}

/** A ridge profile: a few soft peaks plus fine noise. Returns y(x) in px. */
export function ridgeProfile(W: number, H: number, o: RidgeSpec) {
  const r = rng(o.seed)
  const waves: { f: number; ph: number; a: number }[] = []
  for (let i = 0; i < 4; i++) waves.push({ f: (2 + r() * 9) / W, ph: r() * 6.283, a: 0.25 + r() * 0.75 })
  return function (x: number) {
    let y = 0
    for (const k of o.peaks) {
      const d = (x - k[0]! * W) / (k[2]! * W)
      y += k[1]! * H * Math.exp(-d * d)
    }
    let n = 0
    for (const w of waves) n += w.a * Math.sin(x * w.f * 6.283 + w.ph)
    return o.base * H - y - n * o.noise * H
  }
}

export function pathFrom(pts: number[][]) {
  let d = 'M' + pts[0]![0]!.toFixed(1) + ' ' + pts[0]![1]!.toFixed(1)
  for (let i = 1; i < pts.length; i++) d += 'L' + pts[i]![0]!.toFixed(1) + ' ' + pts[i]![1]!.toFixed(1)
  return d
}

/** Ease-out cubic, clamped to [0, 1]. */
export function easeOut(t: number) {
  return t < 0 ? 0 : t > 1 ? 1 : 1 - Math.pow(1 - t, 3)
}

/** Eased progress of p through the window [a, b]. */
export function segment(p: number, a: number, b: number) {
  return easeOut((p - a) / (b - a))
}

/** Progress through a pinned act: 0 when its top meets the viewport top, 1 when its end does. */
export function pinProgress(el: HTMLElement) {
  const r = el.getBoundingClientRect()
  const travel = r.height - innerHeight
  return travel > 1 ? Math.min(1, Math.max(0, -r.top / travel)) : 1
}

export function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches
}

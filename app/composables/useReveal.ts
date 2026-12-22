import type { Ref } from 'vue'

/** A `.reveal` element, or each child of a `.reveal-group` (a nested group reveals its own children instead). */
const TARGETS = '.reveal, .reveal-group > :not(.reveal-group)'
const STEP = 70
const MAX_STEPS = 8
/** How far into the viewport a target must come. Has to exceed --reveal-rise, or a target could flicker at an edge. */
const INSET = 48

/**
 * Scroll-triggered entrance: each target under `root` fades in as it enters the viewport, rising when
 * it comes from below and settling down when it comes from above. It resets once it is fully off
 * screen, so it plays again on return. Targets arriving together are staggered, nearest edge last.
 *
 * Add `reveal--from-above` when something else already animates the way in from below (The work's scroll cues).
 *
 * Progress is kept in `data-reveal` ("in" while playing, then "done"), not in a class, because Vue
 * rewrites the whole `class` attribute when a bound class changes. Targets are collected once after
 * mount, so do not put `v-if`/`v-for` content that arrives later directly in a `.reveal-group`.
 */
export function useReveal(root: Ref<HTMLElement | null>) {
  let enter: IntersectionObserver | undefined
  let leave: IntersectionObserver | undefined
  let raf = 0
  let lastY = 0
  let side: 1 | -1 = 1

  // Only notes the direction: an element's position alone cannot tell which edge a fast scroll brought it over.
  function onScroll() {
    if (scrollY !== lastY) side = scrollY > lastY ? 1 : -1
    lastY = scrollY
  }

  function clearVars(el: HTMLElement) {
    el.style.removeProperty('--reveal-delay')
    el.style.removeProperty('--reveal-side')
  }
  function finish(el: HTMLElement) {
    el.dataset.reveal = 'done'
    clearVars(el)
  }
  function play(el: HTMLElement, i: number) {
    if (side > 0 && el.classList.contains('reveal--from-above')) { finish(el); return }
    el.style.setProperty('--reveal-delay', `${Math.min(i, MAX_STEPS) * STEP}ms`)
    el.style.setProperty('--reveal-side', `${side}`)
    el.dataset.reveal = 'in'
  }

  function onAnimationEnd(e: AnimationEvent) {
    if (e.animationName === 'reveal-in') finish(e.target as HTMLElement)
  }

  /** One callback can carry several entries for a target when the page is busy; only the newest counts. */
  const latest = (entries: IntersectionObserverEntry[]) =>
    new Map(entries.map(e => [e.target as HTMLElement, e.isIntersecting]))

  function onEnter(entries: IntersectionObserverEntry[]) {
    const entering = [...latest(entries)].filter(([el, inside]) => inside && !el.dataset.reveal).map(([el]) => el)
    if (side < 0) entering.reverse()
    entering.forEach((el, i) => play(el, i))
  }

  function onLeave(entries: IntersectionObserverEntry[]) {
    for (const [el, inside] of latest(entries)) {
      if (inside) continue
      delete el.dataset.reveal
      clearVars(el)
    }
  }

  onMounted(() => {
    const el = root.value
    if (!el) return
    const targets = Array.from(el.querySelectorAll<HTMLElement>(TARGETS))
    if (prefersReducedMotion()) {
      targets.forEach(finish)
      return
    }
    el.addEventListener('animationend', onAnimationEnd)
    // Two edges: play once well inside the viewport, reset only when nothing is left on screen.
    leave = new IntersectionObserver(onLeave)
    enter = new IntersectionObserver(onEnter, { rootMargin: `-${INSET}px 0px` })
    // After a client-side navigation the router resets the scroll position one frame after mount
    // (see router.options.ts); observing sooner would use the previous page's position.
    raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        lastY = scrollY
        window.addEventListener('scroll', onScroll, { passive: true })
        targets.forEach((t) => { leave!.observe(t); enter!.observe(t) })
      })
    })
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    window.removeEventListener('scroll', onScroll)
    enter?.disconnect()
    leave?.disconnect()
    root.value?.removeEventListener('animationend', onAnimationEnd)
  })
}

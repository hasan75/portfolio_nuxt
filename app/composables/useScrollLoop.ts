import type { InjectionKey } from 'vue'

export interface LoopClient {
  /** Draw for the current scroll position. Return true to ask for another frame (e.g. while easing). */
  frame?: (force: boolean) => boolean | void
  /** Re-measure after a (debounced) resize. */
  resize?: () => void
  /** Re-measure once web fonts have loaded. */
  fontsReady?: () => void
}

interface ScrollLoop { add: (c: LoopClient) => void }

const KEY: InjectionKey<ScrollLoop> = Symbol('fm-scroll-loop')

/**
 * One rAF loop for the homepage's bespoke choreography, idle when nothing changes,
 * as the static page had it. Chapters register through useScrollLoop().
 */
export function provideScrollLoop() {
  const clients: LoopClient[] = []
  let ticking = false
  let raf = 0
  let rt: number | undefined

  function frame() {
    ticking = false
    let again = false
    for (const c of clients) if (c.frame?.(false)) again = true
    if (again) request()
  }
  function request() {
    if (!ticking) { ticking = true; raf = requestAnimationFrame(frame) }
  }
  function onResize() {
    clearTimeout(rt)
    rt = window.setTimeout(() => clients.forEach(c => c.resize?.()), 140)
  }

  provide(KEY, { add: c => clients.push(c) })

  onMounted(() => {
    if (!prefersReducedMotion()) {
      window.addEventListener('scroll', request, { passive: true })
      window.addEventListener('pointermove', request, { passive: true })
    }
    window.addEventListener('resize', onResize)
    document.fonts?.ready.then(() => clients.forEach(c => c.fontsReady?.()))
  })
  onBeforeUnmount(() => {
    window.removeEventListener('scroll', request)
    window.removeEventListener('pointermove', request)
    window.removeEventListener('resize', onResize)
    cancelAnimationFrame(raf)
    clearTimeout(rt)
    clients.length = 0
  })
}

export function useScrollLoop(client: LoopClient) {
  inject(KEY)?.add(client)
}

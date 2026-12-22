import type { Ref } from 'vue'

const STEPS = Array.from({ length: 21 }, (_, i) => i / 20)

/**
 * True once `threshold` of `el` is visible (or `el` fills that share of the viewport, for one taller than
 * the screen), and false again only when it is fully off screen. For a figure's own drawing, which
 * should wait until the figure is properly in view; plain entrances belong to useReveal().
 */
export function useInView(el: Ref<Element | null>, threshold = 0.6) {
  const inView = ref(false)
  let io: IntersectionObserver | undefined
  let raf = 0
  onMounted(() => {
    io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1]!
      if (!e.isIntersecting) inView.value = false
      else if (e.intersectionRatio >= threshold || e.intersectionRect.height >= threshold * innerHeight) inView.value = true
    }, { threshold: [...STEPS, threshold] })
    // Wait for the router's scroll reset, as in useReveal().
    raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => { if (el.value) io!.observe(el.value) })
    })
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(raf)
    io?.disconnect()
  })
  return inView
}

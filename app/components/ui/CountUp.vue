<script setup lang="ts">
/** A number that counts up each time it scrolls into view. Keeps "55,306" and "98.7" formats; a suffix ("140+") stays put. */
const props = defineProps<{ value: string }>()
const DELAY = 300
const DURATION = 1400

const el = useTemplateRef<HTMLElement>('el')
const text = ref(props.value)
// Barely in view is enough: the zero must be in place before the surrounding text fades in.
const inView = useInView(el, 0.01)
let raf = 0

watch(inView, (visible) => {
  cancelAnimationFrame(raf)
  text.value = props.value
  const match = props.value.match(/^([\d,]+(?:\.(\d+))?)(.*)$/)
  if (!visible || !match || prefersReducedMotion()) return
  const target = Number(match[1]!.replaceAll(',', ''))
  const digits = match[2]?.length ?? 0
  const format = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: match[1]!.includes(','),
  })
  const start = performance.now() + DELAY
  const tick = (now: number) => {
    const t = (now - start) / DURATION
    text.value = format.format(target * easeOut(t)) + match[3]!
    if (t < 1) raf = requestAnimationFrame(tick)
  }
  tick(performance.now())
})
onBeforeUnmount(() => cancelAnimationFrame(raf))
</script>

<template><span ref="el" class="count-up" :data-final="value">{{ text }}</span></template>

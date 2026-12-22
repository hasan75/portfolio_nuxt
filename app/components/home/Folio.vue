<script setup lang="ts">
/* Running head in the margin: the chapter at the middle of the viewport. */
const label = ref('Title page')
const swapping = ref(false)
let io: IntersectionObserver | null = null
let timer: number | undefined

onMounted(() => {
  const reduce = prefersReducedMotion()
  io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue
      const t = e.target.getAttribute('data-folio') ?? ''
      if (t === label.value) continue
      if (reduce) { label.value = t; continue }
      swapping.value = true
      clearTimeout(timer)
      timer = window.setTimeout(() => { label.value = t; swapping.value = false }, 180)
    }
  }, { rootMargin: '-50% 0px -50% 0px' })
  document.querySelectorAll('[data-folio]').forEach(s => io!.observe(s))
})
onBeforeUnmount(() => { io?.disconnect(); clearTimeout(timer) })
</script>

<template>
  <div class="folio mono" aria-hidden="true">
    <span class="folio__vol">Field Manual · Vol. 01</span>
    <span id="folio-ch" class="folio__ch" :class="{ 'is-swapping': swapping }">{{ label }}</span>
  </div>
</template>

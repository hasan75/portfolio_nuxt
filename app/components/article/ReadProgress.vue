<script setup lang="ts">
const pct = ref(0)
function update() {
  const h = document.documentElement
  const height = h.scrollHeight - h.clientHeight
  pct.value = height > 0 ? Math.min(100, (h.scrollTop / height) * 100) : 0
}
onMounted(() => {
  update()
  window.addEventListener('scroll', update, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', update))
</script>

<template>
  <div class="read-progress" aria-hidden="true"><div id="progress" class="fill" :style="{ width: pct + '%' }"></div></div>
</template>

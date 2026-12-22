<script setup lang="ts">
const { open, close } = useMobileNav()
const route = useRoute()

watch(() => route.fullPath, close)
watch(open, (isOpen) => {
  if (import.meta.client) document.body.style.overflow = isOpen ? 'hidden' : ''
})

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKey)
  close()
})

function onBackdrop(e: MouseEvent) {
  if (e.target === e.currentTarget) close()
}
</script>

<template>
  <div class="mobile-nav-overlay" :class="{ 'is-open': open }" :aria-hidden="open ? 'false' : 'true'" @click="onBackdrop">
    <div class="mobile-nav-inner">
      <div class="mobile-nav-header"><SiteThemeToggle mobile /></div>
      <nav class="mobile-nav-links" aria-label="Section index">
        <SiteNavLinks @navigate="close" />
      </nav>
    </div>
  </div>
</template>

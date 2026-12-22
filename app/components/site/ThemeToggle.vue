<script setup lang="ts">
import type { ThemeMode } from '#shared/types/content'

defineProps<{ mobile?: boolean }>()

const { mode, apply } = useTheme()

const BUTTONS: { mode: ThemeMode; label: string }[] = [
  { mode: 'dark', label: 'Dark mode' },
  { mode: 'system', label: 'System mode' },
  { mode: 'light', label: 'Light mode' },
]
const INDEX: Record<ThemeMode, number> = { dark: 0, system: 1, light: 2 }

// The indicator jumps into place on first paint, then animates on later changes.
const settled = ref(false)
onMounted(() => requestAnimationFrame(() => requestAnimationFrame(() => { settled.value = true })))

const indicatorStyle = computed(() => {
  const idx = INDEX[mode.value] || 0
  return {
    transform: idx === 0 ? undefined : `translateX(${idx * 100}%)`,
    transition: settled.value ? undefined : 'none',
  }
})
</script>

<template>
  <div class="theme-toggle" :class="{ 'theme-toggle--mobile': mobile }" role="group" aria-label="Colour mode">
    <button
      v-for="b in BUTTONS"
      :key="b.mode"
      class="tt-btn"
      type="button"
      :data-mode="b.mode"
      :aria-label="b.label"
      :aria-pressed="mode === b.mode ? 'true' : 'false'"
      @click="apply(b.mode)"
    >
      <svg v-if="b.mode === 'dark'" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
      <svg v-else-if="b.mode === 'system'" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><line x1="12" y1="2" x2="12" y2="5" /><line x1="12" y1="19" x2="12" y2="22" /><line x1="2" y1="12" x2="5" y2="12" /><line x1="19" y1="12" x2="22" y2="12" /><line x1="4.22" y1="4.22" x2="6.34" y2="6.34" /><line x1="17.66" y1="17.66" x2="19.78" y2="19.78" /><line x1="4.22" y1="19.78" x2="6.34" y2="17.66" /><line x1="17.66" y1="6.34" x2="19.78" y2="4.22" /></svg>
    </button>
    <span class="tt-indicator" aria-hidden="true" :style="indicatorStyle" />
  </div>
</template>

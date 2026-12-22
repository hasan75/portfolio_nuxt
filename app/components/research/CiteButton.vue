<script setup lang="ts">
/** Toggles the BibTeX fold-out; opening it also copies the entry, as on the static page. */
const props = defineProps<{ target: HTMLElement | null }>()
const open = defineModel<boolean>('open', { required: true })
const copied = ref<number | null>(null)
let timer: number | undefined

async function toggle() {
  // A v-model ref only reflects the new value after the parent re-renders, so keep it locally.
  const next = !open.value
  open.value = next
  if (!next) return
  await nextTick()
  const text = props.target?.innerText ?? ''
  try {
    navigator.clipboard.writeText(text)
    copied.value = text.length
    clearTimeout(timer)
    timer = window.setTimeout(() => { copied.value = null }, 1800)
  } catch { /* clipboard unavailable */ }
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <button id="cite-41" type="button" @click="toggle"><template v-if="copied === null"><span class="arr">→</span> Cite (BibTeX)</template><template v-else><span class="arr">✓</span> Copied ({{ copied }} bytes)</template></button>
</template>

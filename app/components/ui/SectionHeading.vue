<script setup lang="ts">
/** `label` is inline HTML after the § sigil, e.g. "02 — About" or "09.1 &nbsp;—&nbsp; Palette". */
const props = defineProps<{ label: string; id?: string; level?: 1 | 2 | 3 }>()
const tagHtml = computed(() => `<span class="sigil">§</span> ${props.label} &nbsp;<span class="hair"></span>`)
</script>

<template>
  <div class="section-heading reveal-group">
    <div class="tag" v-html="tagHtml" />
    <component :is="`h${level ?? 2}`" v-if="$slots.default" :id="id"><slot /></component>
  </div>
</template>

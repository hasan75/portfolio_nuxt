<script setup lang="ts">
/** A captioned code sample. `code` is pre-highlighted HTML (spans with k / fn / s / c classes). */
defineProps<{ file: string; label: string; code: string }>()
</script>

<template>
  <div class="code-block">
    <div class="file-head"><span class="fname">{{ file }}</span><span>{{ label }}</span></div>
    <pre v-html="code" />
  </div>
</template>

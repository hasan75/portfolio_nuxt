<script setup lang="ts">
defineProps<{ id: string; labelledby?: string }>()
</script>

<template>
  <section :id="id" class="section" :aria-labelledby="labelledby ?? `${id}-heading`">
    <slot />
  </section>
</template>

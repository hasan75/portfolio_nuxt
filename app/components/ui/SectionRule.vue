<script setup lang="ts">
defineProps<{ end: string }>()
</script>

<template>
  <div class="section-rule" :data-end="end" style="grid-column: 1 / -1;"></div>
</template>

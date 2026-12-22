<script setup lang="ts">
defineProps<{ id: string; num: number }>()
</script>

<template>
  <h2 :id="id"><span class="num">{{ String(num).padStart(2, '0') }}</span><slot /></h2>
</template>

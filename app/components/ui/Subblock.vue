<script setup lang="ts">
/** A numbered sub-section: tag column on the left, body on the right. `tag` is inline HTML. */
defineProps<{ tag: string }>()
</script>

<template>
  <div class="subblock reveal-group">
    <div class="sb-tag" v-html="tag" />
    <div class="sb-body reveal-group">
      <slot />
    </div>
  </div>
</template>

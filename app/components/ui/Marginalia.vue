<script setup lang="ts">
import type { MarginBlock } from '#shared/types/content'

defineProps<{ blocks: MarginBlock[] }>()
</script>

<template>
  <aside class="marginalia reveal-group">
    <div v-for="b in blocks" :key="b.key" class="block">
      <span class="key">{{ b.key }}</span>
      <span v-if="b.contact" class="val"><span class="contact-links"><SiteContactLinks /></span></span>
      <span v-else class="val" :class="b.cls" v-html="b.html" />
    </div>
    <slot />
  </aside>
</template>

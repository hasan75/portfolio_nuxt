<script setup lang="ts">
/** One "§ 05.x" block on the Now page: tag column, heading, intro, then the slot. */
defineProps<{ id: string; num: string; tag: string; intro: string }>()
</script>

<template>
  <section class="now-block reveal-group" :aria-labelledby="id">
    <div class="block-tag"><span class="num">§ {{ num }}</span><span>{{ tag }}</span></div>
    <div class="reveal-group">
      <h2 :id="id"><slot name="heading" /></h2>
      <p class="prose" style="max-width:60ch; color:var(--fg-secondary); margin-bottom:var(--sp-5)" v-html="intro" />
      <slot />
    </div>
  </section>
</template>

<script setup lang="ts">
import type { NowItem } from '~/data/now'

defineProps<{ items: NowItem[] }>()
const pad = (i: number) => String(i + 1).padStart(2, '0')
</script>

<template>
  <ol class="now-items reveal-group">
    <li v-for="(item, i) in items" :key="item.title">
      <span class="idx">{{ pad(i) }}</span>
      <span class="txt">
        <strong>{{ item.title }}</strong> <span v-html="item.text" />
      </span>
      <span class="tag">{{ item.tag }}</span>
    </li>
  </ol>
</template>

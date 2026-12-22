<script setup lang="ts">
import { HONOURS } from '~/data/education'
</script>

<template>
  <div class="honours reveal-group">
    <div v-for="h in HONOURS" :key="h.year + h.medal" class="honour">
      <span class="medal">{{ h.medal }}</span>
      <div>
        <div class="title" v-html="h.title" />
        <div class="meta" v-html="h.meta" />
      </div>
      <span class="year">{{ h.year }}</span>
    </div>
  </div>
</template>

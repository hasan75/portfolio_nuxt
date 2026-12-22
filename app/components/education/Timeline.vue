<script setup lang="ts">
import { TIMELINE } from '~/data/education'

// The rule grows down to each entry as useReveal() plays it (styles in education.css).
const root = useTemplateRef<HTMLElement>('root')
const line = ref(0)
const inView = useInView(root, 0)
watch(inView, (visible) => { if (!visible) line.value = 0 })

function onEntry(e: AnimationEvent) {
  const item = e.target as HTMLElement
  if (e.animationName !== 'reveal-in' || !root.value) return
  line.value = Math.max(line.value, ((item.offsetTop + item.offsetHeight) / root.value.offsetHeight) * 100)
}
</script>

<template>
  <div ref="root" class="timeline reveal-group" :style="{ '--line': `${line}%` }" @animationstart="onEntry">
    <div v-for="item in TIMELINE" :key="item.year" class="tl-item" :class="{ primary: item.primary }">
      <div class="year" v-html="item.year" />
      <div class="title" v-html="item.title" />
      <div class="inst" v-html="item.inst" />
    </div>
  </div>
</template>

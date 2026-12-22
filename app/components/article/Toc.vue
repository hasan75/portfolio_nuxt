<script setup lang="ts">
defineProps<{ sections: readonly { id: string; toc: string }[] }>()

// Smooth scroll that clears the fixed masthead, as the static page did.
function go(e: MouseEvent, id: string) {
  const el = document.getElementById(id)
  if (!el) return
  e.preventDefault()
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
}
</script>

<template>
  <div class="toc-margin">
    <span class="lbl">On this page</span>
    <ol>
      <li v-for="s in sections" :key="s.id"><a :href="`#${s.id}`" @click="go($event, s.id)" v-html="s.toc" /></li>
    </ol>
  </div>
</template>

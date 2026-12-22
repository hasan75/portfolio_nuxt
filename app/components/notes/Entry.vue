<script setup lang="ts">
import type { Note } from '~/data/notes'

defineProps<{ note: Note }>()
</script>

<template>
  <li class="note-entry">
    <span class="num">§ {{ note.num }}</span>
    <div class="title-col">
      <h2><NuxtLink :to="note.to" class="note-link"><span v-html="note.title" /></NuxtLink></h2>
      <p class="deck" v-html="note.deck" />
    </div>
    <span class="meta-tag">{{ note.tag }}</span>
    <span class="meta-date">{{ note.date }}</span>
    <span class="meta-read">{{ note.read }}</span>
  </li>
</template>

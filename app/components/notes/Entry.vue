<script setup lang="ts">
import type { Note } from '~/data/notes'
import { NOTE_TAGS } from '~/data/notes'

const props = defineProps<{ note: Note; hidden: boolean }>()
const tagLabel = computed(() => NOTE_TAGS.find(t => t.tag === props.note.tag)?.label ?? '')
</script>

<template>
  <li
    class="note-entry"
    :class="{ draft: note.draft, hidden }"
    :data-tag="note.tag"
    :data-search="note.search"
  >
    <span class="num">§ {{ note.num }}</span>
    <div class="title-col">
      <h2 v-if="note.to"><NuxtLink :to="note.to" class="note-link"><span v-html="note.title" /></NuxtLink></h2><h2 v-else v-html="note.title" />
      <p class="deck" v-html="note.deck" />
    </div>
    <span class="meta-tag">{{ tagLabel }}</span>
    <span class="meta-date">{{ note.date }}</span>
    <span class="meta-read">{{ note.read }}</span>
  </li>
</template>

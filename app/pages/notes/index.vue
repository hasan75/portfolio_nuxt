<script setup lang="ts">
import { NOTE_DRAFTS, NOTES, NOTES_MARGIN } from '~/data/notes'

definePageMeta({ section: '06 — Notes' })
useHead({ bodyAttrs: { class: 'p-notes' } })
usePageSeo({
  path: '/notes/',
  kind: 'CollectionPage',
  title: 'Notes — Hasan Ahmed · Technical Writing',
  description: 'Technical notes by software engineer Hasan Ahmed, starting with data fetching in Nuxt 4: what changed from Nuxt 3 and what to check when you migrate.',
  ogTitle: 'Notes — Hasan Ahmed',
  ogDescription: 'Technical notes, starting with data fetching in Nuxt 4.',
})

const root = useTemplateRef<HTMLElement>('root')
useReveal(root)
</script>

<template>
  <main ref="root" class="page">

    <UiSection id="s06">

      <UiMarginalia :blocks="NOTES_MARGIN" />

      <div class="body">

        <div class="toc-head reveal">
          <div class="title-block">
            <div class="kicker">§ 06 — Notes</div>
            <h1 id="s06-heading" class="t">Technical notes</h1>
          </div>
        </div>

        <p class="prose reveal" style="max-width:62ch; margin-bottom:var(--sp-6)">
          Notes on problems I ran into in real codebases, and what fixed them.
        </p>

        <ol id="entries" class="entries reveal-group">
          <NotesEntry v-for="n in NOTES" :key="n.num" :note="n" />
        </ol>

        <section class="drafts reveal-group" aria-labelledby="drafts-heading">
          <h2 id="drafts-heading">In progress</h2>
          <ul>
            <li v-for="d in NOTE_DRAFTS" :key="d" v-html="d" />
          </ul>
        </section>

      </div>

      <UiSectionRule end="§ 06 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/notes.css"></style>

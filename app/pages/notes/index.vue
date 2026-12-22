<script setup lang="ts">
import { NOTE_TAGS, NOTES, NOTES_DRAFTING, NOTES_MARGIN, NOTES_PUBLISHED } from '~/data/notes'

definePageMeta({ section: '06 — Notes' })
useHead({ bodyAttrs: { class: 'p-notes' } })
usePageSeo({
  path: '/notes/',
  kind: 'CollectionPage',
  title: 'Notes — Hasan Ahmed · Technical Writing',
  description: 'Field notes by Hasan Ahmed — technical writing on frontend, backend, and tooling. Covers Vue, Nuxt 4, TypeScript, Node.js, and software architecture.',
  ogTitle: 'Notes — Hasan Ahmed',
  ogDescription: 'Technical writing on frontend, backend, and tooling. Covers Vue, Nuxt 4, TypeScript, Node.js, and software architecture.',
})

const root = useTemplateRef<HTMLElement>('root')
useReveal(root)

const searchEl = useTemplateRef<HTMLInputElement>('search')
const { query, activeTag, visible, visibleCount } = useNoteFilter(NOTES, searchEl)
const tagCount = (tag: string) => NOTES.filter(n => n.tag === tag).length
</script>

<template>
  <main ref="root" class="page">

    <UiSection id="s06">

      <UiMarginalia :blocks="NOTES_MARGIN" />

      <div class="body">

        <div class="toc-head reveal">
          <div class="title-block">
            <div class="kicker">§ 06 — Notes &nbsp;·&nbsp; Volume 01</div>
            <h1 id="s06-heading" class="t">A working log. <em>Short. Specific. Dated.</em></h1>
          </div>
          <div class="counts" aria-label="Summary">
            <div><span class="n" id="hd-total">{{ NOTES.length }}</span> &nbsp;<span class="lbl">Entries</span></div>
            <div><span class="n" id="hd-pub">{{ NOTES_PUBLISHED }}</span> &nbsp;<span class="lbl">Published</span></div>
            <div><span class="n" id="hd-draft">{{ NOTES_DRAFTING }}</span> &nbsp;<span class="lbl">Drafting</span></div>
          </div>
        </div>

        <p class="prose reveal" style="max-width:62ch; margin-bottom:var(--sp-6)">
          These are notes, not essays. Each one starts from a problem I ran into on a real codebase, ends with the fix that worked, and leaves out the part where I flatter myself. If a post reads like it was written for strangers on the internet rather than for the next engineer on the team, <em>I haven't posted it.</em>
        </p>

        <div class="controls reveal">
          <div>
            <div class="search-wrap">
              <span class="icon">Find /</span>
              <input
                id="search"
                ref="search"
                v-model="query"
                type="search"
                class="search"
                placeholder="title, deck, or tag …"
                aria-label="Search notes"
                autocomplete="off"
              />
            </div>
            <div class="search-hint">
              Press <kbd>/</kbd> to focus · <kbd>Esc</kbd> to clear · filters combine with tags
            </div>
          </div>

          <div class="tag-filter" role="group" aria-label="Filter by tag">
            <button class="tag-pill" data-tag="*" :aria-pressed="activeTag === '*' ? 'true' : 'false'" @click="activeTag = '*'">All <span class="cnt">{{ NOTES.length }}</span></button>
            <button
              v-for="t in NOTE_TAGS"
              :key="t.tag"
              class="tag-pill"
              :data-tag="t.tag"
              :aria-pressed="activeTag === t.tag ? 'true' : 'false'"
              @click="activeTag = t.tag"
            >{{ t.label }} <span class="cnt">{{ tagCount(t.tag) }}</span></button>
          </div>
        </div>

        <div class="result-count reveal"><span class="n" id="rc">{{ visibleCount }}</span> &nbsp;/ {{ NOTES.length }} entries</div>

        <ol id="entries" class="entries reveal-group">
          <NotesEntry v-for="(n, i) in NOTES" :key="n.num" :note="n" :hidden="!visible[i]" />
        </ol>

        <div id="no-results" class="no-results" :class="{ show: visibleCount === 0 }">
          No entries match that filter. Try <span class="cmd">/ clear</span> or pick another tag.
        </div>

        <p class="footnote reveal" id="fn-6" style="margin-top: var(--sp-8)">
          <span class="ref">⁵</span> Draft entries stay visible on the index on purpose. Drafts that are never allowed to be seen rarely finish; a public shelf of unfinished notes is a mild, useful pressure.
        </p>

      </div>

      <UiSectionRule end="§ 06 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/notes.css"></style>

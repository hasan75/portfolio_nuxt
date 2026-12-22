<script setup lang="ts">
import { WORK_ENTRIES, WORK_MARGIN, WORK_TOTALS } from '~/data/work'

definePageMeta({ section: '03 — Selected Work' })
useHead({ bodyAttrs: { class: 'p-work' } })
usePageSeo({
  path: '/work/',
  title: 'Selected Work — Hasan Ahmed · Software Engineer',
  description: 'Selected engineering work by Hasan Ahmed — currently part-time at AccTech AI; previously internal Vue/Nuxt platforms at Apple, a framework-agnostic component library, an AI Chat SDK, and full-stack web applications.',
  ogTitle: 'Selected Work — Hasan Ahmed',
  ogDescription: 'Vue/Nuxt platforms at Apple, a framework-agnostic component library, an AI Chat SDK, and full-stack web applications.',
})

const root = useTemplateRef<HTMLElement>('root')
useReveal(root)
</script>

<template>
  <main ref="root" class="page">

    <UiSection id="s03">

      <UiMarginalia :blocks="WORK_MARGIN" />

      <div class="body">

        <UiSectionHeading label="03 — Selected Work" id="s03-heading">A short inventory of things that shipped, with honest specs.</UiSectionHeading>

        <p class="prose work-intro reveal">
          No cards, no screenshots, no hero shots. The current role comes first; past projects follow in reverse-chronological order with a terse description, a specifications block, and — where contract allows — a link to the source. Entries marked <span style="color:var(--accent); font-family: var(--font-mono); font-size: 0.9em; letter-spacing: var(--tracking-caps); text-transform: uppercase;">Contract / Private</span> are production work under confidentiality; the description documents what can be said publicly.
        </p>

        <WorkEntry v-for="e in WORK_ENTRIES" :key="e.num" :entry="e" />

        <div class="totals reveal-group" aria-label="Running totals">
          <div v-for="c in WORK_TOTALS" :key="c.k" class="cell">
            <span class="k">{{ c.k }}</span>
            <span class="v"><UiCountUp :value="c.v" /><span class="u">{{ c.u }}</span></span>
          </div>
        </div>

      </div>

      <UiSectionRule end="§ 03 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/work.css"></style>

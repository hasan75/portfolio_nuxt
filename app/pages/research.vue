<script setup lang="ts">
import { PAPERS, publishedPaperSchema, RESEARCH_MARGIN } from '~/data/research'

definePageMeta({ section: '04 — Research' })
useHead({ bodyAttrs: { class: 'p-research' } })
usePageSeo({
  path: '/research/',
  kind: 'CollectionPage',
  title: 'Research — Hasan Ahmed · Machine Learning & IoT',
  description: 'Research by Hasan Ahmed — machine learning for plant disease detection in leaves, and a smart IoT-based soil quality monitoring system for agriculture.',
  ogTitle: 'Research — Hasan Ahmed',
  ogDescription: 'Machine learning for plant disease detection in leaves, and a smart IoT-based soil quality monitoring system for agriculture.',
  schema: publishedPaperSchema,
})

const root = useTemplateRef<HTMLElement>('root')
useReveal(root)

const [plant, soil] = PAPERS as [typeof PAPERS[number], typeof PAPERS[number]]
const bibOpen = ref(false)
const bib = useTemplateRef<{ $el: HTMLElement }>('bib')
</script>

<template>
  <main ref="root" class="page">

    <UiSection id="s04">

      <UiMarginalia :blocks="RESEARCH_MARGIN" />

      <div class="body">

        <UiSectionHeading label="04 — Research" id="s04-heading" :level="1">Two manuscripts. One published, one being written the long way round.</UiSectionHeading>

        <p class="prose reveal" style="max-width: 64ch; margin-bottom: var(--sp-7)">
          Research is <em>the other half of the desk.</em> One paper is in print. Another is in the drawer, waiting for the right venue and a spare month. Both sit at the intersection of machine perception and agriculture — the subject most engineers I know have never had to think about, and which much of the world cannot avoid.
        </p>

        <ResearchPaper :paper="plant">
          <template #figure><ResearchTrainingCurve /></template>
          <template #actions><ResearchCiteButton v-model:open="bibOpen" :target="bib?.$el ?? null" /></template>
          <template #default><ResearchBibtex ref="bib" :open="bibOpen" /></template>
        </ResearchPaper>

        <ResearchPaper :paper="soil">
          <template #figure><ResearchIotTopology /></template>
        </ResearchPaper>

        <p class="footnote reveal" id="fn-4">
          <span class="ref">³</span> The through-line between the two papers is narrow enough to be honest: both are attempts to give a farmer a <em>yes / no</em> on something they currently have to guess at. Computer vision for sick leaves; sensor arrays for tired soil. Different instruments, same question.
        </p>

      </div>

      <UiSectionRule end="§ 04 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/research.css"></style>

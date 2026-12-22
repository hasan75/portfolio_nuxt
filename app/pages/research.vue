<script setup lang="ts">
import { PAPERS, publishedPaperSchema, RESEARCH_MARGIN } from '~/data/research'

definePageMeta({ section: '04 — Research' })
useHead({ bodyAttrs: { class: 'p-research' } })
usePageSeo({
  path: '/research/',
  kind: 'CollectionPage',
  title: 'Research — Hasan Ahmed · Machine Learning & IoT',
  description: 'Research by Hasan Ahmed: a published paper on detecting plant diseases in leaves with machine learning, and a paper under review on IoT soil monitoring.',
  ogTitle: 'Research — Hasan Ahmed',
  ogDescription: 'A published paper on detecting plant diseases in leaves, and one under review on IoT soil monitoring.',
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

        <UiSectionHeading label="04 — Research" id="s04-heading" :level="1">Two papers: one published, one under review.</UiSectionHeading>

        <p class="prose reveal" style="max-width: 64ch; margin-bottom: var(--sp-7)">
          Both papers apply computing to agriculture. One finds diseases in photos of leaves; the other measures soil with low-cost sensors.
        </p>

        <ResearchPaper :paper="plant">
          <template #actions><ResearchCiteButton v-model:open="bibOpen" :target="bib?.$el ?? null" /></template>
          <template #default><ResearchBibtex ref="bib" :open="bibOpen" /></template>
        </ResearchPaper>

        <ResearchPaper :paper="soil">
          <template #figure><ResearchIotTopology /></template>
        </ResearchPaper>

      </div>

      <UiSectionRule end="§ 04 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/research.css"></style>

<script setup lang="ts">
import { NOW_BOOKS, NOW_FOCUS, NOW_MARGIN, NOW_SIDE, NOW_STATUS } from '~/data/now'

definePageMeta({ section: '05 — Now' })
useHead({ bodyAttrs: { class: 'p-now' } })
usePageSeo({
  path: '/now/',
  title: 'Now — Hasan Ahmed · MSc at DTU',
  description: 'What Hasan Ahmed is doing now: an MSc in Computer Science and Engineering at DTU, and part-time software engineering at AccTech AI.',
  ogTitle: 'Now — Hasan Ahmed',
  ogDescription: 'Master\'s student in Computer Science and Engineering at DTU, Copenhagen, and part-time software engineer at AccTech AI. Open to student jobs, projects, internships and summer roles.',
})

const root = useTemplateRef<HTMLElement>('root')
useReveal(root)
</script>

<template>
  <main ref="root" class="page">

    <UiSection id="s05">

      <UiMarginalia :blocks="NOW_MARGIN" />

      <div class="body">

        <UiSectionHeading label="05 — Now" id="s05-heading" :level="1">What I'm working on this quarter.</UiSectionHeading>

        <div class="status-panel reveal-group" aria-label="Current status">
          <div v-for="s in NOW_STATUS" :key="s.label" class="status-cell">
            <div class="label"><span class="dot"></span>{{ s.label }}</div>
            <div class="value" v-html="s.value" />
            <div class="hint" v-html="s.hint" />
          </div>
        </div>

        <NowBlock id="h-focus" num="05.1" tag="Focus" intro="Where most of my time goes.">
          <template #heading>The MSc and its research project first, then part-time work at AccTech AI.</template>
          <NowItems :items="NOW_FOCUS" />
        </NowBlock>

        <NowBlock id="h-side" num="05.2" tag="Side" intro="I work on these when there is time.">
          <template #heading>Smaller projects.</template>
          <NowItems :items="NOW_SIDE" />
        </NowBlock>

        <NowBlock id="h-reading" num="05.3" tag="Reading" intro="Political history, mostly. The books are in Bangla, so the titles are transliterated.">
          <template #heading>Bangladesh: <em>1971 and what came after.</em></template>
          <div class="books reveal-group">
            <div v-for="b in NOW_BOOKS" :key="b.num" class="book">
              <span class="num">{{ b.num }}</span>
              <div class="meta">
                <span class="title">{{ b.title }}</span>
                <span class="author">{{ b.author }}</span>
              </div>
              <span class="status" :class="{ reading: b.reading }">{{ b.status }}</span>
            </div>
          </div>
        </NowBlock>

        <p class="footnote reveal" id="fn-5">
          <span class="ref">¹</span> The idea of a <em>/now</em> page comes from Derek Sivers. See <em>nownownow.com</em>.
        </p>

      </div>

      <UiSectionRule end="§ 05 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/now.css"></style>

<script setup lang="ts">
import { NOW_BOOKS, NOW_FOCUS, NOW_MARGIN, NOW_SIDE, NOW_STATUS, NOW_TOOLS } from '~/data/now'

definePageMeta({ section: '05 — Now' })
useHead({ bodyAttrs: { class: 'p-now' } })
usePageSeo({
  path: '/now/',
  title: 'Now — Hasan Ahmed · MSc at DTU',
  description: 'What Hasan Ahmed is working on right now: Master\'s coursework in Computer Science and Engineering at DTU, Copenhagen, and part-time software engineering at AccTech AI.',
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

        <UiSectionHeading label="05 — Now" id="s05-heading">What I'm working on this quarter — mostly coursework at DTU now. Revised every few months.</UiSectionHeading>

        <NowWorldClocks />

        <div class="status-panel reveal-group" aria-label="Current status">
          <div v-for="s in NOW_STATUS" :key="s.label" class="status-cell">
            <div class="label"><span class="dot"></span>{{ s.label }}</div>
            <div class="value" v-html="s.value" />
            <div class="hint" v-html="s.hint" />
          </div>
        </div>

        <NowBlock id="h-focus" num="05.1" tag="Focus" intro="What I'm actually <em>spending hours on.</em> If something isn't on this list, I'm not working on it — regardless of what an older page might say.">
          <template #heading>Two threads this term: the MSc and its research project first, and part-time work at AccTech AI.</template>
          <NowItems :items="NOW_FOCUS" />
        </NowBlock>

        <NowBlock id="h-side" num="05.2" tag="Side" intro="Light-touch only. The MSc and AccTech AI come first this term.">
          <template #heading>Smaller things, kept light while coursework is the priority.</template>
          <NowItems :items="NOW_SIDE" />
        </NowBlock>

        <NowBlock id="h-reading" num="05.3" tag="Reading" intro="Off the screen, the current reading is political and historical. Titles below are in Bangla; transliterated for the page.">
          <template #heading>Bangladesh — <em>1971 and what came after.</em></template>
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

        <NowBlock id="h-tools" num="05.4" tag="Workbench" intro="Not an inventory — a shortlist. Anything not here either gets swapped around too often to list, or isn't load-bearing.">
          <template #heading>The short list of tools that actually get used every day.</template>
          <div class="toolkit reveal-group">
            <div v-for="t in NOW_TOOLS" :key="t.k" class="tool">
              <div class="k">{{ t.k }}</div>
              <div class="v">{{ t.v }}</div>
              <div class="why">{{ t.why }}</div>
            </div>
          </div>
        </NowBlock>

        <div class="revision-note reveal">
          <span class="tag">Note</span>
          <em>This page drifts.</em>
          <span>Refreshed every few months. If the date at the top is stale, the work below probably is too — ask before assuming.</span>
        </div>

        <p class="footnote reveal" id="fn-5">
          <span class="ref">⁴</span> Convention borrowed from <em>nownownow.com</em> and Derek Sivers' <em>/now</em> page. The value of the format is its honesty: a public page that has to be accurate, or taken down.
        </p>

      </div>

      <UiSectionRule end="§ 05 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/now.css"></style>

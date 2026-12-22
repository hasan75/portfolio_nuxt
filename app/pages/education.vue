<script setup lang="ts">
import { type EduStat, CREDENTIALS, EDU_MARGIN, EDU_STATS, FIELDS_OF_STUDY, OUT_OF_STYLE, TRANSCRIPTS } from '~/data/education'

definePageMeta({ section: '07 — Education' })
useHead({ bodyAttrs: { class: 'p-education' } })
usePageSeo({
  path: '/education/',
  title: 'Education — Hasan Ahmed · MSc Computer Science, DTU',
  description: 'Hasan Ahmed\'s academic background — MSc in Computer Science and Engineering at DTU (Denmark), 2026–2028, and Bachelor of Computer Science and Engineering at IUBAT, Dhaka, 2018–2022, with honours, awards, and academic transcript.',
  ogTitle: 'Education — Hasan Ahmed',
  ogDescription: 'MSc in Computer Science and Engineering at DTU, Denmark, 2026–2028. Bachelor of Computer Science and Engineering at IUBAT, Dhaka, 2018–2022, with honours and awards.',
})

const root = useTemplateRef<HTMLElement>('root')
useReveal(root)

const statValue = (s: EduStat) =>
  `<span class="accent">${s.val}</span>` + (s.outOf ? ` <span style="${OUT_OF_STYLE}">${s.outOf}</span>` : '')
</script>

<template>
  <main ref="root" class="page">

    <UiSection id="s07">

      <UiMarginalia :blocks="EDU_MARGIN" />

      <div class="body">

        <UiSectionHeading label="07 — Education" id="s07-heading">Currently reading for an MSc in CSE at DTU, Denmark. Before that, four years in CSE at IUBAT, two general scholarships, and a final-year thesis on plant-disease classification.</UiSectionHeading>

        <EducationTranscript v-for="t in TRANSCRIPTS" :key="t.site.href" :t="t" />

        <div class="col-head reveal" style="margin-bottom: var(--sp-3)">
          <span class="t">Academic summary &nbsp;—&nbsp; IUBAT transcript</span>
          <span>DTU in progress &nbsp;·&nbsp; no grades yet</span>
        </div>
        <div class="edu-stats reveal-group" aria-label="Academic summary">
          <div v-for="s in EDU_STATS" :key="s.lbl" class="cell">
            <div class="lbl">{{ s.lbl }}</div>
            <div class="val" v-html="statValue(s)" />
            <div class="unit" v-html="s.unit" />
          </div>
        </div>

        <div class="edu-body reveal-group">

          <div class="reveal-group">
            <div class="col-head">
              <span class="t">Honours &amp; awards</span>
              <span>Chronological · most recent first</span>
            </div>

            <EducationHonours />
          </div>

          <div class="reveal-group">
            <div class="col-head">
              <span class="t">Coursework that shows up daily</span>
            </div>

            <div class="coursework">
              <h4>Fields of study &nbsp;·&nbsp; IUBAT transcript</h4>
              <ul style="grid-template-columns: unset;">
                <li v-for="f in FIELDS_OF_STUDY" :key="f" style="grid-template-columns: 1fr;"><span v-html="f" /></li>
              </ul>
            </div>

            <div class="coursework">
              <h4>Credential summary</h4>
              <ul style="grid-template-columns: unset;">
                <li v-for="[code, value] in CREDENTIALS" :key="code" style="grid-template-columns: 120px 1fr;"><span class="code">{{ code }}</span><span v-html="value" /></li>
              </ul>
            </div>
          </div>
        </div>

        <div class="reveal-group">
          <div class="col-head" style="margin-bottom: var(--sp-5)">
            <span class="t">Timeline &nbsp;—&nbsp; school to software</span>
          </div>

          <EducationTimeline />
        </div>

        <p class="footnote reveal" id="fn-8" style="margin-top: var(--sp-7)">
          <span class="ref">⁷</span> All figures above reflect the official transcript and board certificates. CGPA on a 4.00 scale at IUBAT; board GPAs on a 5.00 scale for SSC / HSC under the Bangladesh National Curriculum &amp; Textbook Board.
        </p>

      </div>

      <UiSectionRule end="§ 07 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/education.css"></style>

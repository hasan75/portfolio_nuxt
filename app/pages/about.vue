<script setup lang="ts">
import { ABOUT_MARGIN } from '~/data/about'

definePageMeta({ section: '02 — About' })
useHead({ bodyAttrs: { class: 'p-about' } })
usePageSeo({
  path: '/about/',
  kind: 'ProfilePage',
  title: 'About — Hasan Ahmed · Software Engineer',
  description: 'Hasan Ahmed: software engineer at AccTech AI, MSc student at DTU in Copenhagen, published researcher, and once a field guide in the hills of Bangladesh.',
  ogTitle: 'About — Hasan Ahmed',
  ogDescription: 'Software engineer at AccTech AI, MSc student at DTU, researcher, and once a field guide in Bangladesh.',
})

const root = useTemplateRef<HTMLElement>('root')
useReveal(root)
</script>

<template>
  <main ref="root" class="page">

    <UiSection id="s02">

      <UiMarginalia :blocks="ABOUT_MARGIN" />

      <div class="body">

        <UiSectionHeading label="02 — About" id="s02-heading" :level="1">From trail guide to software engineer.</UiSectionHeading>

        <UiSubblock tag='<span class="sigil">§</span> 02.1<br/>Discipline'>
          <p class="prose">
            I'm a <strong style="font-weight:var(--fw-semibold)">Master's student</strong> in Computer Science &amp; Engineering at DTU and a part-time <strong style="font-weight:var(--fw-semibold)">software engineer at AccTech AI</strong>. Before that I spent three years building internal tools for Apple as a contractor, through Softzino Technologies.
          </p>
          <p class="prose">
            I have also published <strong style="font-weight:var(--fw-semibold)">machine learning research</strong>: a neural network that recognises plant diseases from photos of leaves, in <em>IJEECS Vol. 28, No. 3</em>. A second paper, on monitoring soil with sensors, is under review.
          </p>
        </UiSubblock>

        <UiSubblock tag='<span class="sigil">§</span> 02.2<br/>Skills'>
          <p class="prose" style="margin-bottom: var(--sp-5)">
            The tools I work with, and what I use them for.
          </p>
          <AboutSurfaceTable />
        </UiSubblock>

        <UiSubblock tag='<span class="sigil">§</span> 02.3<br/>Fieldwork<br/>2015 — 2019'>

          <div class="fw-wrap reveal-group">
            <div class="fw-body reveal-group">
              <p class="prose">
                From 2015 to 2019 I worked as a guide in Bandarban, Rangamati, Sylhet and Sunamganj. The days were long and the trails uncertain: reading maps, and learning which river crossings were safe that week.
              </p>
              <p class="prose">
                I still work the way I did then. I look at what is actually there, note what is stable and what isn't, and write it down for whoever comes next.
              </p>
            </div>

            <AboutRangeMap />
          </div>

        </UiSubblock>

      </div>

      <UiSectionRule end="§ 02 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/about.css"></style>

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

        <UiSectionHeading label="02 — About" id="s02-heading" :level="1">A short biography of someone who refuses to pick a lane.</UiSectionHeading>

        <UiSubblock tag='<span class="sigil">§</span> 02.1<br/>Discipline'>
          <p class="prose">
            As of September 2026 I am a <strong style="font-weight:var(--fw-semibold)">Master's student</strong> in Computer Science &amp; Engineering at DTU, Copenhagen — coursework now, a thesis still finding its shape. Alongside it I work part-time as a <strong style="font-weight:var(--fw-semibold)">Software Engineer at AccTech AI</strong> (since August 2026), back on the payroll platform I helped build. Before the move, I was a software engineer — shipping into a component library used inside Apple, authoring framework-agnostic Web Components, building Node and Laravel services behind dashboards nobody sees, and packaging TypeScript primitives that other teams import and forget. That contract, via Softzino Technologies, closed in August 2026, cleanly, ahead of term starting. The work was mostly unglamorous and that was the point. Good software is a long series of small, careful decisions made in sequence.
          </p>
          <p class="prose">
            By some nights and weekends I am a <strong style="font-weight:var(--fw-semibold)">published researcher</strong> — a convolutional neural network for plant-disease classification, 55,000 images, 39 classes, 98.7% validation accuracy, and a paper in <em>IJEECS Vol. 28, No. 3</em>. The habits are different. Research asks you to <span class="accent">be wrong slowly and in writing</span>. Engineering asks you to ship by Friday. I find the tension productive.
          </p>

          <div class="duality-quote">
            “The discipline of a researcher and the metabolism of a production engineer, in the same person, is rarer than either alone.”
            <span class="attr">— referee note, paraphrased, 2022</span>
          </div>
        </UiSubblock>

        <UiSubblock tag='<span class="sigil">§</span> 02.2<br/>Surface Area'>
          <p class="prose" style="margin-bottom: var(--sp-5)">
            A working inventory of the terrain I actually cover, not a skills cloud. Updated whenever something ships.
          </p>
          <AboutSurfaceTable />
        </UiSubblock>

        <UiSubblock tag='<span class="sigil">§</span> 02.3<br/>Fieldwork<br/>2015 — 2019'>

          <div class="fw-wrap reveal-group">
            <div class="fw-body reveal-group">
              <p class="prose">
                <em>Before the code, there were the hills.</em> For roughly four years I worked as a guide through Bandarban, Rangamati, Sylhet, and Sunamganj — long days on uncertain trails, reading maps, learning which river crossings were safe that week.
              </p>
              <p class="prose">
                The connection, in retrospect, isn't poetic — it's <em>procedural</em>. You learn to survey unfamiliar terrain, take honest notes, mark what's stable and what isn't, and hand the document to whoever follows. The job has a different name now.<sup><a href="#fn-2" class="footnote-ref" id="fn-ref-2">²</a></sup>
              </p>
            </div>

            <AboutRangeMap />
          </div>

          <p class="footnote" id="fn-2">
            <span class="ref">²</span> The habit of careful documentation was first formed somewhere between a river crossing in Sunamganj and a trail notebook that got rained on. It turns out to be the same habit a senior engineer uses to write a migration plan.
          </p>

        </UiSubblock>

      </div>

      <UiSectionRule end="§ 02 / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/about.css"></style>

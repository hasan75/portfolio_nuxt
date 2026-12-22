<script setup lang="ts">
import type { MarginBlock } from '#shared/types/content'

definePageMeta({ section: 'Appendix — Commits' })
useHead({ bodyAttrs: { class: 'p-commits' } })
usePageSeo({
  path: '/commits/',
  title: 'Commits — Hasan Ahmed · GitHub Activity',
  description: 'Hasan Ahmed\'s open-source commit log and GitHub activity. A live feed of public contributions by @hasan75 — repositories, recent pushes, and project cadence.',
  ogTitle: 'Commits — Hasan Ahmed',
  ogDescription: 'Open-source commit log and GitHub activity. A live feed of public contributions by @hasan75.',
})

const MARGIN: MarginBlock[] = [
  { key: 'Source', html: 'Live from<br/><em>github.com/hasan75</em>' },
  { key: 'Window', html: 'Last 365 days' },
  { key: 'Visibility', html: '<span style="color:var(--accent)">●</span> Public GitHub only<br/>Private client work summarised below.' },
  { key: 'See also', cls: 'see-also', html: '<a href="/work/">§ 03 Work</a><br/><a href="/now/">§ 05 Now</a>' },
]

const root = useTemplateRef<HTMLElement>('root')
useReveal(root)

const { status, error, profile, commits, repos, heatmap } = useGithubActivity('hasan75')
</script>

<template>
  <main ref="root" class="page">

    <UiSection id="commits">

      <UiMarginalia :blocks="MARGIN" />

      <div class="body">

        <UiSectionHeading label="Appendix — Commits" id="commits-heading" :level="1">Public GitHub activity, fetched live. Private client work summarised, not shown.</UiSectionHeading>

        <p class="prose reveal" style="max-width:64ch; margin-bottom:var(--sp-6)">
          Everything below this paragraph is pulled from <em>github.com/hasan75</em> when the page loads. Nothing is hardcoded. The public profile does not represent most of the hours I worked before this — most of that time was on <em>private repositories</em> at Apple and AccTech AI, and those will never show here. A separate tile below names them so the gap is honest, not hidden.
        </p>

        <CommitsProfileCard :profile="profile" />

        <CommitsStatRow :status="status" :heatmap="heatmap" :public-repos="profile?.public_repos" />

        <CommitsHeatmap :status="status" :heatmap="heatmap" />

        <div class="two-col reveal-group">
          <CommitsLog :status="status" :commits="commits" :error="error" />

          <CommitsRepos :status="status" :repos="repos">
            <template #default><div class="private-tile">
              <span class="tag">What's not on this page</span>
              <em>Most of those weekly commits lived behind NDAs and never reached this profile.</em>
              Full-time contract work, through August 2026, on internal Nuxt 3 / Nuxt 4 applications, component libraries, payroll systems, and embeddable widgets. <strong>The public graph under-represents the job</strong> — details in <NuxtLink to="/work/" style="color:var(--accent); text-decoration:none; border-bottom: 1px solid var(--accent)">§ 03 Work</NuxtLink>.
              <div class="clients">
                <span style="color:var(--fg-tertiary); letter-spacing:var(--tracking-caps); text-transform:uppercase; font-size:10px">Clients (private)</span><br/>
                <span class="c">Apple</span> &nbsp;·&nbsp; <span class="c">AccTech AI</span> &nbsp;·&nbsp; Softzino Technologies
              </div>
            </div></template>
          </CommitsRepos>
        </div>

        <p class="footnote reveal" id="fn-7" style="margin-top: var(--sp-7)">
          <span class="ref">⁶</span> Data is pulled from GitHub's public REST API and contribution graph at page load. Cached in your browser for 30 minutes to respect rate limits. Anything I don't know, I don't display.
        </p>

      </div>

      <UiSectionRule end="Appendix / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/commits.css"></style>

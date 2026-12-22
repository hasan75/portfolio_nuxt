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
  { key: 'Visibility', html: '<span style="color:var(--accent)">●</span> Public GitHub only<br/>Private client work is not included.' },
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

        <UiSectionHeading label="Appendix — Commits" id="commits-heading" :level="1">Public GitHub activity, fetched live.</UiSectionHeading>

        <p class="prose reveal" style="max-width:64ch; margin-bottom:var(--sp-6)">
          This page loads live from <em>github.com/hasan75</em>. Most of my work for Apple and AccTech AI was in private repositories, so it does not appear here.
        </p>

        <CommitsProfileCard :profile="profile" />

        <CommitsStatRow :status="status" :heatmap="heatmap" :public-repos="profile?.public_repos" />

        <CommitsHeatmap :status="status" :heatmap="heatmap" />

        <div class="two-col reveal-group">
          <CommitsLog :status="status" :commits="commits" :error="error" />

          <CommitsRepos :status="status" :repos="repos">
            <template #default><div class="private-tile">
              <span class="tag">What's not on this page</span>
              Contract work on internal Nuxt applications, component libraries, payroll systems and embeddable widgets. See <NuxtLink to="/work/" style="color:var(--accent); text-decoration:none; border-bottom: 1px solid var(--accent)">§ 03 Work</NuxtLink>.
              <div class="clients">
                <span style="color:var(--fg-tertiary); letter-spacing:var(--tracking-caps); text-transform:uppercase; font-size:10px">Clients (private)</span><br/>
                <span class="c">Apple</span> &nbsp;·&nbsp; <span class="c">AccTech AI</span> &nbsp;·&nbsp; Softzino Technologies
              </div>
            </div></template>
          </CommitsRepos>
        </div>

        <p class="footnote reveal" id="fn-7" style="margin-top: var(--sp-7)">
          <span class="ref">¹</span> Data is pulled from GitHub's public REST API and contribution graph at page load. It is cached in your browser for 30 minutes to respect rate limits.
        </p>

      </div>

      <UiSectionRule end="Appendix / End" />

    </UiSection>

  </main>
</template>

<style src="~/assets/css/pages/commits.css"></style>

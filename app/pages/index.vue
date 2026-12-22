<script setup lang="ts">
import { EMAIL } from '~/data/contact'

definePageMeta({ layout: 'home', section: '01 — Opening' })

const BODY_CLASS = 'fm-home p-home'
const { siteUrl } = useRuntimeConfig().public
useHead({
  bodyAttrs: { class: BODY_CLASS },
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      'name': 'Hasan Ahmed',
      'jobTitle': 'Software Engineer',
      'worksFor': { '@type': 'Organization', 'name': 'AccTech AI' },
      'affiliation': { '@type': 'CollegeOrUniversity', 'name': 'DTU, Technical University of Denmark', 'url': 'https://www.dtu.dk/' },
      'alumniOf': { '@type': 'CollegeOrUniversity', 'name': 'IUBAT' },
      'homeLocation': { '@type': 'Place', 'name': 'Copenhagen, Denmark' },
      'url': `${siteUrl}/`,
      'image': `${siteUrl}/images/dp_image.png`,
      'sameAs': ['https://github.com/hasan75', 'https://www.linkedin.com/in/hasan75/'],
      'knowsAbout': ['Vue 3', 'Nuxt 4', 'TypeScript', 'Node.js', 'Machine Learning'],
    }),
  }],
})
usePageSeo({
  path: '/',
  title: 'Hasan Ahmed · Software Engineer · Field Manual',
  description: 'Hasan Ahmed, MSc student in Computer Science & Engineering at DTU and software engineer, with three years on internal tools at Apple. Looking for a student developer job in Copenhagen.',
  ogTitle: 'Hasan Ahmed · Software Engineer',
  ogDescription: 'MSc student at DTU and software engineer, looking for a student developer job in Copenhagen. Selected work, research and notes.',
})

// The page's CSS hangs off the body class, but after a client-side navigation Nuxt only applies it once the
// page has finished. Set it before the chapters and the engine mount, or they measure an unstyled page.
onBeforeMount(() => { document.body.className = BODY_CLASS })

// One loop for the chapters' own choreography; the engine handles pinning and scroll-tied cues, useReveal() the entrances.
provideScrollLoop()
const root = useTemplateRef<HTMLElement>('root')
useScrollCraft(root)
useReveal(root)
</script>

<template>
  <div ref="root" class="fm-home-root">

    <HomeFolio />

    <div class="controls">
      <div class="masthead-right">
        <nav class="controls__links" aria-label="Main pages"><NuxtLink class="write" to="/work/">Work</NuxtLink><NuxtLink class="write" to="/research/">Research</NuxtLink><NuxtLink class="write" to="/about/">About</NuxtLink></nav>
        <a class="write" :href="`mailto:${EMAIL}`">Write to me</a>
        <SiteThemeToggle />
        <SiteMenuToggle />
      </div>
    </div>

    <main id="top">
      <HomeTitle />
      <HomeChapterNow />
      <HomeChapterHabit />
      <HomeChapterWork />
      <HomeChapterTest />
      <HomeChapterPaper />
      <HomeChapterTrail />
      <HomeContents />
      <HomeColophon />
    </main>

  </div>
</template>

<style src="~/assets/css/pages/scrollcraft.css"></style>
<style src="~/assets/css/pages/home.css"></style>

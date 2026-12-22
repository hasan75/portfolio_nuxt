<script setup lang="ts">
import type { NuxtError } from '#app'
import { NAV_LINKS } from '~/data/nav'

const props = defineProps<{ error: NuxtError }>()
const missing = computed(() => (props.error.statusCode ?? 404) === 404)

useHead({ bodyAttrs: { class: 'p-error' } })
useSeoMeta({
  title: () => `${missing.value ? 'Page not found' : 'Something went wrong'} — Hasan Ahmed`,
  robots: 'noindex',
})
</script>

<template>
  <NuxtLayout name="default">
    <main class="page">
      <section class="section" aria-labelledby="error-heading">
        <div class="body" style="grid-column: 1 / -1">
          <!-- Not UiSectionHeading: its parts wait for useReveal(), which only pages run. -->
          <div class="section-heading">
            <div class="tag"><span class="sigil">§</span> {{ missing ? '404 — Off the map' : 'Error' }} &nbsp;<span class="hair" /></div>
            <h1 id="error-heading">{{ missing ? 'There is no page at this address.' : 'Something went wrong on this page.' }}</h1>
          </div>
          <p class="prose">{{ missing ? 'It may have moved, or the link may be mistyped. These all lead somewhere:' : 'Reloading may help. If not, these pages still work:' }}</p>
          <nav class="error-links" aria-label="Pages">
            <NuxtLink v-for="l in NAV_LINKS" :key="l.to" :to="l.to">{{ l.lbl }}</NuxtLink>
          </nav>
        </div>
      </section>
    </main>
  </NuxtLayout>
</template>

<style src="~/assets/css/pages/error.css"></style>

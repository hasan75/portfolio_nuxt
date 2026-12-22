<script setup lang="ts">
import { COLOPHON_COLUMNS } from '~/data/home'
import { EMAIL } from '~/data/contact'
</script>

<template>
  <section id="colophon" class="ch colophon g1" data-folio="Colophon">
    <div class="ch__wrap">
      <p class="colophon__write reveal"><a class="ink-link" :href="`mailto:${EMAIL}`">Write to me</a> at {{ EMAIL }} about student jobs, projects, internships or summer roles. Email is the reliable channel; I usually answer within 48 hours, Copenhagen hours.</p>
      <div class="colophon__grid mono reveal-group">
        <div v-for="col in COLOPHON_COLUMNS" :key="col.title">
          <h3>{{ col.title }}</h3>
          <ul>
            <li v-for="l in col.links" :key="l.href">
              <a v-if="l.external" :href="l.href" target="_blank" rel="noopener">{{ l.label }}</a>
              <NuxtLink v-else :to="l.href">{{ l.label }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      <p class="colophon__set mono reveal">Field Manual, Vol. 01. Set in Source Serif 4 and JetBrains Mono. The hills are drawn in code. Built with Nuxt.</p>
    </div>
  </section>
</template>

<script setup lang="ts">
import { CONTENTS_BLURBS } from '~/data/home'
import { NAV_LINKS } from '~/data/nav'

/* Every page of the manual, listed as a book would. Follows the menu, minus this page. */
const entries = NAV_LINKS.filter(l => l.to !== '/')
</script>

<template>
  <section id="contents" class="ch contents g2" data-folio="Contents" aria-labelledby="contents-title">
    <div class="ch__wrap">
      <h2 id="contents-title" class="ch-title reveal">Contents</h2>
      <ol class="contents__list reveal-group">
        <li v-for="e in entries" :key="e.to"><NuxtLink class="contents__row" :to="e.to"><span class="contents__num mono">{{ e.num }}</span><span class="contents__name">{{ e.lbl }}</span><span class="contents__blurb">{{ CONTENTS_BLURBS[e.to] }}</span></NuxtLink></li>
      </ol>
    </div>
  </section>
</template>

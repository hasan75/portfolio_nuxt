<script setup lang="ts">
import { LEDGER } from '~/data/home'
</script>

<template>
  <section id="work" class="ch g2" data-folio="III · The work">
    <div class="ch__wrap">
      <div class="work__intro reveal-group">
        <div class="ch-head" data-sc-act="flow"><h2 class="ch-title wipe-title" data-sc-reveal="left" data-sc-reveal-at="0.03 0.24"><span class="ch-num">III</span>The work</h2></div>
        <p class="lead">What I am working on now, then a few of roughly twenty-two shipped projects, chosen for signal. The Apple work is under NDA, so its specs are honest and its screenshots are absent.</p>
      </div>

      <div v-for="e in LEDGER" :key="e.name" class="entry-act" data-sc-act="flow"><article class="entry reveal reveal--from-above">
        <p class="entry__years mono" data-sc-cue="0.08 1 0.2 0">{{ e.years }}<span class="entry__tag" :class="{ 'entry__tag--now': e.tag === 'Current' }">{{ e.tag }}</span></p>
        <div data-sc-cue="0.11 1 0.2 0"><h3 class="entry__name">{{ e.name }}</h3>
          <p class="entry__what">{{ e.what }}</p><p v-if="e.link" class="entry__link"><a class="ink-link" :href="e.link.href" target="_blank" rel="noopener">{{ e.link.label }}</a></p></div>
        <dl class="entry__spec mono" data-sc-cue="0.14 1 0.2 0"><template v-for="[dt, dd] in e.spec" :key="dt"><dt>{{ dt }}</dt><dd>{{ dd }}</dd></template></dl>
      </article></div>

      <p class="onward reveal"><NuxtLink class="ink-link" to="/work/">The full inventory, with specs</NuxtLink></p>
    </div>
  </section>
</template>

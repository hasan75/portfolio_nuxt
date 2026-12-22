<script setup lang="ts">
import type { Paper } from '~/data/research'

const props = defineProps<{ paper: Paper }>()

// Rendered as one string so the spaces between the inline keyword chips match the static page.
const keywordsHtml = computed(() =>
  '<strong style="color:var(--fg-tertiary); letter-spacing:var(--tracking-caps); text-transform:uppercase; font-weight:var(--fw-regular); margin-right: var(--sp-2)">Keywords</strong>\n'
  + props.paper.keywords.map(k => `<span class="k">${k}</span>`).join('\n'))
</script>

<template>
  <article :id="paper.id" class="paper reveal-group">
    <div class="paper-head">
      <span class="num">§ {{ paper.num }}</span>
      <span class="rule"></span>
      <span class="status" :class="paper.status.cls">{{ paper.status.label }}</span>
    </div>

    <h2 class="paper-title">{{ paper.title }}</h2>

    <div class="paper-authors">
      <span class="me">H. Ahmed</span>{{ paper.authors }}
    </div>
    <div class="paper-venue">
      <span class="accent">{{ paper.venueAccent }}</span>{{ paper.venue }}
    </div>

    <div v-if="paper.statusNote" class="status-callout" aria-label="Paper status">
      <span class="tag">Status</span>
      <span v-html="paper.statusNote" />
    </div>

    <div class="paper-body reveal-group">
      <div class="abstract-wrap">
        <div class="abstract-label">Abstract</div>
        <p class="abstract" v-html="paper.abstract" />

        <div class="keywords" v-html="keywordsHtml" />
      </div>

      <aside class="method">
        <h3>{{ paper.methodTitle }}</h3>
        <dl>
          <template v-for="row in paper.method" :key="row.dt"><dt>{{ row.dt }}</dt><dd v-html="row.dd" /></template>
        </dl>
      </aside>

      <slot name="figure" />

      <div class="paper-actions" style="grid-column: 1 / -1">
        <template v-for="a in paper.actions" :key="a.label">
          <a v-if="a.href" :href="a.href" class="ink"><span class="arr">→</span> {{ a.label }}</a>
          <span v-else class="disabled"><span class="arr">→</span> {{ a.label }}</span>
        </template>
        <slot name="actions" />
      </div>

      <slot />
    </div>
  </article>
</template>

<script setup lang="ts">
import type { RepoBar } from '#shared/types/github'

defineProps<{ status: 'loading' | 'ready' | 'error'; repos: RepoBar[] }>()

// Bars grow once the list is in view and the data has arrived (styles in commits.css).
const list = useTemplateRef<HTMLElement>('list')
const drawn = useInView(list, 0.3)
</script>

<template>
  <div>
    <div class="col-head">
      <span class="t">Public repos · by recent activity</span>
      <span><span id="repo-count" class="n">{{ status === 'ready' && repos.length ? repos.length : '—' }}</span> shown</span>
    </div>
    <div id="repo-list" ref="list" class="repo-list" :class="{ drawn }">
      <div v-if="status === 'loading'" class="loader">Fetching repositories<span class="dots"></span></div>
      <div v-else-if="status === 'error'" class="err"><em>No data — GitHub API unreachable.</em></div>
      <div v-else-if="!repos.length" class="err"><em>No active public repos returned.</em></div>
      <div v-for="(r, i) in repos" v-else :key="r.url" class="repo-bar" :style="{ '--i': i }">
        <span class="name"><a :href="r.url" target="_blank" rel="noopener">{{ r.name }}</a></span>
        <span class="bar"><span class="fill" :style="`width:${r.pct}%; ${r.top ? '' : 'background:var(--accent-quiet)'}`"></span></span>
        <span class="count"><span v-if="r.top" class="accent">{{ r.stars }}</span><template v-else>{{ r.stars }}</template> <span style="color:var(--fg-tertiary); font-size: 9px; letter-spacing: var(--tracking-caps)">★</span></span>
      </div>
    </div>

    <slot />
  </div>
</template>

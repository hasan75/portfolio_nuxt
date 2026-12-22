<script setup lang="ts">
import type { CommitLine } from '#shared/types/github'

defineProps<{ status: 'loading' | 'ready' | 'error'; commits: CommitLine[]; error: string }>()
</script>

<template>
  <div>
    <div class="col-head">
      <span class="t">Recent public commits</span>
      <span><span id="commit-count" class="n">{{ status === 'ready' ? commits.length : '—' }}</span> shown</span>
    </div>
    <div id="commit-log" class="gitlog">
      <div v-if="status === 'loading'" class="loader">Fetching recent commits from public repos<span class="dots"></span></div>
      <div v-else-if="status === 'error'" class="err">Could not reach GitHub. <em>{{ error }}</em></div>
      <div v-else-if="!commits.length" class="err"><em>No recent public push events found.</em> Activity may live in private repos — see the tile on the right.</div>
      <div v-for="c in commits" v-else :key="c.url" class="commit">
        <a class="sha" :href="c.url" target="_blank" rel="noopener">{{ c.sha }}</a>
        <span class="msg">{{ c.msg }}</span>
        <span class="ts">{{ c.ts }}</span>
        <span class="repo-pill"><a :href="c.repoUrl" target="_blank" rel="noopener">{{ c.repo }}</a></span>
      </div>
    </div>
  </div>
</template>

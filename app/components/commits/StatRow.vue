<script setup lang="ts">
import type { buildHeatmap } from '~/composables/useGithubActivity'

const props = defineProps<{
  status: 'loading' | 'ready' | 'error'
  heatmap: ReturnType<typeof buildHeatmap>
  publicRepos?: number
}>()

const loading = computed(() => props.status === 'loading')
const failed = computed(() => props.status === 'error')
const busyDate = computed(() => props.heatmap?.busy.date ?? null)
</script>

<template>
  <div class="stat-row reveal-group" aria-label="Activity summary">
    <div class="stat-cell">
      <div class="lbl">Public commits · 365d</div>
      <div id="stat-commits" class="val" :class="{ loading }"><CommitsLoading v-if="loading" /><template v-else-if="failed">—</template><template v-else>{{ (heatmap?.total ?? 0).toLocaleString() }}</template></div>
      <div id="stat-commits-unit" class="unit">from contribution graph</div>
    </div>
    <div class="stat-cell">
      <div class="lbl">Longest streak</div>
      <div id="stat-streak" class="val" :class="{ loading }"><CommitsLoading v-if="loading" /><template v-else-if="failed">—</template><span v-else class="accent">{{ heatmap?.streak ?? 0 }}</span></div>
      <div class="unit">consecutive days · public</div>
    </div>
    <div class="stat-cell">
      <div class="lbl">Busiest day</div>
      <div id="stat-busy" class="val" :class="{ loading }"><CommitsLoading v-if="loading" /><template v-else-if="failed">—</template><template v-else>{{ heatmap?.busy.count || 0 }}</template></div>
      <div id="stat-busy-unit" class="unit">{{ busyDate ? busyDate + ' · one day' : 'commits on one day' }}</div>
    </div>
    <div class="stat-cell">
      <div class="lbl">Public repos</div>
      <div id="stat-repos" class="val" :class="{ loading }"><CommitsLoading v-if="loading" /><template v-else-if="failed">—</template><template v-else>{{ publicRepos }}</template></div>
      <div class="unit">visible on GitHub</div>
    </div>
  </div>
</template>

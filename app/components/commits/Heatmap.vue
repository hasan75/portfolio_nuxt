<script setup lang="ts">
import type { buildHeatmap } from '~/composables/useGithubActivity'

defineProps<{ status: 'loading' | 'ready' | 'error'; heatmap: ReturnType<typeof buildHeatmap> }>()

const hovered = ref<{ day: string; date: string; n: number } | null>(null)
const mood = (n: number) => (n === 0 ? 'quiet' : n < 3 ? 'light' : n < 8 ? 'steady' : 'heavy')

// Weeks fill in once the grid is in view and the data has arrived (styles in commits.css).
const grid = useTemplateRef<HTMLElement>('grid')
const drawn = useInView(grid)

function onOver(e: MouseEvent) {
  const c = (e.target as HTMLElement).closest<HTMLElement>('.cell')
  if (!c?.dataset.date) return
  hovered.value = { day: c.dataset.day ?? '', date: c.dataset.date, n: Number(c.dataset.commits) }
}
</script>

<template>
  <div class="heatmap-wrap reveal" aria-label="Contribution heatmap">
    <div class="heatmap-head">
      <span class="t">Contribution heatmap &nbsp;—&nbsp; public, last 365 days</span>
      <span class="sub">Source <span class="n">github.com/hasan75</span></span>
    </div>

    <div id="heat-months" class="heat-months" aria-hidden="true"><span v-for="(m, i) in heatmap?.months ?? []" :key="i" style="width: calc(4 * 11px + 3 * 3px + 3px)">{{ m }}</span></div>

    <div class="heat-grid">
      <div class="day-labels">
        <span>Mon</span><span></span><span>Wed</span><span></span><span>Fri</span><span></span><span>Sun</span>
      </div>
      <div id="cells" ref="grid" class="cells" :class="{ drawn }" role="img" aria-label="GitHub-style activity heatmap" @mouseover="onOver" @mouseleave="hovered = null">
        <div v-if="status === 'loading'" class="loader" style="grid-column: 1 / -1">Fetching contribution graph<span class="dots"></span></div>
        <div v-else-if="status === 'error'" class="err" style="grid-column: 1 / -1"><em>Heatmap unavailable.</em></div>
        <div v-else-if="!heatmap" class="err" style="grid-column: 1 / -1">Could not fetch contribution graph. <em>Check github.com/hasan75 directly.</em></div>
        <template v-else>
          <div
            v-for="(c, i) in heatmap.cells"
            :key="i"
            :class="`cell l${c.level}`"
            :style="c.future ? 'visibility: hidden;' : `--week: ${Math.floor(i / 7)}`"
            :data-date="c.date"
            :data-day="c.day"
            :data-commits="c.commits"
          ></div>
        </template>
      </div>
    </div>

    <div class="heatmap-legend" aria-hidden="true">
      <span>Less</span>
      <span class="swatch cell l0"></span>
      <span class="swatch cell l1"></span>
      <span class="swatch cell l2"></span>
      <span class="swatch cell l3"></span>
      <span class="swatch cell l4"></span>
      <span>More</span>
    </div>

    <div id="readout" class="hover-readout">
      <template v-if="hovered"><em>{{ hovered.day }}, {{ hovered.date }}</em> &nbsp;—&nbsp; <span class="accent">{{ hovered.n }}</span> contributions &nbsp;·&nbsp; <span style="color:var(--fg-tertiary)">{{ mood(hovered.n) }}</span></template>
      <template v-else><em>Hover a cell</em> — readout appears here.</template>
    </div>
  </div>
</template>

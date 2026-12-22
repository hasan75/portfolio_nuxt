<script setup lang="ts">
const Y_LABELS = [['1.00', 24], ['0.75', 80], ['0.50', 136], ['0.25', 192], ['0.00', 234]] as const
const X_LABELS = [['0', 40], ['10', 195], ['20', 335], ['30', 475], ['40', 610]] as const

// The curves run left to right, epoch by epoch, once the plot is in view (styles in research.css).
const plot = useTemplateRef<SVGSVGElement>('plot')
const drawn = useInView(plot)
</script>

<template>
  <figure class="fig" aria-labelledby="fig-41-cap">
    <div class="chart" style="grid-column: 1 / -1">
      <div class="fig-head">
        <span>Fig. 4.1 — Schematic · accuracy &amp; loss vs. epoch</span>
        <span class="accent">N = 40 epochs</span>
      </div>
      <svg ref="plot" viewBox="0 0 640 260" role="img" class="curve-plot" :class="{ drawn }">
        <defs>
          <pattern id="g41" width="40" height="26" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 26" fill="none" style="stroke:var(--rule-default)" stroke-width="0.5" />
          </pattern>
        </defs>
        <rect width="640" height="260" fill="url(#g41)" />
        <line x1="40" y1="20" x2="40" y2="230" style="stroke:var(--fg-tertiary)" stroke-width="1" />
        <line x1="40" y1="230" x2="620" y2="230" style="stroke:var(--fg-tertiary)" stroke-width="1" />
        <g font-family="JetBrains Mono, monospace" font-size="9" style="fill:var(--fg-tertiary)" letter-spacing="0.04em">
          <text v-for="[t, y] in Y_LABELS" :key="t" x="10" :y="y">{{ t }}</text>
          <text v-for="[t, x] in X_LABELS" :key="'x' + t" :x="x" y="250">{{ t }}</text>
        </g>
        <g class="curves">
        <!-- accuracy curve (rising, plateaus near 0.987) -->
        <path d="M 40 190 Q 90 120 140 85 T 260 45 T 400 30 T 540 27 L 620 26" fill="none" style="stroke:var(--accent)" stroke-width="1.5" />
        <!-- loss curve (falling) -->
        <path d="M 40 45 Q 110 120 200 160 T 360 200 T 520 218 L 620 222" fill="none" style="stroke:var(--fg-primary)" stroke-width="1" stroke-dasharray="3 3" />
        </g>
        <line class="playhead" x1="40" y1="20" x2="40" y2="230" style="stroke:var(--accent)" stroke-width="0.75" opacity="0" />
        <g font-family="JetBrains Mono, monospace" font-size="9" style="fill:var(--fg-secondary)" letter-spacing="0.06em">
          <line x1="470" y1="14" x2="490" y2="14" style="stroke:var(--accent)" stroke-width="1.5" />
          <text x="495" y="17">VAL. ACC.</text>
          <line x1="560" y1="14" x2="580" y2="14" style="stroke:var(--fg-primary)" stroke-width="1" stroke-dasharray="3 3" />
          <text x="585" y="17">LOSS</text>
        </g>
      </svg>
    </div>
    <figcaption id="fig-41-cap">Schematic only, drawn by hand and not plotted from the training logs. See the paper for measured results.</figcaption>
  </figure>
</template>

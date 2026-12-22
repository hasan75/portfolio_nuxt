<script setup lang="ts">
import { GUIDED_PLACES } from '~/data/about'

// The outline is traced, then the places are pinned, once the map is in view (styles in about.css).
const map = useTemplateRef<SVGSVGElement>('map')
const drawn = useInView(map)
</script>

<template>
  <figure class="fw-figure" aria-labelledby="fig-2-1-cap">
    <div class="fig-label">
      <span>Fig. 2.1 — Range</span>
      <span class="accent">BD · 2015–19</span>
    </div>
    <svg ref="map" class="range-map" :class="{ drawn }" viewBox="0 0 240 180" role="img" aria-labelledby="fig-2-1-cap">
      <!-- Abstracted region sketch: hairlines only, no decoration. -->
      <defs>
        <pattern id="grid" width="12" height="12" patternUnits="userSpaceOnUse">
          <path class="map-grid-line" d="M 12 0 L 0 0 0 12" fill="none" stroke="rgba(233, 228, 212,0.06)" stroke-width="0.5" />
        </pattern>
      </defs>
      <rect width="240" height="180" fill="url(#grid)" />
      <!-- Region outline (schematic, not geographic truth) -->
      <path
        class="map-outline" pathLength="1" d="M 10 40 Q 60 30 90 55 T 160 65 Q 200 55 230 80 L 225 135 Q 180 150 130 140 T 40 150 Z"
        fill="none" stroke="rgba(233, 228, 212,0.28)" stroke-width="1"
      />
      <g class="map-labels" font-family="JetBrains Mono, monospace" font-size="7" fill="#A7AD98" letter-spacing="0.06em">
        <g v-for="(p, i) in GUIDED_PLACES" :key="p.name" class="map-place" :style="{ '--i': i }">
          <circle :cx="p.cx" :cy="p.cy" r="2.2" fill="#E0573A" />
          <text :x="p.cx + 6" :y="p.cy + 3">{{ p.name }}</text>
        </g>
      </g>
      <g class="map-compass" transform="translate(215,30)" font-family="JetBrains Mono, monospace" font-size="7" fill="#8A9180">
        <line class="map-compass-line" x1="0" y1="-8" x2="0" y2="8" stroke="rgba(233, 228, 212,0.4)" stroke-width="0.5" />
        <line class="map-compass-line" x1="-8" y1="0" x2="8" y2="0" stroke="rgba(233, 228, 212,0.4)" stroke-width="0.5" />
        <text x="-2" y="-10">N</text>
      </g>
    </svg>
    <figcaption class="fig-caption" id="fig-2-1-cap">
      Four regions, ~210 trips logged. Schematic; not to scale.
    </figcaption>
  </figure>
</template>

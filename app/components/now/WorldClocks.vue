<script setup lang="ts">
import { WORLD_CLOCKS } from '~/data/now'

interface Reading { tz: string; hm: string; s: string; mer: string; date: string }
const readings = ref<Record<string, Reading>>({})

function read(zone: string): Reading {
  const now = new Date()
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour12: true, hour: '2-digit', minute: '2-digit', second: '2-digit' })
      .formatToParts(now).map(p => [p.type, p.value]),
  )
  const date = new Intl.DateTimeFormat('en-GB', { timeZone: zone, weekday: 'short', day: '2-digit', month: 'short' }).format(now)
  // "GMT+1" / "GMT-5" / "GMT" from Intl, shown as "UTC+01", so daylight saving is always right.
  const offset = new Intl.DateTimeFormat('en-GB', { timeZone: zone, timeZoneName: 'shortOffset' })
    .formatToParts(now).find(p => p.type === 'timeZoneName')?.value ?? ''
  const m = offset.match(/([+\-−])(\d+)/)
  const tz = m ? `UTC${m[1] === '+' ? '+' : '−'}${m[2]!.padStart(2, '0')}` : 'UTC+00'
  return { tz, hm: `${parts.hour}:${parts.minute}`, s: parts.second ?? '', mer: (parts.dayPeriod || '').toUpperCase(), date: date.toUpperCase() }
}

let timer: number | undefined
function tick() {
  readings.value = Object.fromEntries(WORLD_CLOCKS.map(c => [c.id, read(c.zone)]))
}
onMounted(() => { tick(); timer = window.setInterval(tick, 1000) })
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <div class="clock-strip reveal-group" aria-label="World clocks">
    <div v-for="c in WORLD_CLOCKS" :key="c.id" class="clock" :class="{ local: c.local }">
      <div class="city"><span>{{ c.city }}</span><span class="tz">{{ readings[c.id]?.tz ?? 'UTC' }}</span></div>
      <div :id="`clk-${c.id}`" class="time">
        <template v-if="readings[c.id]"><span class="h">{{ readings[c.id]!.hm }}</span><span class="sec">:{{ readings[c.id]!.s }}</span><span class="meridiem">{{ readings[c.id]!.mer }}</span></template>
        <template v-else><span class="h">—</span><span class="sec">—</span></template>
      </div>
      <div :id="`date-${c.id}`" class="date">{{ readings[c.id]?.date ?? '—' }}</div>
    </div>
  </div>
</template>

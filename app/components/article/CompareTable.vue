<script setup lang="ts">
import type { CompareRow } from '~/data/article-data-fetching'

defineProps<{ rows: CompareRow[] }>()
</script>

<template>
  <table class="cmp reveal-group">
    <thead>
      <tr>
        <th>Behaviour</th>
        <th>Nuxt 3</th>
        <th>Nuxt 4</th>
      </tr>
    </thead>
    <tbody class="reveal-group">
      <tr v-for="r in rows" :key="r.k">
        <td class="k">{{ r.k }}</td>
        <td class="v3" v-html="r.v3" />
        <td class="v4" v-html="r.v4" />
      </tr>
    </tbody>
  </table>
</template>

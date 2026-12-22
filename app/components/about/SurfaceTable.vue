<script setup lang="ts">
import { SURFACE_AREA } from '~/data/about'
</script>

<template>
  <table class="sa-table reveal-group" aria-label="Surface area of work">
    <thead>
      <tr>
        <th scope="col">Category</th>
        <th scope="col">Primary</th>
        <th scope="col">Since</th>
        <th scope="col">Notes</th>
      </tr>
    </thead>
    <tbody class="reveal-group">
      <tr v-for="row in SURFACE_AREA" :key="row.cat">
        <td class="cat" data-k="Cat">{{ row.cat }}</td>
        <td class="prim" data-k="Primary">{{ row.prim }}</td>
        <td class="since" data-k="Since">{{ row.since }}</td>
        <td class="notes" data-k="Notes">{{ row.notes }}</td>
      </tr>
    </tbody>
  </table>
</template>

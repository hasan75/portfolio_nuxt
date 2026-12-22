<script setup lang="ts">
import { degreeHtml, type Transcript } from '~/data/education'

const props = defineProps<{ t: Transcript }>()
const degree = computed(() => degreeHtml(props.t))
const seal = computed(() => props.t.seal.join('<br/>\n          '))
</script>

<template>
  <div class="transcript-head reveal">
    <div>
      <div class="inst" v-html="t.inst" />
      <div class="degree" v-html="degree" />
    </div>
    <div class="seal" v-html="seal" />
  </div>
</template>

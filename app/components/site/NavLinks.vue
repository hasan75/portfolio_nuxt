<script setup lang="ts">
import { NAV_LINKS } from '~/data/nav'

const emit = defineEmits<{ navigate: [] }>()
const route = useRoute()

function isActive(to: string, section?: string) {
  const path = route.path.endsWith('/') ? route.path : route.path + '/'
  if (section) return path.startsWith(section + '/')
  return path === to
}
</script>

<template>
  <NuxtLink
    v-for="link in NAV_LINKS"
    :key="link.to"
    :to="link.to"
    :class="{ active: isActive(link.to, link.section) }"
    active-class=""
    exact-active-class=""
    @click="emit('navigate')"
  ><span class="num">{{ link.num }}</span><span class="lbl">{{ link.lbl }}</span></NuxtLink>
</template>

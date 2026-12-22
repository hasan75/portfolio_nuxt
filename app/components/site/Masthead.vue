<script setup lang="ts">
const route = useRoute()
const revised = useLastRevised()
const error = useError()
const section = computed(() => (route.meta.section as string | undefined) ?? (error.value ? 'Off the map' : ''))
</script>

<template>
  <header class="masthead">
    <div class="masthead-inner">
      <div class="masthead-left"><NuxtLink to="/">Hasan Ahmed &nbsp;/&nbsp; Field Manual &nbsp;/&nbsp; Vol. 01</NuxtLink></div>
      <div class="masthead-center"><span class="sigil">§</span><span id="current-section">{{ section }}</span></div>
      <div class="masthead-right">
        <span class="pulse" />
        <span class="label">Last revised</span>
        <span id="last-revised">{{ revised }}</span>
        <SiteThemeToggle />
        <SiteMenuToggle />
      </div>
    </div>
  </header>
</template>

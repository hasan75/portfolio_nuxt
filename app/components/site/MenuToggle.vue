<script setup lang="ts">
const { open, toggle } = useMobileNav()
</script>

<template>
  <button
    class="menu-toggle"
    :aria-label="open ? 'Close navigation' : 'Open navigation'"
    :aria-expanded="open ? 'true' : 'false'"
    @click="toggle"
  >{{ open ? 'Close' : 'Menu' }}</button>
</template>

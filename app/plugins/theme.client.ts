export default defineNuxtPlugin((nuxtApp) => {
  // The no-flash head script has already set <html data-theme>. Sync the toggles
  // only after hydration, so server and client markup agree.
  nuxtApp.hook('app:suspense:resolve', () => useTheme().start())
})

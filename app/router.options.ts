import type { RouterConfig } from '@nuxt/schema'

/** vue-router ignores `scroll-margin-top`, so pass it on: linked headings then clear the fixed masthead. */
function toHash(hash: string) {
  const el = document.getElementById(decodeURIComponent(hash.slice(1)))
  return { el: hash, top: el ? Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0 : 0 }
}

/**
 * The stylesheet sets `scroll-behavior: smooth`, which would make every client-side
 * page change glide up from wherever the last page was. A new page should start at
 * the top at once, as a full page load does; back/forward restores the old position.
 * Scrolling waits for the new page to render, as Nuxt's default does.
 */
export default {
  scrollBehavior(to, from, savedPosition) {
    if (to.path === from.path && to.hash) return toHash(to.hash)
    const nuxtApp = useNuxtApp()
    return new Promise((resolve) => {
      nuxtApp.hooks.hookOnce('page:finish', () => {
        // The top needs no layout: go at once, so the page crossfade never shows the old position.
        if (!savedPosition && !to.hash) return resolve({ top: 0, left: 0, behavior: 'instant' })
        requestAnimationFrame(() => {
          if (savedPosition) resolve({ ...savedPosition, behavior: 'instant' })
          else resolve({ ...toHash(to.hash), behavior: 'instant' })
        })
      })
    })
  },
} satisfies RouterConfig

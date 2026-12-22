// https://nuxt.com/docs/api/configuration/nuxt-config
const FONTS =
  'https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300..800;1,8..60,300..800&family=JetBrains+Mono:wght@300..700&display=swap'

const FAVICON =
  "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><rect width='32' height='32' rx='4' fill='%2310140F'/><path d='M6 23 L13 12 L17 18 L20 14 L26 23' fill='none' stroke='%23E0573A' stroke-width='2'/></svg>"

// Runs before first paint so a saved light/system preference never flashes dark.
const NO_FLASH =
  "document.documentElement.classList.add('js');(function(){try{var t=localStorage.getItem('fm.theme');if(!t||t==='dark')return;document.documentElement.dataset.theme=t==='system'?(window.matchMedia&&window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):t;}catch(_){}})();"

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: ['~/assets/css/field-manual.css'],

  // Crossfade between pages. A browser snapshot, not a Vue <Transition>: each page's CSS hangs off the
  // body class, so a leaving page kept in the DOM would lose its styles. Skipped under reduced motion.
  experimental: { viewTransition: true },

  // Keep whitespace between inline elements exactly as the hand-written HTML had it.
  vue: { compilerOptions: { whitespace: 'preserve' } },

  runtimeConfig: {
    public: {
      siteUrl: 'https://hahmed.netlify.app',
      // Shown as "Last revised" in the masthead; the static site used the file's mtime.
      builtAt: new Date().toISOString(),
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1, viewport-fit=cover',
      script: [{ innerHTML: NO_FLASH, tagPosition: 'head' }],
      link: [
        { rel: 'icon', href: FAVICON },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: FONTS },
      ],
    },
  },

  router: {
    options: { strict: false },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: [
        '/',
        '/about/',
        '/work/',
        '/research/',
        '/now/',
        '/notes/',
        '/notes/data-fetching-nuxt-4/',
        '/commits/',
        '/education/',
      ],
    },
  },
})

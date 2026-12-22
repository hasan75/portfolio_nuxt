/**
 * Every page of the site: the one list behind prerendering (nuxt.config.ts), the sitemap
 * (server/routes/sitemap.xml.ts), breadcrumbs (usePageSeo) and the share images (scripts/og-images.mjs).
 * Keep this file free of imports: the share-image script loads it directly in Node.
 */
export interface SitePage {
  /** Route path, with trailing slash. */
  path: string
  /** Short name, for breadcrumbs. */
  name: string
  /** Share image: small label, large title. Run `pnpm og` after changing either. */
  share: { label: string; title: string }
}

export const SITE_PAGES: SitePage[] = [
  { path: '/', name: 'Home', share: { label: 'Vol. 01 · Copenhagen', title: 'Hasan Ahmed' } },
  { path: '/about/', name: 'About', share: { label: '02 — About', title: 'A short biography of someone who refuses to pick a lane.' } },
  { path: '/work/', name: 'Work', share: { label: '03 — Selected Work', title: 'A short inventory of things that shipped, with honest specs.' } },
  { path: '/research/', name: 'Research', share: { label: '04 — Research', title: 'Machine learning for plant disease, and sensors for soil.' } },
  { path: '/now/', name: 'Now', share: { label: '05 — Now', title: 'What I’m working on this quarter.' } },
  { path: '/notes/', name: 'Notes', share: { label: '06 — Notes', title: 'A working log. Short. Specific. Dated.' } },
  { path: '/notes/data-fetching-nuxt-4/', name: 'Data fetching in Nuxt 4', share: { label: '06.01 — Frontend', title: 'Data fetching in Nuxt 4: what actually changed, and what didn’t.' } },
  { path: '/education/', name: 'Education', share: { label: '07 — Education', title: 'MSc at DTU, Denmark. Before that, four years at IUBAT, Dhaka.' } },
  { path: '/commits/', name: 'Commits', share: { label: 'Appendix — Commits', title: 'Public GitHub activity, fetched live.' } },
]

/** "/notes/data-fetching-nuxt-4/" → "/og/notes-data-fetching-nuxt-4.png" */
export const shareImage = (path: string) => `/og/${path.split('/').filter(Boolean).join('-') || 'home'}.png`

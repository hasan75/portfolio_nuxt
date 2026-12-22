import { SITE_PAGES } from '#shared/routes'
import { NOTES } from '~~/app/data/notes'

/** Prerendered to /sitemap.xml. `lastmod` only where the page has a real revision date. */
export default defineEventHandler((event) => {
  const { siteUrl } = useRuntimeConfig(event).public
  const urls = SITE_PAGES.map(({ path }) => {
    const note = NOTES.find(n => n.to === path)
    const lastmod = note ? `\n    <lastmod>${note.revised ?? note.date}</lastmod>` : ''
    return `  <url>\n    <loc>${siteUrl}${path}</loc>${lastmod}\n  </url>`
  })
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
})

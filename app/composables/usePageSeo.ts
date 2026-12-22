import { SITE_PAGES, shareImage } from '#shared/routes'
import type { ArticleSeo, PageKind, SchemaNode } from '~/utils/schema'

interface PageSeo {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  /** Path with trailing slash, e.g. "/about/". Must be listed in shared/routes.ts. */
  path: string
  /** schema.org type of the page itself. */
  kind?: PageKind
  /** Marks the page as an article, with its dates. */
  article?: ArticleSeo
  /** Extra schema.org nodes, e.g. a published paper. Refer to the author with personId(). */
  schema?: (site: string) => SchemaNode[]
}

/** Title, description, share tags, canonical link and structured data for one page. */
export function usePageSeo(seo: PageSeo) {
  const { siteUrl } = useRuntimeConfig().public
  const page = SITE_PAGES.find(p => p.path === seo.path)
  if (!page) throw new Error(`usePageSeo: add "${seo.path}" to shared/routes.ts`)

  const url = `${siteUrl}${seo.path}`
  const image = `${siteUrl}${shareImage(seo.path)}`
  const imageAlt = seo.path === '/' ? 'Hasan Ahmed, software engineer, with a portrait' : `${page.share.title} — Hasan Ahmed`

  useSeoMeta({
    title: seo.title,
    description: seo.description,
    author: 'Hasan Ahmed',
    robots: { index: true, follow: true, maxImagePreview: 'large' },
    ogSiteName: 'Hasan Ahmed',
    ogLocale: 'en_GB',
    ogTitle: seo.ogTitle,
    ogDescription: seo.ogDescription,
    ogType: seo.article ? 'article' : 'website',
    ogUrl: url,
    ogImage: { url: image, width: 1200, height: 630, type: 'image/png', alt: imageAlt },
    twitterCard: 'summary_large_image',
    twitterTitle: seo.ogTitle,
    twitterDescription: seo.ogDescription,
    twitterImage: image,
    twitterImageAlt: imageAlt,
    ...(seo.article
      ? {
          articlePublishedTime: seo.article.published,
          articleModifiedTime: seo.article.modified,
          articleAuthor: [`${siteUrl}/about/`],
          articleSection: seo.article.section,
        }
      : {}),
  })

  // Home, then every listed page whose path leads to this one.
  const trail = SITE_PAGES.filter(p => seo.path.startsWith(p.path)).sort((a, b) => a.path.length - b.path.length)
  const crumbs = trail.length > 1
  const graph: SchemaNode[] = [
    personNode(siteUrl),
    websiteNode(siteUrl),
    pageNode(siteUrl, { kind: seo.kind ?? 'WebPage', url, name: seo.title, description: seo.description, image, crumbs }),
    ...(crumbs ? [breadcrumbNode(siteUrl, url, trail)] : []),
    ...(seo.article ? [blogPostingNode(siteUrl, url, image, seo.description, seo.article)] : []),
    ...(seo.schema?.(siteUrl) ?? []),
  ]
  useHead({
    link: [{ rel: 'canonical', href: url }],
    // Keyed, so a client-side navigation replaces the graph instead of adding a second one.
    script: [{ key: 'schema', type: 'application/ld+json', innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }) }],
  })
}

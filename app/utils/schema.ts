/**
 * schema.org nodes for each page's JSON-LD graph (see usePageSeo). Nodes refer to each other by `@id`.
 * State only what the site itself says.
 */
import type { SitePage } from '#shared/routes'

export type SchemaNode = { '@type': string } & Record<string, unknown>

export const personId = (site: string) => `${site}/#person`
const websiteId = (site: string) => `${site}/#website`
const ref = (id: string) => ({ '@id': id })

export const personNode = (site: string): SchemaNode => ({
  '@type': 'Person',
  '@id': personId(site),
  'name': 'Hasan Ahmed',
  'jobTitle': 'Software Engineer',
  'worksFor': { '@type': 'Organization', 'name': 'AccTech AI' },
  'affiliation': { '@type': 'CollegeOrUniversity', 'name': 'DTU, Technical University of Denmark', 'url': 'https://www.dtu.dk/' },
  'alumniOf': { '@type': 'CollegeOrUniversity', 'name': 'IUBAT', 'url': 'https://iubat.edu/' },
  'homeLocation': { '@type': 'Place', 'name': 'Copenhagen, Denmark' },
  'url': `${site}/`,
  'image': `${site}/images/portrait-720.webp`,
  'sameAs': ['https://github.com/hasan75', 'https://www.linkedin.com/in/hasan75/'],
  'knowsAbout': ['Vue 3', 'Nuxt 4', 'TypeScript', 'Node.js', 'Machine Learning'],
})

export const websiteNode = (site: string): SchemaNode => ({
  '@type': 'WebSite',
  '@id': websiteId(site),
  'url': `${site}/`,
  'name': 'Hasan Ahmed',
  'alternateName': 'Field Manual',
  'inLanguage': 'en',
  'publisher': ref(personId(site)),
})

export type PageKind = 'WebPage' | 'ProfilePage' | 'CollectionPage'

export function pageNode(site: string, p: { kind: PageKind; url: string; name: string; description: string; image: string; crumbs: boolean }): SchemaNode {
  return {
    '@type': p.kind,
    '@id': `${p.url}#webpage`,
    'url': p.url,
    'name': p.name,
    'description': p.description,
    'inLanguage': 'en',
    'isPartOf': ref(websiteId(site)),
    'primaryImageOfPage': { '@type': 'ImageObject', 'url': p.image },
    ...(p.kind === 'ProfilePage' ? { mainEntity: ref(personId(site)) } : {}),
    ...(p.crumbs ? { breadcrumb: ref(`${p.url}#breadcrumb`) } : {}),
  }
}

/** `trail` runs from the home page to the current page. */
export const breadcrumbNode = (site: string, url: string, trail: SitePage[]): SchemaNode => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  'itemListElement': trail.map((p, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': p.name, 'item': `${site}${p.path}` })),
})

export interface ArticleSeo {
  headline: string
  /** ISO dates, e.g. "2026-04-11". */
  published: string
  modified: string
  section: string
}

export const blogPostingNode = (site: string, url: string, image: string, description: string, a: ArticleSeo): SchemaNode => ({
  '@type': 'BlogPosting',
  '@id': `${url}#article`,
  'headline': a.headline,
  description,
  image,
  'datePublished': a.published,
  'dateModified': a.modified,
  'articleSection': a.section,
  'inLanguage': 'en',
  'author': ref(personId(site)),
  'publisher': ref(personId(site)),
  'mainEntityOfPage': ref(`${url}#webpage`),
})

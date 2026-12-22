interface PageSeo {
  title: string
  description: string
  ogTitle: string
  ogDescription: string
  /** Path with trailing slash, e.g. "/about/". */
  path: string
  type?: 'website' | 'article'
}

/** Title, description, Open Graph, Twitter card and canonical link, as each static page had them. */
export function usePageSeo(seo: PageSeo) {
  const { siteUrl } = useRuntimeConfig().public
  const url = `${siteUrl}${seo.path}`
  const image = `${siteUrl}/images/dp_image.png`
  useSeoMeta({
    title: seo.title,
    description: seo.description,
    ogTitle: seo.ogTitle,
    ogDescription: seo.ogDescription,
    ogType: seo.type ?? 'website',
    ogUrl: url,
    ogImage: image,
    twitterCard: 'summary_large_image',
    twitterTitle: seo.ogTitle,
    twitterDescription: seo.ogDescription,
    twitterImage: image,
  })
  useHead({ link: [{ rel: 'canonical', href: url }] })
}

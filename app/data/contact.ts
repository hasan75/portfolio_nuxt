import type { ContactLink } from '#shared/types/content'

export const EMAIL = 'hasanjab14@gmail.com'

/** Served from public/. Link it with target="_blank", or the internal-links plugin routes it as a page. */
export const CV_URL = '/Hasan_Ahmed_CV.pdf'

/** A mailto link with the subject filled in, for "on request" links. */
export const mailAbout = (subject: string) => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}`

export const CONTACT_LINKS: ContactLink[] = [
  { kind: 'github', href: 'https://github.com/hasan75', label: 'github.com/hasan75', aria: 'GitHub', external: true },
  { kind: 'linkedin', href: 'https://www.linkedin.com/in/hasan75/', label: 'linkedin/hasan75', aria: 'LinkedIn', external: true },
  { kind: 'email', href: `mailto:${EMAIL}`, label: EMAIL, aria: 'Email', external: false },
]

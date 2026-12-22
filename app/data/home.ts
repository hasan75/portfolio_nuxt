/** Content for the scroll-driven homepage. */
import { CV_URL } from './contact'

export interface HomeRole { when: string; org: string; role: string }

export const NOW_ROLES: HomeRole[] = [
  { when: 'Sep 2026–2028', org: 'DTU, Technical University of Denmark', role: 'MSc, Computer Science &amp; Engineering. Coursework, and a research project on testing Java static analyzers.' },
  { when: 'Aug 2026–now', org: 'AccTech AI', role: 'Software Engineer, part-time, on AccTech Payroll.' },
]

export const HABIT_LINES: { text: string; row: number; at: number }[] = [
  { text: 'Figure out what the terrain actually is.', row: 3, at: 0.5 },
  { text: 'Write it down for whoever comes next.', row: 6, at: 0.64 },
  { text: 'Keep a careful log of what you learned.', row: 9, at: 0.78 },
]

export interface LedgerEntry {
  years: string
  tag: 'Current' | 'Previous' | 'Live'
  name: string
  what: string
  spec: [string, string][]
  link?: { label: string; href: string }
}

export const LEDGER: LedgerEntry[] = [
  {
    years: 'Aug 2026–now', tag: 'Current', name: 'AccTech AI',
    what: 'Software engineer, part-time alongside the MSc. Its product AccTech Payroll runs payroll for small and medium US businesses. On an earlier engagement I owned its frontend and wrote most of the API, including the salary-calculation engine, the most-tested module I have written.',
    spec: [['Product', 'AccTech Payroll'], ['Stack', 'Nuxt 3, Node, Postgres'], ['Scale', '~60 companies, ~4,200 employees']],
  },
  {
    years: '2026–now', tag: 'Current', name: 'Metamorphic testing of Java static analyzers',
    what: 'MSc research at DTU Compute, in a group of four. We rewrite Java methods without changing their behaviour, let an interval analysis choose where to rewrite, and check whether three abstract interpreters for JPAMB change their answers.',
    spec: [['Kind', 'MSc group research'], ['Stack', 'Java, abstract interpretation, JPAMB'], ['Status', 'In progress']],
  },
  {
    years: 'Personal project', tag: 'Live', name: 'JAB Alumni Portal',
    what: 'A full-stack alumni network for my former school: member directory, social feed, events, a job board and an admin panel with approval workflows. Access is enforced in the database with row-level security.',
    spec: [['Stack', 'Nuxt 4, TypeScript, Supabase, Postgres'], ['Role', 'Sole engineer'], ['Status', 'In testing']],
    link: { label: 'See it live', href: 'https://alumni-jab.vercel.app' },
  },
  {
    years: '2023–2026', tag: 'Previous', name: 'Apple, internal platform',
    what: 'A document management system built on Box enterprise storage, with Node APIs brokering the storage layer, plus feature work across Nuxt 3 applications. Contract via Softzino Technologies.',
    spec: [['Stack', 'Vue 3, Nuxt 3, TypeScript, Node, Laravel'], ['Status', 'Concluded Aug 2026, NDA']],
  },
  {
    years: '2024–2026', tag: 'Previous', name: 'Apple, component library',
    what: 'Framework-agnostic primitives: design tokens, core Web Components, and the Vue and Nuxt bindings over them. Built for hydration correctness and a small, stable public API.',
    spec: [['Stack', 'Web Components, TypeScript, SCSS'], ['Status', 'Consumed internally']],
  },
  {
    years: '2025–2026', tag: 'Previous', name: 'AI chat widget',
    what: 'An embeddable chat widget that ships as one script tag and renders the same inside Vue, React, Svelte, Next or plain HTML, with no host-side glue. I was the sole engineer.',
    spec: [['Stack', 'StencilJS, TypeScript, Rollup'], ['Size', '18.4 kB min+gz']],
  },
]

export const TEST_STEPS = [
  'Find a condition the guide cannot decide',
  'Rewrite it, keeping the behaviour',
  'Check both versions on real inputs',
  'Compare what the analyzer predicts',
]

export const TEST_INPUTS: { x: string; original: string; variant: string }[] = [
  { x: '−7', original: '0', variant: '0' },
  { x: '0', original: '0', variant: '0' },
  { x: '7', original: '14', variant: '14' },
]

export const GUIDED_REGIONS = ['Bandarban', 'Rangamati', 'Sylhet', 'Sunamganj']

/** One line per page for the Contents chapter, keyed by the route in nav.ts. */
export const CONTENTS_BLURBS: Record<string, string> = {
  '/about/': 'From trail guide to software engineer',
  '/work/': 'Current roles and past projects, with their specs',
  '/research/': 'One published paper, one being written',
  '/now/': 'What I am working on this quarter',
  '/notes/': 'Data fetching in Nuxt 4, and drafts in progress',
  '/education/': 'MSc at DTU, BSc at IUBAT',
}

export const COLOPHON_COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  { title: 'Elsewhere', links: [{ label: 'CV (PDF)', href: CV_URL, external: true }, { label: 'github.com/hasan75', href: 'https://github.com/hasan75', external: true }, { label: 'linkedin/hasan75', href: 'https://www.linkedin.com/in/hasan75/', external: true }] },
  { title: 'Appendix', links: [{ label: 'Commits', href: '/commits/' }] },
]

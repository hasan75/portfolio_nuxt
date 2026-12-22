import type { MarginBlock } from '#shared/types/content'

export type NoteTag = 'frontend' | 'backend' | 'tooling' | 'notes'

export interface Note {
  num: string
  tag: NoteTag
  /** Extra search terms, as the static page's data-search. */
  search: string
  /** Inline HTML. */
  title: string
  deck: string
  date: string
  /** Last revision, when later than `date`. Feeds the article's tags and the sitemap. */
  revised?: string
  read: string
  draft?: boolean
  /** Route of the full note, when it is published on the site. */
  to?: string
}

export const NOTE_TAGS: { tag: NoteTag; label: string }[] = [
  { tag: 'frontend', label: 'Frontend' },
  { tag: 'backend', label: 'Backend' },
  { tag: 'tooling', label: 'Tooling' },
  { tag: 'notes', label: 'Notes' },
]

const C = (t: string, size = '0.9em') => `<code style="font-family:var(--font-mono);font-size:${size};color:var(--accent)">${t}</code>`
const DRAFT = ' <span class="draft-mark">Draft</span>'

/** Only notes with a route (`to`) can be read on the site; every other entry is shown as a draft. */
const ENTRIES: Omit<Note, 'draft'>[] = [
  { num: '06.01', tag: 'frontend', search: 'data fetching nuxt 4 useasyncdata usefetch', to: '/notes/data-fetching-nuxt-4/', title: 'Data fetching in Nuxt 4: <em>what actually changed, and what didn\'t.</em>', deck: `${C('useAsyncData')} and ${C('useFetch')} look the same from the outside. The cache keys, SSR payloads, and hydration rules do not. A short field guide for teams mid-migration.`, date: '2026-04-11', revised: '2026-04-14', read: '9 min' },
  { num: '06.02', tag: 'frontend', search: 'reactivity vue 3 ref reactive shallowref effect scope', title: 'Reactivity in Vue 3, <em>line by line.</em>', deck: `${C('ref')}, ${C('reactive')}, ${C('shallowRef')}, and when each one is the wrong answer. Walked through the Proxy handlers so the mental model stops drifting.`, date: '2026-03-28', read: '14 min' },
  { num: '06.03', tag: 'frontend', search: 'shared folder nuxt 4 app shared types imports', title: 'The <em>shared</em> folder in Nuxt 4: a small rule with large consequences.', deck: `Nuxt 4's new top-level ${C('shared/')} directory replaces a recurring category of auto-import hacks. What it solves, where it quietly breaks, and the import rules teams keep missing.`, date: '2026-03-15', read: '7 min' },
  { num: '06.04', tag: 'tooling', search: 'claude code prompt management engineering workflow', title: 'Prompt management with Claude Code, <em>after the honeymoon.</em>', deck: 'Three months in, what separated the prompts that earned a place in the repo from the ones that didn\'t. A short note on versioning prompts like fixtures, not like prose.', date: '2026-02-28', read: '6 min' },
  { num: '06.05', tag: 'tooling', search: 'pnpm workspaces monorepo hoisting deps', title: 'pnpm workspaces <em>without the foot-guns.</em>', deck: 'Strict hoisting, catalog dependencies, and the particular configuration that made a 30-package Nuxt monorepo install in under fifteen seconds. With the caveats.', date: '2026-02-14', read: '11 min' },
  { num: '06.06', tag: 'backend', search: 'postgres index query plan explain analyze performance', title: `Reading ${C('EXPLAIN ANALYZE', '0.85em')} <em>without lying to yourself.</em>`, deck: 'The query plan is not the story; the rows-per-loop and the startup cost are. Notes from debugging a payroll report that was fast on staging and fatal in production.', date: '2026-01-22', read: '12 min' },
  { num: '06.07', tag: 'backend', search: 'mongodb change streams oplog reactive', title: 'MongoDB change streams: <em>reactive, until they aren\'t.</em>', deck: 'What a resume token is, what happens when the oplog drops it, and the one failure mode that nobody\'s documentation will tell you about until you hit it at 2 a.m.', date: '2025-12-09', read: '10 min' },
  { num: '06.08', tag: 'tooling', search: 'web components stenciljs framework agnostic', title: 'Shipping a Web Component that a Nuxt app can hydrate.', deck: 'Custom elements, SSR, and the missing manual on when the shadow DOM helps you and when it hides the bugs. A post-mortem from building the chat widget at Apple.', date: '2025-11-17', read: '13 min' },
  { num: '06.09', tag: 'notes', search: 'go concurrency goroutines channels first impressions', title: `Go, <em>from a JavaScript engineer's desk.</em>`, deck: 'First-pass notes after a month with Go. Goroutines are not threads, interfaces are not classes, and the compiler is, in fact, your friend. Draft — <em>will mature.</em>', date: '2026-04-14', read: '— drafting' },
  { num: '06.10', tag: 'frontend', search: 'nuxt 4 migration nuxt 3 compat layer auto imports', title: `Migrating a component library from Nuxt 3 to Nuxt 4.`, deck: 'A live log of the migration currently underway — the auto-import edge cases, the lazy-loading rewrites, and the one weird fix that unblocked tree-shaking. Publishes when the migration ships.', date: '2026-04-02', read: '— drafting' },
]

export const NOTES: Note[] = ENTRIES.map(n => n.to ? n : { ...n, draft: true, title: n.title + DRAFT, read: '— drafting' })

export const NOTES_PUBLISHED = NOTES.filter(n => !n.draft).length
export const NOTES_DRAFTING = NOTES.length - NOTES_PUBLISHED

export const NOTES_MARGIN: MarginBlock[] = [
  { key: 'Format', html: 'Short technical notes<br/><em>Engineer-to-engineer.</em>' },
  { key: 'Count', html: `${NOTES.length} entries<br/><em>${NOTES_PUBLISHED} published · ${NOTES_DRAFTING} drafting</em>` },
  { key: 'Stance', html: 'No tutorials.<br/>No think-pieces.<br/>Just the problem &amp; what worked.' },
  { key: 'Cadence', html: 'When something earns a post.<br/>Not on a schedule.' },
]

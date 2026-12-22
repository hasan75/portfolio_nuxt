import type { MarginBlock } from '#shared/types/content'

/** A published note. Unpublished ones are only titles, in NOTE_DRAFTS. */
export interface Note {
  num: string
  tag: string
  /** Inline HTML. */
  title: string
  deck: string
  date: string
  /** Last revision, when later than `date`. Feeds the article's tags and the sitemap. */
  revised?: string
  read: string
  /** Route of the full note. */
  to: string
}

const C = (t: string, size = '0.9em') => `<code style="font-family:var(--font-mono);font-size:${size};color:var(--accent)">${t}</code>`

export const NOTES: Note[] = [
  { num: '06.01', tag: 'Frontend', to: '/notes/data-fetching-nuxt-4/', title: 'Data fetching in Nuxt 4: <em>what actually changed, and what didn\'t.</em>', deck: `${C('useAsyncData')} and ${C('useFetch')} look the same as in Nuxt 3. Shared keys and ${C('getCachedData')} behave differently. Here is what to check when you migrate.`, date: '2026-04-11', revised: '2026-12-23', read: '3 min' },
]

/** Titles of notes being written, inline HTML. Move one to NOTES when its page is published. */
export const NOTE_DRAFTS: string[] = [
  'Reactivity in Vue 3, line by line',
  `The ${C('shared/')} folder in Nuxt 4`,
  'Prompt management with Claude Code',
  'pnpm workspaces in a Nuxt monorepo',
  `Reading ${C('EXPLAIN ANALYZE')} in Postgres`,
  'MongoDB change streams',
  'Shipping a Web Component that a Nuxt app can hydrate',
  'Go, from a JavaScript engineer\'s desk',
  'Migrating a component library from Nuxt 3 to Nuxt 4',
]

export const NOTES_MARGIN: MarginBlock[] = [
  { key: 'Format', html: 'Short technical notes' },
  { key: 'Count', html: `${NOTES.length} published<br/><em>${NOTE_DRAFTS.length} in progress</em>` },
]

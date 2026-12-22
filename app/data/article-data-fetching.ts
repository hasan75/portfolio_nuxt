import type { SpecRow } from '#shared/types/content'
import { NOTES } from './notes'

/** § 06.01 Data fetching in Nuxt 4: everything except the running prose. */

/** This article's entry in the notes index, which holds its dates. */
export const ARTICLE_NOTE = NOTES.find(n => n.to === '/notes/data-fetching-nuxt-4/')!

export const ARTICLE_META: SpecRow[] = [
  { dt: 'Published', dd: ARTICLE_NOTE.date },
  { dt: 'Revised', dd: ARTICLE_NOTE.revised! },
  { dt: 'Reading time', dd: '<span class="accent">9 min</span>' },
  { dt: 'Words', dd: '1,840' },
  { dt: 'Tag', dd: 'Frontend · Nuxt' },
  { dt: 'Code tested on', dd: 'Nuxt 4.0.2 · Vue 3.5' },
]

/** Section anchors: long heading in the body, short label in the margin TOC. */
export const ARTICLE_SECTIONS = [
  { id: 's1', heading: 'What the rename did not change', toc: 'What the rename did not change' },
  { id: 's2', heading: 'Cache keys, and why yours might be lying', toc: 'Cache keys &amp; lying dedup' },
  { id: 's3', heading: 'The SSR payload, smaller and stricter', toc: 'SSR payload, smaller' },
  { id: 's4', heading: 'getCachedData — the new seam', toc: '<code style="font-size:0.9em;color:var(--accent)">getCachedData</code>, the seam' },
  { id: 's5', heading: 'Rules that survived the migration intact', toc: 'Rules that survived' },
  { id: 's6', heading: 'What\'s left', toc: 'What\'s left' },
] as const

export const CODE_INVOICES = `<span class="c">// Before (Nuxt 3) — dedup was implicit on URL:</span>
<span class="k">const</span> { data } = <span class="fn">await useFetch</span>(<span class="s">'/api/invoices'</span>)

<span class="c">// After (Nuxt 4) — pass a key to dedupe across components:</span>
<span class="k">const</span> { data } = <span class="fn">await useFetch</span>(<span class="s">'/api/invoices'</span>, {
  key: <span class="s">'invoices:list'</span>,
})`

export const CODE_CURRENT_USER = `<span class="k">export const</span> <span class="fn">useCurrentUser</span> = () =&gt; {
  <span class="k">const</span> nuxt = <span class="fn">useNuxtApp</span>()
  <span class="k">return</span> <span class="fn">useAsyncData</span>(<span class="s">'user:me'</span>, () =&gt; $fetch(<span class="s">'/api/me'</span>), {
    getCachedData: (key) =&gt; nuxt.payload.data[key] ?? nuxt.static.data[key],
  })
}`

export interface CompareRow { k: string; v3: string; v4: string }

const A = (t: string) => `<span class="accent">${t}</span>`

export const V3_V4: CompareRow[] = [
  { k: 'Dedup key', v3: 'URL (implicit)', v4: A('Hash of call site + URL') },
  { k: 'Payload coverage', v3: 'All fetches, always', v4: A('Only fetches reachable on SSR') },
  { k: 'ClientOnly children', v3: 'Payload still shipped', v4: A('Payload omitted') },
  { k: 'Auto-imported composables', v3: 'From <code>composables/</code>', v4: 'Also <code>shared/</code>' },
  { k: 'Refresh on navigation', v3: 'Opt-in via <code>watch</code>', v4: A('Opt-in via <code>getCachedData</code>') },
]

export const ARTICLE_FOOTNOTES: [num: string, html: string][] = [
  ['¹', 'See <em>§ 06.03 — The shared folder in Nuxt 4.</em> Drafted alongside this note; published when the migration at work clears its last blocker.'],
  ['²', 'Code samples tested on Nuxt 4.0.2, Vue 3.5.13, Node 22.4. Corrections welcome via email; the revision log is at the top of this page.'],
  ['³', 'Official RFC: <em>Nuxt Data Fetching v4</em> — useful for the "why," less so for the day-to-day. This note is the day-to-day.'],
]

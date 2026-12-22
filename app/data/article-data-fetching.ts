import type { SpecRow } from '#shared/types/content'
import { NOTES } from './notes'

/** § 06.01 Data fetching in Nuxt 4: everything except the running prose. */

/** This article's entry in the notes index, which holds its dates. */
export const ARTICLE_NOTE = NOTES.find(n => n.to === '/notes/data-fetching-nuxt-4/')!

export const ARTICLE_META: SpecRow[] = [
  { dt: 'Published', dd: ARTICLE_NOTE.date },
  { dt: 'Revised', dd: ARTICLE_NOTE.revised! },
  { dt: 'Reading time', dd: `<span class="accent">${ARTICLE_NOTE.read}</span>` },
  { dt: 'Words', dd: 'About 600' },
  { dt: 'Tag', dd: 'Frontend · Nuxt' },
  { dt: 'Code tested on', dd: 'Nuxt 4.7.1 · Vue 3.5' },
]

/** Section anchors: long heading in the body, short label in the margin TOC. */
export const ARTICLE_SECTIONS = [
  { id: 's1', toc: 'What did not change' },
  { id: 's2', toc: 'One key, one set of refs' },
  { id: 's3', toc: '<code style="font-size:0.9em;color:var(--accent)">getCachedData</code>' },
  { id: 's4', toc: 'Side by side' },
  { id: 's5', toc: 'What to check' },
] as const

export const CODE_INVOICES = `<span class="k">export const</span> <span class="fn">useInvoices</span> = () =&gt;
  <span class="fn">useFetch</span>(<span class="s">'/api/invoices'</span>, {
    key: <span class="s">'invoices:list'</span>,
    dedupe: <span class="s">'defer'</span>, <span class="c">// join a request that is already running</span>
  })`

export const CODE_CURRENT_USER = `<span class="k">export const</span> <span class="fn">useCurrentUser</span> = () =&gt;
  <span class="fn">useAsyncData</span>(<span class="s">'user:me'</span>, () =&gt; <span class="fn">$fetch</span>(<span class="s">'/api/me'</span>), {
    <span class="fn">getCachedData</span>(key, nuxtApp, { cause }) {
      <span class="c">// refresh() must reach the API</span>
      <span class="k">if</span> (cause !== <span class="s">'initial'</span>) <span class="k">return</span>
      <span class="k">return</span> nuxtApp.payload.data[key] ?? nuxtApp.static.data[key]
    },
  })`

export interface CompareRow { k: string; v3: string; v4: string }

const A = (t: string) => `<span class="accent">${t}</span>`

export const V3_V4: CompareRow[] = [
  { k: 'Automatic useFetch key', v3: 'Includes the call site', v4: 'Includes the call site' },
  { k: 'Calls with the same key', v3: 'Shared refs since 3.17', v4: A('Shared refs') },
  { k: 'getCachedData runs', v3: 'On first load', v4: A('On every fetch, with the cause') },
  { k: 'Reactive keys', v3: 'Since 3.17', v4: A('Yes') },
  { k: 'Data after the last component unmounts', v3: 'Removed since 3.17', v4: A('Removed, unless you pass your own <code>getCachedData</code>') },
  { k: 'data', v3: '<code>ref</code>', v4: A('<code>shallowRef</code>') },
  { k: 'Empty data and error', v3: '<code>null</code>', v4: A('<code>undefined</code>') },
]

export const ARTICLE_FOOTNOTES: [num: string, html: string][] = [
  ['¹', 'Request counts come from a small test app on Nuxt 4.7.1, Vue 3.5.47 and Node 24.14.'],
  ['²', 'Official source: <a class="ink" href="https://nuxt.com/docs/4.x/getting-started/upgrade#singleton-data-fetching-layer" target="_blank" rel="noopener">Nuxt upgrade guide, data fetching</a>.'],
]

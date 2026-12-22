<script setup lang="ts">
import { ARTICLE_FOOTNOTES, ARTICLE_META, ARTICLE_NOTE, ARTICLE_SECTIONS, CODE_CURRENT_USER, CODE_INVOICES, V3_V4 } from '~/data/article-data-fetching'

definePageMeta({ section: '06.01 — Data fetching in Nuxt 4' })
useHead({ bodyAttrs: { class: 'p-note' } })
usePageSeo({
  path: '/notes/data-fetching-nuxt-4/',
  title: 'Data Fetching in Nuxt 4 — Hasan Ahmed',
  description: 'A deep dive into data fetching in Nuxt 4 — useFetch, useAsyncData, server routes, caching, and how the patterns differ from Nuxt 3. By Hasan Ahmed.',
  ogTitle: 'Data Fetching in Nuxt 4 — Hasan Ahmed',
  ogDescription: 'A deep dive into useFetch, useAsyncData, server routes, caching, and how the patterns differ from Nuxt 3.',
  article: {
    headline: 'Data fetching in Nuxt 4: what actually changed, and what didn\'t.',
    published: ARTICLE_NOTE.date,
    modified: ARTICLE_NOTE.revised ?? ARTICLE_NOTE.date,
    section: 'Frontend',
  },
})

const root = useTemplateRef<HTMLElement>('root')
useReveal(root)

const CODE = 'font-family:var(--font-mono);font-size:0.88em;color:var(--accent);background:var(--bg-inset);padding:1px 6px;border:1px solid var(--rule-default)'
</script>

<template>
  <div class="article-page">
  <ArticleReadProgress />

  <main ref="root" class="page">

    <article class="section" style="padding-top: var(--sp-6)">

      <div class="body" style="grid-column: 1 / -1">

        <div class="article-head reveal-group">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <NuxtLink to="/">Field Manual</NuxtLink>
            <span class="sep">/</span>
            <NuxtLink to="/notes/">§ 06 Notes</NuxtLink>
            <span class="sep">/</span>
            <span class="here">§ 06.01 Data fetching in Nuxt 4</span>
          </nav>

          <div class="article-num">§ 06.01 · Frontend · Published 2026-04-11</div>

          <h1 class="article-title">Data fetching in Nuxt 4: <em>what actually changed, and what didn't.</em></h1>

          <p class="article-deck">
            <code :style="CODE">useAsyncData</code> and <code :style="CODE">useFetch</code> look the same from the outside. The cache keys, SSR payloads, and hydration rules do not. A short field guide for teams mid-migration.
          </p>

          <div class="article-meta">
            <div v-for="m in ARTICLE_META" :key="m.dt" class="meta-item"><span class="k">{{ m.dt }}</span><span class="v" v-html="m.dd" /></div>
          </div>
        </div>

        <div class="article-body">

          <div class="article-col">
          <div class="prose-body reveal-group">

            <p>
              The Nuxt 4 release notes sell the new data-fetching story as an incremental cleanup. From the outside, that's true: the function signatures of <code>useAsyncData</code> and <code>useFetch</code> haven't moved, the return shapes are identical, and most existing call sites keep working without edits. It's <em>inside</em> the composables — the cache keys, the hydration payload, and the request deduplication — that the rules have quietly changed. And because the API didn't change, the bugs look like your bugs rather than Nuxt's.
            </p>

            <p>
              This post is what I wish someone had handed our team on day one of the migration: the three behaviours that actually moved between v3 and v4, the two footguns that are new in v4, and a small set of mental models that kept us from re-writing the fetch layer twice. <span class="accent">The composables are the same. The guarantees around them are not.</span>
            </p>

            <ArticleHeading id="s1" :num="1">What the rename did not change</ArticleHeading>

            <p>
              It is worth being precise about what did <em>not</em> change, because most of the migration anxiety online is about things that are still true. The <code>useAsyncData</code> composable still accepts a key and a handler. <code>useFetch</code> is still a wrapper over <code>useAsyncData</code> that also knows about URLs and request bodies. Both still return the same <code>{ data, pending, error, refresh, execute, status }</code> shape, and both still participate in the SSR payload so that the client does not re-fetch on hydration.
            </p>

            <p>
              If your v3 codebase was written in the <em>intended</em> style — one call per logical piece of data, keys derived from the URL rather than reused across components, and <code>refresh</code> rather than a manual re-render to pick up a change — you will not have to rewrite a line. If it was not, the migration is going to expose whichever shortcut you took. Which brings us to the part that <em>did</em> change.
            </p>

            <ArticleHeading id="s2" :num="2">Cache keys, and why yours might be lying</ArticleHeading>

            <p>
              In Nuxt 3, when you called <code>useFetch('/api/invoices')</code> from two components on the same page, the composable deduplicated the request by <em>URL</em>. Nuxt 4 deduplicates by <em>key</em>, and the auto-generated key is no longer the URL — it's a hash that includes the call site. Two call sites fetching the same URL now produce <em>two</em> network requests unless you pass a shared <code>key</code> option.
            </p>

            <ArticleCodeBlock file="composables/useInvoices.ts" label="Nuxt 4 · explicit key" :code="CODE_INVOICES" />

            <p>
              The first time I hit this, the symptom was a payroll dashboard that fired the same <code>/api/invoices</code> call three times on load. The fix is two characters of YAML and a rule: <em>every fetch call gets an explicit key.</em> Auto-generated keys are fine for prototypes; they are not a contract you want to rely on.
            </p>

            <div class="callout">
              <span class="tag">Footgun</span>
              If the same URL is fetched from both a <code>server/</code> route handler and a Vue component on the same page, the server call does not participate in the payload dedupe unless you route it through <code>useFetch</code> with a matching key. Two fetches, one SSR payload entry, hydration mismatch.
            </div>

            <ArticleHeading id="s3" :num="3">The SSR payload, smaller and stricter</ArticleHeading>

            <p>
              Nuxt 4 trims the SSR payload aggressively. In v3, the response body was serialized in full and shipped to the client, which is why <code>useFetch</code> on hydration was effectively a no-op. In v4, the payload is serialized only for the keys the client will actually consume on hydration, and anything reachable only from a <code>&lt;ClientOnly&gt;</code> subtree is dropped.
            </p>

            <ArticleCompareTable :rows="V3_V4" />

            <p>
              The practical upshot: a fetch inside <code>&lt;ClientOnly&gt;</code> that used to warm the cache on SSR now always runs on the client. For UX this is usually what you want — <em>unless</em> you were unknowingly depending on the payload to seed a cache a few components deep. Audit your <code>ClientOnly</code> boundaries once; the second time is not worth it.
            </p>

            <p class="pull">
              "<em>The composables are the same.</em> The guarantees around them are not."
            </p>

            <ArticleHeading id="s4" :num="4">getCachedData — the new seam</ArticleHeading>

            <p>
              The single largest practical change is <code>getCachedData</code>, a new option on <code>useAsyncData</code>. It is how you tell Nuxt: <em>if I've already fetched this, don't re-fetch — hand me what you have.</em> It runs before the handler, and if it returns a non-nullish value, the handler is skipped entirely.
            </p>

            <ArticleCodeBlock file="composables/useCurrentUser.ts" label="Nuxt 4" :code="CODE_CURRENT_USER" />

            <p>
              This is the piece that replaces a grab-bag of Nuxt 3 idioms: the <code>initialCache</code> option, <code>watch</code>-based invalidation, and the pattern of setting <code>lazy: true</code> and then manually reading from <code>$nuxt</code>. One option, one place to put the logic. <em>It's also the only seam for client-navigation caching</em> — if you want a <code>useFetch</code> to not re-run when the user returns to a page, <code>getCachedData</code> is where it goes.
            </p>

            <ArticleHeading id="s5" :num="5">Rules that survived the migration intact</ArticleHeading>

            <p>
              A short list, kept only because writing it down once saved the team three arguments:
            </p>

            <ol class="reveal-group">
              <li>
                <strong>Always pass an explicit <code>key</code>.</strong> Auto-keys are convenient in a single-component demo and a footgun in a real app. One key per logical piece of data.
              </li>
              <li>
                <strong>Fetch at the page, not in the leaves.</strong> Components deep in the tree should receive data through props or a shared composable. A leaf that fetches its own data cannot participate in <code>getCachedData</code> at the page level.
              </li>
              <li>
                <strong>Use <code>$fetch</code> for fire-and-forget.</strong> <code>useFetch</code> allocates a reactive <code>data</code> ref; if you don't need one, don't pay for one.
              </li>
              <li>
                <strong>Reach for <code>useLazyAsyncData</code> before <code>&lt;Suspense&gt;</code>.</strong> The lazy variants exist for exactly the cases where you want the page to render before the fetch resolves.
              </li>
            </ol>

            <ArticleHeading id="s6" :num="6">What's left</ArticleHeading>

            <p>
              The v3-to-v4 story is not a rewrite; it is a <em>tightening.</em> The composables are stricter about what they'll do for free, and more cooperative with a caching layer you actually design. If your team writes one key per fetch, fetches at the page boundary, and understands <code>getCachedData</code> as the cache seam, the migration is <em>eight files and an afternoon.</em> If not, the migration will find every place you didn't.
            </p>

            <p>
              Next note in this series: the <code>shared/</code> folder, and why it replaces a category of auto-import hacks that most teams did not realise they were relying on.<sup style="color:var(--accent); font-family:var(--font-mono); font-size:0.75em; letter-spacing:var(--tracking-caps)">¹</sup>
            </p>

          </div>

            <footer class="footnotes reveal">
              <h2>Footnotes &amp; references</h2>
              <ol>
                <li v-for="[num, html] in ARTICLE_FOOTNOTES" :key="num">
                  <span class="num">{{ num }}</span>
                  <span v-html="html" />
                </li>
              </ol>
            </footer>

            <nav class="article-foot reveal-group" aria-label="Adjacent notes">
              <NuxtLink to="/notes/" class="nav-link prev">
                <span class="dir">← Back to index</span>
                <span class="t">§ 06 — Notes &nbsp;·&nbsp; All entries</span>
              </NuxtLink>
              <NuxtLink to="/notes/" class="nav-link next">
                <span class="dir">Next, in draft →</span>
                <span class="t"><em>Reactivity in Vue 3, line by line.</em></span>
              </NuxtLink>
            </nav>

          </div>

          <aside class="margin-col reveal-group" aria-label="Article sidebar">
            <ArticleToc :sections="ARTICLE_SECTIONS" />
            <div class="margin-note">
              <span class="lbl">Tested on</span>
              <em>Nuxt 4.0.2 · Vue 3.5.13 · Node 22.4.</em>
              Samples re-verified on each revision.
            </div>
            <div class="margin-note">
              <span class="lbl">Corrections</span>
              Email if the v4 release notes contradict a claim here. I'd rather be corrected in public than be wrong in private.
            </div>
            <div class="margin-note">
              <span class="lbl">See also</span>
              <NuxtLink to="/notes/">§ 06 index</NuxtLink> ·
              <NuxtLink to="/work/">§ 03.4 Apple</NuxtLink>
            </div>
          </aside>

        </div>

      </div>

      <UiSectionRule end="§ 06.01 / End" />

    </article>

  </main>
  </div>
</template>

<style src="~/assets/css/pages/note.css"></style>

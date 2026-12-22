<script setup lang="ts">
import { ARTICLE_FOOTNOTES, ARTICLE_META, ARTICLE_NOTE, ARTICLE_SECTIONS, CODE_CURRENT_USER, CODE_INVOICES, V3_V4 } from '~/data/article-data-fetching'

definePageMeta({ section: '06.01 — Data fetching in Nuxt 4' })
useHead({ bodyAttrs: { class: 'p-note' } })
usePageSeo({
  path: '/notes/data-fetching-nuxt-4/',
  title: 'Data Fetching in Nuxt 4 — Hasan Ahmed',
  description: 'What changed in Nuxt 4 data fetching: shared refs per key, getCachedData on every fetch and shallow data, with tested examples. By Hasan Ahmed.',
  ogTitle: 'Data Fetching in Nuxt 4 — Hasan Ahmed',
  ogDescription: 'Shared refs per key, getCachedData on every fetch and shallow data: what changed from Nuxt 3, with tested examples.',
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

          <div class="article-num">§ 06.01 · Frontend · Published {{ ARTICLE_NOTE.date }}</div>

          <h1 class="article-title">Data fetching in Nuxt 4: <em>what actually changed, and what didn't.</em></h1>

          <p class="article-deck">
            <code :style="CODE">useAsyncData</code> and <code :style="CODE">useFetch</code> look the same as in Nuxt 3. Shared keys and <code :style="CODE">getCachedData</code> behave differently. Here is what to check when you migrate.
          </p>

          <div class="article-meta">
            <div v-for="m in ARTICLE_META" :key="m.dt" class="meta-item"><span class="k">{{ m.dt }}</span><span class="v" v-html="m.dd" /></div>
          </div>
        </div>

        <div class="article-body">

          <div class="article-col">
          <div class="prose-body reveal-group">

            <p>
              Upgrade a Nuxt 3 app to Nuxt 4 and your <code>useFetch</code> and <code>useAsyncData</code> calls will probably still compile and run. What changed is how calls that share a key behave, and when <code>getCachedData</code> runs. Much of this first shipped in Nuxt 3.17, so the older your 3.x version, the more of it arrives at once.
            </p>

            <ArticleHeading id="s1" :num="1">What did not change</ArticleHeading>

            <p>
              The signatures are the same. <code>useFetch</code> is still a wrapper around <code>useAsyncData</code>, and data fetched on the server still travels in the payload, so the client does not fetch it again on hydration.
            </p>

            <p>
              Automatic keys also work as before. In both versions, the key <code>useFetch</code> generates includes the place in your code where it is called. Two components that fetch the same URL get two keys and send two requests. I first hit this on a payroll dashboard that called <code>/api/invoices</code> three times on load.
            </p>

            <ArticleHeading id="s2" :num="2">One key, one set of refs</ArticleHeading>

            <p>
              In Nuxt 4, every call with the same key shares the same <code>data</code>, <code>error</code> and <code>status</code> refs. The options have to agree too: if two calls use one key with a different handler, <code>transform</code>, <code>pick</code>, <code>default</code>, <code>deep</code> or <code>getCachedData</code>, Nuxt warns in development.
            </p>

            <p>
              The simplest way to keep them the same is to write the call once, in a composable:
            </p>

            <ArticleCodeBlock file="app/composables/useInvoices.ts" label="Nuxt 4 · shared key" :code="CODE_INVOICES" />

            <div class="callout">
              <span class="tag">Watch out</span>
              A shared key alone does not guarantee one request. The default is <code>dedupe: 'cancel'</code>, so a second component that starts while the first is still loading cancels that request and sends its own. In my test, two components with one key hit the API twice. With <code>dedupe: 'defer'</code> they hit it once.
            </div>

            <ArticleHeading id="s3" :num="3">getCachedData now runs on every fetch</ArticleHeading>

            <p>
              <code>getCachedData</code> has existed since Nuxt 3.8. It returns data you already have, so Nuxt can skip the request. In Nuxt 3 it was only used for the first load. In Nuxt 4 it also runs when a watcher fires or when you call <code>refresh()</code>, and it receives a context object with the <code>cause</code>.
            </p>

            <p>
              This can break an old cache function without any error. If it always returns the cached value, <code>refresh()</code> never reaches the API. Check the cause first:
            </p>

            <ArticleCodeBlock file="app/composables/useCurrentUser.ts" label="Nuxt 4" :code="CODE_CURRENT_USER" />

            <p>
              This version reuses the user when someone returns to a page, and still fetches when you call <code>refresh()</code>.
            </p>

            <ArticleHeading id="s4" :num="4">Side by side</ArticleHeading>

            <ArticleCompareTable :rows="V3_V4" />

            <p>
              Shallow <code>data</code> is the easiest one to miss. Replacing <code>data.value</code> still updates the page, but changing a property inside it does not. Pass <code>deep: true</code> where you edit fetched data in place, such as in a form.
            </p>

            <ArticleHeading id="s5" :num="5">What to check when you migrate</ArticleHeading>

            <ol class="reveal-group">
              <li>
                <strong>Shared data has an explicit key.</strong> Put the call in one composable, so the options cannot drift apart.
              </li>
              <li>
                <strong>Every <code>getCachedData</code> looks at <code>cause</code>.</strong> Otherwise <code>refresh()</code> may return old data.
              </li>
              <li>
                <strong>Nothing edits <code>data</code> in place</strong> unless the call sets <code>deep: true</code>.
              </li>
              <li>
                <strong>Nothing compares with <code>null</code>.</strong> Empty <code>data</code> and <code>error</code> are now <code>undefined</code>.
              </li>
              <li>
                <strong>Event handlers use <code>$fetch</code>.</strong> <code>useFetch</code> belongs in setup, in both versions.
              </li>
            </ol>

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
            </nav>

          </div>

          <aside class="margin-col reveal-group" aria-label="Article sidebar">
            <ArticleToc :sections="ARTICLE_SECTIONS" />
            <div class="margin-note">
              <span class="lbl">Tested on</span>
              <em>Nuxt 4.7.1 · Vue 3.5.47 · Node 24.14.</em>
            </div>
            <div class="margin-note">
              <span class="lbl">Corrections</span>
              Found a mistake? Email me and I will fix it.
            </div>
            <div class="margin-note">
              <span class="lbl">See also</span>
              <NuxtLink to="/notes/">§ 06 index</NuxtLink> ·
              <NuxtLink to="/work/">§ 03 Work</NuxtLink>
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

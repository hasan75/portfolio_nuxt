import type { MarginBlock, TotalCell, WorkEntry } from '#shared/types/content'
import { mailAbout } from './contact'

const B = '<strong style="font-weight:var(--fw-semibold)">'

export const WORK_MARGIN: MarginBlock[] = [
  { key: 'Selection', html: '8 of ~22 projects' },
  { key: 'Period', html: '2022 — present' },
  { key: 'Order', html: 'Current work first<br/>then past projects' },
  { key: 'See also', cls: 'see-also', html: '<a href="/commits/">Commits</a>' },
]

export const WORK_ENTRIES: WorkEntry[] = [
  {
    num: '03.1',
    period: 'Aug 2026 — present',
    status: { label: 'Current · Part-time', cls: 'active' },
    kind: 'Web application · Full-stack',
    title: 'AccTech Payroll, for small and medium U.S. businesses.',
    prose: [
      'I work part-time at <span class="accent">AccTech AI</span> on its payroll platform, alongside the MSc. It handles salary structures, deductions, statutory reporting and month-end closing.',
      'I helped build it from the start in an earlier engagement. I owned the frontend and wrote most of the API, including the salary-calculation engine, the most thoroughly tested module I have written.',
    ],
    specLabelled: true,
    spec: [
      { dt: 'Stack', dd: 'Nuxt 3 · TypeScript · Pinia<br/>Node · Express · Sequelize · Postgres' },
      { dt: 'Role', dd: 'Software Engineer, part-time<br/><span class="muted">earlier: frontend lead + API, with 1 senior engineer</span>' },
      { dt: 'Scale', dd: '~60 companies in production<br/>~4,200 employees on file' },
      { dt: 'Status', dd: 'Live' },
    ],
    links: [{ label: 'Ask about this project', href: mailAbout('AccTech Payroll') }],
  },
  {
    id: 'java-analyzers',
    num: '03.2',
    period: '2026 — present',
    status: { label: 'Current · Research', cls: 'active' },
    kind: 'MSc research · Program analysis',
    title: 'Testing Java static analyzers with rewritten code.',
    prose: [
      'A group project at <span class="accent">DTU Compute</span> with three classmates. A static analyzer can give different answers for two versions of the same code. We rewrite Java methods without changing their behaviour and check whether the predicted outcomes change. An interval analysis picks where to rewrite: the conditions it cannot decide.',
      `We test three abstract interpreters for ${B}JPAMB</strong> with four rewrite rules, and check every variant on synthesized inputs. One finding so far: the guide has to model the analyzer it is testing. Knowing where the program is undecided is not enough.`,
    ],
    specLabelled: true,
    spec: [
      { dt: 'Kind', dd: 'MSc group research<br/><span class="muted">DTU Compute, group of four</span>' },
      { dt: 'Stack', dd: 'Java · JVM bytecode<br/>Abstract interpretation<br/>JPAMB benchmark' },
      { dt: 'Scale', dd: '160 methods · 408 variants' },
      { dt: 'Status', dd: 'In progress' },
    ],
  },
  {
    num: '03.3',
    period: 'Personal project',
    status: { label: 'Live · In testing', cls: 'active' },
    kind: 'Web application · Full-stack',
    title: 'JAB Alumni Portal, a network for my former school.',
    prose: [
      'An alumni network for <span class="accent">Janata Adarsha Bidyapith</span>, where I went to school: member directory, social feed, events, news and a job board. Admins approve new members and submitted jobs. I designed and built all of it.',
      'Members share personal details, so access is enforced in the database with row-level security. Members and admins log in separately, and an audit log records every change.',
    ],
    specLabelled: true,
    spec: [
      { dt: 'Stack', dd: 'Nuxt 4 · TypeScript · Pinia<br/>Supabase · PostgreSQL<br/>PrimeVue · Tailwind CSS' },
      { dt: 'Role', dd: 'Sole engineer<br/><span class="muted">design · build · deploy</span>' },
      { dt: 'Status', dd: 'Live, in testing<br/><span class="muted">five test users, not yet launched</span>' },
    ],
    links: [{ label: 'Live site', href: 'https://alumni-jab.vercel.app' }, { label: 'Code on GitHub', href: 'https://github.com/hasan75/alumni-portal-jab' }],
  },
  {
    num: '03.4',
    period: 'Aug 2023 — Aug 2026',
    status: { label: 'Contract / Private', cls: 'private' },
    kind: 'Internal platform · Full-stack contribution',
    title: 'Apple: document management system',
    private: true,
    group: true,
    prose: [
      `A <span class="accent">document management system</span> built on ${B}Box</strong> enterprise storage. I connected Box to the application through Node APIs and wrote Laravel test suites for the older parts. I also built features for other Vue 3 and Nuxt 3 applications on the same platform, including API calls, caching and hydration fixes.`,
    ],
    callout: 'The Apple projects are confidential, so there are no screenshots or code here.',
    specLabelled: true,
    spec: [
      { dt: 'Stack', dd: 'Vue 3 · Nuxt 3 (SSR + SPA) · TypeScript<br/>Node APIs · Laravel (PHPUnit)<br/>Pinia · SCSS · Box storage' },
      { dt: 'Role', dd: 'Independent Contractor —<br/>Software Engineer<br/><span class="muted">via Softzino Technologies</span>' },
      { dt: 'Tenure', dd: 'Aug 2023 – Aug 2026<br/><span class="muted">contractor from Jan 2024, concluded</span>' },
      { dt: 'Scope', dd: 'DMS / Box integration,<br/>SSR &amp; SPA feature work,<br/>API-call management,<br/>Node APIs, Laravel tests' },
    ],
    links: [{ label: 'Reference on request', href: mailAbout('Reference: Apple contract') }],
  },
  {
    num: '03.5',
    period: '2024 — Aug 2026',
    status: { label: 'Contract / Private', cls: 'private' },
    kind: 'Component library · Framework-agnostic',
    title: 'Apple: internal component library',
    private: true,
    prose: [
      'A component library used by the document management system and other internal applications. I worked on the <span class="accent">design tokens, core Web Components</span> and the Vue 3 and Nuxt 3 bindings over them, with a focus on server rendering, hydration and a small, stable API.',
    ],
    spec: [
      { dt: 'Stack', dd: 'Web Components · TypeScript<br/>Vue 3 / Nuxt 3 bindings · SCSS<br/>Design tokens as CSS custom props' },
      { dt: 'Role', dd: 'Independent Contractor —<br/>Software Engineer<br/><span class="muted">via Softzino Technologies</span>' },
      { dt: 'Scope', dd: 'Primitives, framework bindings,<br/>hydration &amp; SSR parity,<br/>public API &amp; docs' },
      { dt: 'Status', dd: 'Concluded · consumed internally' },
    ],
    links: [{ label: 'Reference on request', href: mailAbout('Reference: Apple contract') }],
  },
  {
    num: '03.6',
    period: '2025 — Aug 2026',
    status: { label: 'Concluded · v0.6.3', cls: 'archived' },
    kind: 'SDK · Package · Apple',
    title: 'Apple: embeddable AI chat widget',
    private: true,
    prose: [
      'A chat widget that ships as a single <code style="font-family:var(--font-mono);font-size:0.85em;color:var(--accent)">&lt;script&gt;</code> tag and looks the same in Vue, React, Svelte, Nuxt, Next or plain HTML. Teams can theme it with CSS custom properties and extend it through slots and events. I was the <span class="accent">sole engineer</span>.',
    ],
    spec: [
      { dt: 'Stack', dd: 'StencilJS · TypeScript · Rollup<br/>Web Components · CSS custom props' },
      { dt: 'Role', dd: 'Independent Contractor —<br/>Software Engineer<br/><span class="muted">sole engineer on the widget</span>' },
      { dt: 'Size', dd: '18.4 kB min+gz<br/><span class="muted">one runtime dep</span>' },
      { dt: 'Status', dd: 'Concluded · pre-release build' },
    ],
    links: [{ label: 'Design notes on request', href: mailAbout('Design notes: AI chat widget') }],
  },
  {
    num: '03.7',
    period: 'Jan 2022 — Apr 2023',
    status: { label: 'Previous job', cls: 'archived' },
    kind: 'Web applications · Frontend',
    title: 'Kajkam Initiative: web developer.',
    prose: [
      'I led a <span class="accent">frontend team of three</span> and redesigned a community platform for Bangladeshis living in the USA. I also built an accessible e-commerce application with authentication, and the interface of a restaurant and hotel management system.',
    ],
    spec: [
      { dt: 'Stack', dd: 'React · Nuxt 3 · Next.js' },
      { dt: 'Role', dd: 'Web Software Developer<br/><span class="muted">led a frontend team of three</span>' },
      { dt: 'Location', dd: 'Dhaka, Bangladesh' },
    ],
  },
  {
    num: '03.8',
    period: '2022 — 2023',
    status: { label: 'Archived · client-owned', cls: 'archived' },
    kind: 'Web application · Field operations',
    title: 'AC Service: jobs, parts and technician routing.',
    prose: [
      'A web app for an air-conditioning service company in Dhaka: customer intake, ticket dispatch, technician routing, spare-parts inventory and invoices. It was my first full-stack application in production.',
    ],
    spec: [
      { dt: 'Stack', dd: 'Vue 2 → Nuxt 2 · Vuex<br/>PHP · Laravel · MySQL' },
      { dt: 'Role', dd: 'Sole engineer<br/><span class="muted">design · build · deploy</span>' },
      { dt: 'Scale', dd: '~14 technicians, 1 dispatcher<br/>~180 tickets / week at peak' },
      { dt: 'Status', dd: 'Archived at handoff' },
    ],
    links: [{ label: 'Reference on request', href: mailAbout('Reference: AC Service') }],
  },
]

export const WORK_TOTALS: TotalCell[] = [
  { k: 'Shipped', v: '22', u: 'projects' },
  { k: 'Public repos', v: '140+', u: 'on GitHub' },
  { k: 'Packages', v: '2', u: 'on npm' },
  { k: 'Published', v: '1', u: 'paper · IJEECS' },
]

import type { MarginBlock, TotalCell, WorkEntry } from '#shared/types/content'
import { mailAbout } from './contact'

const B = '<strong style="font-weight:var(--fw-semibold)">'

export const WORK_MARGIN: MarginBlock[] = [
  { key: 'Selection', html: '8 of ~22 projects<br/><em>chosen for signal, not volume</em>' },
  { key: 'Period', html: '2022 — present' },
  { key: 'Filter', html: 'Shipped · Maintained<br/>Excludes prototypes' },
  { key: 'See also', cls: 'see-also', html: '<a href="/commits/">Commits</a>' },
]

export const WORK_ENTRIES: WorkEntry[] = [
  {
    num: '03.1',
    period: 'Aug 2026 — present',
    status: { label: 'Current · Part-time', cls: 'active' },
    kind: 'Software engineering · Part-time',
    title: 'AccTech AI — software engineer, alongside the MSc.',
    prose: [
      `Part-time Software Engineer at <span class="accent">AccTech AI</span> since August 2026, alongside the MSc at DTU, working on ${B}AccTech Payroll</strong>: the U.S. payroll platform I helped build from inception (see § 03.7 below).`,
    ],
    specLabelled: true,
    spec: [
      { dt: 'Role', dd: 'Software Engineer<br/><span class="muted">part-time</span>' },
      { dt: 'Tenure', dd: 'Aug 2026 – present' },
      { dt: 'Product', dd: 'AccTech Payroll' },
    ],
  },
  {
    id: 'java-analyzers',
    num: '03.2',
    period: '2026 — present',
    status: { label: 'Current · Research', cls: 'active' },
    kind: 'MSc research · Program analysis',
    title: 'Analysis-guided metamorphic testing of Java static analyzers.',
    prose: [
      'A group project at <span class="accent">DTU Compute</span> with three classmates. A static analyzer\'s answer can depend on how equivalent code is written, so we rewrite Java methods without changing their behaviour and check whether the analyzer\'s predicted outcomes change. An <em>interval analysis</em> acts as a guide and picks where to rewrite: the conditions it cannot decide.',
      `We test three abstract interpreters for ${B}JPAMB</strong> on 160 methods with four rewrite rules for integer conditions, and validate every variant on synthesized inputs. So far the more interesting result is a negative one: a guide has to model the abstraction of the analyzer it guides, not only where the program is undecided.`,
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
    title: 'JAB Alumni Portal — a network for my former school.',
    prose: [
      'A full-stack alumni network for <span class="accent">Janata Adarsha Bidyapith</span>, where I went to school: member directory, social feed, events, news and a job board, with an admin panel that approves new members and submitted jobs. I designed and built all of it.',
      'Members share personal details, so access is enforced <em>in the database, not only in the interface</em>: row-level security in Postgres, separate member and admin logins, and an audit log of every change.',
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
    title: 'Apple — DMS &amp; internal Vue/Nuxt applications',
    private: true,
    group: true,
    prose: [
      `Contract work on several internal applications. The headline effort was a <span class="accent">Document Management System (DMS)</span> built on top of ${B}Box</strong> enterprise storage — a substantial module integrating Box into the application interface, with Node APIs brokering the storage layer and Laravel test suites covering the legacy surface.`,
      'Alongside the DMS I contributed to other Nuxt 3 / Vue 3 applications on the same platform — feature work across <em>SSR and SPA</em> surfaces, shared API-call management, state and cache layers, hydration correctness, and performance on long-lived sessions. The common thread is <em>correctness at scale</em> — teams depend on these primitives shipping without surprises.',
    ],
    callout: '<em>Host application, exact scope, and screenshots are confidential.</em> What I can attest to: the work was production, shipped on a regular cadence, and a senior reviewer signed off on each merge.',
    specLabelled: true,
    spec: [
      { dt: 'Stack', dd: 'Vue 3 · Nuxt 3 (SSR + SPA) · TypeScript<br/>Node APIs · Laravel (PHPUnit)<br/>Pinia · SCSS · Box storage' },
      { dt: 'Role', dd: 'Independent Contractor —<br/>Software Engineer<br/><span class="muted">via Softzino Technologies</span>' },
      { dt: 'Tenure', dd: 'Aug 2023 – Aug 2026<br/><span class="muted">contractor from Jan 2024, concluded</span>' },
      { dt: 'Scope', dd: 'DMS / Box integration,<br/>SSR &amp; SPA feature work,<br/>API-call management,<br/>Node APIs, Laravel tests' },
    ],
    links: [{ label: 'Repository' }, { label: 'Demo' }, { label: 'Writeup' }, { label: 'Reference on request', href: mailAbout('Reference: Apple contract') }],
  },
  {
    num: '03.5',
    period: '2024 — Aug 2026',
    status: { label: 'Contract / Private', cls: 'private' },
    kind: 'Component library · Framework-agnostic',
    title: 'Apple — internal component library',
    private: true,
    prose: [
      'A separate, longer-lived surface from the DMS: an internal component library consumed by the DMS and other applications across the platform. My lane was <span class="accent">framework-agnostic primitives</span> — tokens, core Web Components, and Vue 3 / Nuxt 3 bindings that consume them — with a focus on hydration correctness, SSR parity, and a small, stable public API.',
      'The library is its own application with its own release cadence. Getting a primitive right once means a dozen downstream apps don\'t each have to solve it — <em>which is the entire point of a library.</em>',
    ],
    spec: [
      { dt: 'Stack', dd: 'Web Components · TypeScript<br/>Vue 3 / Nuxt 3 bindings · SCSS<br/>Design tokens as CSS custom props' },
      { dt: 'Role', dd: 'Independent Contractor —<br/>Software Engineer<br/><span class="muted">via Softzino Technologies</span>' },
      { dt: 'Scope', dd: 'Primitives, framework bindings,<br/>hydration &amp; SSR parity,<br/>public API &amp; docs' },
      { dt: 'Status', dd: 'Concluded · consumed internally' },
    ],
    links: [{ label: 'Repository' }, { label: 'Demo' }, { label: 'Writeup' }, { label: 'Reference on request', href: mailAbout('Reference: Apple contract') }],
  },
  {
    num: '03.6',
    period: '2025 — Aug 2026',
    status: { label: 'Concluded · v0.6.3', cls: 'archived' },
    kind: 'SDK · Package · Apple',
    title: 'AI Chat Widget — embeddable, host-agnostic.',
    private: true,
    prose: [
      'Also developed under the Apple engagement: a framework-agnostic chat widget built on the Web Components spec and StencilJS. Ships as a single <code style="font-family:var(--font-mono);font-size:0.85em;color:var(--accent)">&lt;script&gt;</code> tag; renders identically inside Vue, React, Svelte, Nuxt, Next, or plain HTML — with no host-side glue.',
      'Built as a test of a thesis: <em>if your primitive has a public API, the framework shouldn\'t matter.</em> Ships tokens as CSS custom properties, exposes slots and events, and adds precisely <span class="accent">one runtime dependency</span>.',
    ],
    spec: [
      { dt: 'Stack', dd: 'StencilJS · TypeScript · Rollup<br/>Web Components · CSS custom props' },
      { dt: 'Role', dd: 'Independent Contractor —<br/>Software Engineer<br/><span class="muted">sole engineer on the widget</span>' },
      { dt: 'Size', dd: '18.4 kB min+gz<br/><span class="muted">one runtime dep</span>' },
      { dt: 'Status', dd: 'Concluded · pre-release build' },
    ],
    links: [{ label: 'Repository' }, { label: 'Live demo' }, { label: 'API docs' }, { label: 'Design notes on request', href: mailAbout('Design notes: AI chat widget') }],
  },
  {
    num: '03.7',
    period: 'Earlier project',
    status: { label: 'Shipped · Live' },
    kind: 'Web application · Full-stack',
    title: 'AccTech Payroll — compliant payroll runs for U.S. SMBs.',
    prose: [
      'Full-stack payroll platform for small and medium businesses in the <span class="accent">United States</span>. Handles salary structures, deductions, statutory reporting, and month-end closeouts. I owned the frontend from inception and contributed the bulk of the API — including the <span class="accent">salary-calculation engine</span>, which is the most-tested module I have written.',
      '<em>Payroll is unforgiving.</em> A rounding bug becomes a late payment; a timezone bug becomes a legal problem. The project taught me more about correctness than any other engagement.',
    ],
    spec: [
      { dt: 'Stack', dd: 'Nuxt 3 · TypeScript · Pinia<br/>Node · Express · Sequelize · Postgres' },
      { dt: 'Role', dd: 'Frontend lead + API contributor<br/><span class="muted">with 1 senior engineer</span>' },
      { dt: 'Scale', dd: '~60 companies in production<br/>~4,200 employees on file' },
      { dt: 'Status', dd: 'Live · now my part-time role<br/><span class="muted">see § 03.1</span>' },
    ],
    links: [{ label: 'Repository' }, { label: 'Ask about this project', href: mailAbout('AccTech Payroll') }],
  },
  {
    num: '03.8',
    period: '2022 — 2023',
    status: { label: 'Archived · client-owned', cls: 'archived' },
    kind: 'Web application · Field operations',
    title: 'AC Service — dispatch, inventory, and technician routing.',
    prose: [
      'A field-service web app for a Dhaka-based air-conditioning service company: customer intake, ticket dispatch, technician routing, spare-parts inventory, and invoice generation. My first full-stack production deliverable. <em>Unfashionable, thoroughly useful.</em>',
      'This is also where the <span class="accent">habit of shipping fast</span> started — small daily releases, customer feedback on WhatsApp, boring reliability as the headline feature.',
    ],
    spec: [
      { dt: 'Stack', dd: 'Vue 2 → Nuxt 2 · Vuex<br/>PHP · Laravel · MySQL' },
      { dt: 'Role', dd: 'Sole engineer<br/><span class="muted">design · build · deploy</span>' },
      { dt: 'Scale', dd: '~14 technicians, 1 dispatcher<br/>~180 tickets / week at peak' },
      { dt: 'Status', dd: 'Archived at handoff' },
    ],
    links: [{ label: 'Product site' }, { label: 'Repository' }, { label: 'Reference on request', href: mailAbout('Reference: AC Service') }],
  },
]

export const WORK_TOTALS: TotalCell[] = [
  { k: 'Shipped', v: '22', u: 'projects' },
  { k: 'Public repos', v: '140+', u: 'on GitHub' },
  { k: 'Packages', v: '2', u: 'on npm' },
  { k: 'Published', v: '1', u: 'paper · IJEECS' },
]

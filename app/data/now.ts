import type { MarginBlock } from '#shared/types/content'

export const NOW_MARGIN: MarginBlock[] = [
  { key: 'Snapshot', html: 'Sep 2026' },
  { key: 'Work', html: '<span style="color:var(--accent)">●</span> Studying, full-time<br/><em>Part-time at AccTech AI.</em>' },
  { key: 'Base', html: 'Copenhagen, Denmark<br/>(CET/CEST · UTC+1/+2)' },
  { key: 'Format', html: 'After Sivers\' /now.<br/>Refreshed quarterly.' },
]

export interface WorldClock { id: string; city: string; zone: string; local?: boolean }

export const WORLD_CLOCKS: WorldClock[] = [
  { id: 'cph', city: 'Copenhagen', zone: 'Europe/Copenhagen', local: true },
  { id: 'lon', city: 'London', zone: 'Europe/London' },
  { id: 'nyc', city: 'New York', zone: 'America/New_York' },
  { id: 'sfo', city: 'San Francisco', zone: 'America/Los_Angeles' },
]

export interface StatusCell { label: string; value: string; hint: string }

export const NOW_STATUS: StatusCell[] = [
  { label: 'Availability', value: 'Open to <span class="accent">student jobs, projects, internships</span> and summer roles.', hint: 'Part-time during the semester, full-time in the summer. Copenhagen or remote.' },
  { label: 'Current engagement', value: 'MSc at DTU, plus <span class="accent">part-time</span> at AccTech AI.', hint: 'MSc in Computer Science &amp; Engineering since September 2026. Software Engineer at AccTech AI since August 2026, on AccTech Payroll. The Apple / Softzino contract closed in August 2026.' },
  { label: 'Response time', value: 'Usually <span class="accent">within 48h</span>, CET/CEST hours.', hint: 'Email is the reliable channel. I don\'t live on Slack, Discord, or LinkedIn DMs.' },
]

export interface NowItem { title: string; text: string; tag: string }

export const NOW_FOCUS: NowItem[] = [
  { title: 'First-term coursework at DTU.', text: 'Core Computer Science &amp; Engineering modules this term, plus getting oriented to how the department runs projects and grading. Early days — the syllabus is still the main source of truth.', tag: 'Coursework' },
  { title: 'Scoping a thesis direction.', text: 'Early conversations about where a thesis could sit — likely somewhere between the frontend/systems work of the last few years and the computer-vision research from the IJEECS paper. Nothing committed yet.', tag: 'Research' },
  { title: 'Metamorphic testing of Java static analyzers.', text: 'A DTU Compute group project: rewriting Java methods without changing their behaviour, guided by an interval analysis, to see whether static analyzers change their answers. In progress.', tag: 'Research' },
  { title: 'Part-time engineering at AccTech AI.', text: 'Software Engineer since <span class="accent">August 2026</span>, working on AccTech Payroll alongside coursework. The Apple / Softzino contract that came before it concluded the same month.', tag: 'Work' },
  { title: 'Settling into Copenhagen.', text: 'Housing, registration, the unglamorous logistics of relocating for a degree. Not interesting work, but it has to happen before anything else does.', tag: 'Life' },
]

export const NOW_SIDE: NowItem[] = [
  { title: 'Starting out with Go.', text: 'Working through the official Tour and writing throwaway scripts to get a feel for goroutines, interfaces, and the tooling, in the gaps between coursework. Next step, eventually: a small CLI to have something to <em>point at</em>.', tag: 'Learning' },
  { title: 'Website management system', text: 'for the Bangladesh Embassy in Minnesota. Small surface, high stakes on content stability; maintenance-only for now.', tag: 'Client' },
  { title: 'HRMS for AccTech AI.', text: 'Adjacent to the payroll platform — employee records, leave, attendance. Same underlying domain model, different surface. Maintenance-only for now.', tag: 'Client' },
]

export interface Book { num: string; title: string; author: string; status: string; reading?: boolean }

export const NOW_BOOKS: Book[] = [
  { num: 'I.', title: 'Nobboi er Nagorik Burjeya Ovvutthan O Onnano Prosongo', author: 'Bodruddin Umar', status: '● Now reading', reading: true },
  { num: 'II.', title: 'Amar Dekha Rajnitir Pochish Bochor', author: 'Abul Mansur Ahmad', status: 'In rotation' },
  { num: 'III.', title: 'Parbatya Chattagram — Shantibahini, Zia Hotta, Manzur Khun', author: 'Mohiuddin Ahmad', status: 'In rotation' },
  { num: 'IV.', title: 'Muldhara \'71', author: 'Moidul Hasan', status: 'Queued' },
]

export interface Tool { k: string; v: string; why: string }

export const NOW_TOOLS: Tool[] = [
  { k: 'Editor', v: 'WebStorm', why: 'Refactors across a big Vue / Nuxt monorepo without fighting the tool.' },
  { k: 'Browser', v: 'Chrome', why: 'DevTools protocol + Lighthouse still set the baseline for perf work.' },
  { k: 'Package mgr.', v: 'pnpm', why: 'Content-addressable store and strict hoisting. Matches how I think about deps.' },
  { k: 'AI pair', v: 'Claude Code', why: 'For the boring 80%. Reviews are mine.' },
]

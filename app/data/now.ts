import type { MarginBlock } from '#shared/types/content'

export const NOW_MARGIN: MarginBlock[] = [
  { key: 'Snapshot', html: 'Dec 2026' },
  { key: 'Work', html: '<span style="color:var(--accent)">●</span> Studying, full-time<br/><em>Part-time at AccTech AI.</em>' },
  { key: 'Base', html: 'Copenhagen, Denmark<br/>(CET/CEST · UTC+1/+2)' },
  { key: 'Format', html: 'A <em>/now</em> page.<br/>Updated every few months.' },
]

export interface StatusCell { label: string; value: string; hint: string }

export const NOW_STATUS: StatusCell[] = [
  { label: 'Availability', value: 'Open to <span class="accent">student jobs, projects, internships</span> and summer roles.', hint: 'Part-time during the semester, full-time in the summer. Copenhagen or remote.' },
  { label: 'Current engagement', value: 'MSc at DTU, plus <span class="accent">part-time</span> at AccTech AI.', hint: 'MSc since September 2026. AccTech AI since August 2026.' },
  { label: 'Response time', value: 'Usually <span class="accent">within 48h</span>, CET/CEST hours.', hint: 'Email is the best way to reach me.' },
]

export interface NowItem { title: string; text: string; tag: string }

export const NOW_FOCUS: NowItem[] = [
  { title: 'First-term coursework at DTU.', text: 'Core Computer Science &amp; Engineering courses.', tag: 'Coursework' },
  { title: 'Testing Java static analyzers.', text: 'A group research project at DTU Compute. We rewrite Java methods without changing their behaviour and see whether the analyzers change their answers. <a class="ink" href="/work/#java-analyzers">Read more</a>.', tag: 'Research' },
  { title: 'Part-time engineering at AccTech AI.', text: 'Working on AccTech Payroll since <span class="accent">August 2026</span>.', tag: 'Work' },
  { title: 'Looking for a thesis topic.', text: 'Probably something between frontend systems and computer vision. Nothing is decided yet.', tag: 'Research' },
  { title: 'New in Copenhagen.', text: 'I moved here in September 2026 for the MSc, and I have just started learning Danish.', tag: 'Life' },
]

export const NOW_SIDE: NowItem[] = [
  { title: 'Learning Go.', text: 'Working through the official Tour and writing small scripts. A small command-line tool comes next.', tag: 'Learning' },
  { title: 'Website management system', text: 'for the Bangladesh Embassy in Minnesota. Maintenance only for now.', tag: 'Client' },
  { title: 'HRMS for AccTech AI.', text: 'Employee records, leave and attendance, next to the payroll platform. Maintenance only for now.', tag: 'Client' },
]

export interface Book { num: string; title: string; author: string; status: string; reading?: boolean }

export const NOW_BOOKS: Book[] = [
  { num: 'I.', title: 'Nobboi er Nagorik Burjeya Ovvutthan O Onnano Prosongo', author: 'Bodruddin Umar', status: '● Now reading', reading: true },
  { num: 'II.', title: 'Amar Dekha Rajnitir Pochish Bochor', author: 'Abul Mansur Ahmad', status: 'In rotation' },
  { num: 'III.', title: 'Parbatya Chattagram — Shantibahini, Zia Hotta, Manzur Khun', author: 'Mohiuddin Ahmad', status: 'In rotation' },
  { num: 'IV.', title: 'Muldhara \'71', author: 'Moidul Hasan', status: 'Queued' },
]

import type { MarginBlock } from '#shared/types/content'

export const EDU_MARGIN: MarginBlock[] = [
  { key: 'Primary', html: 'DTU<br/><em>Computer Science &amp; Eng.</em>' },
  { key: 'Location', html: 'Kongens Lyngby, Denmark' },
  { key: 'Status', html: '<span style="color:var(--accent)">●</span> In progress<br/>Expected Sep 2028.' },
  { key: 'See also', cls: 'see-also', html: '<a href="/about/">§ 02 About</a><br/><a href="/research/">§ 04 Research</a>' },
  { key: 'Contact', contact: true },
]

const V = (t: string) => `<span style="color:var(--fg-primary)">${t}</span>`
const SITE = (href: string, label: string) =>
  `<a href="${href}" target="_blank" rel="noopener" style="color: var(--accent); text-decoration: none; border-bottom: 1px solid var(--accent)">${label}</a>`

export interface Transcript {
  /** Inline HTML. */
  inst: string
  degree: string
  /** Enrolled / Expected|Conferred / Location, in order. */
  facts: [label: string, value: string][]
  site: { href: string; label: string }
  seal: string[]
}

export const TRANSCRIPTS: Transcript[] = [
  {
    inst: 'DTU &nbsp;—&nbsp; <em>Technical University of Denmark</em>',
    degree: 'MSc in Computer Science &amp; Engineering',
    facts: [['Enrolled', 'Sep 2026'], ['Expected', 'Sep 2028'], ['Location', 'Kongens Lyngby, Denmark']],
    site: { href: 'https://www.dtu.dk/', label: 'dtu.dk' },
    seal: ['DTU', '— · —', 'In Progress', 'MSc CSE'],
  },
  {
    inst: 'IUBAT &nbsp;—&nbsp; <em>International University of Business, Agriculture &amp; Technology</em>',
    degree: 'Bachelor of Computer Science &amp; Engineering',
    facts: [['Enrolled', '05 Apr 2018'], ['Conferred', '01 May 2022'], ['Location', 'Dhaka, Bangladesh']],
    site: { href: 'https://iubat.edu/', label: 'iubat.edu' },
    seal: ['IUBAT', '— · —', 'Graduate', 'CSE'],
  },
]

/** The degree block exactly as the static page set it, line breaks and spacing included. */
export function degreeHtml(t: Transcript): string {
  const [a, b, c] = t.facts as [[string, string], [string, string], [string, string]]
  return `
            <span class="lbl">Degree</span> &nbsp; ${t.degree} <br/>
            <span class="lbl">${a[0]}</span> &nbsp; ${V(a[1])} &nbsp; · &nbsp;
            <span class="lbl">${b[0]}</span> &nbsp; ${V(b[1])} &nbsp; · &nbsp;
            <span class="lbl">${c[0]}</span> &nbsp; ${V(c[1])}<br/>
            <span class="lbl">Website</span> &nbsp; ${SITE(t.site.href, t.site.label)}
          `
}

const OUT_OF = 'font-size: 20px; color: var(--fg-tertiary); font-family: var(--font-mono); letter-spacing: var(--tracking-mono);'

export interface EduStat { lbl: string; val: string; outOf?: string; unit: string }

export const EDU_STATS: EduStat[] = [
  { lbl: 'Final CGPA · Bachelor\'s', val: '3.86', outOf: '/ 4.00', unit: 'IUBAT &nbsp;·&nbsp; 146 credits completed' },
  { lbl: 'Higher Secondary · HSC', val: '5.00', outOf: '/ 5.00', unit: '2016 &nbsp;·&nbsp; general scholarship' },
  { lbl: 'Secondary · SSC', val: '5.00', outOf: '/ 5.00', unit: '2014 &nbsp;·&nbsp; general scholarship' },
  { lbl: 'EQF level', val: 'EQF 6', unit: 'European Qualifications Framework' },
]
export const OUT_OF_STYLE = OUT_OF

export interface Honour { medal: string; title: string; meta: string; year: string }

export const HONOURS: Honour[] = [
  { medal: '◉ Enrolled', title: 'Admitted to the <em>MSc in Computer Science &amp; Engineering</em> programme at DTU — currently in progress.', meta: 'DTU &nbsp;·&nbsp; Technical University of Denmark &nbsp;·&nbsp; Sep 2026 – Sep 2028 (expected)', year: '2026 –' },
  { medal: '● Thesis', title: '<em>Detection and classification of plant diseases in leaves through machine learning</em> &nbsp;—&nbsp; final-year undergraduate thesis, defended at IUBAT.', meta: 'IUBAT &nbsp;·&nbsp; Department of CSE &nbsp;·&nbsp; supervised project', year: '2022' },
  { medal: '◉ CGPA 3.86', title: 'Graduated with a final <em>CGPA of 3.86 / 4.00</em> across <strong>146 credits</strong> — sustained academic performance over four years.', meta: 'IUBAT &nbsp;·&nbsp; Bachelor of CSE &nbsp;·&nbsp; 2018 – 2022', year: '2018 – 22' },
  { medal: '● Scholarship', title: '<em>General scholarship</em> &nbsp;—&nbsp; awarded on HSC board result: GPA <strong>5.00 / 5.00</strong>.', meta: 'Abdul Kadir Mollah City College &nbsp;·&nbsp; Higher Secondary Certificate', year: '2016' },
  { medal: '● Scholarship', title: '<em>General scholarship</em> &nbsp;—&nbsp; awarded on SSC board result: GPA <strong>5.00 / 5.00</strong>.', meta: 'Janata Adarsha Bidyapith &nbsp;·&nbsp; Secondary School Certificate', year: '2014' },
]

export const FIELDS_OF_STUDY: string[] = [
  'Programming &nbsp;—&nbsp; C, C++, Java',
  'Data Structures &amp; Algorithms',
  'Database Systems',
  'Operating Systems',
  'Compiler Design',
  'Theory of Computation',
  'Computer Architecture',
  'Software Engineering',
  'Computer Networks',
]

export const CREDENTIALS: [code: string, value: string][] = [
  ['Credits', '146 completed'],
  ['EQF level', 'Level 6 &nbsp;·&nbsp; bachelor\'s-equivalent'],
  ['Final grade', '3.86 / 4.00'],
  ['Duration', '05 Apr 2018 – 01 May 2022'],
]

const DOT = '<span style="color: var(--fg-tertiary); margin: 0 6px;">·</span>'

export interface TimelineItem { year: string; title: string; inst: string; primary?: boolean }

export const TIMELINE: TimelineItem[] = [
  { primary: true, year: '<span class="accent">●</span> &nbsp; Sep 2026 – Sep 2028 <em style="font-style: italic; color: var(--fg-secondary)">(expected)</em>', title: 'Enrolled &nbsp;—&nbsp; <em>MSc in Computer Science &amp; Engineering</em>', inst: `DTU, Kongens Lyngby ${DOT} in progress` },
  { year: '01 May 2022', title: 'Conferred &nbsp;—&nbsp; <em>Bachelor of Computer Science &amp; Engineering</em>', inst: `IUBAT, Dhaka ${DOT} Final CGPA 3.86 / 4.00 ${DOT} 146 credits` },
  { year: '2022', title: 'Final-year thesis defended', inst: 'Topic: <em>Detection and classification of plant diseases in leaves through machine learning</em>' },
  { year: '05 Apr 2018', title: 'Enrolled &nbsp;—&nbsp; IUBAT, Bachelor of CSE', inst: `International University of Business, Agriculture &amp; Technology ${DOT} Dhaka` },
  { year: '2016 &nbsp;·&nbsp; <span class="accent">GPA 5.00 / 5.00</span>', title: 'Higher Secondary Certificate &nbsp;—&nbsp; <em>general scholarship</em>', inst: `Abdul Kadir Mollah City College ${DOT} Narayanganj, Bangladesh` },
  { year: '2014 &nbsp;·&nbsp; <span class="accent">GPA 5.00 / 5.00</span>', title: 'Secondary School Certificate &nbsp;—&nbsp; <em>general scholarship</em>', inst: 'Janata Adarsha Bidyapith' },
]

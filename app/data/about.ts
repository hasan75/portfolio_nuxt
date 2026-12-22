import type { MarginBlock } from '#shared/types/content'

export const ABOUT_MARGIN: MarginBlock[] = [
  { key: 'Subject', html: 'Hasan Ahmed <em>(b. 1999)</em>' },
  { key: 'Filed', html: 'Copenhagen, DK' },
  { key: 'Reading time', html: '≈ 3 minutes' },
  { key: 'See also', cls: 'see-also', html: '<a href="/research/">§ 04 Research</a><br/><a href="/education/">§ 07 Education</a>' },
  { key: 'Contact', contact: true },
]

export interface SurfaceRow { cat: string; prim: string; since: string; notes: string }

export const SURFACE_AREA: SurfaceRow[] = [
  { cat: 'Frontend', prim: 'Vue 3 · Nuxt 3/4 · React · Web Components · TypeScript · SCSS · Pinia', since: '2020', notes: 'Component libraries, design systems, framework-agnostic primitives.' },
  { cat: 'Packages', prim: 'TypeScript · Rollup · StencilJS · Web Components', since: '2023', notes: 'Framework-agnostic primitives; tokens as public API.' },
  { cat: 'Backend', prim: 'Node · Express · Laravel · Sequelize · Postgres · Mongo', since: '2019', notes: 'Internal APIs, dashboards, payroll and field-service domains.' },
  { cat: 'Research', prim: 'Python · TensorFlow · Keras · OpenCV · CNNs', since: '2021', notes: 'One published paper.' },
  { cat: 'Tooling', prim: 'Claude Code · Vite · pnpm · Git · CI on Vercel, Netlify', since: '2024', notes: 'Shipping fast; treating the agent as a senior pair.' },
]

export interface MapPlace { name: string; cx: number; cy: number }

export const GUIDED_PLACES: MapPlace[] = [
  { name: 'BANDARBAN', cx: 72, cy: 120 },
  { name: 'RANGAMATI', cx: 118, cy: 105 },
  { name: 'SYLHET', cx: 170, cy: 60 },
  { name: 'SUNAMGANJ', cx: 140, cy: 48 },
]

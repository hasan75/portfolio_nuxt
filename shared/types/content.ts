export interface NavLink {
  num: string
  lbl: string
  /** Route path, with trailing slash, e.g. "/about/". */
  to: string
  /** Extra path prefix that also marks this link active (Notes covers its articles). */
  section?: string
}

export interface ContactLink {
  kind: 'github' | 'linkedin' | 'email'
  href: string
  label: string
  aria: string
  external: boolean
}

export type ThemeMode = 'dark' | 'system' | 'light'

/** Page-level options read by the layout (see definePageMeta in each page). */
export interface FieldManualPageMeta {
  /** Masthead centre label, e.g. "02 — About". */
  section?: string
  /** Stagger for `.reveal` elements: first delay and step, in ms. */
  reveal?: { base: number; step: number }
  /** Masthead "Last revised" override; defaults to the build time. */
  revised?: string
}

/** One key/value block in a page's left-hand marginalia. `html` may hold inline markup and links. */
export interface MarginBlock {
  key: string
  html?: string
  /** Extra class on the value span, e.g. "see-also". */
  cls?: string
  /** Render the shared contact links instead of `html`. */
  contact?: boolean
}

export interface SpecRow {
  dt: string
  /** Inline HTML. */
  dd: string
}

export interface EntryLink {
  label: string
  /** Omit for a disabled (unavailable) link. */
  href?: string
}

export interface WorkEntry {
  /** Anchor for links straight to this entry, e.g. "/work/#java-analyzers". */
  id?: string
  num: string
  period: string
  status: { label: string; cls?: 'active' | 'private' | 'archived' }
  kind: string
  /** Inline HTML. */
  title: string
  private?: boolean
  /** Paragraphs of inline HTML. */
  prose: string[]
  /** Wrap prose in .entry-prose-group (used with a callout). */
  group?: boolean
  /** NDA callout, inline HTML after the tag. */
  callout?: string
  /** Adds aria-label="Specification" on the spec aside. */
  specLabelled?: boolean
  spec: SpecRow[]
  links?: EntryLink[]
}

export interface TotalCell { k: string; v: string; u: string }

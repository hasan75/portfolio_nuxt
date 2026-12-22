import type { ThemeMode } from '#shared/types/content'

const KEY = 'fm.theme'
const MODES: ThemeMode[] = ['dark', 'system', 'light']
let mq: MediaQueryList | null = null
let started = false

function systemTheme(): 'dark' | 'light' {
  return mq && mq.matches ? 'dark' : 'light'
}

function onSystemChange() {
  if (useState<ThemeMode>('fm-theme').value === 'system') {
    document.documentElement.dataset.theme = systemTheme()
  }
}

/** Colour mode shared by every toggle. Same storage key and modes as the static site's _theme.js. */
export function useTheme() {
  const mode = useState<ThemeMode>('fm-theme', () => 'dark')

  function apply(next: ThemeMode) {
    mode.value = next
    if (import.meta.server) return
    document.documentElement.dataset.theme = next === 'system' ? systemTheme() : next
    mq?.removeEventListener('change', onSystemChange)
    if (next === 'system') mq?.addEventListener('change', onSystemChange)
    try { localStorage.setItem(KEY, next) } catch { /* private mode */ }
  }

  /** Read the saved preference once per tab (client only). */
  function start() {
    if (started || import.meta.server) return
    started = true
    mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null
    let saved: string | null = null
    try { saved = localStorage.getItem(KEY) } catch { /* ignore */ }
    const initial = MODES.includes(saved as ThemeMode) ? (saved as ThemeMode) : 'dark'
    mode.value = initial
    document.documentElement.dataset.theme = initial === 'system' ? systemTheme() : initial
    if (initial === 'system') mq?.addEventListener('change', onSystemChange)
  }

  return { mode, modes: MODES, apply, start }
}

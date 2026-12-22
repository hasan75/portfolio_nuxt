import type { CommitLine, GhCommit, GhContributions, GhEvent, GhProfile, GhRepo, HeatCell, RepoBar } from '#shared/types/github'

const CACHE_TTL_MS = 30 * 60 * 1000
const WEEKS = 53
const COMMITS_SHOWN = 14
/** Each repo costs one request against GitHub's 60 per hour for anonymous visitors. */
const COMMIT_REPOS = 4
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

interface Snapshot { profile: GhProfile; commits: CommitLine[]; repos: GhRepo[]; contrib: GhContributions | null }

async function fetchJSON<T>(url: string): Promise<T> {
  const r = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (!r.ok) throw new Error('HTTP ' + r.status + ' · ' + url)
  return r.json() as Promise<T>
}

async function fetchContributions(user: string): Promise<GhContributions | null> {
  try {
    const r = await fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`)
    if (!r.ok) return null
    const j = await r.json()
    return j && Array.isArray(j.contributions) ? j : null
  } catch {
    return null
  }
}

/** 53 Sunday-first weeks ending this Saturday, GitHub's layout, plus the summary figures. */
export function buildHeatmap(contrib: GhContributions | null) {
  if (!contrib?.contributions) return null
  const byDate = new Map(contrib.contributions.map(c => [c.date, c.count]))
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const end = new Date(today)
  while (end.getDay() !== 6) end.setDate(end.getDate() + 1)
  const start = new Date(end)
  start.setDate(start.getDate() - (WEEKS * 7 - 1))
  while (start.getDay() !== 0) start.setDate(start.getDate() - 1)

  const key = (d: Date) => d.toISOString().slice(0, 10)
  let max = 0
  for (let i = 0; i < WEEKS * 7; i++) {
    const d = new Date(start); d.setDate(d.getDate() + i)
    max = Math.max(max, byDate.get(key(d)) || 0)
  }
  const levelFor = (n: number) => {
    if (!n) return 0
    const r = n / Math.max(1, max)
    return r < 0.25 ? 1 : r < 0.5 ? 2 : r < 0.75 ? 3 : 4
  }

  const months: string[] = []
  let lastMonth = -1
  for (let w = 0; w < WEEKS; w += 4) {
    const d = new Date(start); d.setDate(d.getDate() + w * 7)
    const m = d.getMonth()
    months.push(m !== lastMonth ? MONTHS[m]! : '')
    lastMonth = m
  }

  const cells: HeatCell[] = []
  let total = 0, streak = 0, cur = 0
  let busy: { date: string | null; count: number } = { date: null, count: 0 }
  for (let w = 0; w < WEEKS; w++) {
    for (let d = 0; d < 7; d++) {
      const dt = new Date(start); dt.setDate(dt.getDate() + w * 7 + d)
      const k = key(dt)
      const n = byDate.get(k) || 0
      if (dt > today) { cells.push({ level: 0, future: true }); continue }
      total += n
      if (n > 0) { cur++; streak = Math.max(streak, cur) } else cur = 0
      if (n > busy.count) busy = { date: k, count: n }
      cells.push({ level: levelFor(n), future: false, date: k, day: DAYS[dt.getDay()], commits: n })
    }
  }
  return { cells, months, total, streak, busy }
}

/**
 * The user's latest commits in the repos they pushed to most recently. GitHub's push events
 * no longer carry commit messages, so each repo's own commit list is read instead.
 */
async function fetchCommits(user: string, events: GhEvent[], repos: GhRepo[]): Promise<CommitLine[]> {
  const pushed = events.filter(e => e.type === 'PushEvent').map(e => e.repo.name)
  const own = repos.filter(r => !r.fork && !r.archived).map(r => `${user}/${r.name}`)
  const names = [...new Set([...pushed, ...own])].slice(0, COMMIT_REPOS)
  const lists = await Promise.all(names.map(async (repo) => {
    try {
      const list = await fetchJSON<GhCommit[]>(`https://api.github.com/repos/${repo}/commits?author=${user}&per_page=${COMMITS_SHOWN}`)
      return list.map(c => ({ repo, c }))
    } catch {
      return []
    }
  }))
  return lists.flat()
    .sort((a, b) => +new Date(b.c.commit.author.date) - +new Date(a.c.commit.author.date))
    .slice(0, COMMITS_SHOWN)
    .map(({ repo, c }) => ({
      sha: c.sha.slice(0, 7),
      msg: c.commit.message.split('\n')[0] ?? '',
      repo,
      ts: new Date(c.commit.author.date).toISOString().slice(0, 16).replace('T', ' · '),
      url: `https://github.com/${repo}/commit/${c.sha}`,
      repoUrl: `https://github.com/${repo}`,
    }))
}

function toRepoBars(repos: GhRepo[]): RepoBar[] {
  const active = repos
    .filter(r => !r.fork && !r.archived)
    .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
    .slice(0, 10)
  const maxSize = Math.max(...active.map(r => r.size || 1))
  return active.map((r, i) => ({
    name: r.name,
    url: r.html_url,
    pct: Math.max(4, Math.round(((r.size || 1) / maxSize) * 100)),
    stars: r.stargazers_count || 0,
    top: i === 0,
  }))
}

/**
 * Public GitHub activity for `user`, fetched in the browser and cached in
 * localStorage for 30 minutes.
 */
export function useGithubActivity(user: string) {
  const cacheKey = 'fm.commits.v2.' + user
  const status = ref<'loading' | 'ready' | 'error'>('loading')
  const error = ref('')
  const profile = ref<GhProfile | null>(null)
  const commits = ref<CommitLine[]>([])
  const repos = ref<RepoBar[]>([])
  const heatmap = shallowRef<ReturnType<typeof buildHeatmap>>(null)

  function apply(s: Snapshot) {
    profile.value = s.profile
    commits.value = s.commits
    repos.value = toRepoBars(s.repos)
    heatmap.value = buildHeatmap(s.contrib)
    status.value = 'ready'
  }

  onMounted(async () => {
    try {
      const raw = localStorage.getItem(cacheKey)
      if (raw) {
        const obj = JSON.parse(raw)
        if (Date.now() - obj.t <= CACHE_TTL_MS) { apply(obj.d); return }
      }
    } catch { /* ignore a bad cache */ }

    try {
      const [p, events, rs, contrib] = await Promise.all([
        fetchJSON<GhProfile>(`https://api.github.com/users/${user}`),
        fetchJSON<GhEvent[]>(`https://api.github.com/users/${user}/events/public?per_page=100`),
        fetchJSON<GhRepo[]>(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`),
        fetchContributions(user),
      ])
      const snap = { profile: p, commits: await fetchCommits(user, events, rs), repos: rs, contrib }
      apply(snap)
      try { localStorage.setItem(cacheKey, JSON.stringify({ t: Date.now(), d: snap })) } catch { /* full */ }
    } catch (err) {
      console.error(err)
      error.value = (err as Error).message
      status.value = 'error'
    }
  })

  return { status, error, profile, commits, repos, heatmap }
}

/** The subset of GitHub API fields the Commits page reads. */
export interface GhProfile {
  login: string
  name: string | null
  bio: string | null
  public_repos: number
  followers: number
  avatar_url?: string
}

export interface GhEvent {
  type: string
  created_at: string
  repo: { name: string }
}

export interface GhCommit {
  sha: string
  commit: { message: string; author: { date: string } }
}

export interface GhRepo {
  name: string
  html_url: string
  fork: boolean
  archived: boolean
  pushed_at: string
  size?: number
  stargazers_count?: number
}

export interface GhContributions {
  contributions: { date: string; count: number }[]
}

export interface HeatCell {
  level: number
  /** Future days are laid out but hidden. */
  future: boolean
  date?: string
  day?: string
  commits?: number
}

export interface CommitLine { sha: string; msg: string; repo: string; ts: string; url: string; repoUrl: string }

export interface RepoBar { name: string; url: string; pct: number; stars: number; top: boolean }

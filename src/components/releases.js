// The latest GitHub release of a project, read when the page loads, so the
// version on the page follows new releases without a code change.
//
// useRelease(githubUrl) returns a computed ref: { tag, url } for the newest
// release, or null while it loads, when the repo has no release, or when
// GitHub cannot be reached. Drafts and tags that do not start with a version
// number (such as "sources-…" assets) are skipped; pre-releases count.
//
// The GitHub API allows 60 requests an hour per visitor without a token, so
// the answers are kept in localStorage: a release for 6 hours, but "no
// release" only for 10 minutes, so a repo's first release shows up soon after
// it is published instead of hiding for hours.

import { computed, reactive } from 'vue'

// v2: the first key kept "no release" for 6 hours; a new key drops those answers.
const CACHE_KEY = 'petidev:releases:v2'
const MAX_AGE_MS = 6 * 60 * 60 * 1000
const MISSING_MAX_AGE_MS = 10 * 60 * 1000
const VERSION_TAG = /^v?\d/

const releases = reactive({})
const requested = new Set()

function readCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY)) ?? {}
  } catch {
    return {}
  }
}

function writeCache(repo, release) {
  try {
    const cache = readCache()
    cache[repo] = { release, at: Date.now() }
    localStorage.setItem(CACHE_KEY, JSON.stringify(cache))
  } catch {
    // storage is full or blocked: the page still works, it just asks again next time
  }
}

async function load(repo) {
  const cached = readCache()[repo]
  if (cached) releases[repo] = cached.release
  const maxAge = cached?.release ? MAX_AGE_MS : MISSING_MAX_AGE_MS
  if (cached && Date.now() - cached.at < maxAge) return

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=20`, {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!response.ok) return
    const list = await response.json()
    const latest = list.find((r) => !r.draft && VERSION_TAG.test(r.tag_name))
    const release = latest ? { tag: latest.tag_name, url: latest.html_url } : null
    releases[repo] = release
    writeCache(repo, release)
  } catch {
    // offline or blocked: keep the cached tag, if any
  }
}

export function useRelease(githubUrl) {
  const repo = new URL(githubUrl).pathname.replace(/^\/|\/$/g, '')
  if (!requested.has(repo)) {
    requested.add(repo)
    load(repo)
  }
  return computed(() => releases[repo] ?? null)
}

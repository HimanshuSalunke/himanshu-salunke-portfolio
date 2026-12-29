/**
 * GitHub numbers for the social cards. Shared by the Vercel function and the
 * local dev server, so both behave the same.
 */
const USER_URL = 'https://api.github.com/users/HimanshuSalunke'
const REQUEST_TIMEOUT_MS = 5000
const CACHE_SECONDS = 3600

/** The CDN answers for an hour, then refreshes in the background. */
export const STATS_CACHE_CONTROL = `public, max-age=0, s-maxage=${CACHE_SECONDS}, stale-while-revalidate=86400`

let cached = null

async function requestGitHub(url) {
  const token = process.env.GITHUB_TOKEN
  const response = await fetch(url, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'portfolio-website',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })
  if (!response.ok) {
    throw new Error(`GitHub returned ${response.status} for ${url}`)
  }
  return response.json()
}

async function fetchGitHubStats() {
  const [user, repos] = await Promise.all([
    requestGitHub(USER_URL),
    requestGitHub(`${USER_URL}/repos?per_page=100`),
  ])

  return {
    repositories: user.public_repos,
    stars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
    followers: user.followers,
  }
}

/** Requests GitHub at most once per hour. Failures are never cached. */
export function getGitHubStats() {
  if (!cached || Date.now() >= cached.expiresAt) {
    const entry = {
      stats: fetchGitHubStats(),
      expiresAt: Date.now() + CACHE_SECONDS * 1000,
    }
    entry.stats.catch(() => {
      if (cached === entry) cached = null
    })
    cached = entry
  }
  return cached.stats
}

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const json = (body: unknown, status = 200) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }))

const respondWithStats = (url: string) =>
  url.includes('/repos')
    ? json([{ stargazers_count: 2 }, { stargazers_count: 3 }])
    : json({ public_repos: 35, followers: 7 })

const expected = { repositories: 35, stars: 5, followers: 7 }

describe('getGitHubStats', () => {
  const fetchMock = vi.fn()
  let getGitHubStats: () => Promise<typeof expected>

  beforeEach(async () => {
    vi.resetModules()
    vi.useFakeTimers()
    vi.stubGlobal('fetch', fetchMock)
    vi.stubEnv('GITHUB_TOKEN', '')
    fetchMock.mockReset().mockImplementation(respondWithStats)
    ;({ getGitHubStats } = await import('../githubStats.js'))
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it('adds up stars and calls GitHub once for many simultaneous visits', async () => {
    const results = await Promise.all(Array.from({ length: 20 }, getGitHubStats))

    expect(results).toEqual(Array(20).fill(expected))
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('refreshes after an hour', async () => {
    await getGitHubStats()
    vi.advanceTimersByTime(60 * 60 * 1000)
    await getGitHubStats()

    expect(fetchMock).toHaveBeenCalledTimes(4)
  })

  it('reports a failure and tries again on the next call', async () => {
    fetchMock.mockImplementation(() => json({ message: 'rate limit' }, 403))
    await expect(getGitHubStats()).rejects.toThrow('GitHub returned 403')

    fetchMock.mockImplementation(respondWithStats)
    await expect(getGitHubStats()).resolves.toEqual(expected)
  })

  it('sends the token only when one is set', async () => {
    await getGitHubStats()
    expect(fetchMock.mock.calls[0][1].headers).not.toHaveProperty('Authorization')

    vi.advanceTimersByTime(60 * 60 * 1000)
    vi.stubEnv('GITHUB_TOKEN', 'secret')
    await getGitHubStats()
    expect(fetchMock.mock.lastCall?.[1].headers.Authorization).toBe('Bearer secret')
  })
})

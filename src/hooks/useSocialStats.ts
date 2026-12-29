import { useEffect, useState } from 'react'
import social from '../data/site/social.json'

interface GitHubStats {
  repositories: number
  stars: number
  followers: number
}

const fetchGitHubStats = async (signal: AbortSignal): Promise<GitHubStats> => {
  const response = await fetch('/api/social-stats/github', { signal })
  if (!response.ok) throw new Error(`Social stats returned ${response.status}`)
  return response.json()
}

/**
 * `github` is null until the live numbers arrive.
 * LinkedIn has no public API for follower counts: update them in social.json.
 */
export const useSocialStats = () => {
  const [github, setGitHub] = useState<GitHubStats | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    fetchGitHubStats(controller.signal)
      .then(setGitHub)
      .catch(error => {
        if (!controller.signal.aborted) {
          console.error('Failed to load GitHub stats:', error)
        }
      })

    return () => controller.abort()
  }, [])

  return { github, linkedin: social.linkedin }
}

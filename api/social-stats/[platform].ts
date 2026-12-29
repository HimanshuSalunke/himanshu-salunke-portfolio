import type { VercelRequest, VercelResponse } from '@vercel/node'
import {
  getGitHubStats,
  STATS_CACHE_CONTROL,
} from '../../src/lib/social/githubStats.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' })
  }
  if (req.query.platform !== 'github') {
    return res.status(404).json({ error: 'Unsupported platform' })
  }

  try {
    const stats = await getGitHubStats()
    res.setHeader('Cache-Control', STATS_CACHE_CONTROL)
    return res.status(200).json(stats)
  } catch (error) {
    console.error('Social stats error:', error)
    // Never cache a failure, so the next visit tries again
    res.setHeader('Cache-Control', 'no-store')
    return res.status(502).json({ error: 'GitHub is unavailable' })
  }
}

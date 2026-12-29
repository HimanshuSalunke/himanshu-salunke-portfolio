import { renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useSocialStats } from '../useSocialStats'

describe('useSocialStats', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it('loads the live GitHub numbers', async () => {
    const stats = { repositories: 35, stars: 5, followers: 7 }
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(JSON.stringify(stats))))

    const { result } = renderHook(useSocialStats)

    expect(result.current.github).toBeNull()
    await waitFor(() => expect(result.current.github).toEqual(stats))
  })

  it('never invents numbers when the request fails', async () => {
    const logged = vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response(null, { status: 502 })))

    const { result } = renderHook(useSocialStats)

    await waitFor(() => expect(logged).toHaveBeenCalled())
    expect(result.current.github).toBeNull()
  })
})

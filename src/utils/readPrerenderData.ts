import { type PrerenderData } from '../context/PrerenderDataContext'

/** Reads the JSON embedded by scripts/prerender.mjs. Absent in dev, where pages are not prerendered. */
export function readPrerenderData(): PrerenderData {
  const element = document.getElementById('prerender-data')
  return element ? JSON.parse(element.textContent) : {}
}

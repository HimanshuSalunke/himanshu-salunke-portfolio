import { createContext } from 'react'
import { type Project } from '../utils/clientMdx'

/**
 * Page data known at build time. The prerender script renders with it and embeds
 * the same JSON in the page, so the live app does not have to refetch it.
 */
export interface PrerenderData {
  projects?: Project[]
  project?: Project
  relatedProjects?: Project[]
}

export const PrerenderDataContext = createContext<PrerenderData>({})

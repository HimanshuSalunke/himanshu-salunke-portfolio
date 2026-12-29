import { useSocialStats } from './useSocialStats'

/** Headline numbers used by the stats sections. */
export const useUnifiedStats = () => {
  const { github } = useSocialStats()

  return {
    projectsCompleted: __PROJECT_COUNT__,
    technologiesMastered: 45,
    totalArticles: __ARTICLE_COUNT__,
    githubStars: github?.stars,
    isLoading: github === null,
  }
}

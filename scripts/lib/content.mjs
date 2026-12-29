import { readdirSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import matter from 'gray-matter'

export const ROOT = resolve(fileURLToPath(import.meta.url), '../../..')
export const SITE_URL = 'https://himanshu-salunke.vercel.app'

/** Fixed pages from src/app/App.tsx. Project pages are added from the MDX files. */
export const PAGES = ['/', '/about', '/work', '/articles', '/services', '/developer', '/contact']

const readJson = (path) => JSON.parse(readFileSync(join(ROOT, path), 'utf8'))

export const loadLiveContent = () => readJson('src/data/site/live-content.json')
export const loadCurrentFocus = () => readJson('src/data/currentFocus.json')
export const loadArticles = () => readJson('src/data/articles.json')
export const loadSocial = () => readJson('src/data/site/social.json')

const byNewest = (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()

/** Visible projects, newest first, in the same shape as /api/projects. */
export function loadProjects() {
  const dir = join(ROOT, 'src/data/projects')
  const projects = readdirSync(dir)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => readFileSync(join(dir, file), 'utf8'))
    // Hidden projects are wrapped in HTML comments or marked as commented out
    .filter((raw) => !raw.trim().startsWith('<!--') && !/COMMENTED OUT( PROJECT| -)/.test(raw))
    .map((raw) => {
      const { data, content } = matter(raw)
      return {
        ...data,
        slug: data.id,
        content,
        readingTime: Math.ceil(content.split(' ').length / 200),
      }
    })
    .filter((project) => project.id && project.title)
    .sort(byNewest)

  // Same JSON round trip the API does, so dates and empty values match
  return JSON.parse(JSON.stringify(projects))
}

/** Same ranking as /api/projects/[slug]/related: shared tech first, then newest. */
export function relatedProjects(project, projects, limit = 3) {
  const shared = (other) =>
    (other.techStack ?? []).filter((tech) => project.techStack?.includes(tech)).length

  return projects
    .filter((other) => other.slug !== project.slug)
    .sort((a, b) => shared(b) - shared(a) || byNewest(a, b))
    .slice(0, limit)
}

/** Totals for the client bundle, so adding or hiding content updates the site by itself. */
export const contentCounts = () => ({
  __PROJECT_COUNT__: loadProjects().length,
  __ARTICLE_COUNT__: loadArticles().length,
})

import { PAGES, SITE_URL } from './content.mjs'

const newest = (items) => items.map((item) => item.date).sort().at(-1)

/** Every page of the site. lastmod is only set where the content has a real date. */
export function buildSitemap({ projects, articles }) {
  const lastmod = { '/work': newest(projects), '/articles': newest(articles) }
  const entries = [
    ...PAGES.map((path) => ({
      path,
      lastmod: lastmod[path],
      priority: path === '/' ? '1.0' : '0.8',
    })),
    ...projects.map((project) => ({
      path: `/work/${project.slug}`,
      lastmod: project.date,
      priority: '0.7',
    })),
  ]

  const urls = entries.map(
    ({ path, lastmod, priority }) => `  <url>
    <loc>${SITE_URL}${path}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
    <priority>${priority}</priority>
  </url>`
  )

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
}

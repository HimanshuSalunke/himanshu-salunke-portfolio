// Refreshes public/sitemap.xml, used by the dev server.
// Production builds write their own copy through scripts/prerender.mjs.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { ROOT, loadArticles, loadProjects } from './lib/content.mjs'
import { buildSitemap } from './lib/sitemap.mjs'

const sitemap = buildSitemap({ projects: loadProjects(), articles: loadArticles() })
writeFileSync(join(ROOT, 'public/sitemap.xml'), sitemap)
console.log(`Sitemap written with ${sitemap.match(/<url>/g).length} URLs`)

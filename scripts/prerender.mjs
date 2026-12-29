/**
 * Runs after `vite build`. Turns every route into a static HTML file with its
 * real text, so AI tools, search engines and link previews can read the site
 * without running JavaScript. Also writes sitemap.xml, llms.txt, llms-full.txt
 * and 404.html.
 *
 * Visitors with JavaScript never see the static copy: it stays hidden and the
 * live app replaces it as soon as it mounts.
 */
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { Writable } from 'node:stream'
import { pathToFileURL } from 'node:url'

process.env.NODE_ENV = 'production'

const { renderToPipeableStream } = await import('react-dom/server')
const { build } = await import('vite')
const { PAGES, ROOT, loadArticles, loadCurrentFocus, loadLiveContent, loadProjects, loadSocial, relatedProjects } =
  await import('./lib/content.mjs')
const { buildSitemap } = await import('./lib/sitemap.mjs')
const { buildLlmsFull, buildLlmsIndex } = await import('./lib/llms.mjs')

const DIST = join(ROOT, 'dist')
// Inside node_modules so the bundle can resolve its external packages
const SERVER_OUT = join(ROOT, 'node_modules/.cache/prerender')

const STATIC_HEAD = `
    <link rel="alternate" type="text/plain" href="/llms-full.txt" title="Full portfolio as plain text" />
    <style>html.js [data-prerendered] { display: none }</style>
    <script>document.documentElement.classList.add('js')</script>
  `

function renderHtml(element) {
  return new Promise((resolve, reject) => {
    const chunks = []
    const sink = new Writable({
      write(chunk, _encoding, done) {
        chunks.push(chunk)
        done()
      },
      final(done) {
        resolve(Buffer.concat(chunks).toString('utf8'))
        done()
      },
    })

    const { pipe } = renderToPipeableStream(element, {
      // Keep large sections inline instead of streaming them in through scripts
      progressiveChunkSize: Number.POSITIVE_INFINITY,
      onAllReady: () => pipe(sink),
      onError: reject,
    })
  })
}

/** Animations start at opacity 0. The static copy never animates, so show it as is. */
function removeAnimationStart(html) {
  return html.replace(/ style="([^"]*)"/g, (attribute, css) => {
    const rules = css.split(';').filter(Boolean)
    if (!rules.includes('opacity:0')) return attribute

    const kept = rules.filter((rule) => !/^(opacity|transform|height):/.test(rule))
    return kept.length ? ` style="${kept.join(';')}"` : ''
  })
}

/** Swaps the template's generic head tags for the ones this page sets itself. */
function applyHead(template, helmet) {
  const pageTags = ['title', 'meta', 'link', 'script']
    .map((type) => helmet[type].toString())
    .join('\n')
    // ThemeContext manages theme-color through the template's own tag
    .replace(/<meta[^>]*name="theme-color"[^>]*>/g, '')

  const keys = new Set([...pageTags.matchAll(/<meta[^>]*?((?:name|property)="[^"]+")/g)].map((m) => m[1]))
  const head = template
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta\s[^>]*>/g, (tag) => ([...keys].some((key) => tag.includes(key)) ? '' : tag))

  return head.replace('</head>', () => `${pageTags}${STATIC_HEAD}</head>`)
}

async function renderPage(template, createPage, url, data = {}) {
  const context = {}
  const body = removeAnimationStart(await renderHtml(createPage(url, data, context)))
  // Fail the build rather than publish an empty page
  if (!body.includes('<h1')) throw new Error(`${url} rendered without a heading`)
  const json = JSON.stringify(data).replace(/</g, '\\u003c')

  const root = `<div id="root"><div data-prerendered>${body}<p><a href="/llms-full.txt">Full portfolio as plain text</a></p></div></div>
  <script type="application/json" id="prerender-data">${json}</script>`

  const page = applyHead(template, context.helmet)
  if (!page.includes('<div id="root"></div>')) throw new Error('dist/index.html has no empty #root')
  return page.replace('<div id="root"></div>', () => root)
}

function write(path, content) {
  const file = join(DIST, path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}

const live = loadLiveContent()
const currentFocus = loadCurrentFocus()
const articles = loadArticles()
const projects = loadProjects()
// Lists only need card details, so the long case studies stay out of the page JSON
const cards = (list) => list.map((project) => ({ ...project, content: '' }))

await build({
  root: ROOT,
  logLevel: 'warn',
  build: { ssr: 'src/entry-prerender.tsx', outDir: SERVER_OUT, emptyOutDir: true },
})
const { createPage } = await import(pathToFileURL(join(SERVER_OUT, 'entry-prerender.js')).href)
const template = readFileSync(join(DIST, 'index.html'), 'utf8')

const routes = [
  ...PAGES.map((url) => ({ url, data: url === '/work' ? { projects: cards(projects) } : {} })),
  ...projects.map((project) => ({
    url: `/work/${project.slug}`,
    data: { project, relatedProjects: cards(relatedProjects(project, projects)) },
  })),
]

for (const { url, data } of routes) {
  write(join(url, 'index.html'), await renderPage(template, createPage, url, data))
}
write('404.html', await renderPage(template, createPage, '/404'))

write('sitemap.xml', buildSitemap({ projects, articles }))
write('llms.txt', buildLlmsIndex({ live, projects, articles }))
write('llms-full.txt', buildLlmsFull({ live, currentFocus, social: loadSocial(), projects, articles }))

rmSync(SERVER_OUT, { recursive: true, force: true })
console.log(`Prerendered ${routes.length} pages, 404.html, sitemap.xml, llms.txt and llms-full.txt`)
// Imported packages can keep timers alive; everything is already on disk
process.exit(0)

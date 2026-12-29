import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import { AppRoutes } from './app/App'
import { ThemeProvider } from './context/ThemeContext'
import { PrerenderDataContext, type PrerenderData } from './context/PrerenderDataContext'

/** Same tree as <App />, with a static router. Used only by scripts/prerender.mjs. */
export function createPage(url: string, data: PrerenderData, helmetContext: object) {
  return (
    <HelmetProvider context={helmetContext}>
      <PrerenderDataContext.Provider value={data}>
        <ThemeProvider>
          <StaticRouter location={url} future={{ v7_relativeSplatPath: true }}>
            <AppRoutes />
          </StaticRouter>
        </ThemeProvider>
      </PrerenderDataContext.Provider>
    </HelmetProvider>
  )
}

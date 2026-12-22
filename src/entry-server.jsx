// Server entry used only at build time by scripts/prerender.mjs to turn each route into static HTML.
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import { specialtyServices } from './data/services'
import { allBrands } from './data/brands'
import { posts } from './data/blog'

// Every URL the site serves. The sitemap is generated from this list too.
export const routes = [
  '/',
  '/services',
  ...specialtyServices.map(s => `/services/${s.slug}`),
  '/brands',
  ...allBrands.map(b => `/brands/${b.slug}`),
  '/about',
  '/service-areas',
  '/faq',
  '/know-your-truck',
  ...posts.map(p => `/know-your-truck/${p.slug}`),
  '/contact',
]

export function render(url) {
  const helmetContext = {}
  const html = renderToString(
    <StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </StrictMode>,
  )
  const { helmet } = helmetContext
  const head = [helmet.title, helmet.meta, helmet.link, helmet.script].map(t => t.toString()).join('\n    ')
  return { html, head }
}

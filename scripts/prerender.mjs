// Turns every route into its own static HTML file after `vite build`, so search engines and
// AI crawlers get each page's real content, title, description and canonical without running JS.
// Also writes dist/404.html (served by Netlify with a 404 status) and dist/sitemap.xml.
import { execFileSync } from 'node:child_process'
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ssrDir = join(root, 'dist-ssr')
const SITE_URL = 'https://immortalauto.com'

const { render, routes } = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href)
const template = readFileSync(join(dist, 'index.html'), 'utf8')

if (!template.includes('<div id="root"></div>') || !template.includes('</head>')) {
  throw new Error('prerender: index.html is missing <div id="root"></div> or </head>')
}

const page = url => {
  const { html, head } = render(url)
  return template
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`)
}

for (const url of routes) {
  // /services is written as services.html (not services/index.html) so Netlify serves it at
  // /services with no redirect to /services/, matching the canonical URLs and sitemap.
  const file = url === '/' ? join(dist, 'index.html') : join(dist, `${url.slice(1)}.html`)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, page(url))
}
writeFileSync(join(dist, '404.html'), page('/404'))

// Sitemap: lastmod = last git commit touching the files that make up the page (omitted if git
// history isn't available, rather than guessing).
const sourcesFor = url => {
  if (url === '/') return ['src/pages/Home.jsx']
  if (url.startsWith('/services/')) return ['src/pages/ServiceDetail.jsx', 'src/data/services.js']
  if (url.startsWith('/brands/')) return ['src/pages/BrandDetail.jsx', 'src/data/brands.js']
  if (url.startsWith('/know-your-truck/')) return ['src/pages/BlogPost.jsx', 'src/data/blog.js']
  const pageFile = {
    '/services': 'Services', '/brands': 'Brands', '/about': 'About', '/service-areas': 'ServiceAreas',
    '/faq': 'FAQ', '/know-your-truck': 'Blog', '/contact': 'Contact',
  }[url]
  return [`src/pages/${pageFile}.jsx`]
}
const lastmod = url => {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', ...sourcesFor(url)], { cwd: root, encoding: 'utf8' }).trim()
  } catch {
    return ''
  }
}
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...routes.map(url => {
    const date = lastmod(url)
    return `  <url><loc>${SITE_URL}${url === '/' ? '/' : url}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}</url>`
  }),
  '</urlset>',
  '',
].join('\n')
writeFileSync(join(dist, 'sitemap.xml'), sitemap)

rmSync(ssrDir, { recursive: true, force: true })
console.log(`prerender: ${routes.length} pages + 404.html + sitemap.xml`)

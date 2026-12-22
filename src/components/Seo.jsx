import { Helmet } from 'react-helmet-async'

export const SITE_URL = 'https://immortalauto.com'
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg` // 1200×630 JPG: previews on every platform

// Per-page <head> tags. Pre-rendering (scripts/prerender.mjs) writes these into each page's HTML,
// so crawlers that don't run JavaScript still get the right title, description and canonical.
export default function Seo({ title, description, path, image = DEFAULT_IMAGE, noindex = false }) {
  const url = path ? `${SITE_URL}${path}` : null

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex" />}
      {url && <link rel="canonical" href={url} />}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:image" content={image} />
      {image === DEFAULT_IMAGE && <meta property="og:image:width" content="1200" />}
      {image === DEFAULT_IMAGE && <meta property="og:image:height" content="630" />}
      <meta property="og:site_name" content="Immortal Automotive Performance Inc." />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  )
}

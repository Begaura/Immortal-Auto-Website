import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { SITE_URL } from './Seo'

// Visible breadcrumb trail (styled like the old "← All Services" back link). Pair it with
// breadcrumbSchema() so the structured data matches what visitors see.
export default function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-1 text-sm font-semibold uppercase tracking-wide">
        {items.map(({ name, path }, i) => {
          const last = i === items.length - 1
          return (
            <li key={path} className="flex items-center gap-1">
              {last ? (
                <span className="text-white/70" aria-current="page">{name}</span>
              ) : (
                <>
                  <Link to={path} className="text-white/50 hover:text-brand-orange transition-colors">{name}</Link>
                  <ChevronRight size={14} className="text-white/30" aria-hidden="true" />
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map(({ name, path }, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  }
}

import { useLang } from '../hooks/useLang'
import { links, site } from '../data/content'
import { pageHref } from '../lib/pages'

export function SiteHeader({ page }) {
  const { lang } = useLang()
  const c = site[lang]
  const items = [
    { id: 'home', label: c.nav.home },
    { id: 'swe', label: c.nav.swe },
    { id: 'ai-ml', label: c.nav.aiml },
  ]

  return (
    <header className="site-header">
      <div className="site-brand">
        <a className="site-name" href={pageHref('home')}>
          {c.name}
        </a>
        <span className="site-tagline">{c.tagline}</span>
      </div>
      <nav className="site-nav" aria-label="Primary">
        {items.map((item) => (
          <a
            key={item.id}
            href={pageHref(item.id)}
            className="nav-link"
            aria-current={page === item.id ? 'page' : undefined}
          >
            {item.label}
          </a>
        ))}
        <a className="nav-link" href={links.resume[lang]} target="_blank" rel="noopener noreferrer">
          {c.nav.resume}
        </a>
      </nav>
    </header>
  )
}

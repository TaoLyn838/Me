// Each page is a real static entry (index.html, about/, swe/ and ai-ml/index.html),
// so /swe/ and /ai-ml/ can be shared directly. Build URLs from BASE_URL: the
// site is served from /Me/, and a leading-slash path would 404 there.
const base = import.meta.env.BASE_URL

export const PAGES = ['home', 'about', 'swe', 'ai-ml']

export function pageHref(page) {
  if (page === 'about') return `${base}about/`
  if (page === 'swe') return `${base}swe/`
  if (page === 'ai-ml') return `${base}ai-ml/`
  return base
}

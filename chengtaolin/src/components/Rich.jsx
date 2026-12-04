import { pageHref } from '../lib/pages'

// Renders a rich paragraph from content.js: plain strings, or objects with
// `text` plus any of: `href` (external link), `page` (link to another page of
// the site), `strong` (bold) and `em` (italic); or `{ br: true }` for a line break.
export function Rich({ parts }) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return <span key={i}>{part}</span>
    if (part.br) return <br key={i} />

    let node = part.text
    if (part.em) node = <em>{node}</em>
    if (part.strong) node = <strong>{node}</strong>

    if (part.page) {
      return (
        <a key={i} className="text-link" href={pageHref(part.page)}>
          {node}
        </a>
      )
    }
    if (part.href) {
      return (
        <a key={i} className="text-link" href={part.href} target="_blank" rel="noopener noreferrer">
          {node}
        </a>
      )
    }
    return <span key={i}>{node}</span>
  })
}

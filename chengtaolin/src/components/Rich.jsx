import { pageHref } from '../lib/pages'

// Renders a rich paragraph from content.js: strings, { text, href } external
// links and { text, page } links to another page of the site.
export function Rich({ parts }) {
  return parts.map((part, i) => {
    if (typeof part === 'string') return <span key={i}>{part}</span>
    if (part.page) {
      return (
        <a key={i} className="text-link" href={pageHref(part.page)}>
          {part.text}
        </a>
      )
    }
    return (
      <a key={i} className="text-link" href={part.href} target="_blank" rel="noopener noreferrer">
        {part.text}
      </a>
    )
  })
}

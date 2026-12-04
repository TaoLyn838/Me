import { useLang } from '../hooks/useLang'
import { site } from '../data/content'
import { Rich } from '../components/Rich'

// /about: same centered 740px column as the role pages; one rule between sections.
export function AboutPage() {
  const { lang } = useLang()
  const about = site[lang].about

  return (
    <main className="role-main about-main">
      <h1 className="page-title">{about.title}</h1>
      {about.sections.map((section, i) => (
        <section key={section.heading} className={section.compact ? 'about-section compact' : 'about-section'}>
          {i > 0 && <hr className="rule" />}
          <h2 className="eyebrow">{section.heading}</h2>
          {section.paragraphs.map((parts, j) => (
            <p key={j}>
              <Rich parts={parts} />
            </p>
          ))}
        </section>
      ))}
    </main>
  )
}

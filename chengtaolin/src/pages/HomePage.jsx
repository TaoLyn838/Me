import { useLang } from '../hooks/useLang'
import { links, profileImg, site } from '../data/content'
import { Rich } from '../components/Rich'

export function HomePage() {
  const { lang } = useLang()
  const c = site[lang]

  return (
    <main className="home-main">
      <div className="home-aside">
        <img className="portrait" src={profileImg} alt={c.portraitAlt} width="800" height="1000" />
        <p className="aside-meta">
          {c.location}
          <br />
          <a className="text-link" href={`mailto:${links.email}`}>
            {c.email}
          </a>
          {' · '}
          <a className="text-link" href={links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          {' · '}
          <a className="text-link" href={links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </p>
      </div>

      <article className="home-bio">
        {c.home.intro.map((parts, i) => (
          <p key={i}>
            <Rich parts={parts} />
          </p>
        ))}
        {c.home.sections.map((section) => (
          <section key={section.heading} className="bio-section">
            <h2 className="eyebrow">{section.heading}</h2>
            {section.paragraphs.map((parts, i) => (
              <p key={i}>
                <Rich parts={parts} />
              </p>
            ))}
          </section>
        ))}
      </article>
    </main>
  )
}

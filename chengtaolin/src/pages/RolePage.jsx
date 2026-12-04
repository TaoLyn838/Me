import { useLang } from '../hooks/useLang'
import { links, projects, rolePages, site, t } from '../data/content'

// Lark brief links were switched off on 2026-09-28; don't surface them here.
function projectHref(project) {
  if (!project?.link || project.link.includes('larksuite.com')) return null
  return project.link
}

function findProject(title) {
  const project = projects.find((p) => p.title === title)
  if (!project && import.meta.env.DEV) console.warn(`rolePages: no project titled "${title}"`)
  return project
}

// `title` looks the project up; `label` (optional) is what the page shows.
function ProjectTitle({ title, label, className }) {
  const href = projectHref(findProject(title))
  const text = label ?? title
  if (!href) return <span className={className}>{text}</span>
  return (
    <a className={`text-link ${className ?? ''}`} href={href} target="_blank" rel="noopener noreferrer">
      {text}
    </a>
  )
}

export function RolePage({ page }) {
  const { lang } = useLang()
  const c = site[lang]
  const data = rolePages[page]

  return (
    <main className="role-main">
      <h1 className="page-title">{t(data.title, lang)}</h1>
      <p className="page-intro">
        {t(data.intro, lang)}{' '}
        <a className="text-link" href={links.resume[lang]} target="_blank" rel="noopener noreferrer">
          {c.resumePdf}
        </a>
        {' · '}
        <a className="text-link" href={`mailto:${links.email}`}>
          {c.emailMe}
        </a>
      </p>

      <dl className="stack-grid">
        {data.stack.map((group) => (
          <div key={t(group.label, 'en')}>
            <dt>{t(group.label, lang)}</dt>
            <dd>{t(group.items, lang)}</dd>
          </div>
        ))}
      </dl>

      <hr className="rule" />
      <h2 className="eyebrow">{c.projectsLabel}</h2>

      <div className="project-list">
        {data.items.map((item) => {
          const project = findProject(item.title)
          return (
            <section key={item.title} className="project">
              <div className="project-head">
                <h3>
                  <ProjectTitle title={item.title} label={item.displayTitle} />
                </h3>
                <span className="project-meta">{t(item.meta, lang)}</span>
              </div>
              <p className="project-desc">{t(item.desc, lang)}</p>
              {item.impact && (
                <p className="project-impact">
                  <strong>{c.impactLabel}</strong> {t(item.impact, lang)}
                </p>
              )}
              {project?.tech?.length > 0 && (
                <p className="project-stack">
                  <strong>{c.stackLabel}</strong> {project.tech.join(' · ')}
                </p>
              )}
            </section>
          )
        })}
      </div>

      {data.also.length > 0 && (
        <p className="also-line">
          {c.alsoLabel}{' '}
          {data.also.map((title, i) => (
            <span key={title}>
              {i > 0 && ', '}
              <ProjectTitle title={title} />
            </span>
          ))}
          .
        </p>
      )}

      <hr className="rule" />
      <h2 className="eyebrow">{t(data.footer.heading, lang)}</h2>
      <p>
        <strong className="entry-title">{t(data.footer.title, lang)}</strong>{' '}
        <span className="entry-date">· {data.footer.date}</span>
        <br />
        {t(data.footer.body, lang)}
      </p>
    </main>
  )
}

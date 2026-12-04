import { useLang } from '../hooks/useLang'
import { site } from '../data/content'

// Quiet footer: keeps the EN / 中文 switch out of the trimmed top menu.
export function SiteFooter() {
  const { lang, setLang } = useLang()
  const c = site[lang]
  return (
    <footer className="site-footer">
      <span>{c.footer}</span>
      <button
        type="button"
        className="lang-toggle"
        aria-label={c.langToggleLabel}
        onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
      >
        {c.langToggle}
      </button>
    </footer>
  )
}

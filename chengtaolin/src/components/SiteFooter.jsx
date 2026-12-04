import { useLang } from '../hooks/useLang'
import { site } from '../data/content'

// Quiet, centered footer. The EN / 中文 switch lives at the end of the top nav.
export function SiteFooter() {
  const { lang } = useLang()
  return (
    <footer className="site-footer">
      <span>{site[lang].footer}</span>
    </footer>
  )
}

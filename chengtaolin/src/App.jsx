import { SiteHeader } from './components/SiteHeader'
import { SiteFooter } from './components/SiteFooter'
import { HomePage } from './pages/HomePage'
import { AboutPage } from './pages/AboutPage'
import { RolePage } from './pages/RolePage'
import { LangProvider } from './hooks/useLang'

function App({ page = 'home' }) {
  return (
    <LangProvider storageKey="dir3-lang">
      <div className="site">
        <SiteHeader page={page} />
        {page === 'home' ? <HomePage /> : page === 'about' ? <AboutPage /> : <RolePage page={page} />}
        <SiteFooter />
      </div>
    </LangProvider>
  )
}

export default App

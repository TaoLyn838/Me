import { createContext, useContext, useEffect, useState } from 'react'

const LangCtx = createContext({ lang: 'en', setLang: () => {} })

export function LangProvider({ children, storageKey = 'dir-lang' }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey)
      // English is the default; only a value we actually support may override it,
      // so a stale or corrupted entry cannot render an undefined copy bundle.
      return saved === 'en' || saved === 'zh' ? saved : 'en'
    } catch {
      return 'en'
    }
  })
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    try {
      localStorage.setItem(storageKey, lang)
    } catch {
      // ignore
    }
  }, [lang, storageKey])
  return <LangCtx.Provider value={{ lang, setLang }}>{children}</LangCtx.Provider>
}

export function useLang() {
  return useContext(LangCtx)
}

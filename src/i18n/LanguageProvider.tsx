import { createContext, useContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { en } from './locales/en'
import { fr } from './locales/fr'
import type { Lang, Messages } from './types'

const LanguageContext = createContext<{
  lang: Lang
  t: Messages
  setLang: (lang: Lang) => void
} | null>(null)

function savedLanguage(): Lang {
  try {
    const saved = localStorage.getItem('rivo-lang')
    if (saved === 'fr' || saved === 'en') return saved
  } catch { /* Browsers may disable storage; language switching still works. */ }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(savedLanguage)
  const t = lang === 'fr' ? fr : en

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
    try { localStorage.setItem('rivo-lang', lang) } catch { /* Storage is optional. */ }
  }, [lang, t])

  return <LanguageContext.Provider value={{ lang, t, setLang }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}

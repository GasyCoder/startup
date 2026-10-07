import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '@/i18n/LanguageProvider'
import { navigation } from '@/data/navigation'
import { APP_URL, demoHref } from '@/lib/config'
import { Brand } from './Brand'
import { ButtonLink, Container } from '@/components/ui/Primitives'

export function Header() {
  const { t, lang, setLang } = useLanguage()
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const wide = window.matchMedia('(min-width: 1100px)')
    const onResize = () => { if (wide.matches) setOpen(false) }
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onResize)
    }
  }, [open])

  return <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-xl">
    <Container>
      <nav aria-label={t.footer.nav} className="flex h-[72px] items-center justify-between gap-4">
        <Brand />
        <div className="hidden items-center min-[1100px]:flex">
          {navigation.map(({ key, href }) => <a key={key} href={href} className="nav-link">{t.nav.links[key]}</a>)}
        </div>
        <div className="flex items-center gap-2">
          <div role="group" aria-label={t.langLabel} className="flex rounded-full border border-line-strong bg-white p-[3px]">
            {(['en', 'fr'] as const).map(value => <button key={value} type="button" lang={value}
              aria-pressed={lang === value} onClick={() => setLang(value)}
              className={`cursor-pointer rounded-full px-2.5 py-1.5 font-mono text-xs font-medium ${lang === value ? 'bg-ink text-white' : 'text-muted hover:text-ink'}`}>
              {value.toUpperCase()}
            </button>)}
          </div>
          <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="hidden px-3 text-sm font-medium text-ink hover:text-brand-600 min-[1100px]:block">{t.nav.open}</a>
          <ButtonLink href={demoHref(lang)} external className="hidden! min-[1100px]:inline-flex! min-h-[42px]! px-4! text-sm!">{t.nav.demo}</ButtonLink>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? t.nav.close : t.nav.menu} onClick={() => setOpen(!open)}
            className="flex size-11 cursor-pointer items-center justify-center rounded-xl border border-line-strong bg-white min-[1100px]:hidden">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5" aria-hidden="true">
              <path d={open ? 'M6 6l12 12M6 18L18 6' : 'M4 6h16M4 12h16M4 18h16'} />
            </svg>
          </button>
        </div>
      </nav>
    </Container>
    <nav id="mobile-menu" aria-label={t.nav.menu} hidden={!open} className="mobile-menu border-t border-line min-[1100px]:hidden">
      <Container className="pb-6 pt-3">
        {navigation.map(({ key, href }) => <a key={key} href={href} onClick={() => setOpen(false)}
          className="flex min-h-13 items-center border-b border-line text-xl font-medium text-ink">{t.nav.links[key]}</a>)}
        <div className="mt-4 grid gap-3">
          <ButtonLink href={demoHref(lang)} external>{t.nav.demo}</ButtonLink>
          <ButtonLink href={APP_URL} secondary external>{t.nav.open} <span aria-hidden="true">→</span></ButtonLink>
        </div>
      </Container>
    </nav>
  </header>
}

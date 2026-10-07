import { useLanguage } from '@/i18n/LanguageProvider'
import { APP_URL, COMPANY_URL, CONTACT_EMAIL, demoHref } from '@/lib/config'
import { navigation } from '@/data/navigation'
import { Container } from '@/components/ui/Primitives'
import logo from '@/assets/rivo-logo.png'

export function Footer() {
  const { t, lang } = useLanguage()
  return <footer className="border-t border-line bg-white py-14">
    <Container>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div><a href="#top" aria-label="RIVO"><img src={logo} alt="RIVO — Healthcare in sync" width="160" height="58" className="h-auto w-40" loading="lazy" /></a><p className="mt-4 max-w-[230px] text-sm text-muted">{t.footer.tagline}</p></div>
        <nav aria-label={t.footer.nav}><h2 className="text-sm font-semibold">{t.footer.nav}</h2>
          <ul className="mt-4 grid gap-2.5">{navigation.map(({ key, href }) => <li key={key}><a href={href} className="footer-link">{t.nav.links[key]}</a></li>)}</ul>
        </nav>
        <div><h2 className="text-sm font-semibold">{t.footer.app}</h2><ul className="mt-4 grid gap-2.5">
          <li><a href={APP_URL} target="_blank" rel="noopener noreferrer" className="footer-link">{t.nav.open} ↗</a></li>
          <li><a href={demoHref(lang)} target="_blank" rel="noopener noreferrer" className="footer-link">{t.nav.demo}</a></li>
        </ul></div>
        <div><h2 className="text-sm font-semibold">{t.footer.company}</h2><ul className="mt-4 grid gap-2.5">
          <li><a href={COMPANY_URL} target="_blank" rel="noopener noreferrer" className="footer-link">GasyCoder ↗</a></li>
          <li><a href={`mailto:${CONTACT_EMAIL}`} className="footer-link break-all">{CONTACT_EMAIL}</a></li>
        </ul></div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-muted">
        <p>© {new Date().getFullYear()} RIVO. {t.footer.rights} {t.footer.built}</p>
        <a href="#top" className="text-muted hover:text-brand-600">{t.footer.toTop} <span aria-hidden="true">↑</span></a>
      </div>
    </Container>
  </footer>
}

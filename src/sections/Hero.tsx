import { useLanguage } from '@/i18n/LanguageProvider'
import { APP_URL, demoHref } from '@/lib/config'
import { ButtonLink, Container } from '@/components/ui/Primitives'
import { Dashboard } from '@/components/mockups/Dashboard'

export function Hero() {
  const { t, lang } = useLanguage()
  return <section id="top" aria-labelledby="hero-title" className="hero-surface pt-[clamp(56px,8vw,104px)]">
    <Container className="flex flex-col items-center text-center">
      <p className="eyebrow mb-5 flex items-center gap-2"><span aria-hidden="true" className="size-1.5 rounded-full bg-brand-500" />{t.hero.eyebrow}</p>
      <h1 id="hero-title" tabIndex={-1} className="max-w-[16ch] text-[clamp(40px,7.2vw,84px)] leading-[1.04] font-semibold tracking-[-0.045em] text-balance focus:outline-none">{t.hero.title}</h1>
      <p className="mt-6 max-w-[650px] text-[clamp(17px,1.6vw,20px)] leading-relaxed text-body text-pretty">{t.hero.sub}</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <ButtonLink href={demoHref(lang)} external>{t.hero.cta1} <span aria-hidden="true">↗</span></ButtonLink>
        <ButtonLink href="#product" secondary>{t.hero.cta2} <span aria-hidden="true">↓</span></ButtonLink>
      </div>
      <p className="mt-6 text-sm text-muted">{t.hero.already} <a href={APP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-ink">{t.hero.open} <span aria-hidden="true">→</span></a></p>
    </Container>
    <div className="mx-auto mt-[clamp(48px,7vw,80px)] max-w-[1240px] px-[clamp(12px,3vw,40px)]">
      <p className="mb-4 text-center font-mono text-[10px] text-subtle sm:text-xs">{t.mock.label}</p>
      <Dashboard />
    </div>
  </section>
}

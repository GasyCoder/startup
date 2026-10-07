import { useLanguage } from '@/i18n/LanguageProvider'
import { COMPANY_URL } from '@/lib/config'
import { ButtonLink, Container, Reveal } from '@/components/ui/Primitives'

export function About() {
  const { t } = useLanguage()
  return <>
    <section id="about" aria-labelledby="about-title" className="py-section">
      <Container><Reveal>
        <p className="eyebrow">{t.about.label}</p>
        <div className="mt-4 grid gap-8 lg:grid-cols-2 lg:gap-16">
          <h2 id="about-title" className="section-title">{t.about.title}</h2>
          <div><p className="text-lg leading-relaxed text-body">{t.about.body}</p><p className="body-copy mt-4">{t.about.body2}</p></div>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {t.about.points.map((point, i) => <div key={point} className="flex min-h-[180px] flex-col justify-between gap-6 rounded-[20px] bg-[#eaf3f2] p-7">
            <span className="font-mono text-xs text-brand-700">0{i + 1}</span><p className="text-xl leading-snug font-semibold tracking-tight">{point}</p>
          </div>)}
        </div>
      </Reveal></Container>
    </section>
    <section aria-labelledby="company-title" className="pb-[clamp(72px,10vw,128px)]">
      <Container><Reveal className="flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-line bg-white p-[clamp(24px,4vw,36px)]">
        <div className="max-w-[680px]"><h2 id="company-title" className="text-xl font-semibold tracking-tight">{t.gasycoder.title}</h2><p className="mt-2 leading-relaxed text-muted">{t.gasycoder.body}</p></div>
        <ButtonLink href={COMPANY_URL} secondary external>{t.gasycoder.cta} <span aria-hidden="true">↗</span></ButtonLink>
      </Reveal></Container>
    </section>
  </>
}

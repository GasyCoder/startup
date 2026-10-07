import { useLanguage } from '@/i18n/LanguageProvider'
import { Container, Reveal, SectionHeading } from '@/components/ui/Primitives'

export function Platform() {
  const { t } = useLanguage()
  return <>
    <section id="platform" aria-labelledby="platform-title" className="py-section">
      <Container><Reveal>
        <SectionHeading id="platform-title" label={t.modules.label} title={t.modules.title} sub={t.modules.sub} />
        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {t.modules.items.map((item, i) => <li key={item.title} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-brand-200">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-navy font-mono text-xs text-mint-400">{String(i + 1).padStart(2, '0')}</span>
            <div className="min-w-0"><h3 className="font-semibold">{item.title}</h3><p className="mt-1 text-sm text-muted">{item.text}</p></div>
          </li>)}
        </ul>
      </Reveal></Container>
    </section>
    <section aria-labelledby="tech-title" className="border-y border-line bg-white py-section">
      <Container><Reveal className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading id="tech-title" label={t.tech.label} title={t.tech.title} sub={t.tech.sub} />
        <dl className="grid gap-x-8 sm:grid-cols-2">
          {t.tech.items.map(item => <div key={item.title} className="border-t border-line py-5">
            <dt className="flex items-baseline gap-2.5 font-semibold"><span aria-hidden="true" className="size-2 shrink-0 rounded-xs bg-brand-500" />{item.title}</dt>
            <dd className="mt-2 ml-[18px] text-[15px] leading-relaxed text-muted">{item.text}</dd>
          </div>)}
        </dl>
      </Reveal></Container>
    </section>
  </>
}

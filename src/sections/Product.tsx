import { useLanguage } from '@/i18n/LanguageProvider'
import { Container, Reveal, SectionHeading } from '@/components/ui/Primitives'

export function Product() {
  const { t } = useLanguage()
  return <>
    <section id="product" aria-labelledby="product-title" className="border-t border-line bg-white py-section">
      <Container><Reveal>
        <p className="eyebrow">{t.overview.label}</p>
        <h2 id="product-title" className="mt-5 max-w-[960px] text-[clamp(26px,3.2vw,40px)] leading-[1.25] font-medium tracking-tight text-balance">{t.overview.lead}</h2>
        <p className="body-copy mt-5 max-w-[660px]">{t.overview.rest}</p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {t.overview.pillars.map((pillar, i) => <div key={pillar.title} className="border-t border-line pt-5"><span className="font-mono text-xs text-brand-600">0{i + 1}</span><h3 className="mt-4 text-lg font-semibold">{pillar.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p></div>)}
        </div>
      </Reveal></Container>
    </section>
    <section id="solutions" aria-labelledby="solutions-title" className="py-section">
      <Container><Reveal>
        <SectionHeading id="solutions-title" label={t.capabilities.label} title={t.capabilities.title} sub={t.capabilities.sub} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.capabilities.cards.map((card, i) => <article key={card.title} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-6">
            <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-50 font-mono text-xs text-brand-700">0{i + 1}</span>
            <div><h3 className="text-lg font-semibold tracking-tight">{card.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p></div>
          </article>)}
        </div>
      </Reveal></Container>
    </section>
  </>
}

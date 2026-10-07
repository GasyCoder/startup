import type { ReactNode } from 'react'
import type { FeatureCopy } from '@/i18n/types'
import { useLanguage } from '@/i18n/LanguageProvider'
import { Container, PointList, Reveal, SectionHeading } from '@/components/ui/Primitives'
import { FinanceMockup, PatientMockup, PharmacyMockup } from '@/components/mockups/ProductMockups'

function FeatureRow({ copy, children, reverse = false, dark = false, id }: {
  copy: FeatureCopy; children: ReactNode; reverse?: boolean; dark?: boolean; id?: string
}) {
  return <Reveal className="feature-row">
    <div id={id} className={`grid items-center gap-10 lg:gap-16 ${reverse ? 'lg:grid-cols-[1.2fr_1fr]' : 'lg:grid-cols-[1fr_1.2fr]'}`}>
      <div className={reverse ? 'lg:order-2' : ''}>
        <p className="text-sm font-semibold text-brand-600">{copy.kicker}</p>
        <h3 className="mt-3 text-[clamp(28px,3.4vw,40px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">{copy.title}</h3>
        <p className="body-copy mt-4">{copy.body}</p>
        <PointList points={copy.points} />
      </div>
      <div className={`min-w-0 rounded-3xl p-[clamp(16px,3vw,32px)] ${dark ? 'bg-navy' : 'bg-linear-to-br from-[#e6f4f2] to-[#f3f6f7]'} ${reverse ? 'lg:order-1' : ''}`}>{children}</div>
    </div>
  </Reveal>
}

export function Showcase() {
  const { t } = useLanguage()
  return <section aria-labelledby="showcase-title" className="border-y border-line bg-white py-section">
    <Container className="grid gap-[clamp(64px,8vw,112px)]">
      <Reveal><SectionHeading id="showcase-title" label={t.showcase.label} title={t.showcase.title} centered /></Reveal>
      <FeatureRow copy={t.showcase.clinical}><PatientMockup /></FeatureRow>
      <FeatureRow id="finance" copy={t.showcase.finance} reverse dark><FinanceMockup /></FeatureRow>
      <FeatureRow copy={t.showcase.pharmacy}><PharmacyMockup /></FeatureRow>
    </Container>
  </section>
}

import { useLanguage } from '@/i18n/LanguageProvider'
import { Container, Reveal, SectionHeading } from '@/components/ui/Primitives'
import { OrganizationMockup } from '@/components/mockups/ProductMockups'

export function Multisite() {
  const { t } = useLanguage()
  return <section id="multisite" aria-labelledby="multisite-title" className="py-section">
    <Container><Reveal className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <div><SectionHeading id="multisite-title" label={t.multisite.label} title={t.multisite.title} sub={t.multisite.body} />
        <ul className="mt-7 border-t border-line">{t.multisite.points.map(point => <li key={point} className="flex justify-between gap-4 border-b border-line py-3.5 font-medium"><span>{point}</span><span aria-hidden="true" className="text-brand-500">●</span></li>)}</ul>
      </div>
      <OrganizationMockup />
    </Reveal></Container>
  </section>
}

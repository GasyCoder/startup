import { useLanguage } from '@/i18n/LanguageProvider'
import { APP_URL, demoHref } from '@/lib/config'
import { ButtonLink, Container, Reveal } from '@/components/ui/Primitives'

export function CallToAction() {
  const { t, lang } = useLanguage()
  return <section id="contact" aria-labelledby="contact-title" className="ai-surface py-section text-white">
    <Container><Reveal className="flex flex-col items-center text-center">
      <h2 id="contact-title" className="section-title max-w-[760px]">{t.cta.title}</h2>
      <p className="mt-5 max-w-[600px] text-lg leading-relaxed text-[#b5c3d2]">{t.cta.sub}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <ButtonLink href={demoHref(lang)} external className="border-mint-400! bg-mint-400! text-ink! hover:border-mint-300! hover:bg-mint-300!">{t.cta.cta1} <span aria-hidden="true">↗</span></ButtonLink>
        <ButtonLink href={APP_URL} secondary external className="border-white/30! bg-transparent! text-white! hover:border-white!">{t.cta.cta2} <span aria-hidden="true">→</span></ButtonLink>
      </div>
    </Reveal></Container>
  </section>
}

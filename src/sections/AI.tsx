import { useLanguage } from '@/i18n/LanguageProvider'
import { Container, Reveal } from '@/components/ui/Primitives'
import { AssistantMockup } from '@/components/mockups/ProductMockups'

export function AI() {
  const { t } = useLanguage()
  return <section id="ai" aria-labelledby="ai-title" className="ai-surface py-section text-white">
    <Container><Reveal>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div><p className="inline-flex rounded-full border border-mint-400/35 px-3 py-1.5 font-mono text-xs tracking-wider text-mint-300 uppercase">{t.ai.label}</p>
          <h2 id="ai-title" className="mt-5 text-[clamp(34px,5vw,60px)] leading-[1.05] font-semibold tracking-[-0.04em] text-balance">{t.ai.title}</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#b5c3d2]">{t.ai.body}</p>
        </div>
        <AssistantMockup />
      </div>
      <div className="mt-[clamp(48px,6vw,80px)] grid gap-px overflow-hidden rounded-[20px] border border-navy-line bg-navy-line sm:grid-cols-2 lg:grid-cols-3">
        {t.ai.caps.map((cap, i) => <div key={cap.title} className="bg-ink p-7 transition-colors hover:bg-[#0f2139]">
          <span className="font-mono text-xs text-mint-400">0{i + 1}</span><h3 className="mt-4 text-lg font-semibold">{cap.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-[#9fb0c2]">{cap.text}</p>
        </div>)}
      </div>
      <p className="mt-7 max-w-[800px] text-sm leading-relaxed text-[#9fb0c2]">{t.ai.note}</p>
    </Reveal></Container>
  </section>
}

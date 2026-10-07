import { useLanguage } from '@/i18n/LanguageProvider'
import { StatusPill } from '@/components/ui/Primitives'

const timelineColors = { muted: 'bg-faint', brand: 'bg-brand-500', info: 'bg-info', warn: 'bg-warn' }

export function PatientMockup() {
  const { t, lang } = useLanguage()
  const m = t.mock.patient
  return <div role="img" aria-label={t.alt.patient} className="mock-panel overflow-hidden shadow-card">
    <div aria-hidden="true">
      <div className="flex flex-wrap items-center gap-3 border-b border-line p-4 sm:p-5">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy font-semibold text-mint-400">HR</span>
        <div className="flex-1"><div className="font-semibold">Hery Rakotomalala</div><div className="mt-0.5 font-mono text-[10px] text-subtle">PT-24-08817 · 42 {lang === 'fr' ? 'ans' : 'y'} · M</div></div>
        <StatusPill tone="ok">{m.status}</StatusPill>
      </div>
      <div className="flex flex-wrap gap-1 border-b border-line px-3 py-2 text-[11px]">
        {m.tabs.map((tab, i) => <span key={tab} className={`rounded-md px-2 py-1.5 ${i === 0 ? 'bg-ink text-white' : 'text-subtle'}`}>{tab}</span>)}
      </div>
      <div className="p-4 text-xs sm:p-5">{m.timeline.map((entry, i) => <div key={entry.time} className="grid grid-cols-[40px_12px_1fr] items-start gap-3 py-2.5">
        <span className="font-mono text-[11px] text-subtle">{entry.time}</span>
        <div className="relative h-full"><span className={`relative z-10 mt-1 block size-2.5 rounded-full ring-4 ring-[#f0f4f5] ${timelineColors[entry.tone]}`} />{i < m.timeline.length - 1 && <span className="absolute top-3 left-1 h-[calc(100%+20px)] w-px bg-line" />}</div>
        <div><div className="font-medium">{entry.title}</div><div className="mt-1 text-subtle">{entry.meta}</div></div>
      </div>)}</div>
    </div>
  </div>
}

export function FinanceMockup() {
  const { t } = useLanguage()
  const m = t.mock.finance
  return <div role="img" aria-label={t.alt.finance} className="mock-panel overflow-hidden">
    <div aria-hidden="true">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-4 sm:p-5"><span className="font-semibold">{m.title}</span><span className="rounded-md border border-line px-2 py-1 text-[11px] text-body">{m.scope} ▾</span></div>
      <div className="grid grid-cols-3 divide-x divide-line border-b border-line">
        {m.kpis.map(kpi => <div key={kpi.label} className="p-3 sm:p-5"><div className="text-[11px] text-subtle">{kpi.label}</div><div className="mt-1 text-lg font-semibold tracking-tight sm:text-xl">{kpi.value}</div></div>)}
      </div>
      <div className="grid gap-4 p-4 text-xs sm:p-5"><span className="font-semibold">{m.byService}</span>
        {m.services.map(service => <div key={service.label} className="grid grid-cols-[1fr_1fr_65px] items-center gap-2 sm:grid-cols-[105px_1fr_80px]">
          <span className="text-body">{service.label}</span><div className="h-2.5 rounded-full bg-[#eef2f4]"><div className="h-full rounded-full bg-navy" style={{ width: `${service.share}%` }} /></div><span className="text-right font-mono text-[10px] sm:text-xs">{service.value}</span>
        </div>)}
      </div>
    </div>
  </div>
}

export function PharmacyMockup() {
  const { t } = useLanguage()
  const m = t.mock.pharmacy
  return <div role="img" aria-label={t.alt.pharmacy}>
    <div aria-hidden="true" className="grid gap-3">
      <div className="mock-panel p-4 shadow-card sm:p-5">
        <div className="flex items-center justify-between gap-2"><span className="text-sm font-semibold">{m.stockTitle}</span><StatusPill tone="wait">{m.lowBadge}</StatusPill></div>
        <div className="mt-4 grid gap-3">{m.stock.map(stock => <div key={stock.name}>
          <div className="flex justify-between gap-2 text-xs"><span>{stock.name}</span><span className="font-mono text-body">{stock.qty}</span></div>
          <div className="mt-1.5 h-1 rounded-full bg-[#eef2f4]"><div className={`h-full rounded-full ${stock.low ? 'bg-warn' : 'bg-brand-500'}`} style={{ width: `${stock.level}%` }} /></div>
        </div>)}</div>
      </div>
      <div className="mock-panel p-4 shadow-card sm:p-5"><span className="text-sm font-semibold">{m.labTitle}</span>
        <div className="mt-2 divide-y divide-line">{m.labs.map(lab => <div key={lab.id} className="flex items-center justify-between gap-2 py-2.5 text-xs">
          <div><div className="font-medium">{lab.test}</div><div className="mt-0.5 font-mono text-[10px] text-subtle">{lab.id}</div></div><StatusPill tone={lab.tone}>{lab.status}</StatusPill>
        </div>)}</div>
      </div>
    </div>
  </div>
}

export function OrganizationMockup() {
  const { t } = useLanguage()
  const m = t.multisite
  return <div role="img" aria-label={t.alt.tree} className="rounded-3xl border border-line bg-white p-5 shadow-float sm:p-9">
    <div aria-hidden="true">
      <p className="mb-6 text-sm font-semibold">{m.sub}</p>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-navy px-5 py-5 text-white">
        <div><div className="font-mono text-[11px] tracking-widest text-mint-400 uppercase">{m.org}</div><div className="mt-1 font-semibold">{m.orgSub}</div></div>
        <span className="rounded-full bg-mint-400/15 px-3 py-1.5 text-[11px] text-brand-200">{m.consolidated}</span>
      </div>
      <div className="ml-4 grid gap-3 border-l-2 border-brand-100 pt-4 sm:ml-6">
        {m.facilities.map(facility => <div key={facility.name} className="flex items-center">
          <span className="h-0.5 w-4 shrink-0 bg-brand-100 sm:w-6" />
          <div className="flex-1 rounded-xl border border-line bg-[#fafbfb] p-4">
            <div className="text-sm font-semibold">{facility.name}</div><div className="mt-1 text-xs text-subtle">{facility.meta}</div>
            <div className="mt-3 flex flex-wrap gap-1.5">{facility.tags.map(tag => <span key={tag} className="rounded-full bg-brand-50 px-2 py-1 text-[10px] text-brand-700">{tag}</span>)}</div>
          </div>
        </div>)}
      </div>
    </div>
  </div>
}

export function AssistantMockup() {
  const { t, lang } = useLanguage()
  return <div role="img" aria-label={t.alt.ai} className="rounded-[20px] border border-navy-line bg-navy-800 p-5 text-[13px]">
    <div aria-hidden="true">
      <div className="flex flex-wrap items-center justify-between gap-2"><span className="flex items-center gap-2 font-semibold"><span className="size-2 rounded-full bg-mint-400" />RIVO Assistant</span><span className="font-mono text-[10px] text-[#9fb0c2]">{lang === 'fr' ? 'lettre_liaison.pdf' : 'referral_letter.pdf'}</span></div>
      <div className="mt-4 grid gap-2">{t.mock.assistant.fields.map(field => <div key={field.k} className="grid grid-cols-[minmax(85px,0.8fr)_1.2fr] gap-3 rounded-lg border border-white/6 bg-white/4 px-3 py-3">
        <span className="text-[#9fb0c2]">{field.k}</span><span className="text-[#e8eef4]">{field.v}</span>
      </div>)}</div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><p className="max-w-[250px] text-xs text-[#9fb0c2]">{t.ai.review}</p><div className="flex gap-2"><span className="rounded-lg border border-[#2a4868] px-3 py-2 text-[#c9d6e2]">{t.ai.edit}</span><span className="rounded-lg bg-mint-400 px-3 py-2 font-semibold text-ink">{t.ai.confirm}</span></div></div>
    </div>
  </div>
}

import { useLanguage } from '@/i18n/LanguageProvider'
import icon from '@/assets/rivo-app-icon.png'
import { patientFlow } from '@/data/navigation'
import { StatusPill } from '@/components/ui/Primitives'

export function Dashboard() {
  const { t } = useLanguage()
  const m = t.mock.dashboard
  return <div role="img" aria-label={t.alt.dashboard} className="dashboard-frame overflow-hidden rounded-t-[20px] border border-line-strong bg-white shadow-frame">
    <div aria-hidden="true">
      <div className="flex h-[42px] items-center gap-2 border-b border-line bg-[#fafbfb] px-4">
        {[0, 1, 2].map(dot => <span key={dot} className="size-2.5 rounded-full bg-line" />)}
        <span className="ml-4 flex h-6 w-full max-w-[320px] items-center rounded-md bg-[#f0f3f5] px-2.5 font-mono text-[11px] text-subtle">project.rivo.mg/dashboard</span>
      </div>
      <div className="grid grid-cols-[180px_1fr] text-[13px] max-md:grid-cols-1">
        <aside className="hidden min-h-[500px] flex-col gap-1 bg-navy px-3 py-5 md:flex">
          <div className="mb-4 flex items-center gap-2 px-2"><img src={icon} alt="" width="24" height="24" className="size-6 rounded-md" /><span className="font-bold tracking-wider text-white">RIVO</span></div>
          <div className="mb-3 flex justify-between rounded-lg bg-white/7 px-3 py-2 text-xs text-slate-300">{m.org}<span>▾</span></div>
          <div className="flex items-center gap-2.5 rounded-lg bg-mint-400/15 px-3 py-2 text-white"><span className="size-1.5 rounded-xs bg-mint-400" />{m.active}</div>
          {m.menu.map(item => <div key={item} className="flex items-center gap-2.5 px-3 py-2 text-[#9fb0c2]"><span className="size-1.5 shrink-0 rounded-xs bg-[#3a4f68]" />{item}</div>)}
          <div className="mt-auto flex items-center gap-2 border-t border-white/10 px-2 pt-4 text-[#9fb0c2]"><span className="grid size-7 place-items-center rounded-full bg-white/10 text-xs text-mint-400">RA</span>RIVO Admin</div>
        </aside>
        <div className="grid min-w-0 content-start gap-4 bg-[#f6f8f9] p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div><div className="text-lg font-semibold tracking-tight">{m.title}</div><div className="mt-0.5 text-subtle">{m.sub}</div></div>
            <div className="flex gap-2 text-xs"><span className="rounded-lg border border-line bg-white px-3 py-2 text-body">{m.period} ▾</span><span className="rounded-lg bg-ink px-3 py-2 text-white">{m.newPatient}</span></div>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {m.kpis.map(kpi => <div key={kpi.label} className="mock-panel p-3 sm:p-4">
              <div className="text-xs text-subtle">{kpi.label}</div><div className="mt-1.5 text-[clamp(20px,2vw,26px)] font-semibold tracking-tight">{kpi.value}</div><div className="mt-1 text-xs text-brand-600">{kpi.note}</div>
            </div>)}
          </div>
          <div className="grid gap-3 sm:grid-cols-[1.5fr_1fr]">
            <div className="mock-panel p-4">
              <div className="flex flex-wrap justify-between gap-1"><span className="font-semibold">{m.flow}</span><span className="text-xs text-subtle">{m.flowHours}</span></div>
              <div className="mt-4 flex h-[140px] items-end gap-1.5 border-b border-line bg-[repeating-linear-gradient(to_top,transparent_0,transparent_34px,#edf1f3_35px)] sm:gap-2">
                {patientFlow.map((height, i) => <div key={i} className={`flex-1 rounded-t-sm ${i === 3 ? 'bg-brand-500' : 'bg-brand-100'}`} style={{ height: `${height}%` }} />)}
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-subtle"><span>07:00</span><span>12:00</span><span>18:00</span></div>
            </div>
            <div className="mock-panel p-4"><div className="mb-3 font-semibold">{m.occupancy}</div>
              <div className="grid gap-3">{m.wards.map(ward => <div key={ward.name}>
                <div className="mb-1.5 flex justify-between gap-2 text-xs text-body"><span>{ward.name}</span><span className="font-mono">{ward.value}%</span></div>
                <div className="h-1.5 rounded-full bg-[#eef2f4]"><div className="h-full rounded-full bg-brand-500" style={{ width: `${ward.value}%` }} /></div>
              </div>)}</div>
            </div>
          </div>
          <div className="mock-panel overflow-hidden">
            <div className="border-b border-line px-4 py-3 font-semibold">{m.queue.title}</div>
            <div className="grid grid-cols-[0.55fr_1fr_0.8fr] gap-3 bg-[#fafbfb] px-4 py-2 text-[11px] text-subtle sm:grid-cols-[0.45fr_1.25fr_1fr_0.7fr]">
              <span>{m.queue.ticket}</span><span className="hidden sm:block">{t.mock.assistant.fields[0].k}</span><span>{m.queue.service}</span><span>{m.queue.status}</span>
            </div>
            {m.rows.map(row => <div key={row.ticket} className="grid grid-cols-[0.55fr_1fr_0.8fr] items-center gap-3 border-t border-line px-4 py-3 text-xs sm:grid-cols-[0.45fr_1.25fr_1fr_0.7fr]">
              <span className="font-mono text-subtle">{row.ticket}</span><span className="hidden font-medium sm:block">{row.name}</span><span className="text-body">{row.service}</span><div><StatusPill tone={row.tone}>{row.status}</StatusPill></div>
            </div>)}
          </div>
        </div>
      </div>
    </div>
  </div>
}

import mark from '@/assets/rivo-mark.png'

export function Brand() {
  return <a href="#top" aria-label="RIVO" className="flex shrink-0 items-center gap-2.5">
    <img src={mark} alt="" width="29" height="34" className="h-[34px] w-auto" />
    <span className="text-[21px] font-semibold tracking-[0.04em] text-[#0d2b52]">RIVO</span>
  </a>
}

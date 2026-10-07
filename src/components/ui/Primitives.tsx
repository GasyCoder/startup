import type { ReactNode } from 'react'
import type { Tone } from '@/i18n/types'
import { useReveal } from '@/hooks/useReveal'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1200px] px-gutter ${className}`}>{children}</div>
}

export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useReveal<HTMLDivElement>()
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>
}

export function SectionHeading({ id, label, title, sub, centered = false }: {
  id: string; label: string; title: string; sub?: string; centered?: boolean
}) {
  return <div className={centered ? 'mx-auto flex max-w-[780px] flex-col items-center text-center' : 'max-w-[760px]'}>
    <p className="eyebrow">{label}</p>
    <h2 id={id} className="section-title mt-4">{title}</h2>
    {sub && <p className="body-copy mt-5 max-w-[600px]">{sub}</p>}
  </div>
}

export function ButtonLink({ href, children, secondary = false, className = '', external = false }: {
  href: string; children: ReactNode; secondary?: boolean; className?: string; external?: boolean
}) {
  return <a href={href} className={`button ${secondary ? 'button-secondary' : 'button-primary'} ${className}`}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>
}

export function PointList({ points }: { points: string[] }) {
  return <ul className="mt-6 grid gap-3">{points.map(point => <li key={point} className="flex items-baseline gap-3 text-base">
    <span aria-hidden="true" className="relative -top-0.5 size-[7px] shrink-0 rounded-full bg-brand-500" />{point}
  </li>)}</ul>
}

const tones = {
  ok: 'bg-brand-50 text-brand-700',
  wait: 'bg-warn-bg text-warn-fg',
  info: 'bg-info-bg text-info-fg',
}

export function StatusPill({ tone, children }: { tone: Tone; children: ReactNode }) {
  return <span className={`inline-flex shrink-0 rounded-full px-2.5 py-1 text-[11px] leading-tight ${tones[tone]}`}>{children}</span>
}

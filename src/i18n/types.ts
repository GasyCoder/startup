export type Lang = 'en' | 'fr'

/** Visual tone shared by status pills and indicators. */
export type Tone = 'ok' | 'wait' | 'info'

export interface TitleText {
  title: string
  text: string
}

export interface FeatureCopy {
  kicker: string
  title: string
  body: string
  points: string[]
}

export interface Messages {
  meta: { title: string; description: string }
  skip: string
  langLabel: string
  nav: {
    links: { product: string; solutions: string; ai: string; platform: string; about: string }
    open: string
    demo: string
    menu: string
    close: string
  }
  hero: {
    eyebrow: string
    title: string
    sub: string
    cta1: string
    cta2: string
    already: string
    open: string
  }
  overview: { label: string; lead: string; rest: string; pillars: TitleText[] }
  capabilities: { label: string; title: string; sub: string; cards: TitleText[] }
  showcase: {
    label: string
    title: string
    clinical: FeatureCopy
    finance: FeatureCopy
    pharmacy: FeatureCopy
  }
  multisite: {
    label: string
    title: string
    body: string
    sub: string
    points: string[]
    org: string
    orgSub: string
    consolidated: string
    facilities: { name: string; meta: string; tags: string[] }[]
  }
  ai: {
    label: string
    title: string
    body: string
    review: string
    edit: string
    confirm: string
    caps: TitleText[]
    note: string
  }
  modules: { label: string; title: string; sub: string; items: TitleText[] }
  tech: { label: string; title: string; sub: string; items: TitleText[] }
  about: { label: string; title: string; body: string; body2: string; points: string[] }
  gasycoder: { title: string; body: string; cta: string }
  cta: { title: string; sub: string; cta1: string; cta2: string }
  footer: {
    tagline: string
    nav: string
    app: string
    company: string
    contact: string
    rights: string
    built: string
    toTop: string
  }
  alt: {
    dashboard: string
    patient: string
    finance: string
    pharmacy: string
    tree: string
    ai: string
  }
  /** Copy displayed inside the illustrative product mockups. */
  mock: {
    label: string
    dashboard: {
      org: string
      menu: string[]
      active: string
      title: string
      sub: string
      period: string
      newPatient: string
      kpis: { label: string; value: string; note: string }[]
      flow: string
      flowHours: string
      occupancy: string
      wards: { name: string; value: number }[]
      queue: { title: string; ticket: string; service: string; status: string }
      rows: { name: string; ticket: string; service: string; status: string; tone: Tone }[]
    }
    patient: {
      status: string
      tabs: string[]
      timeline: { time: string; title: string; meta: string; tone: 'muted' | 'brand' | 'info' | 'warn' }[]
    }
    finance: {
      title: string
      scope: string
      kpis: { label: string; value: string }[]
      byService: string
      services: { label: string; share: number; value: string }[]
    }
    pharmacy: {
      stockTitle: string
      lowBadge: string
      stock: { name: string; qty: string; level: number; low: boolean }[]
      labTitle: string
      labs: { test: string; id: string; status: string; tone: Tone }[]
    }
    assistant: { fields: { k: string; v: string }[] }
  }
}

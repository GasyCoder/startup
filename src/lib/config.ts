export const APP_URL = 'https://project.rivo.mg'
export const COMPANY_URL = 'https://gasycoder.com'
export const CONTACT_EMAIL = 'contact@rivo.mg'

export function demoHref(lang: 'en' | 'fr') {
  const subject = lang === 'fr' ? 'Demande de démo RIVO' : 'RIVO demo request'
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
}

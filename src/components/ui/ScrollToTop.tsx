import { useEffect, useState } from 'react'
import { useLanguage } from '@/i18n/LanguageProvider'

export function ScrollToTop() {
  const { t } = useLanguage()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 480)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  function scrollToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'instant' : 'smooth' })
    document.getElementById('hero-title')?.focus({ preventScroll: true })
  }

  if (!visible) return null

  return <button type="button" onClick={scrollToTop} aria-label={t.footer.toTop} title={t.footer.toTop}
    className="fixed right-[max(20px,env(safe-area-inset-right))] bottom-[max(20px,env(safe-area-inset-bottom))] z-40 grid size-12 cursor-pointer place-items-center rounded-full border border-brand-200 bg-mint-400 text-ink shadow-card transition-colors hover:bg-mint-300">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
      <path d="M12 19V5m-6 6 6-6 6 6" />
    </svg>
  </button>
}

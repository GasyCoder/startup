import { useLanguage } from '@/i18n/LanguageProvider'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Hero } from '@/sections/Hero'
import { Product } from '@/sections/Product'
import { Showcase } from '@/sections/Showcase'
import { Multisite } from '@/sections/Multisite'
import { AI } from '@/sections/AI'
import { Platform } from '@/sections/Platform'
import { About } from '@/sections/About'
import { CallToAction } from '@/sections/CallToAction'
import { ScrollToTop } from '@/components/ui/ScrollToTop'

export default function App() {
  const { t } = useLanguage()
  return <>
    <a href="#main" className="skip-link">{t.skip}</a>
    <Header />
    <main id="main" tabIndex={-1}>
      <Hero /><Product /><Showcase /><Multisite /><AI /><Platform /><About /><CallToAction />
    </main>
    <Footer />
    <ScrollToTop />
  </>
}

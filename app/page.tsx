import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Features } from '@/components/features'
import { SecuritySection } from '@/components/security-section'
import { CodePreview } from '@/components/code-preview'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <SecuritySection />
        <CodePreview />
      </main>
      <SiteFooter />
    </div>
  )
}

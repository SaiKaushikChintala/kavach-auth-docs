import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { DocsSidebar } from '@/components/docs/docs-sidebar'

export const metadata: Metadata = {
  description:
    'Full documentation for Kavach — configuration, adapters, providers, server and client APIs, route protection, and the security model.',
  alternates: { canonical: '/docs' },
}

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div id="top" className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-6">
        <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-12">
          <aside className="py-6 lg:sticky lg:top-16 lg:max-h-[calc(100vh-4rem)] lg:self-start lg:overflow-y-auto lg:py-12">
            <DocsSidebar />
          </aside>

          <div className="min-w-0 py-4 lg:py-12">{children}</div>
        </div>
      </div>
      <SiteFooter />
    </div>
  )
}

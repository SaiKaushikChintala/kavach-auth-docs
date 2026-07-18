import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://kavach-auth-docs.vercel.app'

const DESCRIPTION =
  'A production-grade, open-source authentication package for Next.js with full database and code ownership, and a DX that doesn\'t suck. Coming August 19, 2026.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Kavach Auth',
  description: DESCRIPTION,
  applicationName: 'Kavach Auth',
  keywords: [
    'Next.js authentication',
    'self-hosted auth',
    'OAuth',
    'session management',
    'Prisma',
    'Drizzle',
    'open source',
    'Kavach',
  ],
  authors: [{ name: 'Sai Kaushik' }],
  creator: 'Sai Kaushik',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: 'Kavach Auth',
    title: 'Kavach Auth — Own your auth. Own your data.',
    description: DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kavach Auth — Own your auth. Own your data.',
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0f14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

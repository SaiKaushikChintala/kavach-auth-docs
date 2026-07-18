'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, Shield, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GithubIcon } from '@/components/github-icon'

const NAV_LINKS = [
  { href: '/#why', label: 'Why Kavach' },
  { href: '/#security', label: 'Security' },
  { href: '/#setup', label: 'Setup' },
  { href: '/docs', label: 'Docs' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
            <Shield className="size-4 text-primary" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-tight">
            Kavach Auth
          </span>
          <span className="rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[0.65rem] font-medium tracking-wide text-primary uppercase">
            Beta
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            className="hidden h-9 px-3 sm:inline-flex"
            render={
              <a
                href="https://github.com/SaiKaushikChintala/kavach-auth"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <GithubIcon className="size-4" />
            <span className="hidden sm:inline">Star on GitHub</span>
          </Button>

          <Button
            size="icon"
            variant="outline"
            className="md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border/60 bg-background/95 px-6 py-4 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/SaiKaushikChintala/kavach-auth"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center gap-2 rounded-lg border border-border px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground sm:hidden"
          >
            <GithubIcon className="size-4" />
            Star on GitHub
          </a>
        </nav>
      )}
    </header>
  )
}

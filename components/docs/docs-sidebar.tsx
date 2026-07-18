'use client'

import { useEffect, useRef, useState } from 'react'
import { ChevronDown, List, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { DOC_NAV } from '@/app/docs/sections'

const ALL_IDS = DOC_NAV.flatMap((g) => g.items.map((i) => i.id))

export function DocsSidebar() {
  const [active, setActive] = useState(ALL_IDS[0] ?? '')
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const searchRef = useRef<HTMLInputElement>(null)

  // "/" focuses search from anywhere (unless already typing in a field)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement
      const typing =
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        (el instanceof HTMLElement && el.isContentEditable)
      if (e.key === '/' && !typing) {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const q = query.trim().toLowerCase()
  const groups = q
    ? DOC_NAV.map((group) => ({
        ...group,
        items: group.items.filter(
          (i) =>
            i.label.toLowerCase().includes(q) ||
            group.category.toLowerCase().includes(q),
        ),
      })).filter((group) => group.items.length > 0)
    : DOC_NAV

  useEffect(() => {
    const sections = ALL_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    )

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length === 0) return
        // the intersecting section nearest the top of the viewport wins
        const top = visible.reduce((a, b) =>
          a.boundingClientRect.top < b.boundingClientRect.top ? a : b,
        )
        setActive(top.target.id)
      },
      // active band sits just below the sticky header, in the top third
      { rootMargin: '-80px 0px -68% 0px', threshold: 0 },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-lg border border-border bg-card/60 px-3 py-2 text-sm font-medium lg:hidden"
      >
        <span className="flex items-center gap-2">
          <List className="size-4 text-primary" aria-hidden="true" />
          On this page
        </span>
        <ChevronDown
          className={cn(
            'size-4 text-muted-foreground transition-transform',
            open && 'rotate-180',
          )}
          aria-hidden="true"
        />
      </button>

      <div
        className={cn(
          'relative mt-3 lg:mt-0 lg:block',
          open ? 'block' : 'hidden',
        )}
      >
        <Search
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          aria-hidden="true"
        />
        <input
          ref={searchRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && setQuery('')}
          placeholder="Search docs"
          aria-label="Search documentation"
          className="w-full rounded-lg border border-border bg-card/60 py-2 pr-9 pl-9 text-sm text-foreground transition-colors placeholder:text-muted-foreground/70 focus:border-primary/60 focus:bg-card focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        ) : (
          <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-border px-1.5 font-mono text-[0.7rem] text-muted-foreground/70 lg:block">
            /
          </kbd>
        )}
      </div>

      <nav
        aria-label="Documentation"
        className={cn(
          'mt-6 space-y-6 lg:block',
          open ? 'block' : 'hidden',
        )}
      >
        {groups.length === 0 && (
          <p className="px-3 text-sm text-muted-foreground">
            No matches for &ldquo;{query.trim()}&rdquo;.
          </p>
        )}
        {groups.map((group) => (
          <div key={group.category}>
            <p className="px-3 text-[0.7rem] font-semibold tracking-[0.18em] text-muted-foreground/70 uppercase">
              {group.category}
            </p>
            <ul className="mt-2 border-l border-border/50">
              {group.items.map((item) => {
                const isActive = active === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => {
                        setActive(item.id)
                        setOpen(false)
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        '-ml-px block border-l-2 py-1.5 pl-4 text-sm transition-colors',
                        isActive
                          ? 'border-primary font-medium text-foreground'
                          : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
                      )}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}

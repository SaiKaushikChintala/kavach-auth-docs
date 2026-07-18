import { Shield } from 'lucide-react'
import { GithubIcon } from '@/components/github-icon'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex size-7 items-center justify-center rounded-lg bg-primary/15 ring-1 ring-primary/30">
            <Shield className="size-3.5 text-primary" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold tracking-tight">
            Kavach Auth
          </span>
        </div>

        <a
          href="https://github.com/SaiKaushikChintala/kavach-auth"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <GithubIcon className="size-4" />
          GitHub
        </a>
      </div>
    </footer>
  )
}

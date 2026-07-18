import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { GithubIcon } from '@/components/github-icon'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* background texture + glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid mask-[radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-128 w-lg -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-6 pt-28 pb-20 text-center sm:pt-36">
        <div className="mb-7 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary">
            <span className="relative flex size-1.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
            </span>
            Public beta — more features on the way
          </span>
        </div>
        <h1 className="mx-auto max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
          Own your auth.{' '}
          <span className="text-primary">Own your data.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          A production-grade, open-source auth package for Next.js with full
          database and code ownership, and a DX that doesn&apos;t suck.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            nativeButton={false}
            className="h-11 px-5 text-sm"
            render={
              <a
                href="https://github.com/SaiKaushikChintala/kavach-auth"
                target="_blank"
                rel="noopener noreferrer"
              />
            }
          >
            <GithubIcon className="size-4" />
            View on GitHub
          </Button>
          <Button
            size="lg"
            variant="outline"
            nativeButton={false}
            className="h-11 px-5 text-sm"
            render={<Link href="/docs" />}
          >
            Read the docs
          </Button>
        </div>
      </div>
    </section>
  )
}

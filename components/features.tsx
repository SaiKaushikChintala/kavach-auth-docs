import { Code2, Database, LayoutTemplate, Plug } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const FEATURES = [
  {
    icon: Database,
    title: 'Full DB Ownership',
    contrast: 'Unlike Clerk',
    description:
      'Your users, sessions, and tokens live in your database — not a vendor silo. Query it, back it up, migrate it. It is yours.',
  },
  {
    icon: Code2,
    title: 'Full Code Ownership',
    contrast: 'Unlike node_modules',
    description:
      'You clone the repo, so the real auth source lives in your project — not a dependency you can\'t see inside. Read it, edit it, make it yours.',
  },
  {
    icon: LayoutTemplate,
    title: 'Pre-built UI, Zero Boilerplate',
    contrast: 'Unlike NextAuth',
    description:
      'Ships with polished, accessible sign-in, sign-up, and OAuth components out of the box. Drop them in and customize with tokens.',
  },
  {
    icon: Plug,
    title: 'Provider-Agnostic',
    contrast: 'Works everywhere',
    description:
      'PostgreSQL through typed Prisma or Drizzle adapters — MySQL and SQLite via a Prisma driver-adapter swap. Change ORMs without rewriting your auth layer.',
  },
]

export function Features() {
  return (
    <section id="why" className="relative mx-auto max-w-6xl px-6 py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          Why Kavach
        </p>
        <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
          Auth that respects your stack
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Built for developers who refuse to hand over their most sensitive data
          to a third party.
        </p>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature, i) => (
          <Reveal key={feature.title} delay={i * 100}>
            <article className="group h-full rounded-2xl border border-border bg-card/50 p-6 transition-colors hover:border-primary/40">
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                <feature.icon
                  className="size-5 text-primary"
                  aria-hidden="true"
                />
              </div>
              <span className="mt-5 inline-block text-xs font-medium tracking-wide text-primary/80 uppercase">
                {feature.contrast}
              </span>
              <h3 className="mt-1.5 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

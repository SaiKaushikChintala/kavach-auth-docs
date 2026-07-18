import { Reveal } from '@/components/reveal'

function Line({ children }: { children: React.ReactNode }) {
  return <div className="whitespace-pre">{children}</div>
}

export function CodePreview() {
  return (
    <section id="setup" className="relative mx-auto max-w-6xl px-6 py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">
            Zero Boilerplate
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Clone it. It&apos;s your code.
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Clone the repo and the real auth code lands straight in your project
            — no black-box dependency. Point it at your database and Kavach
            handles sessions, refresh rotation, and secure cookies for you.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {[
              'Next.js App Router — ready to run',
              'Real source in your repo, not node_modules',
              'Bundled Prisma & Drizzle schema — one command to migrate',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="size-1.5 rounded-full bg-primary" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <div className="overflow-hidden rounded-2xl border border-border bg-card/70 shadow-2xl shadow-black/40 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-border/60 bg-background/40 px-4 py-3">
              <span className="size-3 rounded-full bg-destructive/70" />
              <span className="size-3 rounded-full bg-primary/50" />
              <span className="size-3 rounded-full bg-muted-foreground/40" />
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                Terminal
              </span>
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[0.7rem] leading-relaxed sm:p-5 sm:text-[0.8rem]">
              <code className="text-foreground">
                <Line>
                  <span className="text-muted-foreground">$</span> git clone
                  https://github.com/SaiKaushikChintala/kavach-auth my-app
                </Line>
                <Line>
                  <span className="text-muted-foreground">$</span> cd my-app
                  &amp;&amp; pnpm install
                </Line>
                <Line>{'\n'}</Line>
                <Line>
                  <span className="text-primary">✓</span> Auth code in{' '}
                  <span className="text-muted-foreground">lib/auth</span> and{' '}
                  <span className="text-muted-foreground">
                    components/auth
                  </span>
                </Line>
                <Line>
                  <span className="text-primary">✓</span> Config, proxy, and the
                  auth route included
                </Line>
                <Line>
                  <span className="text-primary">✓</span> Prisma &amp; Drizzle
                  schemas ready to push
                </Line>
              </code>
            </pre>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

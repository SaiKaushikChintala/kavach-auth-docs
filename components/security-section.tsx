import { Fingerprint, RefreshCw, ShieldAlert, Route } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const PRIMITIVES = [
  {
    icon: RefreshCw,
    title: 'Rotating Refresh Tokens',
    description:
      'Every refresh issues a new token and invalidates the old one, shutting down replay attacks automatically.',
  },
  {
    icon: Fingerprint,
    title: 'Device Fingerprinting',
    description:
      'Every refresh compares the device and IP signal against the session\'s stored fingerprint, flagging suspicious reuse without locking you out for switching networks.',
  },
  {
    icon: ShieldAlert,
    title: 'Replay Detection & Revocation',
    description:
      'If a stolen refresh token gets reused, Kavach revokes the entire token family — killing every session for that user instantly.',
  },
  {
    icon: Route,
    title: 'Edge Route Protection',
    description:
      'A fail-closed proxy verifies the RS256 token at the edge with Web Crypto — no database hit — bouncing unauthenticated users before your handlers ever execute.',
  },
]

export function SecuritySection() {
  return (
    <section
      id="security"
      className="relative border-y border-border/60 bg-card/20"
    >
      <div className="mx-auto max-w-6xl px-6 py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-primary uppercase">
            Security Primitives
          </p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Hardened by default
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            The defense-in-depth building blocks most auth libraries make you
            bolt on yourself.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {PRIMITIVES.map((item, i) => (
            <Reveal key={item.title} delay={i * 80}>
              <div className="flex h-full items-start gap-4 rounded-2xl border border-border bg-background/40 p-6">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 ring-1 ring-primary/20">
                  <item.icon
                    className="size-5 text-primary"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

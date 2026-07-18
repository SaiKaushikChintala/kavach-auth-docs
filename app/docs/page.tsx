import { CodeBlock } from '@/components/docs/code-block'

// ─── Layout primitives ─────────────────────────────────────────────────────

function Category({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="scroll-mt-24 border-t border-border/50 pt-12 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
      {children}
    </h2>
  )
}

function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="group scroll-mt-24">
      <h3 className="flex items-center gap-2 text-2xl font-semibold tracking-tight sm:text-[1.7rem]">
        {title}
        <a
          href={`#${id}`}
          aria-label={`Link to ${title}`}
          className="text-lg font-normal text-primary/50 opacity-0 transition-opacity group-hover:opacity-100 hover:text-primary"
        >
          #
        </a>
      </h3>
      <div className="mt-4">{children}</div>
    </section>
  )
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
      {children}
    </p>
  )
}

function H4({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="mt-8 text-base font-semibold tracking-tight">{children}</h4>
  )
}

function C({ children }: { children: React.ReactNode }) {
  return (
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground">
      {children}
    </code>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-4 rounded-xl border border-primary/25 bg-primary/5 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
      {children}
    </div>
  )
}

function Steps({ children }: { children: React.ReactNode }) {
  return (
    <ol className="mt-4 ml-4 list-decimal space-y-1.5 text-sm leading-relaxed text-muted-foreground marker:text-muted-foreground/60">
      {children}
    </ol>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2 text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
          {item}
        </li>
      ))}
    </ul>
  )
}

// Two-column reference table — used for options, env vars, models, selectors.
function Table({
  head,
  rows,
}: {
  head: string[]
  rows: React.ReactNode[][]
}) {
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left text-muted-foreground">
            {head.map((h) => (
              <th key={h} className="py-2 pr-4 font-medium whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="align-top">
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-border/50">
              {row.map((cell, j) => (
                <td key={j} className="py-2.5 pr-4 text-muted-foreground">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Mono({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-[0.78rem] text-foreground">{children}</code>
  )
}

function Type({ children }: { children: React.ReactNode }) {
  return (
    <code className="font-mono text-[0.78rem] text-primary/80">{children}</code>
  )
}

// Definition list — signature above, description below.
function Defs({ items }: { items: [string, string][] }) {
  return (
    <ul className="mt-4 space-y-2 text-muted-foreground">
      {items.map(([sig, desc]) => (
        <li key={sig} className="flex flex-col gap-0.5">
          <code className="font-mono text-[0.8rem] text-foreground">{sig}</code>
          <span className="text-sm leading-relaxed">{desc}</span>
        </li>
      ))}
    </ul>
  )
}

// One row per provider — keeps the callback-URL callout consistent.
function Callback({ provider }: { provider: string }) {
  return (
    <Note>
      <div className="space-y-1.5">
        <div>
          Homepage / app URL: <C>https://yourapp.com</C> (
          <C>http://localhost:3000</C> for local dev)
        </div>
        <div>
          Redirect / callback URL:{' '}
          <C>{`https://yourapp.com/api/auth/callback/${provider}`}</C> (
          <C>{`http://localhost:3000/api/auth/callback/${provider}`}</C> for
          local dev)
        </div>
      </div>
    </Note>
  )
}

export default function DocsPage() {
  return (
    <div className="max-w-3xl space-y-8">
      <header className="pb-2">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          Documentation
        </p>
        <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight">
          Kavach Auth
        </h1>
        <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
          Full-stack authentication for Next.js — OAuth, passwords, sessions,
          rate limiting, and email flows — that lives in your database and your
          codebase.
        </p>
      </header>

      {/* ─── Getting Started ─────────────────────────────────────────── */}
      <Category>Getting Started</Category>

      <Section id="introduction" title="Introduction">
        <P>
          Kavach is a production-grade authentication toolkit for the Next.js
          App Router. Unlike hosted providers, every user, session, and token
          lives in <em>your</em> database through a typed adapter — and the auth
          code lives in your repo as source you own and can edit, not a
          black-box dependency.
        </P>
        <P>What you get out of the box:</P>
        <Bullets
          items={[
            'Password auth (Argon2id) and six OAuth providers, plus a generic OIDC provider for any corporate IdP',
            'RS256 access tokens verified at the edge — no database hit per request',
            'Rotating refresh tokens with replay detection, token-family revocation, and a grace window for benign races',
            'Zero-downtime signing-key rotation',
            'Built-in, pluggable rate limiting that throttles sign-in before the password hash runs',
            'A persisted security-event audit log with lifecycle hooks',
            'One session per device, with a list-and-revoke UI showing location and last use',
            'Email verification, password reset, and a verified email-change flow',
            'Pre-built, themeable sign-in, sign-up, and account-management components',
            'Fail-closed route protection in a single proxy file',
          ]}
        />
        <Note>
          Kavach is in <strong>public beta</strong>. The security model is
          settled and the API is stable, but it hasn&apos;t yet been through an
          independent security audit — read the code before you rely on it. That
          is, after all, the point.
        </Note>
      </Section>

      <Section id="installation" title="Installation">
        <P>
          Kavach isn&apos;t installed from npm. You clone the repository so the
          auth code lands in your repo as source you can read and edit.
        </P>
        <CodeBlock
          label="terminal"
          code={`git clone https://github.com/SaiKaushikChintala/kavach-auth my-app
cd my-app
pnpm install`}
        />
        <Note>
          On GitHub you can also click <C>Use this template</C> for a fresh repo
          with its own history.
        </Note>

        <H4>1. Generate signing keys</H4>
        <P>
          Kavach signs access tokens with RS256. Generate an RSA key pair and
          put both halves in <C>.env</C> (copy <C>.env.example</C> first).
        </P>
        <CodeBlock
          label="terminal"
          code={`openssl genpkey -algorithm RSA -pkcs8 -out private.pem -pkeyopt rsa_keygen_bits:2048
openssl pkey -in private.pem -pubout -out public.pem`}
        />
        <P>
          Paste each key as a <strong>single line</strong>, with a literal{' '}
          <C>\n</C> in place of every newline, wrapped in double quotes.
        </P>
        <CodeBlock
          label=".env"
          code={`KAVACH_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\n...\\n-----END PRIVATE KEY-----"
KAVACH_PUBLIC_KEY="-----BEGIN PUBLIC KEY-----\\n...\\n-----END PUBLIC KEY-----"

DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
NEXT_PUBLIC_APP_URL="http://localhost:3000"`}
        />
        <Note>
          Tip for collapsing a PEM into one <C>\n</C> line:{' '}
          <C>{`awk 'NF{printf "%s\\\\n",$0}' private.pem`}</C>
        </Note>

        <H4>2. Migrate and run</H4>
        <P>
          Point <C>DATABASE_URL</C> at your database, create the auth tables
          with the default Prisma adapter, then start the app. On Drizzle, run{' '}
          <C>pnpm drizzle-kit push</C> in place of the Prisma command.
        </P>
        <CodeBlock
          label="terminal"
          code={`pnpm prisma db push
pnpm dev`}
        />
      </Section>

      <Section id="quick-start" title="Quick Start">
        <P>
          The template ships these four files already wired. Here&apos;s what
          each does, using the local <C>@/lib/auth</C> and{' '}
          <C>@/components/auth</C> paths.
        </P>

        <H4>1. Config — kavach.config.ts</H4>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { defineConfig, google, password, databaseRateLimiter } from '@/lib/auth'
import { createPrismaAdapter } from '@/lib/auth/adapters/prisma'

import { prisma } from '@/lib/prisma'

const adapter = createPrismaAdapter(prisma)

export const kavach = defineConfig({
  adapter,
  providers: [
    password(),
    google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  pages: { signIn: '/sign-in', afterSignIn: '/', afterSignOut: '/' },
  baseUrl: process.env.NEXT_PUBLIC_APP_URL,
  rateLimit: { limiter: databaseRateLimiter(adapter) },
})`}
        />

        <H4>2. Route handler — app/api/auth/[...kavach]/route.ts</H4>
        <CodeBlock
          label="route.ts"
          code={`import { handlers } from '@/lib/auth/handlers'
import { kavach } from '@/kavach.config'

export const { GET, POST, PATCH, DELETE } = handlers(kavach)`}
        />

        <H4>3. Proxy — proxy.ts</H4>
        <CodeBlock
          label="proxy.ts"
          code={`import { authMiddleware } from '@/lib/auth/middleware'

export default authMiddleware({
  publicRoutes: [
    '/sign-in',
    '/sign-up',
    '/forgot-password',
    '/reset-password',
    '/api/cron/:path*',
  ],
  signInPage: '/sign-in',
  authRoutes: ['/sign-in', '/sign-up'],
  afterSignInPage: '/',
})

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}`}
        />
        <Note>
          The proxy fails closed — anything not in <C>publicRoutes</C> requires
          auth, so the template&apos;s home page is gated. Add{' '}
          <C>&apos;/&apos;</C> if your landing page should be public.
        </Note>

        <H4>4. Provider — app/layout.tsx</H4>
        <CodeBlock
          label="app/layout.tsx"
          code={`import { AuthProvider } from '@/components/auth'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}`}
        />
      </Section>

      {/* ─── Core Concepts ───────────────────────────────────────────── */}
      <Category>Core Concepts</Category>

      <Section id="how-it-works" title="How It Works">
        <P>
          Kavach uses a two-token model. A short-lived{' '}
          <strong>access token</strong> proves who you are on every request; a
          long-lived <strong>refresh token</strong> mints new access tokens
          without asking you to sign in again.
        </P>

        <H4>Access token</H4>
        <P>
          An RS256-signed JWT, valid 15 minutes, stored in the httpOnly{' '}
          <C>kavach-access-token</C> cookie. It&apos;s verified with the{' '}
          <em>public</em> key using Web Crypto — so the proxy (edge) and server
          components can authenticate a request with no database round-trip and
          no shared secret.
        </P>

        <H4>Refresh token &amp; rotation</H4>
        <P>
          A random 384-bit token stored in the database and in the httpOnly{' '}
          <C>kavach-refresh-token</C> cookie, scoped to{' '}
          <C>/api/auth/refresh</C> so it never rides along with page requests.
          When the access token expires, the client silently calls refresh: the
          old token is rotated — kept and marked used so a later replay is
          caught — and a new one issued. Every refresh belongs to a{' '}
          <strong>token family</strong>.
        </P>

        <H4>Replay detection</H4>
        <P>
          If a refresh token that was already rotated is presented again — the
          signature of a stolen token — Kavach revokes the entire family and
          signs out every session for that user. A theft can&apos;t outlive one
          rotation.
        </P>
        <Note>
          A <strong>10-second reuse-grace window</strong> keeps this from
          misfiring on innocent races: two tabs refreshing with the same token
          moments apart get the same already-issued successor instead of a
          global sign-out. A token replayed later than that still triggers the
          full family revocation, and the event lands in the audit trail as{' '}
          <C>token_replay</C>. On the client, refreshes are also serialized
          across tabs with the Web Locks API.
        </Note>

        <H4>Device fingerprinting</H4>
        <P>
          Each session stores a SHA-256 of user-agent + IP. It&apos;s re-checked
          on every refresh, but a mismatch does <em>not</em> hard-reject —
          mobile networks and VPNs change IPs legitimately. Instead it surfaces
          as a <C>fingerprint_changed</C> security event so you can alert or
          step up authentication.
        </P>

        <H4>Cookies at a glance</H4>
        <Table
          head={['Cookie', 'Purpose']}
          rows={[
            ['kavach-access-token', 'RS256 JWT, httpOnly, 15 min'],
            [
              'kavach-refresh-token',
              'Rotating refresh token, httpOnly, path-scoped to /api/auth/refresh',
            ],
            ['kavach-csrf', 'Double-submit CSRF token, JS-readable, SameSite=Strict'],
            ['kavach-device-id', 'Persistent per-browser-profile id, httpOnly, 1 year'],
            [
              'kavach-oauth-state / -verifier / -provider / -intent',
              'Short-lived (10 min) OAuth flow state, httpOnly',
            ],
          ].map(([name, purpose]) => [<Mono key={name}>{name}</Mono>, purpose])}
        />
        <P>All cookies are flagged {'`Secure`'} automatically in production.</P>
      </Section>

      <Section id="key-rotation" title="Key Rotation">
        <P>
          Signing keys need replacing eventually — a leaked <C>.env</C>, an
          offboarding, or plain hygiene. Kavach makes that a non-event: every
          token carries a <C>kid</C> (key id) in its header, and verification
          runs against a <strong>keyset</strong> rather than a single key.
        </P>
        <Table
          head={['Variable', 'Role']}
          rows={[
            ['KAVACH_PRIVATE_KEY', 'Signs new tokens'],
            ['KAVACH_PUBLIC_KEY', 'Verifies, and is published in JWKS'],
            [
              'KAVACH_PUBLIC_KEY_PREVIOUS',
              'Optional — the outgoing public key, kept only for the rotation window',
            ],
          ].map(([name, role]) => [<Mono key={name}>{name}</Mono>, role])}
        />

        <H4>Rotating with zero sign-outs</H4>
        <Steps>
          <li>Generate a fresh key pair.</li>
          <li>
            Move the current public key into <C>KAVACH_PUBLIC_KEY_PREVIOUS</C>.
          </li>
          <li>
            Set the new pair as <C>KAVACH_PRIVATE_KEY</C> /{' '}
            <C>KAVACH_PUBLIC_KEY</C> and deploy. New tokens sign with the new
            key; tokens already in the wild still verify against the previous
            one.
          </li>
          <li>
            After 15 minutes — the maximum access-token lifetime — no live token
            references the old key. Unset <C>KAVACH_PUBLIC_KEY_PREVIOUS</C> on
            the next deploy.
          </li>
        </Steps>
        <Note>
          <C>GET /api/auth/jwks</C> serves every verification key with its{' '}
          <C>kid</C>, so third-party services verifying your tokens pick up the
          rotation automatically.
        </Note>
      </Section>

      <Section id="account-linking" title="Account Linking">
        <P>
          One person can sign in several ways — password, Google, GitHub, a
          corporate IdP — all on one account. Kavach keys accounts by{' '}
          <strong>provider identity</strong> (<C>provider</C> +{' '}
          <C>providerAccountId</C>), never by email, and it does{' '}
          <strong>not</strong> auto-merge accounts that happen to share an
          address. Attaching a second provider is always an explicit,
          signed-in action.
        </P>

        <H4>Why not link by email?</H4>
        <P>
          Auto-linking by email is the classic <em>pre-account hijacking</em>{' '}
          vector: a provider that lets someone claim an unverified address would
          let an attacker link into a victim&apos;s existing account. Not every
          provider even returns an email (Apple&apos;s relay, some OIDC issuers),
          so email is both unsafe and unreliable as a merge key. Kavach avoids
          it entirely.
        </P>

        <H4>Sign in / sign up</H4>
        <Steps>
          <li>
            The provider identity is already linked → sign that user in.
          </li>
          <li>
            Not linked, on the <em>sign-in</em> page → <C>NoAccountError</C>{' '}
            (redirect to sign-up with <C>?error=no_account</C>). Kavach never
            silently creates an account.
          </li>
          <li>
            Not linked, on the <em>sign-up</em> page → create a new user. This
            needs an email; if the provider withholds one, or the email already
            belongs to someone, Kavach returns <C>AccountExistsError</C> and
            asks the user to sign in and connect the provider from settings.
          </li>
        </Steps>
        <P>
          Emails are normalized (trimmed and lowercased) at every entry point,
          so <C>John@Gmail.com</C> and <C>john@gmail.com</C> are never treated
          as different people.
        </P>

        <H4>Connecting a provider</H4>
        <P>
          A signed-in user connects another provider from the account UI (the{' '}
          <C>&lt;UserProfile /&gt;</C> “Connected accounts” section, or your own
          call to <C>connectAccount(provider)</C>). That starts an OAuth flow
          with <C>intent=link</C> which attaches the provider to the{' '}
          <strong>current session&apos;s user regardless of email</strong> — so
          no-email providers work here. If the provider identity is already
          connected to someone else, Kavach refuses rather than reassign it.
        </P>
        <CodeBlock
          label="app/account/page.tsx"
          code={`import { UserProfile } from '@/components/auth'

export default function AccountPage() {
  return (
    <UserProfile
      forgotPasswordUrl="/forgot-password"
      providers={['google', 'github']}  // offered under "Connected accounts"
    />
  )
}`}
        />
        <Note>
          Unlinking doesn&apos;t prompt for a password — it&apos;s rejected
          with <C>LastAuthMethodError</C> if it would leave the account with
          no way to sign in, which is the one thing that actually matters
          here.
        </Note>
      </Section>

      <Section id="email-flows" title="Email Flows">
        <P>
          Three flows ride on the <C>email</C> callbacks. All of them store only
          a SHA-256 hash of the token, enforce a 60-second per-user resend
          cooldown, and treat every token as single-use.
        </P>

        <H4>Password reset</H4>
        <Steps>
          <li>
            User submits their email on <C>/forgot-password</C> →{' '}
            <C>POST /api/auth/send-password-reset</C>. The response is always{' '}
            <C>ok</C> — it never reveals whether an account exists, and it
            silently no-ops for OAuth-only accounts so it can&apos;t leak which
            accounts have passwords.
          </li>
          <li>
            Your <C>sendPasswordReset</C> callback receives a link to{' '}
            <C>/reset-password?token=…</C>, valid for <strong>1 hour</strong>.
          </li>
          <li>
            The page posts the token and new password to{' '}
            <C>POST /api/auth/reset-password</C>. On success, every session is
            revoked — the user signs in fresh with the new password.
          </li>
        </Steps>

        <H4>Email verification</H4>
        <Steps>
          <li>
            A signed-in, unverified user triggers{' '}
            <C>POST /api/auth/send-verification</C> (the{' '}
            <C>VerifyEmailBanner</C> does this).
          </li>
          <li>
            Your <C>sendVerification</C> callback receives a{' '}
            <C>/api/auth/verify-email?token=…</C> link, valid for{' '}
            <strong>24 hours</strong>.
          </li>
          <li>
            Clicking it marks the email verified and redirects to{' '}
            <C>afterSignIn</C> with <C>?verified=true</C>.
          </li>
        </Steps>

        <H4>Email change</H4>
        <P>
          Changing the address is a two-step flow, because the email is the
          account&apos;s identity key.
        </P>
        <Steps>
          <li>
            The user submits a new address (and their current password) →{' '}
            <C>POST /api/auth/send-email-change</C>. The address is validated
            and checked for availability.
          </li>
          <li>
            <C>sendEmailChange</C> sends a confirmation link to the{' '}
            <strong>new</strong> address — clicking it is what proves ownership.
            Simultaneously, <C>sendEmailChangeNotice</C> warns the{' '}
            <strong>old</strong> address that a change was requested: if this
            wasn&apos;t the owner, that&apos;s their alarm bell.
          </li>
          <li>
            <C>GET /api/auth/confirm-email-change</C> commits it — re-checking
            availability at commit time in case the address was taken in
            between — marks the new address verified, and redirects with{' '}
            <C>?email_changed=true</C>. Nothing changes until this step.
          </li>
        </Steps>
      </Section>

      {/* ─── Configuration ───────────────────────────────────────────── */}
      <Category>Configuration</Category>

      <Section id="configuration" title="defineConfig">
        <P>
          <C>defineConfig</C> is the single source of truth for your auth setup.
          Only <C>adapter</C> and <C>providers</C> are required.
        </P>
        <Table
          head={['Option', 'Type', 'Description']}
          rows={[
            ['adapter', 'AuthAdapter', 'Database adapter (Prisma or Drizzle). Required.'],
            ['providers', 'Provider[]', 'One or more auth providers. Required.'],
            ['baseUrl', 'string', 'Public app URL — used for OAuth redirects and email links.'],
            ['session.maxAge', 'number', 'Refresh-token lifetime in seconds. Default 30 days.'],
            ['session.maxSessions', 'number', 'Max concurrent sessions per user. Default 5.'],
            ['pages.signIn', 'string', 'Where unauthenticated users are sent. Default /sign-in.'],
            ['pages.signUp', 'string', 'Where no-account OAuth sign-ins are sent.'],
            ['pages.afterSignIn', 'string', 'Redirect target after a successful sign-in.'],
            ['pages.afterSignOut', 'string', 'Redirect target after sign-out.'],
            ['pages.account', 'string', 'Where the "Connect account" flow returns to. Default /account.'],
            [
              'allowedOrigins',
              'string[]',
              'Origins allowed to make mutating requests. Defaults to [baseUrl].',
            ],
            ['email', 'object', 'Four callbacks — see Email.'],
            ['events', 'object', 'Audit hook and lifecycle callbacks — see Events.'],
            ['rateLimit', 'object', 'Limiter and rules — see Rate Limiting. Omit to disable.'],
          ].map(([opt, type, desc]) => [
            <Mono key={opt}>{opt}</Mono>,
            <Type key={`${opt}-t`}>{type}</Type>,
            desc,
          ])}
        />
      </Section>

      <Section id="sessions" title="Sessions">
        <P>
          Kavach keeps <strong>one session per browser profile</strong>. A
          persistent device cookie means signing in again on the same profile
          replaces its session instead of stacking a new one, while a different
          browser or device gets its own. <C>maxSessions</C> caps the total and
          evicts the oldest when exceeded.
        </P>
        <CodeBlock
          label="kavach.config.ts"
          code={`session: {
  maxAge: 60 * 60 * 24 * 30, // 30 days — refresh-token lifetime
  maxSessions: 5,            // concurrent sessions per user
}`}
        />
        <P>
          Users can see and revoke their own sessions through the server helpers
          (<C>getSessions</C>, <C>revokeSession</C>) or the bundled{' '}
          <C>&lt;UserProfile /&gt;</C>, which shows each device as{' '}
          <em>“Chrome on Windows · Hyderabad, IN · last used 2 hours ago”</em>.
          The location comes from edge geo headers captured at sign-in; the raw
          refresh token, token family, and fingerprint are never sent to the
          client.
        </P>
      </Section>

      <Section id="rate-limiting" title="Rate Limiting">
        <P>
          Sign-in runs a 64 MB Argon2id hash on every attempt — without a
          throttle that&apos;s both a credential-stuffing surface and a CPU/memory
          denial-of-service vector. Kavach ships rate limiting built in, and it
          runs <strong>before</strong> the hash: a flood is rejected by a cheap
          counter, never by expensive work.
        </P>

        <H4>Picking a store</H4>
        <P>
          A limiter is one function, swapped in <C>kavach.config.ts</C> exactly
          like the database adapter.
        </P>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { databaseRateLimiter, memoryRateLimiter } from '@/lib/auth'

const adapter = createPrismaAdapter(prisma)

rateLimit: { limiter: databaseRateLimiter(adapter) },  // default — uses your DB
// rateLimit: { limiter: memoryRateLimiter() },        // single-node / dev
// omit rateLimit entirely to disable`}
        />
        <Table
          head={['Limiter', 'Use it when']}
          rows={[
            [
              'databaseRateLimiter(adapter)',
              'Default. Reuses your auth database — no extra service, and correct across serverless instances (the counter is one atomic upsert).',
            ],
            [
              'memoryRateLimiter()',
              'Single-node or VPS deploys, and local dev. Zero dependencies, but on serverless each instance counts separately and resets on cold start.',
            ],
            [
              'Custom',
              'Any function matching the RateLimiter type — an Upstash Redis recipe is in lib/auth/rate-limit/index.ts.',
            ],
          ].map(([name, when]) => [<Mono key={name}>{name}</Mono>, when])}
        />

        <H4>What&apos;s limited</H4>
        <P>
          Each attempt is counted against two keys — <strong>per-IP</strong> and{' '}
          <strong>per-account</strong> — so neither one source hammering the
          endpoint nor many sources targeting a single account gets through.
          Whichever trips first returns <C>429</C>.
        </P>
        <Table
          head={['Action', 'Routes', 'Default']}
          rows={[
            ['signin', '/api/auth/signin', '10 / 5 min'],
            ['signup', '/api/auth/signup', '5 / hour'],
            [
              'email',
              'send-verification, send-password-reset, send-email-change',
              '5 / hour',
            ],
          ].map(([a, r, d]) => [
            <Mono key={a}>{a}</Mono>,
            <span key={`${a}-r`} className="text-[0.8rem]">
              {r}
            </span>,
            <Type key={`${a}-d`}>{d}</Type>,
          ])}
        />
        <CodeBlock
          label="kavach.config.ts"
          code={`rateLimit: {
  limiter: databaseRateLimiter(adapter),
  rules: {
    signin: { limit: 5, windowSec: 900 },  // stricter: 5 per 15 min
  },
}`}
        />
        <Note>
          The email routes also carry a 60-second <em>per-user</em> cooldown
          independent of rate limiting. And a limiter backend error{' '}
          <strong>fails open</strong> — a store hiccup logs a warning and allows
          the request, because a rate limiter must never lock everyone out of
          signing in.
        </Note>
      </Section>

      <Section id="email" title="Email">
        <P>
          Kavach never sends email itself — it calls four callbacks and lets you
          decide the transport. The callbacks live in{' '}
          <C>lib/auth-emails.ts</C> and are imported into <C>kavach.config.ts</C>
          , so the config stays a short manifest. Each renders the shared
          template and sends via <strong>Resend</strong> through{' '}
          <C>lib/email.ts</C>, which falls back to logging to the console when{' '}
          <C>RESEND_API_KEY</C> is unset.
        </P>
        <Defs
          items={[
            ['sendVerification({ to, url, token })', 'Confirm a new account’s email address.'],
            ['sendPasswordReset({ to, url, token })', 'Reset link, valid 1 hour.'],
            [
              'sendEmailChange({ to, url, token, newEmail })',
              'Confirmation sent to the NEW address — clicking it commits the change.',
            ],
            [
              'sendEmailChangeNotice({ to, newEmail })',
              'Security notice sent to the OLD address when a change is requested.',
            ],
          ]}
        />

        <H4>Set up Resend</H4>
        <Steps>
          <li>
            Create an API key at <C>resend.com/api-keys</C> and set it as{' '}
            <C>RESEND_API_KEY</C>.
          </li>
          <li>
            <strong>Development:</strong> Resend&apos;s sandbox (no verified
            domain) only delivers to your own account email — set{' '}
            <C>DEV_EMAIL</C> to that address so test sends actually arrive.
          </li>
          <li>
            <strong>Production:</strong> verify a domain in Resend, then set{' '}
            <C>EMAIL_FROM</C> to an address on it. It defaults to{' '}
            <C>onboarding@resend.dev</C>.
          </li>
        </Steps>

        <H4>Templates</H4>
        <P>
          <C>renderEmail()</C> in <C>lib/email.ts</C> is a shared, inline-styled
          HTML layout used by all four emails: your product name (from{' '}
          <C>EMAIL_PRODUCT_NAME</C>), a real button, the URL also printed as
          plain text so recipients can see where it leads before clicking, and
          an “ignore this” footer. Edit it once and every auth email follows.
        </P>

        <H4>Swap in another provider</H4>
        <P>
          To use Nodemailer, SES, Postmark, or anything else, edit{' '}
          <C>lib/email.ts</C> (or edit the callback bodies in{' '}
          <C>lib/auth-emails.ts</C>). Each callback receives the recipient (
          <C>to</C>), a ready-to-use <C>url</C>, and the raw <C>token</C> if you
          want to build your own link.
        </P>
        <CodeBlock
          label="lib/auth-emails.ts"
          code={`export const sendVerification: SendVerificationEmailFn = async ({ to, url }) => {
  await sendEmail({
    to,
    subject: 'Verify your email',
    html: renderEmail({
      heading: 'Verify your email',
      body: 'Confirm your address to finish setting up your account.',
      buttonText: 'Verify email',
      url,
    }),
  })
}
// sendPasswordReset, sendEmailChange, sendEmailChangeNotice …`}
        />
      </Section>

      <Section id="events" title="Events & Audit Log">
        <P>
          Kavach records the moments that matter in an incident to a{' '}
          <C>SecurityEvent</C> table, and hands each one to your callbacks so
          you can alert, notify, or ship them onward. Writes are best-effort by
          design — an audit failure never turns a successful sign-in into an
          error.
        </P>

        <H4>Event types</H4>
        <Table
          head={['Event', 'Fires when']}
          rows={[
            ['signin / signup / signout', 'Any method — metadata records which (password, google, …)'],
            ['token_replay', 'A rotated refresh token was reused — theft signal, all sessions killed'],
            ['fingerprint_changed', 'A refresh arrived from a new user-agent/IP fingerprint'],
            ['password_changed / password_reset', 'Credentials changed — all sessions revoked'],
            ['session_revoked / all_sessions_revoked', 'A device was signed out'],
            ['provider_linked / provider_unlinked', 'An OAuth account was attached or removed'],
            ['email_change_requested / email_changed', 'The account’s identity address moved'],
            ['account_deleted', 'Callback only — the row would cascade away with the user'],
          ].map(([e, w]) => [<Mono key={e}>{e}</Mono>, w])}
        />

        <H4>Hooks</H4>
        <P>
          <C>onSecurityEvent</C> receives every event; the named callbacks are
          sugar for the common lifecycle moments so you don&apos;t have to switch
          on <C>event.type</C>.
        </P>
        <CodeBlock
          label="kavach.config.ts"
          code={`events: {
  onSecurityEvent: async (e) => {
    if (e.type === 'token_replay') await alertSecurityTeam(e)
  },
  onUserCreated: async (e) => await addToMailingList(e.userId),
  onSignIn: async (e) => await track('sign_in', e),
  onSignOut: async (e) => {},
  onAccountDeleted: async (e) => await removeFromCrm(e.userId),
}`}
        />
        <P>
          Each event carries <C>userId</C>, <C>type</C>, <C>ipAddress</C>,{' '}
          <C>userAgent</C>, and a JSON <C>metadata</C> string. Read a user&apos;s
          own trail with the <C>getSecurityEvents()</C> server helper.
        </P>
      </Section>

      <Section id="environment" title="Environment Variables">
        <P>
          Every variable Kavach reads, in one place. Provider credentials are
          only needed for the providers you actually enable.
        </P>
        <Table
          head={['Variable', 'Description']}
          rows={[
            ['KAVACH_PRIVATE_KEY', 'RS256 private key (PEM, single line). Required.'],
            ['KAVACH_PUBLIC_KEY', 'RS256 public key (PEM, single line). Required.'],
            [
              'KAVACH_PUBLIC_KEY_PREVIOUS',
              'Optional — the outgoing public key during a rotation window.',
            ],
            ['DATABASE_URL', 'Database connection string. Required.'],
            [
              'NEXT_PUBLIC_APP_URL',
              'Public app URL — OAuth redirects and email links. Required.',
            ],
            ['CRON_SECRET', 'Protects /api/cron/cleanup. Required for the cleanup job.'],
            ['RESEND_API_KEY', 'Resend API key. Omit to log emails to the console instead.'],
            [
              'EMAIL_FROM / DEV_EMAIL',
              'Sender address (default onboarding@resend.dev) and a dev-only recipient override.',
            ],
            ['EMAIL_PRODUCT_NAME', 'Optional — product name shown at the top of auth emails.'],
            [
              'GOOGLE_CLIENT_ID / _SECRET',
              'Per enabled OAuth provider (GITHUB_, MICROSOFT_, APPLE_, FACEBOOK_, LINKEDIN_).',
            ],
            [
              'NEXT_PUBLIC_SIGN_IN_PATH',
              'Optional — override auth route paths (also _SIGN_UP_, _AFTER_SIGN_IN_, _AFTER_SIGN_OUT_, _ACCOUNT_).',
            ],
          ].map(([name, desc]) => [<Mono key={name}>{name}</Mono>, desc])}
        />
      </Section>

      {/* ─── Database ────────────────────────────────────────────────── */}
      <Category>Database</Category>

      <Section id="database" title="Database Overview">
        <P>
          Kavach talks to your database through an <C>AuthAdapter</C> — a typed
          interface covering users, sessions, token families, OAuth accounts,
          verification tokens, security events, and rate-limit counters. Two
          adapters ship in the box; you can also write your own.
        </P>
        <Bullets
          items={[
            'Prisma adapter — PostgreSQL out of the box; MySQL or SQLite by swapping the driver adapter (models unchanged)',
            'Drizzle adapter — PostgreSQL (the shipped schema targets Postgres; port it for other dialects)',
            'Custom — implement the AuthAdapter interface against any store',
          ]}
        />
        <P>
          Whichever you choose, the rest of Kavach is unaware of it — swapping
          engines never touches your auth logic.
        </P>
        <Note>
          Two adapter methods are optional:{' '}
          <C>incrementRateLimit</C> (only needed by{' '}
          <C>databaseRateLimiter</C>) and nothing else — so an existing custom
          adapter keeps working, and can opt into database rate limiting when it
          wants to.
        </Note>
      </Section>

      <Section id="prisma" title="Prisma">
        <P>
          The template&apos;s <C>prisma/schema.prisma</C> already defines the
          required models. Point the datasource at your database, migrate, and
          instantiate the client with a driver adapter.
        </P>
        <CodeBlock label="terminal" code={`pnpm prisma db push`} />
        <CodeBlock
          label="lib/prisma.ts"
          code={`import { PrismaPg } from '@prisma/adapter-pg'

import { PrismaClient } from '@/.generated/prisma/client'

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })

export const prisma = globalForPrisma.prisma ?? new PrismaClient({ adapter })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma`}
        />
        <CodeBlock
          label="kavach.config.ts"
          code={`import { createPrismaAdapter } from '@/lib/auth/adapters/prisma'
import { prisma } from '@/lib/prisma'

const adapter = createPrismaAdapter(prisma)`}
        />
        <Note>
          Using MySQL or SQLite? Change the <C>provider</C> in your datasource
          block and swap the driver adapter (<C>@prisma/adapter-mariadb</C>,{' '}
          <C>@prisma/adapter-better-sqlite3</C>). The models are unchanged.
        </Note>
      </Section>

      <Section id="drizzle" title="Drizzle">
        <P>
          The template ships Drizzle already wired alongside Prisma —{' '}
          <C>drizzle/schema.ts</C> (the same eight tables as{' '}
          <C>prisma/schema.prisma</C>), <C>lib/drizzle.ts</C> (the client), and{' '}
          <C>drizzle.config.ts</C>. Switching is a one-line change in{' '}
          <C>kavach.config.ts</C> — you only keep the ORM you use.
        </P>

        <H4>1. Point the config at the Drizzle adapter</H4>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { createDrizzleAdapter } from '@/lib/auth/adapters/drizzle'
import { db } from '@/lib/drizzle'
import { schema } from '@/drizzle/schema'

const adapter = createDrizzleAdapter(db, schema)`}
        />

        <H4>2. Create the tables</H4>
        <CodeBlock
          label="terminal"
          code={`pnpm drizzle-kit push
# or, for tracked migrations:
pnpm drizzle-kit generate && pnpm drizzle-kit migrate`}
        />
        <Note>
          The Drizzle tables use the same PascalCase names and columns as the
          Prisma models, so both adapters run against the exact same database —
          you can switch without a migration.
        </Note>
      </Section>

      <Section id="schema" title="Schema">
        <P>
          Eight models back the whole system. Passwords, OAuth accounts, and
          verification tokens live in separate tables so an OAuth-only user
          never has a password row, and tokens are revocable in isolation.
          Everything user-owned cascades on delete — real erasure, not a soft
          flag.
        </P>
        <Table
          head={['Model', 'Holds']}
          rows={[
            ['User', 'Identity — email, name, image, locale, verified flag'],
            ['Password', 'Argon2id hash (one row per password user)'],
            ['Session', 'Refresh token, device id, fingerprint, geo location, expiry'],
            ['TokenFamily', 'Groups rotated refresh tokens for replay detection'],
            ['Account', 'A linked OAuth account (provider + provider id)'],
            [
              'VerificationToken',
              'Hashed tokens for email verify, password reset & email change',
            ],
            ['SecurityEvent', 'Audit trail — sign-ins, replay detections, password changes'],
            ['RateLimit', 'Fixed-window counters for the database rate limiter'],
          ].map(([m, h]) => [<Mono key={m}>{m}</Mono>, h])}
        />
      </Section>

      <Section id="cleanup" title="Cleanup Job">
        <P>
          Rotated refresh tokens are kept on purpose — that&apos;s what makes
          replay detection work — so the <C>Session</C> table accumulates
          tombstones by design. A scheduled sweep prunes them along with used
          tokens, orphaned families, and expired rate-limit counters.
        </P>
        <CodeBlock
          label="vercel.json"
          code={`{
  "crons": [{ "path": "/api/cron/cleanup", "schedule": "0 4 * * *" }]
}`}
        />
        <P>
          The route is guarded by <C>CRON_SECRET</C>: Vercel Cron sends it
          automatically as <C>Authorization: Bearer $CRON_SECRET</C>. Any other
          scheduler works the same way — just send the header. Without the
          secret set, the route returns <C>503</C> and cleanup is disabled.
        </P>
        <Defs
          items={[
            ['Expired sessions', 'Including rotation tombstones past their expiry'],
            ['Verification tokens', 'Used or expired'],
            ['Token families', 'Those with no sessions left'],
            ['Rate-limit rows', 'Windows that have closed'],
          ]}
        />
        <Note>
          <C>/api/cron/:path*</C> must stay in <C>publicRoutes</C> — the
          fail-closed proxy would otherwise redirect the cron request to your
          sign-in page. The route authenticates itself with the secret.
        </Note>
      </Section>

      {/* ─── Providers ───────────────────────────────────────────────── */}
      <Category>Providers</Category>

      <Section id="providers-overview" title="At a Glance">
        <P>
          Eight ways in ship in the box. What each one returns — and its quirks
          — before you pick:
        </P>
        <Table
          head={['Provider', 'Verified email', 'Notes']}
          rows={[
            ['Password', 'Via email flow', 'Argon2id hashing; reset + verification built in'],
            ['Google', 'Yes', 'PKCE; returns avatar and locale'],
            ['GitHub', 'Yes', 'PKCE; reads the primary verified email from /user/emails'],
            ['Microsoft', 'Yes', 'PKCE; personal + work accounts via tenantId'],
            ['Apple', 'First auth only', 'PKCE; form_post callback; ES256-signed client secret'],
            ['Facebook', 'Yes', 'No PKCE (unsupported); exchanges for a long-lived token'],
            ['LinkedIn', 'Yes', 'No PKCE (unsupported); OpenID Connect userinfo'],
            [
              'Custom (OIDC)',
              'Per issuer',
              'Any OpenID Connect issuer — Okta, Auth0, Keycloak, Entra — via discovery',
            ],
          ].map(([n, e, notes]) => [
            <span key={n} className="font-medium text-foreground">
              {n}
            </span>,
            e,
            notes,
          ])}
        />
        <Note>
          Every OAuth flow carries a <C>state</C> parameter against CSRF. PKCE
          is added wherever the provider supports it — Facebook and LinkedIn
          don&apos;t offer it in the server-side flow.
        </Note>
      </Section>

      <Section id="password" title="Password">
        <P>
          Email + password authentication. Passwords are hashed with{' '}
          <strong>Argon2id</strong> at OWASP parameters (64 MB memory, 3
          iterations, 4 lanes) and compared in constant time. The provider takes
          no configuration.
        </P>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { password } from '@/lib/auth'

providers: [password()]`}
        />
        <P>
          The bundled <C>SignUpForm</C> enforces a minimum policy (8+
          characters, one uppercase, one number) client-side, and the server
          independently rejects any password under the minimum length — a client
          that skips validation still can&apos;t set a trivial password. Sign-in
          is rate limited and timing-safe: the hash is verified even for
          addresses that don&apos;t exist, so response time can&apos;t reveal
          which emails are registered.
        </P>
      </Section>

      <Section id="google" title="Google">
        <P>
          OAuth 2.0 with PKCE, requesting <C>openid</C>, <C>email</C>, and{' '}
          <C>profile</C>. Returns a verified email and avatar.
        </P>
        <Steps>
          <li>
            Google Cloud Console → <C>APIs &amp; Services</C> →{' '}
            <C>Credentials</C> → Create <C>OAuth client ID</C> (Web application).
          </li>
          <li>Add the redirect URI below.</li>
          <li>
            Copy the client ID and secret into <C>GOOGLE_CLIENT_ID</C> /{' '}
            <C>GOOGLE_CLIENT_SECRET</C>.
          </li>
        </Steps>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { google } from '@/lib/auth'

google({
  clientId: process.env.GOOGLE_CLIENT_ID!,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
})`}
        />
        <Callback provider="google" />
        <Note>
          While your OAuth consent screen is in <C>Testing</C>, only accounts
          added as test users can sign in.
        </Note>
      </Section>

      <Section id="github" title="GitHub">
        <P>
          OAuth 2.0 with PKCE, scopes <C>read:user</C> and <C>user:email</C>.
          Kavach always resolves the primary verified address from{' '}
          <C>/user/emails</C>, so users with a private profile email still work.
        </P>
        <Steps>
          <li>
            GitHub → <C>Settings</C> → <C>Developer settings</C> →{' '}
            <C>OAuth Apps</C> → <C>New OAuth App</C>.
          </li>
          <li>Set the Authorization callback URL below.</li>
          <li>
            Copy the client ID and generated secret into{' '}
            <C>GITHUB_CLIENT_ID</C> / <C>GITHUB_CLIENT_SECRET</C>.
          </li>
        </Steps>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { github } from '@/lib/auth'

github({
  clientId: process.env.GITHUB_CLIENT_ID!,
  clientSecret: process.env.GITHUB_CLIENT_SECRET!,
})`}
        />
        <Callback provider="github" />
      </Section>

      <Section id="microsoft" title="Microsoft">
        <P>
          Microsoft Entra ID (Azure AD) via OAuth 2.0 + PKCE. Works with
          personal and work/school accounts depending on <C>tenantId</C>.
        </P>
        <Steps>
          <li>
            Azure Portal → <C>App registrations</C> → <C>New registration</C>.
          </li>
          <li>
            Add a <C>Web</C> redirect URI (below) and create a client secret
            under <C>Certificates &amp; secrets</C>.
          </li>
          <li>
            Set <C>MICROSOFT_CLIENT_ID</C> / <C>MICROSOFT_CLIENT_SECRET</C>.
          </li>
        </Steps>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { microsoft } from '@/lib/auth'

microsoft({
  clientId: process.env.MICROSOFT_CLIENT_ID!,
  clientSecret: process.env.MICROSOFT_CLIENT_SECRET!,
  tenantId: 'common', // 'common' | 'organizations' | 'consumers' | <tenant id>
})`}
        />
        <Callback provider="microsoft" />
      </Section>

      <Section id="apple" title="Apple">
        <P>
          Sign in with Apple is unusual: the client secret is a JWT you sign with
          an ES256 key, and Apple <C>POST</C>s the callback via{' '}
          <C>form_post</C>. Name and email are only returned on the{' '}
          <em>first</em> authorization.
        </P>
        <Steps>
          <li>
            Apple Developer → <C>Identifiers</C> → create a <C>Services ID</C>{' '}
            (this is your <C>clientId</C>).
          </li>
          <li>
            Create a <C>Key</C> with Sign in with Apple enabled → download the{' '}
            <C>.p8</C>; note the Key ID and your Team ID.
          </li>
          <li>
            Set <C>APPLE_CLIENT_ID</C>, <C>APPLE_TEAM_ID</C>,{' '}
            <C>APPLE_KEY_ID</C>, and <C>APPLE_PRIVATE_KEY</C> (the .p8 contents).
          </li>
        </Steps>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { apple } from '@/lib/auth'

apple({
  clientId: process.env.APPLE_CLIENT_ID!,
  teamId: process.env.APPLE_TEAM_ID!,
  keyId: process.env.APPLE_KEY_ID!,
  privateKey: process.env.APPLE_PRIVATE_KEY!,
})`}
        />
        <Callback provider="apple" />
        <Note>
          Apple legitimately POSTs to your callback from{' '}
          <C>appleid.apple.com</C>, so the OAuth callback is the one route
          exempt from the Origin check. Every other mutation is still guarded.
        </Note>
      </Section>

      <Section id="facebook" title="Facebook">
        <P>
          OAuth 2.0 with scopes <C>email</C> and <C>public_profile</C>. Kavach
          exchanges the short-lived token for a long-lived one and reads the
          profile from the Graph API. Facebook doesn&apos;t support PKCE in the
          server-side flow, so this provider relies on <C>state</C> alone.
        </P>
        <Steps>
          <li>
            Meta for Developers → create an app → add <C>Facebook Login</C>.
          </li>
          <li>Add the Valid OAuth Redirect URI below.</li>
          <li>
            Set <C>FACEBOOK_CLIENT_ID</C> / <C>FACEBOOK_CLIENT_SECRET</C>.
          </li>
        </Steps>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { facebook } from '@/lib/auth'

facebook({
  clientId: process.env.FACEBOOK_CLIENT_ID!,
  clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
})`}
        />
        <Callback provider="facebook" />
      </Section>

      <Section id="linkedin" title="LinkedIn">
        <P>
          LinkedIn via OpenID Connect, scopes <C>openid</C>, <C>profile</C>,{' '}
          <C>email</C>. Returns a verified email and avatar. Like Facebook, it
          doesn&apos;t offer PKCE, so the flow is protected by <C>state</C>.
        </P>
        <Steps>
          <li>
            LinkedIn Developers → create an app → <C>Auth</C> tab.
          </li>
          <li>
            Add the redirect URL below and request the{' '}
            <C>Sign In with LinkedIn using OpenID Connect</C> product.
          </li>
          <li>
            Set <C>LINKEDIN_CLIENT_ID</C> / <C>LINKEDIN_CLIENT_SECRET</C>.
          </li>
        </Steps>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { linkedin } from '@/lib/auth'

linkedin({
  clientId: process.env.LINKEDIN_CLIENT_ID!,
  clientSecret: process.env.LINKEDIN_CLIENT_SECRET!,
})`}
        />
        <Callback provider="linkedin" />
      </Section>

      <Section id="oidc" title="Custom (OIDC)">
        <P>
          The universal adapter: any identity server that speaks OpenID Connect
          and publishes a discovery document works — Okta, Auth0, Keycloak,
          Microsoft Entra, Authentik, and most corporate IdPs. One config covers
          them all; PKCE and <C>state</C> are applied automatically.
        </P>
        <Steps>
          <li>
            Create an OIDC / OAuth web application in your IdP&apos;s console and
            note the <strong>issuer URL</strong>, client ID, and secret.
          </li>
          <li>Register the redirect URI below (using your chosen id).</li>
          <li>
            Add the provider with a unique <C>id</C> — it becomes the route
            segment and the provider name on linked accounts.
          </li>
        </Steps>
        <CodeBlock
          label="kavach.config.ts"
          code={`import { oidc } from '@/lib/auth'

oidc({
  id: 'okta',                              // → /api/auth/oauth/okta
  issuer: 'https://acme.okta.com',         // serves /.well-known/openid-configuration
  clientId: process.env.OKTA_CLIENT_ID!,
  clientSecret: process.env.OKTA_CLIENT_SECRET!,
})`}
        />
        <Callback provider="okta" />
        <Note>
          Endpoints are resolved from{' '}
          <C>{'{issuer}/.well-known/openid-configuration'}</C> on first use and
          cached (failures aren&apos;t cached, so a blip retries). The sign-in
          button falls back to a neutral icon and a “Continue with Okta” label
          for custom providers — add your own SVG in{' '}
          <C>components/auth/provider-icons.tsx</C>. Don&apos;t need custom IdPs?
          Delete <C>lib/auth/providers/oidc.ts</C> and its export — nothing else
          references it.
        </Note>
      </Section>

      {/* ─── Usage ───────────────────────────────────────────────────── */}
      <Category>Usage</Category>

      <Section id="server-usage" title="Server-Side">
        <P>
          <C>createServerHelpers</C> returns typed helpers that work in Server
          Components, Server Actions, and Route Handlers — reading the session
          from cookies with no database round-trip for the access token.
        </P>
        <CodeBlock
          label="app/page.tsx"
          code={`import { createServerHelpers } from '@/lib/auth/server'
import { kavach } from '@/kavach.config'

const { getUser, requireAuth } = createServerHelpers(kavach)

export default async function Page() {
  await requireAuth() // redirects to signIn if not authenticated

  const user = await getUser()
  return <div>Hello {user?.name}</div>
}`}
        />
        <H4>Available helpers</H4>
        <Defs
          items={[
            ['getSession()', 'Returns { userId, sessionId } or null.'],
            ['getUser()', 'Returns the full user record or null.'],
            ['requireAuth()', 'Redirects to the sign-in page if unauthenticated.'],
            ['signOut()', 'Server Action — revokes the session, clears cookies, redirects.'],
            ['getSessions()', 'Lists all active sessions for the current user.'],
            ['revokeSession(id)', 'Revokes a single session by id.'],
            [
              'updatePassword(current, next)',
              'Changes the password; revokes every session.',
            ],
            ['getLinkedAccounts()', 'Lists the user’s linked OAuth accounts.'],
            [
              'unlinkAccount(provider)',
              'Unlinks a provider. Rejected only if it would leave the account with no way to sign in.',
            ],
            [
              'getSecurityEvents(limit?)',
              'The current user’s audit trail — sign-ins, revocations, replay detections.',
            ],
          ]}
        />
      </Section>

      <Section id="client-usage" title="Client-Side">
        <P>
          Client hooks and actions are imported from <C>@/components/auth</C> and
          rely on the <C>AuthProvider</C> from the Quick Start.
        </P>
        <CodeBlock
          label="components/profile.tsx"
          code={`'use client'

import { useUser, signIn, signOut } from '@/components/auth'

export function Profile() {
  const { user, status } = useUser()

  if (status === 'loading') return null
  if (!user) return <button onClick={() => signIn('google')}>Sign in</button>

  return <button onClick={signOut}>Sign out {user.name}</button>
}`}
        />
        <Defs
          items={[
            [
              'useUser()',
              'Returns { user, status } — loading | authenticated | unauthenticated.',
            ],
            ['useSession()', 'Returns { session, status, refresh }.'],
            [
              'signIn(provider, credentials?)',
              'OAuth redirect, or password sign-in with { email, password }.',
            ],
            ['signOut()', 'Signs out and redirects home.'],
            [
              'getConnectedAccounts()',
              'Lists the providers linked to the current user.',
            ],
            [
              'connectAccount(provider)',
              'Starts the connect flow — a full-page redirect that links the provider to the current session.',
            ],
            [
              'unlinkAccount(provider)',
              'Disconnects a provider — no re-auth prompt.',
            ],
          ]}
        />
        <Note>
          <C>AuthProvider</C> bootstraps the CSRF cookie, silently refreshes an
          expired access token once on mount, re-checks the session when the tab
          regains focus, and serializes refreshes across tabs with the Web Locks
          API. Every mutation it makes carries the <C>X-CSRF-Token</C> header
          automatically.
        </Note>
      </Section>

      <Section id="components" title="Components">
        <P>
          Drop-in, accessible components are exported from{' '}
          <C>@/components/auth</C>. They&apos;re styled with Tailwind utility
          classes that read from a small set of <C>--kv-*</C> design tokens —
          restyle everything from one place, or edit the classes directly since
          you own the code.
        </P>
        <Defs
          items={[
            ['<SignInForm />', 'OAuth buttons + password form, with forgot-password link.'],
            ['<SignUpForm />', 'Registration with client-side password policy.'],
            ['<ForgotPasswordForm />', 'Requests a reset email.'],
            ['<ResetPasswordForm />', 'Sets a new password from a token.'],
            ['<VerifyEmailBanner />', 'Prompts unverified users to resend verification.'],
            ['<UserButton />', 'Avatar dropdown with “Manage account” and “Sign out”.'],
            [
              '<UserProfile />',
              'Account center — profile details, email change, connected accounts (connect/disconnect providers), change password, active devices, delete account.',
            ],
            [
              '<Avatar /> · <PasswordInput />',
              'User avatar with an icon fallback; password field with show/hide toggle.',
            ],
            [
              '<OAuthButton /> · <SignOutButton /> · <ProtectedRoute />',
              'Primitives for custom UI.',
            ],
          ]}
        />
        <CodeBlock
          label="app/sign-in/page.tsx"
          code={`'use client'

import { SignInForm } from '@/components/auth'

export default function SignInPage() {
  return (
    <SignInForm
      providers={['google', 'github']}
      signUpUrl="/sign-up"
      forgotPasswordUrl="/forgot-password"
      onSuccess={() => (window.location.href = '/')}
    />
  )
}`}
        />

        <H4>SignInForm props</H4>
        <Table
          head={['Prop', 'Description']}
          rows={[
            ['providers', 'OAuth buttons to show — omit for password-only.'],
            ['onSuccess / onError', 'Callbacks after sign-in; default reloads the page.'],
            ['signUpUrl', 'Shows a “Don’t have an account?” link.'],
            ['forgotPasswordUrl', 'Shows a “Forgot password?” link under the password field.'],
            ['initialError', 'Pre-populate the form error — e.g. from an ?error= redirect.'],
            ['labels', 'Override title, placeholders, button text, divider.'],
            ['className', 'Class on the form container.'],
          ].map(([p, d]) => [<Mono key={p}>{p}</Mono>, d])}
        />

        <H4>SignUpForm props</H4>
        <P>
          Same shape, plus <C>signInUrl</C> for the “Already have an account?”
          link and <C>showName</C> (default <C>true</C>) to toggle the name
          field. It validates client-side: 8+ characters, one uppercase, one
          number, matching confirmation.
        </P>

        <H4>Account management</H4>
        <P>
          <C>&lt;UserButton /&gt;</C> renders the avatar menu — drop it in your
          header. <C>&lt;UserProfile /&gt;</C> is the full account center:
          editing profile details, changing the email (two-step, verified),
          changing the password, listing and revoking active devices, and
          deleting the account. Mount it on a route:
        </P>
        <CodeBlock
          label="app/account/page.tsx"
          code={`import { UserProfile } from '@/components/auth'

export default function AccountPage() {
  return <UserProfile forgotPasswordUrl="/forgot-password" />
}`}
        />
      </Section>

      <Section id="theming" title="Theming">
        <P>
          The components are styled with Tailwind utility classes that read from
          a small set of <C>--kv-*</C> design tokens, defined in{' '}
          <C>app/globals.css</C> for both light and dark. Override the tokens to
          reskin every auth component at once — or, since the code is yours, edit
          the utility classes on any component directly.
        </P>
        <Table
          head={['Token', 'Controls']}
          rows={[
            ['--kv-accent', 'Primary accent — buttons, links, active states, focus rings'],
            ['--kv-accent-fg', 'Text/icon color on top of the accent (e.g. the button label)'],
            ['--kv-accent-soft', 'Tinted accent background — badges, the active nav item'],
            ['--kv-card', 'Card / surface background (forms, the account panel)'],
            ['--kv-nav', 'Sidebar background in the account UI'],
            ['--kv-border · --kv-border-strong', 'Hairline and input borders'],
            ['--kv-surface · --kv-surface-hover', 'Inset field background and hover fills'],
            ['--kv-muted · --kv-faint', 'Secondary and tertiary text'],
            ['--kv-danger', 'Destructive actions — delete, errors'],
            ['--kv-radius · --kv-radius-sm', 'Corner radii'],
          ].map(([sel, desc]) => [
            <code
              key={sel}
              className="font-mono text-[0.75rem] whitespace-nowrap text-foreground"
            >
              {sel}
            </code>,
            desc,
          ])}
        />
        <CodeBlock
          label="app/globals.css"
          code={`:root {
  --kv-accent: oklch(0.62 0.13 165);  /* your brand color */
  --kv-radius: 0.5rem;                /* tighter corners */
}

@media (prefers-color-scheme: dark) {
  :root {
    --kv-accent: oklch(0.78 0.14 165);
  }
}`}
        />
        <P>
          Every component also takes a <C>className</C> prop, merged onto its
          outer container with <C>cn()</C> — handy for one-off spacing or width
          tweaks without editing the component itself.
        </P>
      </Section>

      <Section id="route-protection" title="Route Protection">
        <P>
          The proxy fails closed: any route not listed in <C>publicRoutes</C>{' '}
          requires authentication. It verifies the RS256 token with Web Crypto —
          Edge-compatible, no database hit per request.
        </P>
        <Defs
          items={[
            [
              'publicRoutes',
              'Paths anyone can visit without signing in. Matched exactly — /sign-in never covers /sign-in/anything. Use :param for one segment, :path* for a whole subtree.',
            ],
            [
              'signInPage',
              'Where unauthenticated users are redirected (with a callbackUrl).',
            ],
            [
              'authRoutes',
              'Paths a signed-in user is bounced away from (e.g. sign-in, sign-up). Keep them in publicRoutes too — signed-out visitors need them.',
            ],
            ['afterSignInPage', 'Where authenticated users on authRoutes are sent.'],
          ]}
        />
        <P>
          Kavach&apos;s own <C>/api/auth/*</C> routes are always allowed, as are
          Next.js internals and a fixed list of static-asset extensions. That
          list is deliberately explicit rather than “any path with a dot”, so a
          protected route like <C>/account/report.2024</C> can&apos;t slip past
          auth.
        </P>
        <Note>
          Identity is only ever read from the verified JWT — never from a request
          header a client could spoof. Middleware also tolerates duplicate
          cookies of the same name (browsers can accumulate them across dev
          sessions) by verifying every candidate.
        </Note>
      </Section>

      {/* ─── Reference ───────────────────────────────────────────────── */}
      <Category>Reference</Category>

      <Section id="security" title="Security Model">
        <P>
          Kavach ships the defense-in-depth building blocks most libraries make
          you bolt on yourself.
        </P>
        <ul className="mt-4 space-y-3 text-muted-foreground">
          {[
            [
              'RS256 access tokens',
              'Short-lived (15 min) JWTs signed with an asymmetric key and verified at the edge via Web Crypto — no shared secret, no per-request database hit.',
            ],
            [
              'Key rotation',
              'Every token carries a kid and verification runs against a keyset (current + previous key), so rotating the signing key never signs anyone out. JWKS serves the whole set.',
            ],
            [
              'Rotating refresh tokens',
              'Every refresh issues a new token and invalidates the old one. Tokens are grouped into families.',
            ],
            [
              'Replay detection',
              'Reusing a rotated refresh token revokes the entire family and kills all of that user’s sessions. A 10s reuse-grace window absorbs benign multi-tab races without weakening the theft response.',
            ],
            [
              'Rate limiting',
              'Sign-in (throttled before the Argon2 hash), sign-up, and the email routes are capped per-IP and per-account. Pluggable store; fails open so a limiter outage can’t lock everyone out.',
            ],
            [
              'Argon2id hashing',
              'Passwords use OWASP-recommended, memory-hard parameters (64 MB, 3 iterations), compared in constant time. A malformed hash returns false rather than throwing, so it can’t be used as an oracle.',
            ],
            [
              'Server-side password policy',
              'Sign-up, reset, and change-password all enforce a minimum length on the server — a client that skips validation still can’t set a weak password.',
            ],
            [
              'Re-auth on the highest-stakes actions',
              'Deleting the account and changing the email demand the current password fresh when one exists — a logged-in browser alone is not enough. Unlinking a provider skips this (lower stakes — the account survives it) but is still rejected if it would leave zero sign-in methods.',
            ],
            [
              'No email-based account merging',
              'Accounts are keyed by provider identity, never auto-linked by a shared email — closing the pre-account-hijacking vector. Connecting a second provider is an explicit, signed-in action.',
            ],
            [
              'Enumeration resistance',
              'Sign-in, sign-up, and password reset return identical responses whether or not the account exists; reset also no-ops silently for OAuth-only accounts.',
            ],
            [
              'One session per device',
              'A persistent device cookie means re-signing-in on the same profile replaces its session; other devices get their own, capped by maxSessions.',
            ],
            [
              'Device fingerprinting',
              'A SHA-256 of user-agent + IP is checked on refresh, flagging suspicious reuse without locking you out for switching networks.',
            ],
            [
              'CSRF protection',
              'A double-submit cookie compared in constant time, plus exact-origin Origin/Referer checks on every mutating request. Failures return 403.',
            ],
            [
              'state + PKCE',
              'Every OAuth flow carries a state parameter against CSRF. Google, GitHub, Microsoft, and Apple add PKCE against code interception — Facebook and LinkedIn do not offer PKCE in the server-side flow.',
            ],
            [
              'Security-event audit log',
              'Sign-ins, replay detections, fingerprint changes, password changes, and revocations are persisted to a SecurityEvent table, with hooks for alerting.',
            ],
            [
              'Hashed, single-use email tokens',
              'Verification, reset, and email-change tokens are 256-bit random, stored only as a SHA-256 hash, single-use, and rate limited by a 60s per-user cooldown.',
            ],
          ].map(([title, desc]) => (
            <li key={title} className="flex flex-col gap-0.5">
              <span className="font-medium text-foreground">{title}</span>
              <span className="text-sm leading-relaxed">{desc}</span>
            </li>
          ))}
        </ul>
        <Note>
          <strong>Not included, by design:</strong> multi-factor auth, passkeys,
          and breached-password checks. Kavach is an authentication package, not
          a user-management platform — those belong to your app or a dedicated
          service.
        </Note>
      </Section>

      <Section id="errors" title="Errors">
        <P>
          Every failure maps to a typed error class with an HTTP status. API
          responses carry <C>{'{ "error": "message" }'}</C> with the matching
          status; anything unrecognized becomes a generic <C>500</C> without
          leaking internals.
        </P>
        <Table
          head={['Error', 'Status', 'Thrown when']}
          rows={[
            ['InvalidCredentialsError', '401', 'Wrong email/password, or signing up with a taken email'],
            ['SessionExpiredError', '401', 'The access token has expired'],
            ['TokenReplayError', '401', 'A rotated refresh token is reused — all sessions revoked'],
            ['UnauthorizedError', '401', 'No valid session, or a malformed/expired token'],
            ['ForbiddenError', '403', 'CSRF or origin check failed'],
            ['OAuthStateError', '400', 'OAuth state mismatch — possible CSRF'],
            ['LastAuthMethodError', '400', 'Unlinking would leave no sign-in method'],
            ['WeakPasswordError', '400', 'Password is under the minimum length'],
            ['ValidationError', '400', 'Malformed input — e.g. an invalid new email address'],
            ['InvalidTokenError', '400', 'Verification / reset / change link is invalid, used, or expired'],
            ['AccountExistsError', '409', 'OAuth sign-up when the identity already has an account'],
            ['NoAccountError', '404', 'OAuth sign-in when no account exists yet'],
            ['RateLimitError', '429', 'Too many attempts, or a resend inside the 60s cooldown'],
          ].map(([name, status, when]) => [
            <Mono key={name}>{name}</Mono>,
            <Type key={`${name}-s`}>{status}</Type>,
            when,
          ])}
        />
      </Section>

      <Section id="api-routes" title="API Routes">
        <P>
          The catch-all handler mounts these under <C>/api/auth</C>. You rarely
          call them directly — the client and server helpers do.
        </P>
        <Table
          head={['Method', 'Path', 'Description']}
          rows={[
            ['POST', '/api/auth/signup', 'Password sign up'],
            ['POST', '/api/auth/signin', 'Password sign in'],
            ['POST', '/api/auth/signout', 'Sign out'],
            ['GET', '/api/auth/session', 'Current session + user (bootstraps the CSRF cookie)'],
            ['POST', '/api/auth/refresh', 'Rotate the refresh token'],
            ['GET', '/api/auth/oauth/[provider]', 'Start an OAuth flow (?intent=signin|signup)'],
            ['GET', '/api/auth/callback/[provider]', 'OAuth callback (POST for Apple)'],
            ['GET', '/api/auth/jwks', 'Public keyset (JWKS) for RS256'],
            ['GET', '/api/auth/sessions', 'List active sessions'],
            ['DELETE', '/api/auth/sessions', 'Sign out everywhere'],
            ['DELETE', '/api/auth/sessions/[id]', 'Revoke one session'],
            ['GET', '/api/auth/accounts', 'List connected OAuth providers'],
            ['DELETE', '/api/auth/accounts/[provider]', 'Disconnect a provider'],
            ['POST', '/api/auth/send-verification', 'Email a verification link'],
            ['GET', '/api/auth/verify-email', 'Verify email from a token'],
            ['POST', '/api/auth/send-password-reset', 'Email a password-reset link'],
            ['POST', '/api/auth/reset-password', 'Set a new password from a token'],
            ['POST', '/api/auth/send-email-change', 'Start an email change'],
            ['GET', '/api/auth/confirm-email-change', 'Commit an email change from a token'],
            ['POST', '/api/auth/update-password', 'Change password (authenticated)'],
            ['PATCH', '/api/auth/profile', 'Update profile name'],
            ['DELETE', '/api/auth/account', 'Delete the account (requires password)'],
            ['GET', '/api/cron/cleanup', 'Scheduled cleanup (Bearer CRON_SECRET)'],
          ].map(([method, path, desc]) => [
            <code key={path + method} className="font-mono text-[0.75rem] text-primary/80">
              {method}
            </code>,
            <code key={path} className="font-mono text-[0.75rem] whitespace-nowrap text-foreground">
              {path}
            </code>,
            desc,
          ])}
        />
      </Section>

      <Section id="troubleshooting" title="Troubleshooting">
        <P>The failures people actually hit, and the fix for each.</P>

        <H4>“The column Session.location does not exist”</H4>
        <P>
          Your database is behind the schema. Run <C>pnpm prisma db push</C> (or{' '}
          <C>pnpm drizzle-kit push</C>) — and remember to run it against{' '}
          <em>production</em> too when you deploy, not just locally.
        </P>

        <H4>403 — “Origin not allowed”</H4>
        <P>
          Mutating requests must arrive from an origin in{' '}
          <C>allowedOrigins</C> (default: your <C>baseUrl</C>). This fires when
          the app is opened on a different host or port than{' '}
          <C>NEXT_PUBLIC_APP_URL</C> — e.g. the dev server hopped to{' '}
          <C>:3001</C>. Align the URL, or add the extra origin.
        </P>

        <H4>403 — “CSRF validation failed”</H4>
        <P>
          Mutations need the <C>X-CSRF-Token</C> header matching the{' '}
          <C>kavach-csrf</C> cookie. The cookie is bootstrapped by{' '}
          <C>GET /api/auth/session</C> — which <C>AuthProvider</C> calls on
          mount. If you build custom UI, hit that endpoint once before posting.
        </P>

        <H4>429 — “Too many attempts”</H4>
        <P>
          Rate limiting is working as intended. Wait out the window, or loosen
          it via <C>rateLimit.rules</C> during development. Counters live in the{' '}
          <C>RateLimit</C> table (or in memory, depending on your limiter).
        </P>

        <H4>“KAVACH_PRIVATE_KEY is not set”</H4>
        <P>
          The PEM values must be quoted, single-line, with literal <C>\n</C>{' '}
          escapes between the header, body, and footer — exactly as{' '}
          <C>.env.example</C> shows.
        </P>

        <H4>Signed in, but every page bounces back to sign-in</H4>
        <P>
          Usually a stale cookie from an earlier dev session, or a{' '}
          <C>.next</C> cache built against a broken{' '}
          <C>node_modules</C>. Clear the site&apos;s cookies in DevTools →
          Application, delete <C>.next</C>, and restart the dev server.
        </P>

        <H4>Google: “access blocked” or “redirect_uri_mismatch”</H4>
        <P>
          While the OAuth consent screen is in <C>Testing</C>, only listed test
          users can sign in. And the redirect URI must match{' '}
          <em>character-for-character</em> — scheme, port, no trailing slash.
        </P>

        <H4>OAuth from a phone on your LAN doesn&apos;t start</H4>
        <P>
          Providers only allow plain-HTTP redirect URIs on <C>localhost</C> — an
          address like <C>http://192.168.x.x:3000</C> can&apos;t be registered.
          Test OAuth on the dev machine, or expose it over HTTPS with a tunnel.
        </P>

        <H4>The cleanup cron never runs</H4>
        <P>
          Check that <C>CRON_SECRET</C> is set (the route returns <C>503</C>{' '}
          without it) and that <C>/api/cron/:path*</C> is listed in{' '}
          <C>publicRoutes</C> — otherwise the fail-closed proxy redirects the
          scheduler to your sign-in page.
        </P>

        <H4>Prisma: “Unknown argument” after a schema change</H4>
        <P>
          Run <C>pnpm prisma generate</C> and <strong>restart</strong> the dev
          server — the client instance is cached on <C>globalThis</C> and
          survives hot reload.
        </P>
      </Section>

      <Section id="deployment" title="Deployment">
        <P>
          Kavach runs anywhere Next.js does — Vercel, a Node server, a
          container. Work through this before your first production deploy:
        </P>
        <Steps>
          <li>
            Generate a <strong>fresh</strong> RS256 key pair — never ship the
            development keys.
          </li>
          <li>
            Set every required variable in your host: the keys,{' '}
            <C>DATABASE_URL</C>, <C>NEXT_PUBLIC_APP_URL</C> (your production
            domain), and <C>CRON_SECRET</C>.
          </li>
          <li>
            Create the production tables — <C>pnpm prisma db push</C> (Prisma)
            or <C>pnpm drizzle-kit push</C> (Drizzle); switch to tracked
            migrations if you prefer. Re-run this on every schema change.
          </li>
          <li>
            Add each provider&apos;s production callback URL (
            <C>https://yourdomain/api/auth/callback/…</C>) in its console.
          </li>
          <li>
            Verify a sending domain in Resend and set <C>EMAIL_FROM</C>, or wire
            your own transport into the email callbacks.
          </li>
          <li>
            Confirm rate limiting is configured — the template ships{' '}
            <C>databaseRateLimiter</C> enabled. Consider a WAF or edge rules in
            front of it for volumetric attacks.
          </li>
        </Steps>
        <Note>
          Cookies are flagged <C>Secure</C> automatically when{' '}
          <C>NODE_ENV=production</C>, so serve over HTTPS.
        </Note>

        <H4>Rotating the signing keys</H4>
        <P>
          Generate a fresh keypair, move the current public key into{' '}
          <C>KAVACH_PUBLIC_KEY_PREVIOUS</C>, set the new pair as{' '}
          <C>KAVACH_PRIVATE_KEY</C> / <C>KAVACH_PUBLIC_KEY</C>, and deploy.
          Tokens signed by the old key keep verifying through the window; after
          15 minutes no live token references it and you can unset the previous
          key. Nobody gets signed out.
        </P>
      </Section>
    </div>
  )
}

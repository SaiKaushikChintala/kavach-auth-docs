// Categorized docs navigation. Each `id` must match a <section id="..."> in
// page.tsx. The sidebar (docs-sidebar.tsx) and the page both read from this list.

export type DocItem = { id: string; label: string }
export type DocCategory = { category: string; items: DocItem[] }

export const DOC_NAV: DocCategory[] = [
  {
    category: 'Getting Started',
    items: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'installation', label: 'Installation' },
      { id: 'quick-start', label: 'Quick Start' },
    ],
  },
  {
    category: 'Core Concepts',
    items: [
      { id: 'how-it-works', label: 'How It Works' },
      { id: 'key-rotation', label: 'Key Rotation' },
      { id: 'account-linking', label: 'Account Linking' },
      { id: 'email-flows', label: 'Email Flows' },
    ],
  },
  {
    category: 'Configuration',
    items: [
      { id: 'configuration', label: 'defineConfig' },
      { id: 'sessions', label: 'Sessions' },
      { id: 'rate-limiting', label: 'Rate Limiting' },
      { id: 'email', label: 'Email' },
      { id: 'events', label: 'Events & Audit Log' },
      { id: 'environment', label: 'Environment Variables' },
    ],
  },
  {
    category: 'Database',
    items: [
      { id: 'database', label: 'Overview' },
      { id: 'prisma', label: 'Prisma' },
      { id: 'drizzle', label: 'Drizzle' },
      { id: 'schema', label: 'Schema' },
      { id: 'cleanup', label: 'Cleanup Job' },
    ],
  },
  {
    category: 'Providers',
    items: [
      { id: 'providers-overview', label: 'At a Glance' },
      { id: 'password', label: 'Password' },
      { id: 'google', label: 'Google' },
      { id: 'github', label: 'GitHub' },
      { id: 'microsoft', label: 'Microsoft' },
      { id: 'apple', label: 'Apple' },
      { id: 'facebook', label: 'Facebook' },
      { id: 'linkedin', label: 'LinkedIn' },
      { id: 'oidc', label: 'Custom (OIDC)' },
    ],
  },
  {
    category: 'Usage',
    items: [
      { id: 'server-usage', label: 'Server-Side' },
      { id: 'client-usage', label: 'Client-Side' },
      { id: 'components', label: 'Components' },
      { id: 'theming', label: 'Theming' },
      { id: 'route-protection', label: 'Route Protection' },
    ],
  },
  {
    category: 'Reference',
    items: [
      { id: 'security', label: 'Security Model' },
      { id: 'errors', label: 'Errors' },
      { id: 'api-routes', label: 'API Routes' },
      { id: 'troubleshooting', label: 'Troubleshooting' },
      { id: 'deployment', label: 'Deployment' },
    ],
  },
]

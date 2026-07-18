'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

type CodeBlockProps = {
  code: string
  /** Optional filename or language label shown in the header bar. */
  label?: string
}

export function CodeBlock({ code, label }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard unavailable — no-op
    }
  }

  return (
    <div className="my-4 overflow-hidden rounded-xl border border-border bg-card/60">
      <div className="flex items-center justify-between border-b border-border/60 bg-background/40 px-4 py-2">
        <span className="font-mono text-xs text-muted-foreground">
          {label ?? ''}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label={copied ? 'Copied' : 'Copy code'}
          className="text-muted-foreground transition-colors hover:text-foreground"
        >
          {copied ? (
            <Check className="size-3.5 text-primary" aria-hidden="true" />
          ) : (
            <Copy className="size-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[0.75rem] leading-relaxed sm:text-[0.8rem]">
        <code className="font-mono text-foreground">{code}</code>
      </pre>
    </div>
  )
}

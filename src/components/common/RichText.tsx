import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cn } from '@/lib/utils'

const TOKEN = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g
const LINK = /^\[([^\]]+)\]\(([^)\s]+)\)$/

/** Renders **bold**, *italic*, `code` and [links](url). Never injects HTML. */
export function renderInline(text: string): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null
    if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      )
    }
    if (part.length > 2 && part.startsWith('`') && part.endsWith('`')) {
      return (
        <code key={i} className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.86em] text-foreground">
          {part.slice(1, -1)}
        </code>
      )
    }
    const link = LINK.exec(part)
    if (link) {
      const [, label, href] = link
      const cls = 'font-medium text-brand-ink underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand'
      return href.startsWith('/') ? (
        <Link key={i} to={href} className={cls}>
          {label}
        </Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
          {label}
        </a>
      )
    }
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

/** Paragraphs are separated by an empty line. */
export function RichText({ text, className }: { text: string; className?: string }) {
  const paragraphs = text.split(/\n\s*\n/).filter(Boolean)
  return (
    <>
      {paragraphs.map((p, i) => (
        <p key={i} className={cn('text-pretty', className)}>
          {renderInline(p.trim())}
        </p>
      ))}
    </>
  )
}

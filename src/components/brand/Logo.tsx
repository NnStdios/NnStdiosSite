import { cn } from '@/lib/utils'
import { NN_SVG_PATH } from './nn-mark'

export function NnMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 180 100"
      className={cn('fill-current', className)}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={NN_SVG_PATH} />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <NnMark className="h-[0.95em] w-auto text-foreground" />
      <span className="font-display text-[0.95em] font-semibold tracking-tight">NnStdios</span>
    </span>
  )
}

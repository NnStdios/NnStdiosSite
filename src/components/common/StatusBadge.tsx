import type { GameStatus } from '@/content/types'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

const active: GameStatus[] = ['released', 'in-development', 'game-jam']

export function StatusBadge({ status, className }: { status: GameStatus; className?: string }) {
  const { t } = useI18n()
  const isActive = active.includes(status)
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-sm',
        isActive ? 'border-brand/40 bg-brand/12 text-foreground' : 'border-border bg-background/40 text-muted-foreground',
        className,
      )}
    >
      <span className="relative flex size-1.5">
        {status === 'in-development' && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
        )}
        <span className={cn('relative inline-flex size-1.5 rounded-full', isActive ? 'bg-brand' : 'bg-muted-foreground')} />
      </span>
      {t.status[status]}
    </span>
  )
}

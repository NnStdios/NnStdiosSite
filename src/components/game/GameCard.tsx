import { Link } from 'react-router'
import { ArrowRight } from '@phosphor-icons/react'
import type { GameEntry } from '@/content/types'
import { Cover } from '@/components/common/Cover'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Tilt } from '@/components/motion/Tilt'
import { ImageReveal } from '@/components/motion/ImageReveal'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

/** Game card. `wide` puts the text beside the cover on larger screens. */
export function GameCard({ game, wide, className }: { game: GameEntry; wide?: boolean; className?: string }) {
  const { t, tx } = useI18n()
  return (
    <Tilt className={cn('rounded-2xl', className)} max={wide ? 3 : 5}>
      <Link
        to={`/games/${game.slug}`}
        className={cn(
          'group flex h-full flex-col overflow-hidden rounded-2xl border bg-card transition-colors duration-300 hover:border-brand/40',
          wide && 'md:grid md:grid-cols-12',
        )}
      >
        <div className={cn('relative aspect-[16/10] overflow-hidden', wide && 'md:order-2 md:col-span-7 md:aspect-auto md:min-h-80')}>
          <ImageReveal className="absolute inset-0">
            <Cover
              src={game.cover}
              title={game.title}
              accent={game.accent}
              className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
          </ImageReveal>
        </div>
        <div className={cn('flex flex-1 flex-col gap-3 p-6 md:p-7', wide && 'md:col-span-5 md:justify-center md:p-10')}>
          <StatusBadge status={game.status} className="self-start" />
          <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">{game.title}</h3>
          <p className="max-w-[48ch] text-pretty text-muted-foreground">{tx(game.tagline)}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-3 text-sm font-medium text-foreground">
            {t.games.open}
            <ArrowRight weight="bold" className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Tilt>
  )
}

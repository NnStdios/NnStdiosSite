import { useRef } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from '@phosphor-icons/react'
import { games } from '@/content'
import type { GameEntry } from '@/content/types'
import { Button } from '@/components/ui/button'
import { Cover } from '@/components/common/Cover'
import { StatusBadge } from '@/components/common/StatusBadge'
import { GameCard } from '@/components/game/GameCard'
import { Reveal } from '@/components/motion/Reveal'
import { Tilt } from '@/components/motion/Tilt'
import { ImageReveal } from '@/components/motion/ImageReveal'
import { Magnetic } from '@/components/motion/Magnetic'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { useI18n } from '@/i18n'

function FeaturedGame({ game }: { game: GameEntry }) {
  const { t, tx } = useI18n()
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%'])

  const meta = [game.engine, game.year, ...(game.genres ?? []).map(tx)].filter(Boolean)

  return (
    <div ref={ref} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <Reveal className="lg:col-span-7">
        <Tilt className="rounded-2xl" max={3}>
          <Link
            to={`/games/${game.slug}`}
            className="group block aspect-[16/11] overflow-hidden rounded-2xl border bg-card"
            aria-label={game.title}
          >
            <ImageReveal>
              <motion.div style={reduce ? undefined : { y: imageY, scale: 1.14 }} className="size-full">
                <Cover
                  src={game.cover}
                  title={game.title}
                  accent={game.accent}
                  className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </motion.div>
            </ImageReveal>
          </Link>
        </Tilt>
      </Reveal>

      <Reveal className="lg:col-span-5" delay={0.1}>
        <StatusBadge status={game.status} />
        <SplitHeading as="h3" text={game.title} delay={0.15} className="mt-5 font-display text-4xl font-bold tracking-tight md:text-6xl" />
        <p className="mt-4 text-pretty text-lg text-foreground/85 md:text-xl">{tx(game.tagline)}</p>
        <p className="mt-4 max-w-[60ch] text-pretty text-muted-foreground">{tx(game.description)}</p>
        {meta.length > 0 && <p className="mt-6 font-mono text-xs text-muted-foreground uppercase">{meta.join(' / ')}</p>}
        <Magnetic className="mt-8">
          <Button asChild size="lg" className="group">
            <Link to={`/games/${game.slug}`}>
              {t.games.open}
              <ArrowRight weight="bold" className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </Magnetic>
      </Reveal>
    </div>
  )
}

export function GamesSection() {
  const { t } = useI18n()
  const featured = games.find((g) => g.featured) ?? games[0]
  const rest = games.filter((g) => g !== featured)

  return (
    <section id="games" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SplitHeading text={t.games.title} className="max-w-3xl font-display text-3xl font-bold tracking-tight text-balance md:text-5xl" />

        {games.length === 0 ? (
          <p className="mt-10 rounded-2xl border border-dashed p-10 text-center text-muted-foreground">{t.games.empty}</p>
        ) : (
          <div className="mt-14 md:mt-20">
            <FeaturedGame game={featured} />
            {rest.length > 0 && (
              <div className="mt-16 grid gap-6 md:mt-24 md:grid-cols-2">
                {rest.map((game, i) => {
                  // An odd last card spans the full row instead of leaving a gap.
                  const wide = rest.length % 2 === 1 && i === rest.length - 1
                  return (
                    <Reveal key={game.slug} delay={(i % 2) * 0.08} className={wide ? 'md:col-span-2' : undefined}>
                      <GameCard game={game} wide={wide} className="h-full" />
                    </Reveal>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

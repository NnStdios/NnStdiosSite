import { useRef, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowLeft, Play } from '@phosphor-icons/react'
import { games, getGame, membersOfGame } from '@/content'
import type { GameEntry, Member } from '@/content/types'
import { Button } from '@/components/ui/button'
import { Cover } from '@/components/common/Cover'
import { LinkButton } from '@/components/common/LinkButton'
import { MemberAvatar } from '@/components/common/MemberAvatar'
import { RichText } from '@/components/common/RichText'
import { StatusBadge } from '@/components/common/StatusBadge'
import { Blocks } from '@/components/game/Blocks'
import { GameCard } from '@/components/game/GameCard'
import { TrailerDialog } from '@/components/game/media'
import { EASE_OUT, Reveal } from '@/components/motion/Reveal'
import { Tilt } from '@/components/motion/Tilt'
import { ImageReveal } from '@/components/motion/ImageReveal'
import { Magnetic } from '@/components/motion/Magnetic'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { MemberDialog } from '@/components/team/MemberDialog'
import { useI18n } from '@/i18n'
import { accentVars } from '@/lib/color'
import { useDocumentTitle } from '@/lib/use-document-title'
import NotFound from './NotFound'

function GameHero({ game }: { game: GameEntry }) {
  const { t, tx } = useI18n()
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const [trailerOpen, setTrailerOpen] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const artY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.25, 1.45])

  const enter = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.9, delay, ease: EASE_OUT } }

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      {/* Blurred cover as ambient background */}
      <motion.div
        aria-hidden
        style={reduce ? { scale: 1.25 } : { scale: bgScale }}
        className="absolute inset-0 -z-10 opacity-35 blur-3xl saturate-150 dark:opacity-30"
      >
        <Cover src={game.cover} title={game.title} accent={game.accent} />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/70 to-background" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <motion.div {...enter(0)}>
            <Link
              to="/#games"
              className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft weight="bold" className="size-4 transition-transform group-hover:-translate-x-0.5" />
              {t.game.back}
            </Link>
          </motion.div>
          <motion.div {...enter(0.08)} className="mt-8 flex flex-wrap items-center gap-2">
            <StatusBadge status={game.status} />
            {game.genres?.map((g, i) => (
              <span key={i} className="rounded-full border bg-background/40 px-3 py-1 text-xs text-muted-foreground backdrop-blur-sm">
                {tx(g)}
              </span>
            ))}
          </motion.div>
          <motion.div {...enter(0.16)}>
            {game.logo ? (
              <h1 className="mt-6">
                <img src={game.logo} alt={game.title} className="max-h-36 w-auto" />
              </h1>
            ) : (
              <SplitHeading
                as="h1"
                immediate
                delay={0.15}
                text={game.title}
                className="mt-6 font-display text-5xl font-bold tracking-tight md:text-7xl"
              />
            )}
          </motion.div>
          <motion.p {...enter(0.24)} className="mt-5 max-w-xl text-pretty text-lg text-foreground/80 md:text-xl">
            {tx(game.tagline)}
          </motion.p>
          {(game.links?.length || game.trailer) && (
            <motion.div {...enter(0.32)} className="mt-9 flex flex-wrap gap-3">
              {game.links?.map((link, i) => (
                <Magnetic key={link.url}>
                  <LinkButton
                    link={link}
                    variant={i === 0 ? 'default' : 'outline'}
                    className={i > 0 ? 'bg-background/40 backdrop-blur-sm' : undefined}
                  />
                </Magnetic>
              ))}
              {game.trailer && (
                <>
                  <Button
                    size="lg"
                    variant={game.links?.length ? 'outline' : 'default'}
                    onClick={() => setTrailerOpen(true)}
                    className="bg-background/40 backdrop-blur-sm"
                  >
                    <Play weight="fill" />
                    {t.game.trailer}
                  </Button>
                  <TrailerDialog
                    video={game.trailer}
                    open={trailerOpen}
                    onOpenChange={setTrailerOpen}
                    title={`${game.title}: ${t.game.trailer}`}
                  />
                </>
              )}
            </motion.div>
          )}
        </div>

        <motion.div
          className="lg:col-span-6"
          style={reduce ? undefined : { y: artY }}
          initial={reduce ? false : { opacity: 0, scale: 0.94, rotate: 1.5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: EASE_OUT }}
        >
          <Tilt className="rounded-2xl" max={4}>
            <div className="aspect-[16/11] overflow-hidden rounded-2xl border shadow-2xl shadow-black/30">
              <ImageReveal immediate delay={0.2}>
                <Cover src={game.cover} title={game.title} accent={game.accent} priority />
              </ImageReveal>
            </div>
          </Tilt>
        </motion.div>
      </div>
    </section>
  )
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-1 font-medium">{children}</dd>
    </div>
  )
}

function GameSidebar({ game }: { game: GameEntry }) {
  const { t, tx } = useI18n()
  const [member, setMember] = useState<Member | null>(null)
  const members = membersOfGame(game)

  return (
    <div className="space-y-4 lg:sticky lg:top-24">
      <dl className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-2xl border bg-card/60 p-6">
        <div className="col-span-2">
          <dt className="sr-only">{t.game.status}</dt>
          <dd>
            <StatusBadge status={game.status} />
          </dd>
        </div>
        {game.engine && <Fact label={t.game.engine}>{game.engine}</Fact>}
        {game.year && <Fact label={t.game.year}>{game.year}</Fact>}
        {game.platforms && game.platforms.length > 0 && <Fact label={t.game.platforms}>{game.platforms.join(', ')}</Fact>}
        {game.genres && game.genres.length > 0 && <Fact label={t.game.genre}>{game.genres.map(tx).join(', ')}</Fact>}
        {game.facts?.map((f, i) => (
          <Fact key={i} label={tx(f.label)}>
            {tx(f.value)}
          </Fact>
        ))}
      </dl>

      {members.length > 0 && (
        <div className="rounded-2xl border bg-card/60 p-6">
          <h2 className="text-xs text-muted-foreground">{t.game.team}</h2>
          <ul className="mt-4 grid gap-1">
            {members.map((m) => (
              <li key={m.id}>
                <button
                  type="button"
                  onClick={() => setMember(m)}
                  className="-mx-2 flex w-[calc(100%+1rem)] items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-accent/60"
                >
                  <MemberAvatar member={m} className="size-10" />
                  <span className="min-w-0">
                    <span className="block font-medium">{m.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">{tx(m.role)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <MemberDialog member={member} onClose={() => setMember(null)} />
        </div>
      )}
    </div>
  )
}

export default function GamePage() {
  const { slug } = useParams()
  const game = slug ? getGame(slug) : undefined
  const { t, tx } = useI18n()
  useDocumentTitle(game?.title ?? t.meta.notFoundTitle)

  if (!game) return <NotFound />

  const others = games.filter((g) => g.slug !== game.slug).slice(0, 2)

  return (
    <div className="accent-scope" style={game.accent ? accentVars(game.accent) : undefined}>
      <GameHero game={game} />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-24 md:px-8 md:pb-32 lg:grid-cols-12 lg:gap-16">
        <article className="min-w-0 space-y-10 lg:col-span-8">
          <Reveal>
            <RichText text={tx(game.description)} className="text-pretty text-xl leading-relaxed text-foreground/90 md:text-2xl" />
          </Reveal>
          {game.content && game.content.length > 0 && <Blocks blocks={game.content} />}
        </article>
        <aside className="lg:col-span-4">
          <GameSidebar game={game} />
        </aside>
      </div>

      {others.length > 0 && (
        <section className="border-t py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <SplitHeading text={t.game.more} className="font-display text-2xl font-bold tracking-tight md:text-4xl" />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {others.map((g) => (
                <Reveal key={g.slug} className={others.length === 1 ? 'md:col-span-2' : undefined}>
                  <GameCard game={g} wide={others.length === 1} className="h-full" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

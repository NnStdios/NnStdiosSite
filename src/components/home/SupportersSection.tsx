import { Fragment, type CSSProperties } from 'react'
import { Sparkle } from '@phosphor-icons/react'
import { site } from '@/content'
import { Reveal } from '@/components/motion/Reveal'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

export function SupportersSection() {
  const { t } = useI18n()
  const names = site.supporters
  if (names.length === 0) return null

  // Repeat short lists so one loop is always wider than the screen.
  const loop: string[] = []
  while (loop.length < 8) loop.push(...names)
  const track = [...loop, ...loop]

  return (
    <section aria-labelledby="supporters-title" className="overflow-hidden border-y bg-secondary/25 py-20 md:py-28">
      <Reveal className="mx-auto max-w-7xl px-4 md:px-8">
        <h2 id="supporters-title" className="font-display text-2xl font-bold tracking-tight md:text-4xl">
          {t.supporters.title}
        </h2>
        <p className="mt-3 max-w-xl text-muted-foreground">{t.supporters.text}</p>
      </Reveal>

      <div
        className="group mt-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] md:mt-16"
        style={{ '--marquee-duration': `${Math.max(30, loop.length * 4)}s` } as CSSProperties}
      >
        <ul className="flex w-max animate-marquee items-center gap-10 group-hover:[animation-play-state:paused] md:gap-14">
          {track.map((name, i) => (
            <Fragment key={i}>
              <li
                aria-hidden={i >= loop.length || undefined}
                className={cn(
                  'font-display text-5xl font-bold tracking-tight whitespace-nowrap md:text-7xl',
                  i % 2 === 1 && 'text-muted-foreground/45',
                )}
              >
                {name}
              </li>
              <li aria-hidden>
                <Sparkle weight="fill" className="size-6 text-brand md:size-8" />
              </li>
            </Fragment>
          ))}
        </ul>
      </div>
      {/* Screen readers get each name once */}
      <ul className="sr-only">
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </section>
  )
}

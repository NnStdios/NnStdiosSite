import { Fragment, useRef, type ReactNode } from 'react'
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react'
import { Sparkle } from '@phosphor-icons/react'
import { site } from '@/content'
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

const wrap = (min: number, max: number, v: number) => {
  const range = max - min
  return ((((v - min) % range) + range) % range) + min
}

/**
 * Endless strip that drifts on its own, speeds up while you scroll
 * and flips direction when you scroll back up.
 */
function VelocityMarquee({ children, speed = 3 }: { children: ReactNode; speed?: number }) {
  const reduce = useReducedMotion()
  const offset = useMotionValue(speed < 0 ? -25 : 0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [-1000, 0, 1000], [-5, 0, 5], { clamp: false })
  const x = useTransform(offset, (v) => `${wrap(-50, 0, v)}%`)
  const direction = useRef(-1)
  const slow = useRef(false)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const b = boost.get()
    if (b < 0) direction.current = 1
    else if (b > 0) direction.current = -1
    let move = direction.current * speed * (delta / 1000)
    move += move * Math.abs(b)
    if (slow.current) move *= 0.25
    offset.set(offset.get() + move)
  })

  return (
    <motion.div
      style={{ x }}
      className="flex w-max items-center"
      onPointerEnter={() => (slow.current = true)}
      onPointerLeave={() => (slow.current = false)}
    >
      {children}
      {children}
    </motion.div>
  )
}

export function SupportersSection() {
  const { t } = useI18n()
  const names = site.supporters
  if (names.length === 0) return null

  // Repeat short lists so one copy is always wider than the screen.
  const loop: string[] = []
  while (loop.length < 8) loop.push(...names)

  const strip = (
    <ul aria-hidden className="flex items-center gap-10 pr-10 md:gap-14 md:pr-14">
      {loop.map((name, i) => (
        <Fragment key={i}>
          <li
            className={cn(
              'font-display text-5xl font-bold tracking-tight whitespace-nowrap transition-colors duration-300 hover:text-brand-ink md:text-7xl',
              i % 2 === 1 && 'text-muted-foreground/45',
            )}
          >
            {name}
          </li>
          <li>
            <Sparkle weight="fill" className="size-6 text-brand md:size-8" />
          </li>
        </Fragment>
      ))}
    </ul>
  )

  return (
    <section aria-labelledby="supporters-title" className="overflow-hidden border-y bg-secondary/25 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SplitHeading
          id="supporters-title"
          text={t.supporters.title}
          className="font-display text-2xl font-bold tracking-tight md:text-4xl"
        />
        <Reveal delay={0.2}>
          <p className="mt-3 max-w-xl text-muted-foreground">{t.supporters.text}</p>
        </Reveal>
      </div>

      <div className="mt-12 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] md:mt-16">
        <VelocityMarquee>{strip}</VelocityMarquee>
      </div>
      <div className="mt-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] opacity-60 md:mt-8">
        <VelocityMarquee speed={-2}>{strip}</VelocityMarquee>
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

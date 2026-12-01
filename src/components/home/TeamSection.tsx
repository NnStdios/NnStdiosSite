import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { ArrowUpRight } from '@phosphor-icons/react'
import { team } from '@/content'
import type { Member } from '@/content/types'
import { MemberAvatar } from '@/components/common/MemberAvatar'
import { EASE_OUT } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { MemberDialog } from '@/components/team/MemberDialog'
import { useI18n } from '@/i18n'
import { preloadImage } from '@/lib/image'

const LINE = [0.76, 0, 0.24, 1] as const

/** A hairline that draws itself from left to right when it scrolls into view. */
function DrawLine({ className, delay = 0 }: { className: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.span
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 h-px origin-left bg-border ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.3, delay, ease: LINE }}
    />
  )
}

export function TeamSection() {
  const { t, tx } = useI18n()
  const reduce = useReducedMotion()
  const [selected, setSelected] = useState<Member | null>(null)
  const [hovered, setHovered] = useState<Member | null>(null)

  // Get the portraits ready before anyone hovers a row.
  const section = useRef<HTMLElement>(null)
  const near = useInView(section, { once: true, margin: '600px 0px' })
  useEffect(() => {
    if (near) team.forEach((member) => preloadImage(member.avatar))
  }, [near])

  // Floating portrait that follows the cursor over the list (mouse only).
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set(e.clientX - r.left)
    y.set(e.clientY - r.top)
  }

  return (
    <section ref={section} id="team" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SplitHeading text={t.team.title} className="max-w-3xl font-display text-3xl font-bold tracking-tight text-balance md:text-5xl" />

        <div className="relative mt-12 md:mt-16" onPointerMove={onMove} onPointerLeave={() => setHovered(null)}>
          <ul className="relative">
            <DrawLine className="top-0" />
            {team.map((member, i) => (
              <motion.li
                key={member.id}
                className="relative"
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: i * 0.08, ease: EASE_OUT }}
              >
                <button
                  type="button"
                  onClick={() => setSelected(member)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(member)}
                  className="group relative grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 py-6 text-left md:grid-cols-12 md:gap-6 md:py-9"
                  aria-label={`${member.name}, ${t.team.profile}`}
                >
                  <MemberAvatar member={member} className="size-14 rounded-2xl md:hidden" />
                  <span className="min-w-0 md:col-span-6">
                    <span className="block font-display text-2xl font-bold tracking-tight transition-[color,translate] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:text-brand-ink md:text-6xl">
                      {member.name}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground md:hidden">{tx(member.role)}</span>
                  </span>
                  <span className="hidden text-lg text-muted-foreground transition-colors duration-300 group-hover:text-foreground md:col-span-3 md:block">
                    {tx(member.role)}
                  </span>
                  <span className="hidden flex-wrap gap-1.5 md:col-span-2 md:flex">
                    {member.skills?.slice(0, 3).map((s, si) => (
                      <span
                        key={s}
                        className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground transition-[translate,border-color,color] duration-300 group-hover:-translate-y-0.5 group-hover:border-brand/40 group-hover:text-foreground"
                        style={{ transitionDelay: `${si * 40}ms` }}
                      >
                        {s}
                      </span>
                    ))}
                  </span>
                  <span className="flex justify-end md:col-span-1">
                    <span className="grid size-10 place-items-center rounded-full border transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
                      <ArrowUpRight weight="bold" className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                    </span>
                  </span>
                  {/* Accent underline that sweeps in on hover */}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -bottom-px z-10 h-px origin-left scale-x-0 bg-brand transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />
                </button>
                <DrawLine className="bottom-0" delay={0.15 + i * 0.08} />
              </motion.li>
            ))}
          </ul>

          {!reduce && (
            <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none absolute top-0 left-0 z-10 hidden md:block">
              <AnimatePresence>
                {hovered && (
                  <motion.div
                    key={hovered.id}
                    initial={{ opacity: 0, scale: 0.6, rotate: -12, filter: 'blur(8px)' }}
                    animate={{ opacity: 1, scale: 1, rotate: -4, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 0.85, rotate: 4, filter: 'blur(6px)' }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className="absolute -translate-x-1/2 -translate-y-[115%]"
                  >
                    <MemberAvatar member={hovered} className="size-44 rounded-2xl border-4 border-background shadow-2xl" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </div>

      <MemberDialog member={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

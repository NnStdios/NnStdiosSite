import type { ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { cn } from '@/lib/utils'
import { EASE_OUT } from './Reveal'

const WIPE = [0.76, 0, 0.24, 1] as const

/** Wipes an image in from the bottom while it settles from a slight zoom. */
export function ImageReveal({
  children,
  className,
  delay = 0,
  immediate,
}: {
  children: ReactNode
  className?: string
  delay?: number
  /** Play on mount instead of when scrolled into view. */
  immediate?: boolean
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={cn('size-full', className)}>{children}</div>

  const wipe: Variants = {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
    show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.25, delay, ease: WIPE } },
  }
  const settle: Variants = {
    hidden: { scale: 1.22 },
    show: { scale: 1, transition: { duration: 1.7, delay, ease: EASE_OUT } },
  }

  // The outer element is the one watched for visibility. A fully clipped element
  // never counts as visible, so the clip lives on the inner one.
  return (
    <motion.div
      className={cn('size-full', className)}
      initial="hidden"
      {...(immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.2 } })}
    >
      <motion.div className="size-full overflow-hidden" variants={wipe}>
        <motion.div className="size-full" variants={settle}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

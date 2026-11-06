import { motion, useReducedMotion } from 'motion/react'
import { NN_SVG_PATH } from './nn-mark'

/** The NN logo outline drawing itself when it scrolls into view, then filling in faintly. */
export function DrawnMark({ className, duration = 2.6 }: { className?: string; duration?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.svg
      viewBox="-2 -2 184 104"
      aria-hidden
      className={className}
      initial={reduce ? 'show' : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.path
        d={NN_SVG_PATH}
        fill="none"
        stroke="var(--brand)"
        strokeWidth={0.3}
        strokeLinejoin="round"
        variants={{
          hidden: { pathLength: 0, opacity: 0 },
          show: { pathLength: 1, opacity: 0.55, transition: { duration, ease: [0.65, 0, 0.35, 1] } },
        }}
      />
      <motion.path
        d={NN_SVG_PATH}
        className="fill-foreground"
        variants={{ hidden: { opacity: 0 }, show: { opacity: 0.035, transition: { delay: duration * 0.7, duration: 1.2 } } }}
      />
    </motion.svg>
  )
}

import { Fragment } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'
import { EASE_OUT } from './Reveal'

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p }

const word: Variants = {
  hidden: { y: '115%', rotate: 5 },
  show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE_OUT } },
}

interface SplitHeadingProps {
  text: string
  as?: keyof typeof tags
  className?: string
  id?: string
  delay?: number
  /** Animate right away instead of when scrolled into view. */
  immediate?: boolean
}

/** Heading whose words slide up out of a mask, one after another. */
export function SplitHeading({ text, as = 'h2', className, id, delay = 0, immediate }: SplitHeadingProps) {
  const reduce = useReducedMotion()
  if (reduce) {
    const Plain = as
    return (
      <Plain id={id} className={className}>
        {text}
      </Plain>
    )
  }

  const Tag = tags[as]
  const words = text.split(' ')
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }

  return (
    <Tag
      id={id}
      className={className}
      variants={container}
      initial="hidden"
      {...(immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.5 } })}
    >
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <Fragment key={`${text}-${i}`}>
          <span aria-hidden className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
            <motion.span className="inline-block origin-bottom-left" variants={word}>
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </Fragment>
      ))}
    </Tag>
  )
}

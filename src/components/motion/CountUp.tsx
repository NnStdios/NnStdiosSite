import { useEffect, useRef } from 'react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'motion/react'
import { EASE_OUT } from './Reveal'

const NUMBER = /^(\D*)(\d+(?:[.,]\d+)?)(.*)$/

/** Counts up to the number inside a value like "30+" or "1.5k" when it scrolls into view. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduce = useReducedMotion()
  const match = NUMBER.exec(value)
  const target = match ? parseFloat(match[2].replace(',', '.')) : 0
  const decimals = match?.[2].split(/[.,]/)[1]?.length ?? 0
  const hasNumber = Boolean(match)
  const count = useMotionValue(0)
  const text = useTransform(count, (v) => v.toFixed(decimals))

  useEffect(() => {
    if (!inView || reduce || !hasNumber) return
    const controls = animate(count, target, { duration: 1.8, ease: EASE_OUT })
    return () => controls.stop()
  }, [inView, reduce, target, count, hasNumber])

  if (!match || reduce) {
    return (
      <span ref={ref} className={className}>
        {value}
      </span>
    )
  }
  return (
    <span ref={ref} className={className}>
      {match[1]}
      <motion.span>{text}</motion.span>
      {match[3]}
    </span>
  )
}

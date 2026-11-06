import { useState } from 'react'
import { useLocation } from 'react-router'
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { NnMark } from '@/components/brand/Logo'

/** Thin accent line at the top that fills as you scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.3 })
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[45] h-0.5 origin-left bg-brand" />
}

/** A panel that sweeps up whenever you move to a different page. */
export function RouteCurtain() {
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  // Derived during render, so the curtain is already there on the new page's first frame.
  const [state, setState] = useState({ path: pathname, count: 0 })
  if (state.path !== pathname) setState({ path: pathname, count: state.count + 1 })

  if (reduce || state.count === 0) return null
  return (
    <motion.div
      key={state.count}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[65] flex items-center justify-center bg-card"
      initial={{ y: '0%' }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.85, delay: 0.12, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div initial={{ opacity: 1, y: 0 }} animate={{ opacity: 0, y: -30 }} transition={{ duration: 0.4, delay: 0.1 }}>
        <NnMark className="w-20 text-slate-mark" />
      </motion.div>
      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" />
    </motion.div>
  )
}

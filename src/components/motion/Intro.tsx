import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { NN_SVG_PATH } from '@/components/brand/nn-mark'
import { useLenisLock } from '@/lib/scroll'

const STORAGE_KEY = 'nn-intro-seen'
const CURTAIN = [0.76, 0, 0.24, 1] as const

const IntroContext = createContext(true)

/** False while the intro is still covering the page. */
export const useIntroDone = () => useContext(IntroContext)

function shouldPlay() {
  try {
    return !sessionStorage.getItem(STORAGE_KEY)
  } catch {
    return false
  }
}

/**
 * Plays the logo intro once per browser session, then lifts like a curtain.
 * The 3D scene loads behind it, so the wait is never wasted.
 */
export function IntroProvider({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  const [playing, setPlaying] = useState(() => !reduce && shouldPlay())
  useLenisLock(playing)

  useEffect(() => {
    if (!playing) return
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // Ignore blocked storage.
    }
    const timer = window.setTimeout(() => setPlaying(false), 1800)
    return () => window.clearTimeout(timer)
  }, [playing])

  return (
    <IntroContext.Provider value={!playing}>
      {children}
      <AnimatePresence>{playing && <IntroOverlay key="intro" />}</AnimatePresence>
    </IntroContext.Provider>
  )
}

function IntroOverlay() {
  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-10 bg-background"
      initial={{ y: '0%' }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.95, ease: CURTAIN }}
    >
      <motion.svg
        viewBox="-3 -3 186 106"
        className="w-36 overflow-visible md:w-52"
        exit={{ y: -40, opacity: 0 }}
        transition={{ duration: 0.5, ease: CURTAIN }}
      >
        <motion.path
          d={NN_SVG_PATH}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={1.4}
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        />
        <motion.path
          d={NN_SVG_PATH}
          className="fill-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.5 }}
        />
      </motion.svg>
      <div className="h-px w-36 overflow-hidden bg-border md:w-52">
        <motion.div
          className="h-full origin-left bg-brand"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
        />
      </div>
      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-brand" />
    </motion.div>
  )
}

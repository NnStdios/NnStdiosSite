import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router'
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowDown } from '@phosphor-icons/react'
import { site } from '@/content'
import { Button } from '@/components/ui/button'
import { NnMark } from '@/components/brand/Logo'
import { EASE_OUT } from '@/components/motion/Reveal'
import { useIntroDone } from '@/components/motion/Intro'
import type { PointerState } from '@/components/three/HeroScene'
import { useI18n } from '@/i18n'
import { useTheme } from '@/lib/theme'
import { readCssColor } from '@/lib/color'

const HeroScene = lazy(() => import('@/components/three/HeroScene'))

/** Times to bring the 3D scene back before settling for the flat logo. */
const MAX_RETRIES = 5

/** Catches a scene that cannot start, for example when WebGL is not available. */
class SceneBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

function HeadlineWords({ text, play }: { text: string; play: boolean }) {
  const reduce = useReducedMotion()
  // Each sentence gets its own line. The last line takes the accent color.
  const lines = text.split(/(?<=[.!?])\s+/)
  let index = 0
  return (
    <>
      {lines.map((line, li) => (
        <span key={`${text}-${li}`} className={li === lines.length - 1 && lines.length > 1 ? 'block text-brand-ink' : 'block'}>
          {line.split(' ').map((word, wi) => {
            const delay = 0.2 + index++ * 0.08
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.1em] align-top">
                <motion.span
                  className="inline-block origin-bottom-left"
                  initial={reduce ? false : { y: '110%', rotate: 6 }}
                  animate={play ? { y: '0%', rotate: 0 } : undefined}
                  transition={{ duration: 1.1, delay, ease: EASE_OUT }}
                >
                  {word}
                  {wi < line.split(' ').length - 1 ? ' ' : ''}
                </motion.span>
              </span>
            )
          })}
        </span>
      ))}
    </>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { t, tx } = useI18n()
  const { theme } = useTheme()
  const reduce = useReducedMotion() ?? false
  const introDone = useIntroDone()
  const inView = useInView(ref)
  const [ready, setReady] = useState(false)
  const [broken, setBroken] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const retry = useRef({ count: 0, last: 0, timer: 0 })
  const [colors, setColors] = useState({ accent: site.accent, background: '#0e1014' })
  const pointer = useRef<PointerState>({ x: 0, y: 0, active: false, taps: [] })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0])

  // Read the real theme colors so the 3D fog blends into the page.
  useEffect(() => {
    setColors({ accent: readCssColor('--brand'), background: readCssColor('--background') })
  }, [theme])

  // The cursor is measured against the hero itself (which the canvas fills),
  // and measured again on scroll, so the scene always knows where it points.
  useEffect(() => {
    const section = ref.current
    if (!section) return
    const p = pointer.current
    let clientX = 0
    let clientY = 0
    const toScene = (x: number, y: number) => {
      const r = section.getBoundingClientRect()
      return { x: ((x - r.left) / r.width) * 2 - 1, y: -(((y - r.top) / r.height) * 2 - 1) }
    }
    const update = () => {
      if (!p.active) return
      const n = toScene(clientX, clientY)
      p.x = n.x
      p.y = n.y
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      clientX = e.clientX
      clientY = e.clientY
      p.active = true
      update()
    }
    // Leaving the window hands the scene back to its own idle motion.
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) p.active = false
    }
    // A click or tap on empty hero space sends a ripple across the field.
    const onDown = (e: PointerEvent) => {
      if ((e.target as Element).closest('a, button')) return
      if (p.taps.length < 6) p.taps.push(toScene(e.clientX, e.clientY))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerout', onOut, { passive: true })
    window.addEventListener('scroll', update, { passive: true })
    section.addEventListener('pointerdown', onDown, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerout', onOut)
      window.removeEventListener('scroll', update)
      section.removeEventListener('pointerdown', onDown)
    }
  }, [])

  // A lost or failed scene is mounted again after a pause that grows each time.
  // The flat logo stands in for it until the 3D one is back.
  const onSceneFailed = () => {
    const r = retry.current
    const now = performance.now()
    if (now - r.last > 60_000) r.count = 0
    r.last = now
    setReady(false)
    setBroken(true)
    window.clearTimeout(r.timer)
    if (r.count < MAX_RETRIES) r.timer = window.setTimeout(() => setAttempt((a) => a + 1), 800 * 2 ** r.count++)
  }
  useEffect(() => {
    const r = retry.current
    return () => window.clearTimeout(r.timer)
  }, [])
  // Coming back to the tab (after sleep, for example) is a good moment for another try.
  useEffect(() => {
    if (!broken || ready) return
    const onVisible = () => {
      if (document.visibilityState !== 'visible') return
      window.clearTimeout(retry.current.timer)
      retry.current.count = 0
      setAttempt((a) => a + 1)
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => document.removeEventListener('visibilitychange', onVisible)
  }, [broken, ready])

  const fallback = (
    <div className="absolute inset-0 flex items-start justify-center pt-28 md:items-center md:justify-end md:pt-0 md:pr-[8%]">
      <NnMark className="w-48 text-slate-mark md:w-[34rem]" />
    </div>
  )

  return (
    <section ref={ref} id="top" className="relative isolate min-h-[100svh] overflow-hidden">
      <motion.div style={{ opacity: sceneOpacity }} className="absolute inset-0 -z-10">
        {broken && !ready && fallback}
        <div className={`absolute inset-0 transition-opacity duration-[1400ms] ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <SceneBoundary key={attempt} onError={onSceneFailed}>
            <Suspense fallback={null}>
              <HeroScene
                accent={colors.accent}
                background={colors.background}
                dark={theme === 'dark'}
                progress={scrollYProgress}
                pointer={pointer}
                reduced={reduce}
                paused={!inView}
                onReady={() => setReady(true)}
                onLost={onSceneFailed}
              />
            </Suspense>
          </SceneBoundary>
        </div>
        {/* Keeps the text readable over the scene */}
        <div className="absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-background via-background/75 to-transparent md:block" />
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-background via-background/80 to-transparent md:h-48 md:via-background/40" />
      </motion.div>

      <div className="mx-auto flex min-h-[100svh] max-w-7xl items-end px-4 pt-28 pb-14 md:items-center md:px-8 md:pt-24 md:pb-24">
        <motion.div style={reduce ? undefined : { y: contentY, opacity: contentOpacity }} className="max-w-2xl">
          <h1 className="font-display text-[2.5rem] leading-[1.04] font-bold tracking-tight sm:text-6xl lg:text-7xl">
            <HeadlineWords text={tx(site.hero.title)} play={introDone} />
          </h1>
          <motion.p
            key={tx(site.hero.text)}
            initial={reduce ? false : { opacity: 0, y: 16, filter: 'blur(6px)' }}
            animate={introDone ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
            transition={{ duration: 0.9, delay: 0.65, ease: EASE_OUT }}
            className="mt-6 max-w-md text-pretty text-base text-muted-foreground sm:text-lg"
          >
            {tx(site.hero.text)}
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, delay: 0.8, ease: EASE_OUT }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Button asChild size="lg" className="group">
              <Link to="/#games">
                {t.hero.primary}
                <ArrowDown weight="bold" className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-background/40 backdrop-blur-sm">
              <Link to="/#team">{t.hero.secondary}</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

import { useEffect, useRef, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from 'react-router'
import { ReactLenis, useLenis } from 'lenis/react'
import { motion, MotionConfig, useReducedMotion } from 'motion/react'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { RouteCurtain } from '@/components/site/PageFx'
import { IntroProvider } from '@/components/motion/Intro'
import { I18nProvider } from '@/i18n'
import { ThemeProvider } from '@/lib/theme'
import { scrollToId, scrollToTop } from '@/lib/scroll'
import Home from '@/pages/Home'
import GamePage from '@/pages/GamePage'
import NotFound from '@/pages/NotFound'

/** Handles /#section links, scroll reset between pages and old hash URLs. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const navigate = useNavigate()
  const lenis = useLenis()
  const firstLoad = useRef(true)

  useEffect(() => {
    // The previous site used hash routes like /#/project/Katana.
    if (hash.startsWith('#/')) {
      const match = /^#\/project\/([^/?#]+)/.exec(hash)
      navigate(match ? `/games/${decodeURIComponent(match[1]).toLowerCase()}` : '/', { replace: true })
      return
    }

    const isFirst = firstLoad.current
    firstLoad.current = false

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Give a freshly opened page a moment to lay out before scrolling.
      const timer = window.setTimeout(() => scrollToId(id, lenis, isFirst), isFirst ? 350 : 60)
      return () => window.clearTimeout(timer)
    }
    scrollToTop(lenis, true)
    // `key` changes on every navigation, so clicking the same link scrolls again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash, key])

  return null
}

// Phones and tablets keep their own native scrolling, which is smoother there
// and plays well with the browser's toolbar showing and hiding.
const finePointer = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

function SmoothScroll({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion()
  if (reduce || !finePointer) return <>{children}</>
  return (
    <ReactLenis root options={{ lerp: 0.11, wheelMultiplier: 1, smoothWheel: true, anchors: false }}>
      {children}
    </ReactLenis>
  )
}

function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}

function AppRoutes() {
  const location = useLocation()
  return (
    <Routes location={location} key={location.pathname}>
      <Route
        path="/"
        element={
          <Page>
            <Home />
          </Page>
        }
      />
      <Route
        path="/games/:slug"
        element={
          <Page>
            <GamePage />
          </Page>
        }
      />
      <Route
        path="*"
        element={
          <Page>
            <NotFound />
          </Page>
        }
      />
    </Routes>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <MotionConfig reducedMotion="user">
          <BrowserRouter>
            <SmoothScroll>
              <IntroProvider>
                <ScrollManager />
                <RouteCurtain />
                <div className="grain flex min-h-[100svh] flex-col">
                  <Header />
                  <main id="main" className="flex-1">
                    <AppRoutes />
                  </main>
                  <Footer />
                </div>
              </IntroProvider>
            </SmoothScroll>
          </BrowserRouter>
        </MotionConfig>
      </I18nProvider>
    </ThemeProvider>
  )
}

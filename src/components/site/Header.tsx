import { useRef, useState } from 'react'
import { Link } from 'react-router'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { List } from '@phosphor-icons/react'
import { Wordmark } from '@/components/brand/Logo'
import { useIntroDone } from '@/components/motion/Intro'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useI18n } from '@/i18n'
import { useLenisLock } from '@/lib/scroll'
import { useMediaQuery } from '@/lib/use-media-query'
import { cn } from '@/lib/utils'
import { LanguageSwitcher, ThemeToggle } from './Controls'
import { Socials } from './Socials'

export function useNavItems() {
  const { t } = useI18n()
  return [
    { to: '/#games', label: t.nav.games },
    { to: '/#about', label: t.nav.about },
    { to: '/#team', label: t.nav.team },
    { to: '/#contact', label: t.nav.contact },
  ]
}

export function Header() {
  const { t } = useI18n()
  const items = useNavItems()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [hoveredNav, setHoveredNav] = useState<string | null>(null)
  const introDone = useIntroDone()
  // On computers the bar always stays on screen. Phones hide it while scrolling down to save space.
  const desktop = useMediaQuery('(min-width: 768px)')
  useLenisLock(menuOpen)

  // Hides after scrolling down a little and comes back after scrolling up a little.
  // The small threshold ignores jitter, like the bounce at the end of a page on phones.
  const turn = useRef(0)
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    if (y <= 240) {
      setHidden(false)
      turn.current = y
      return
    }
    const goingDown = y > prev
    if (goingDown !== y > turn.current) turn.current = prev
    if (Math.abs(y - turn.current) > 14) setHidden(goingDown)
  })

  return (
    <motion.header
      initial={false}
      animate={{ y: !introDone || (hidden && !desktop && !menuOpen) ? '-130%' : '0%' }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-6"
    >
      <a
        href="#main"
        className="sr-only rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
      >
        {t.nav.skip}
      </a>
      <div
        className={cn(
          // A floating island: always a glassy pill, a little more solid once the page scrolls.
          'mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 rounded-full border pr-2 pl-5 shadow-lg backdrop-blur-xl transition-[background-color,border-color,box-shadow] duration-500',
          scrolled ? 'border-border bg-background/75 shadow-black/15' : 'border-border/60 bg-background/45 shadow-black/5',
        )}
      >
        <Link to="/" className="text-lg" aria-label="NnStdios">
          <Wordmark />
        </Link>

        <nav aria-label={t.nav.main} className="hidden items-center gap-1 md:flex" onPointerLeave={() => setHoveredNav(null)}>
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onPointerEnter={() => setHoveredNav(item.to)}
              onFocus={() => setHoveredNav(item.to)}
              onBlur={() => setHoveredNav(null)}
              className="relative isolate rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:text-foreground"
            >
              {hoveredNav === item.to && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                />
              )}
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-sm" className="md:hidden" aria-label={t.nav.openMenu}>
                <List weight="bold" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm border-l bg-background/95 backdrop-blur-xl">
              <SheetHeader>
                <SheetTitle>
                  <Wordmark className="text-lg" />
                </SheetTitle>
                <SheetDescription className="sr-only">{t.nav.menu}</SheetDescription>
              </SheetHeader>
              <nav aria-label={t.nav.main} className="flex flex-col gap-1 px-4">
                {items.map((item, i) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline gap-3 rounded-xl px-3 py-3 font-display text-3xl font-bold tracking-tight transition-colors hover:text-brand-ink active:text-brand-ink"
                    >
                      <span className="font-mono text-xs font-normal text-muted-foreground">0{i + 1}</span>
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <motion.div
                className="mt-auto border-t px-4 pt-4 pb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
              >
                <Socials size="icon" className="-ml-2" />
              </motion.div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}

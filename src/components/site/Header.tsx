import { useState } from 'react'
import { Link } from 'react-router'
import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { List } from '@phosphor-icons/react'
import { Wordmark } from '@/components/brand/Logo'
import { useIntroDone } from '@/components/motion/Intro'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useI18n } from '@/i18n'
import { useLenisLock } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import { LanguageSwitcher, ThemeToggle } from './Controls'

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
  useLenisLock(menuOpen)

  // Booleans only change at thresholds, so this does not re-render on every frame.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > prev && y > 240)
  })

  return (
    <motion.header
      initial={false}
      animate={{ y: !introDone || (hidden && !menuOpen) ? '-130%' : '0%' }}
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
          'mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border pr-2 pl-5 transition-[background-color,border-color,box-shadow] duration-500',
          scrolled ? 'border-border bg-background/70 shadow-lg shadow-black/5 backdrop-blur-xl' : 'border-transparent',
        )}
      >
        <Link to="/" className="text-lg" aria-label="NnStdios">
          <Wordmark />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex" onPointerLeave={() => setHoveredNav(null)}>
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
                <SheetDescription className="sr-only">{t.nav.openMenu}</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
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
                      className="block rounded-xl px-3 py-3 font-display text-3xl font-bold tracking-tight transition-colors hover:text-brand-ink"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}

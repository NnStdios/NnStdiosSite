import { Link } from 'react-router'
import { useLenis } from 'lenis/react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUp } from '@phosphor-icons/react'
import { site } from '@/content'
import { Wordmark } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'
import { linkHref, linkIcon, linkLabel } from '@/components/common/icons'
import { useI18n } from '@/i18n'
import { scrollToTop } from '@/lib/scroll'
import { EASE_OUT } from '@/components/motion/Reveal'
import { LanguageSwitcher, ThemeToggle } from './Controls'
import { useNavItems } from './Header'

export function Footer() {
  const { t, tx } = useI18n()
  const lenis = useLenis()
  const reduce = useReducedMotion()
  const items = useNavItems()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <Link to="/" className="text-xl" aria-label="NnStdios">
            <Wordmark />
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">{site.fullName}</p>
          <ul className="mt-6 flex gap-1">
            {site.socials.map((link) => {
              const Icon = linkIcon(link.kind)
              const label = linkLabel(link, t, tx)
              return (
                <li key={link.url}>
                  <Button asChild variant="ghost" size="icon-sm">
                    <a href={linkHref(link)} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                      <Icon weight="bold" />
                    </a>
                  </Button>
                </li>
              )
            })}
          </ul>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <ul className="grid gap-2 text-sm">
            {items.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted-foreground transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-start gap-1 md:col-span-4 md:justify-end">
          <LanguageSwitcher align="start" />
          <ThemeToggle />
          <Button variant="ghost" size="icon-sm" onClick={() => scrollToTop(lenis)} aria-label={t.ui.toTop} title={t.ui.toTop}>
            <ArrowUp weight="bold" />
          </Button>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-6 text-xs text-muted-foreground md:px-8">
        © {year} {site.fullName}. {t.ui.rights}
      </div>

      {/* Giant wordmark that rises letter by letter at the very bottom */}
      <motion.div
        aria-hidden
        className="mx-auto flex max-w-7xl justify-between overflow-hidden px-4 font-display text-[14.5vw] leading-[0.8] font-bold tracking-tighter text-foreground/[0.06] select-none md:px-8 xl:text-[11.5rem]"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={{ show: { transition: { staggerChildren: 0.05 } } }}
      >
        {site.name.split('').map((letter, i) => (
          <motion.span
            key={i}
            className="inline-block pb-[0.06em]"
            variants={reduce ? undefined : { hidden: { y: '100%' }, show: { y: '0%', transition: { duration: 1.1, ease: EASE_OUT } } }}
          >
            {letter}
          </motion.span>
        ))}
      </motion.div>
    </footer>
  )
}

import { site } from '@/content'
import { DrawnMark } from '@/components/brand/DrawnMark'
import { LinkButton } from '@/components/common/LinkButton'
import { Reveal } from '@/components/motion/Reveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { useI18n } from '@/i18n'

export function ContactSection() {
  const { t, tx } = useI18n()
  const primary = site.community ?? (site.email ? { kind: 'email' as const, url: site.email } : undefined)
  const links = [
    ...(primary ? [primary] : []),
    ...(site.community && site.email ? [{ kind: 'email' as const, url: site.email }] : []),
    ...site.socials,
  ]

  return (
    <section id="contact" className="relative isolate scroll-mt-20 overflow-hidden py-28 md:py-44">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: 'radial-gradient(60% 55% at 50% 100%, color-mix(in oklab, var(--brand) 16%, transparent), transparent 70%)',
        }}
      />
      {/* Centered and sized to the section, so the whole mark is always visible */}
      <DrawnMark className="absolute top-1/2 left-1/2 -z-10 max-h-[86%] w-[min(1000px,92vw)] -translate-x-1/2 -translate-y-1/2" />

      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <SplitHeading text={t.contact.title} className="font-display text-4xl font-bold tracking-tight text-balance md:text-6xl" />
        <Reveal delay={0.25}>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-muted-foreground">{tx(site.about.details)}</p>
          {!primary && <p className="mt-10 text-sm font-medium text-muted-foreground">{t.contact.follow}</p>}
        </Reveal>
        <div className={`flex flex-wrap justify-center gap-3 ${primary ? 'mt-10' : 'mt-4'}`}>
          {links.map((link, i) => (
            <Reveal key={link.url} delay={0.35 + i * 0.08} y={16}>
              <LinkButton link={link} variant={i === 0 && primary ? 'default' : 'outline'} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

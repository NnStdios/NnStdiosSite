import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Trophy } from '@phosphor-icons/react'
import { site } from '@/content'
import type { EarlierProject } from '@/content/types'
import { Reveal } from '@/components/motion/Reveal'
import { ScrollWords } from '@/components/motion/ScrollWords'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

function ProjectTile({ project, big, index }: { project: EarlierProject; big: boolean; index: number }) {
  const { t, tx } = useI18n()
  const reduce = useReducedMotion()
  const Tag = project.url ? 'a' : 'div'
  return (
    <Tag
      {...(project.url
        ? { href: project.url, target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${project.title}, ${t.about.visit}` }
        : {})}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-colors duration-300 md:p-8',
        project.url && 'hover:border-brand/40',
        big ? 'min-h-80 justify-end' : 'min-h-56 justify-end',
        index === 0 && 'bg-card',
        index === 1 && 'bg-secondary/60',
        index > 1 && 'bg-card/50',
      )}
      style={
        big
          ? {
              backgroundImage: 'radial-gradient(90% 80% at 100% 0%, color-mix(in oklab, var(--brand) 22%, transparent), transparent 65%)',
            }
          : undefined
      }
    >
      {big && (
        <motion.div
          aria-hidden
          className="absolute top-6 right-6 md:top-8 md:right-8"
          initial={reduce ? false : { scale: 0.3, rotate: -30, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 0, opacity: 0.9 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: 'spring', stiffness: 160, damping: 11, delay: 0.3 }}
        >
          <motion.div
            animate={reduce ? undefined : { y: [0, -8, 0], rotate: [0, -3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Trophy weight="duotone" className="size-24 text-brand-ink md:size-32" />
          </motion.div>
        </motion.div>
      )}
      {project.url && (
        <ArrowUpRight
          weight="bold"
          aria-hidden
          className={cn(
            'absolute size-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground',
            big ? 'bottom-8 right-8' : 'top-6 right-6',
          )}
        />
      )}
      <div className="relative">
        {project.award && (
          <p className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-brand-ink">
            {!big && <Trophy weight="fill" className="size-4" />}
            {tx(project.award)}
          </p>
        )}
        <h4 className={cn('font-display font-bold tracking-tight', big ? 'text-3xl md:text-5xl' : 'text-2xl')}>{project.title}</h4>
        <p className={cn('mt-3 max-w-[46ch] text-pretty text-muted-foreground', big && 'md:text-lg')}>{tx(project.text)}</p>
        {project.year && <p className="mt-4 font-mono text-xs text-muted-foreground">{project.year}</p>}
      </div>
    </Tag>
  )
}

export function AboutSection() {
  const { t, tx } = useI18n()
  const reduce = useReducedMotion()
  const work = site.earlierWork

  return (
    <section id="about" className="relative scroll-mt-20 border-t py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="mb-8 flex items-center gap-3">
          <motion.span
            aria-hidden
            className="h-px w-10 origin-left bg-brand"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          />
          <p className="font-mono text-xs tracking-[0.18em] text-brand-ink uppercase">{t.about.label}</p>
        </Reveal>
        <ScrollWords
          text={tx(site.about.statement)}
          className="max-w-5xl text-[1.65rem] leading-[1.25] font-semibold tracking-tight md:text-5xl md:leading-[1.12]"
        />

        {work.length > 0 && (
          <div className="mt-24 md:mt-36">
            <SplitHeading as="h3" text={t.about.earlierTitle} className="font-display text-2xl font-bold tracking-tight md:text-4xl" />
            <Reveal delay={0.2}>
              <p className="mt-3 max-w-xl text-muted-foreground">{t.about.earlierText}</p>
            </Reveal>
            <div className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-5">
              {work.map((project, i) => (
                <Reveal
                  key={project.title}
                  delay={i * 0.08}
                  className={
                    // First tile is big, the next two stack beside it, extras get full rows.
                    i === 0
                      ? work.length >= 3
                        ? 'md:col-span-3 md:row-span-2'
                        : work.length === 2
                          ? 'md:col-span-3'
                          : 'md:col-span-5'
                      : i <= 2
                        ? 'md:col-span-2'
                        : 'md:col-span-5'
                  }
                >
                  <ProjectTile project={project} big={i === 0} index={i} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

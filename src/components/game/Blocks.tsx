import { useRef, useState, type ReactNode } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, type Variants } from 'motion/react'
import { CheckCircle, Info, Quotes, Warning } from '@phosphor-icons/react'
import type { Block } from '@/content/types'
import { Separator } from '@/components/ui/separator'
import { RichText, renderInline } from '@/components/common/RichText'
import { featureIcons } from '@/components/common/icons'
import { EASE_OUT, Reveal } from '@/components/motion/Reveal'
import { CountUp } from '@/components/motion/CountUp'
import { ImageReveal } from '@/components/motion/ImageReveal'
import { SplitHeading } from '@/components/motion/SplitHeading'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'
import { Lightbox, YouTube, type LightboxImage } from './media'

const featureItem: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
}
const featureIcon: Variants = {
  hidden: { scale: 0.4, rotate: -25, opacity: 0 },
  show: { scale: 1, rotate: 0, opacity: 1, transition: { type: 'spring', stiffness: 260, damping: 14, delay: 0.1 } },
}

/** Timeline whose line draws down as you scroll, lighting each dot as it passes. */
function Timeline({ items }: { items: { date: string; title: string; text?: string }[] }) {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] })
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  return (
    <ol ref={ref} className="relative ml-1.5">
      <span aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-border" />
      <motion.span
        aria-hidden
        style={reduce ? undefined : { scaleY }}
        className="absolute top-0 bottom-0 left-0 w-px origin-top bg-brand"
      />
      {items.map((item, i) => (
        <motion.li
          key={i}
          className="relative pb-8 pl-7 last:pb-0"
          initial={reduce ? false : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
        >
          <motion.span
            className="absolute top-1.5 -left-[5px] size-2.5 rounded-full border-2 border-background bg-brand"
            initial={reduce ? false : { scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15, delay: 0.15 }}
          />
          <p className="font-mono text-xs text-muted-foreground">{item.date}</p>
          <p className="mt-1 font-semibold">{item.title}</p>
          {item.text && <p className="mt-1 text-pretty text-muted-foreground">{renderInline(item.text)}</p>}
        </motion.li>
      ))}
    </ol>
  )
}

const statCols: Record<number, string> = { 1: 'sm:grid-cols-1', 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-4' }

function Gallery({ images, columns = 3 }: { images: LightboxImage[]; columns?: 2 | 3 }) {
  const { t } = useI18n()
  const [index, setIndex] = useState<number | null>(null)
  return (
    <>
      <div className={cn('grid grid-cols-2 gap-3', columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2')}>
        {images.map((img, i) => (
          <button
            key={img.src + i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`${t.game.openImage}: ${img.alt}`}
            className={cn(
              'group overflow-hidden rounded-xl border bg-card',
              // Odd image counts in a 2-column grid: the last one fills the row.
              images.length % 2 === 1 && i === images.length - 1 && 'col-span-2 md:col-span-1',
              columns === 2 && images.length % 2 === 1 && i === images.length - 1 && 'md:col-span-2',
            )}
          >
            <ImageReveal delay={(i % (columns ?? 3)) * 0.12}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </ImageReveal>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} />
    </>
  )
}

function SingleImage({ image, wide }: { image: LightboxImage; wide?: boolean }) {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  return (
    <figure>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${t.game.openImage}: ${image.alt}`}
        className="group block w-full overflow-hidden rounded-2xl border bg-card"
      >
        <ImageReveal>
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            className={cn('w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]', wide && 'aspect-[2/1]')}
          />
        </ImageReveal>
      </button>
      {image.caption && <figcaption className="mt-3 text-sm text-muted-foreground">{image.caption}</figcaption>}
      <Lightbox images={[image]} index={open ? 0 : null} onIndexChange={() => {}} onClose={() => setOpen(false)} />
    </figure>
  )
}

const calloutIcons = { info: Info, warning: Warning, success: CheckCircle }

function BlockView({ block }: { block: Block }): ReactNode {
  const { tx } = useI18n()

  switch (block.type) {
    case 'heading':
      return <SplitHeading text={tx(block.text)} className="pt-6 font-display text-2xl font-bold tracking-tight text-balance md:text-3xl" />

    case 'text':
      return (
        <div className="space-y-4">
          <RichText
            text={tx(block.text)}
            className={
              block.lead
                ? 'text-xl leading-relaxed text-foreground md:text-2xl'
                : 'max-w-[68ch] leading-relaxed text-muted-foreground md:text-lg'
            }
          />
        </div>
      )

    case 'image':
      return <SingleImage image={{ src: block.src, alt: tx(block.alt), caption: tx(block.caption) || undefined }} wide={block.wide} />

    case 'gallery':
      return (
        <Gallery
          columns={block.columns}
          images={block.images.map((img) => ({ src: img.src, alt: tx(img.alt), caption: tx(img.caption) || undefined }))}
        />
      )

    case 'video':
      return (
        <figure>
          <YouTube video={block.youtube} title={tx(block.caption) || undefined} />
          {block.caption && <figcaption className="mt-3 text-sm text-muted-foreground">{tx(block.caption)}</figcaption>}
        </figure>
      )

    case 'features':
      return (
        <motion.div
          className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        >
          {block.items.map((item, i) => {
            const Icon = item.icon ? featureIcons[item.icon] : null
            const lastOdd = block.items.length % 2 === 1 && i === block.items.length - 1
            return (
              <motion.div
                key={i}
                variants={featureItem}
                className={cn('group relative overflow-hidden bg-card p-6 md:p-7', lastOdd && 'sm:col-span-2')}
              >
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                />
                {Icon && (
                  <motion.span variants={featureIcon} className="mb-4 inline-block">
                    <Icon
                      weight="duotone"
                      className="size-8 text-brand-ink transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-6 group-hover:scale-110"
                    />
                  </motion.span>
                )}
                <h3 className="font-semibold">{tx(item.title)}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{renderInline(tx(item.text))}</p>
              </motion.div>
            )
          })}
        </motion.div>
      )

    case 'stats':
      return (
        <dl className={cn('grid gap-8 rounded-2xl border bg-card/50 p-6 md:p-8', statCols[block.items.length] ?? 'sm:grid-cols-3')}>
          {block.items.map((item, i) => (
            <div key={i} className="flex flex-col-reverse">
              <dt className="mt-2 text-sm text-muted-foreground">{tx(item.label)}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight text-brand-ink md:text-5xl">
                <CountUp value={item.value} />
              </dd>
            </div>
          ))}
        </dl>
      )

    case 'quote':
      return (
        <figure className="relative py-4">
          <Quotes weight="fill" aria-hidden className="mb-4 size-10 text-brand" />
          <blockquote className="text-2xl leading-snug font-medium text-balance md:text-3xl">{tx(block.text)}</blockquote>
          {block.author && (
            <figcaption className="mt-5 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{tx(block.author)}</span>
              {block.role && <span>, {tx(block.role)}</span>}
            </figcaption>
          )}
        </figure>
      )

    case 'callout': {
      const Icon = calloutIcons[block.tone ?? 'info']
      return (
        <div className="flex gap-4 rounded-2xl border border-brand/25 bg-brand/8 p-5 md:p-6">
          <Icon weight="duotone" className="mt-0.5 size-6 shrink-0 text-brand-ink" />
          <div className="space-y-1.5">
            {block.title && <p className="font-semibold">{tx(block.title)}</p>}
            <RichText text={tx(block.text)} className="text-pretty text-muted-foreground" />
          </div>
        </div>
      )
    }

    case 'timeline':
      return (
        <Timeline
          items={block.items.map((item) => ({ date: item.date, title: tx(item.title), text: item.text ? tx(item.text) : undefined }))}
        />
      )

    case 'list':
      return (
        <ul className="grid gap-3">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-muted-foreground md:text-lg">
              <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-brand" />
              <span>{renderInline(tx(item))}</span>
            </li>
          ))}
        </ul>
      )

    case 'embed':
      return (
        <iframe
          src={block.src}
          title={block.title}
          loading="lazy"
          style={{ height: block.height ?? 420 }}
          className="w-full rounded-2xl border bg-card"
        />
      )

    case 'divider':
      return <Separator className="my-4" />
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-8 md:space-y-10">
      {blocks.map((block, i) => (
        <Reveal key={i} amount={0.15}>
          <BlockView block={block} />
        </Reveal>
      ))}
    </div>
  )
}

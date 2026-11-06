import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CaretLeft, CaretRight, Play } from '@phosphor-icons/react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { sourceKey, type ImageSource } from '@/lib/image'
import { useLenisLock } from '@/lib/scroll'
import { Picture } from '@/components/common/Picture'
import { cn } from '@/lib/utils'

/** Accepts a YouTube id or any common YouTube link. */
export function youtubeId(value: string) {
  if (/^[\w-]{11}$/.test(value)) return value
  const match = /(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/.exec(value)
  return match?.[1] ?? value
}

const embedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`

/** Shows a thumbnail first and only loads YouTube after a click. */
export function YouTube({ video, title, className }: { video: string; title?: string; className?: string }) {
  const { t } = useI18n()
  const [playing, setPlaying] = useState(false)
  const id = youtubeId(video)

  return (
    <div className={cn('relative aspect-video overflow-hidden rounded-2xl border bg-card', className)}>
      {playing ? (
        <iframe
          src={embedUrl(id)}
          title={title ?? 'YouTube video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={t.game.playVideo}>
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <span className="absolute inset-0 bg-black/30 transition-colors group-hover:bg-black/20" />
          <span className="absolute top-1/2 left-1/2 grid size-18 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground shadow-2xl transition-transform duration-300 group-hover:scale-110">
            <Play weight="fill" className="ml-1 size-7" />
          </span>
        </button>
      )}
    </div>
  )
}

export function TrailerDialog({
  video,
  open,
  onOpenChange,
  title,
}: {
  video: string
  open: boolean
  onOpenChange: (v: boolean) => void
  title: string
}) {
  useLenisLock(open)
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[min(64rem,calc(100%-2rem))] overflow-hidden p-0 sm:max-w-5xl">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{title}</DialogDescription>
        <div className="aspect-video">
          {open && (
            <iframe
              src={embedUrl(youtubeId(video))}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="size-full"
            />
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export interface LightboxImage {
  src: ImageSource
  alt: string
  caption?: string
}

/** Full-screen image viewer with arrow-key navigation. */
export function Lightbox({
  images,
  index,
  onIndexChange,
  onClose,
}: {
  images: LightboxImage[]
  index: number | null
  onIndexChange: (i: number) => void
  onClose: () => void
}) {
  const { t } = useI18n()
  const open = index !== null
  useLenisLock(open)
  const count = images.length

  const go = useCallback(
    (dir: number) => {
      if (index === null) return
      onIndexChange((index + dir + count) % count)
    },
    [index, count, onIndexChange],
  )

  useEffect(() => {
    if (!open || count < 2) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, count, go])

  const image = index !== null ? images[index] : null

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-[min(90rem,calc(100%-2rem))] gap-3 border-0 bg-transparent p-0 shadow-none sm:max-w-[min(90rem,calc(100%-4rem))]">
        <DialogTitle className="sr-only">{image?.alt || t.game.openImage}</DialogTitle>
        <DialogDescription className="sr-only">{image?.caption ?? ''}</DialogDescription>
        <div className="relative grid place-items-center">
          <AnimatePresence mode="wait" initial={false}>
            {image && (
              <motion.div
                key={sourceKey(image.src)}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
              >
                <Picture src={image.src} alt={image.alt} priority className="max-h-[80svh] w-auto rounded-2xl object-contain" />
              </motion.div>
            )}
          </AnimatePresence>
          {count > 1 && (
            <>
              <Button
                variant="secondary"
                size="icon"
                onClick={() => go(-1)}
                aria-label={t.game.prev}
                className="absolute left-2 md:-left-14"
              >
                <CaretLeft weight="bold" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                onClick={() => go(1)}
                aria-label={t.game.next}
                className="absolute right-2 md:-right-14"
              >
                <CaretRight weight="bold" />
              </Button>
            </>
          )}
        </div>
        {(image?.caption || count > 1) && (
          <div className="flex items-center justify-between gap-4 px-1 text-sm text-muted-foreground">
            <span>{image?.caption}</span>
            {count > 1 && index !== null && (
              <span className="font-mono text-xs">
                {index + 1} / {count}
              </span>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}

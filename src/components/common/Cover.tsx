import { useState } from 'react'
import { cn } from '@/lib/utils'
import { sourceKey, type ImageSource } from '@/lib/image'
import { NnMark } from '@/components/brand/Logo'
import { Picture } from './Picture'

interface CoverProps {
  src?: ImageSource
  title: string
  accent?: string
  className?: string
  priority?: boolean
}

/**
 * Game cover art. Without an image (or if it fails to load) it draws a
 * poster from the game title and accent color, so a new game never looks broken.
 */
export function Cover({ src, title, accent, className, priority }: CoverProps) {
  const key = sourceKey(src)
  // Remembers which source failed, so a different cover gets a fresh try.
  const [failedKey, setFailedKey] = useState<string>()

  if (key && failedKey !== key) {
    return <Picture src={src} priority={priority} onFailed={() => setFailedKey(key)} className={cn('size-full object-cover', className)} />
  }

  const tint = accent ?? 'var(--brand)'
  return (
    <div
      aria-hidden
      className={cn('@container relative size-full overflow-hidden bg-[#0f1217]', className)}
      style={{
        backgroundImage: [
          `radial-gradient(110% 90% at 88% 0%, color-mix(in oklab, ${tint} 42%, transparent), transparent 62%)`,
          `radial-gradient(70% 80% at 0% 100%, color-mix(in oklab, ${tint} 22%, transparent), transparent 70%)`,
          'linear-gradient(165deg, #1b2029 0%, #0f1217 70%)',
        ].join(','),
      }}
    >
      <NnMark className="absolute -right-[6%] -bottom-[20%] w-[68%] text-white opacity-[0.06]" />
      <span className="absolute bottom-[9%] left-[6%] right-[6%] font-display text-[11cqw] leading-none font-bold tracking-tight text-white/92">
        {title}
      </span>
    </div>
  )
}

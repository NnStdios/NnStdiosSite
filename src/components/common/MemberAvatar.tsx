import { useRef, useState } from 'react'
import { useInView } from 'motion/react'
import type { Member } from '@/content/types'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { sourceKey, useImageUrl } from '@/lib/image'
import { cn } from '@/lib/utils'

export const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

/** Member photo with an initials fallback for missing or broken images. */
export function MemberAvatar({ member, className }: { member: Pick<Member, 'name' | 'avatar'>; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const near = useInView(ref, { once: true, margin: '600px 0px' })
  const key = sourceKey(member.avatar)
  const { url } = useImageUrl(member.avatar, near)
  const [brokenKey, setBrokenKey] = useState<string>()
  const [loadedKey, setLoadedKey] = useState<string>()
  const hasPhoto = !!url && brokenKey !== key
  return (
    <Avatar ref={ref} className={cn('size-12', className)}>
      <AvatarFallback
        // Hidden behind a loaded photo, or its color shows through along the rounded edge.
        className={cn('@container rounded-none font-display font-semibold', hasPhoto && loadedKey === key && 'invisible')}
        style={{
          backgroundImage:
            'radial-gradient(120% 120% at 100% 0%, color-mix(in oklab, var(--brand) 45%, transparent), transparent 60%), linear-gradient(160deg, var(--slate), color-mix(in oklab, var(--slate) 50%, black))',
        }}
      >
        <span className="text-[34cqw] leading-none text-white">{initials(member.name)}</span>
      </AvatarFallback>
      {/* A plain image over the initials, so swapping a first frame for its animation never flashes them. */}
      {hasPhoto && (
        <img
          src={url}
          alt=""
          decoding="async"
          onLoad={() => setLoadedKey(key)}
          onError={() => setBrokenKey(key)}
          // Slightly oversized to crop the dark 1px rim some photos have.
          className="absolute inset-0 size-full scale-[1.02] object-cover"
        />
      )}
    </Avatar>
  )
}

import type { Member } from '@/content/types'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useImageUrl } from '@/lib/image'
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
  const { url } = useImageUrl(member.avatar)
  return (
    <Avatar className={cn('size-12', className)}>
      {url && <AvatarImage src={url} alt="" className="object-cover" />}
      <AvatarFallback
        className="@container font-display font-semibold"
        style={{
          backgroundImage:
            'radial-gradient(120% 120% at 100% 0%, color-mix(in oklab, var(--brand) 45%, transparent), transparent 60%), linear-gradient(160deg, var(--slate), color-mix(in oklab, var(--slate) 50%, black))',
        }}
      >
        <span className="text-[34cqw] leading-none text-white">{initials(member.name)}</span>
      </AvatarFallback>
    </Avatar>
  )
}

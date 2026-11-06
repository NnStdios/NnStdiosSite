import { site } from '@/content'
import { Button } from '@/components/ui/button'
import { linkHref, linkIcon, linkLabel } from '@/components/common/icons'
import { useI18n } from '@/i18n'
import { cn } from '@/lib/utils'

/** Icon buttons for the studio's social links from site.ts. */
export function Socials({ className, size = 'icon-sm' }: { className?: string; size?: 'icon-sm' | 'icon' }) {
  const { t, tx } = useI18n()
  return (
    <ul className={cn('flex gap-1', className)}>
      {site.socials.map((link) => {
        const Icon = linkIcon(link.kind)
        const label = linkLabel(link, t, tx)
        return (
          <li key={link.url}>
            <Button asChild variant="ghost" size={size}>
              <a href={linkHref(link)} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                <Icon weight="bold" />
              </a>
            </Button>
          </li>
        )
      })}
    </ul>
  )
}

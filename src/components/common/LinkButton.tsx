import type { ComponentProps } from 'react'
import { ArrowUpRight } from '@phosphor-icons/react'
import type { LinkItem } from '@/content/types'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { linkHref, linkIcon, linkLabel } from './icons'

type ButtonProps = ComponentProps<typeof Button>

export function LinkButton({
  link,
  variant = 'outline',
  size = 'lg',
  className,
}: {
  link: LinkItem
  variant?: ButtonProps['variant']
  size?: ButtonProps['size']
  className?: string
}) {
  const { t, tx } = useI18n()
  const Icon = linkIcon(link.kind)
  const external = !link.url.startsWith('/') && link.kind !== 'email'
  return (
    <Button asChild variant={variant} size={size} className={className}>
      <a href={linkHref(link)} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
        <Icon weight="bold" />
        {linkLabel(link, t, tx)}
        {external && <ArrowUpRight weight="bold" className="-ml-0.5 size-3.5 opacity-60" />}
      </a>
    </Button>
  )
}

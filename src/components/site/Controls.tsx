import { Check, Moon, Sun, Translate } from '@phosphor-icons/react'
import { LANGS } from '@/content/types'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { HTML_LANG, LANGUAGE_NAMES, useI18n } from '@/i18n'
import { useTheme } from '@/lib/theme'
import { cn } from '@/lib/utils'

export function LanguageSwitcher({ className, align = 'end' }: { className?: string; align?: 'start' | 'end' }) {
  const { lang, setLang, t } = useI18n()
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className={cn('gap-1.5 font-mono text-xs uppercase', className)} aria-label={t.ui.language}>
          <Translate weight="bold" className="size-4" />
          {lang}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align={align} className="min-w-44 rounded-xl">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">{t.ui.language}</DropdownMenuLabel>
        {LANGS.map((l) => (
          <DropdownMenuItem key={l} onSelect={() => setLang(l)} className="justify-between rounded-lg" lang={HTML_LANG[l]}>
            {LANGUAGE_NAMES[l]}
            {l === lang && <Check weight="bold" className="size-4 text-brand-ink" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const { t } = useI18n()
  const next = theme === 'dark' ? t.ui.light : t.ui.dark
  return (
    <Button variant="ghost" size="icon-sm" onClick={toggle} className={className} aria-label={`${t.ui.theme}: ${next}`} title={next}>
      {theme === 'dark' ? <Sun weight="bold" /> : <Moon weight="bold" />}
    </Button>
  )
}

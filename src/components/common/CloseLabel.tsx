import { useI18n } from '@/i18n'

/** Screen reader text for close buttons. */
export function CloseLabel() {
  const { t } = useI18n()
  return <span className="sr-only">{t.ui.close}</span>
}

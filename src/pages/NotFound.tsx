import { Link } from 'react-router'
import { ArrowLeft } from '@phosphor-icons/react'
import { NnMark } from '@/components/brand/Logo'
import { Button } from '@/components/ui/button'
import { useI18n } from '@/i18n'
import { useDocumentTitle } from '@/lib/use-document-title'

export default function NotFound() {
  const { t } = useI18n()
  useDocumentTitle(t.meta.notFoundTitle)
  return (
    <section className="mx-auto flex min-h-[80dvh] max-w-3xl flex-col items-center justify-center px-4 pt-24 text-center">
      <NnMark className="w-28 text-slate-mark" />
      <p className="mt-10 font-mono text-sm text-muted-foreground">404</p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-6xl">{t.notFound.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t.notFound.text}</p>
      <Button asChild size="lg" className="mt-10">
        <Link to="/">
          <ArrowLeft weight="bold" />
          {t.notFound.back}
        </Link>
      </Button>
    </section>
  )
}

import { AboutSection } from '@/components/home/AboutSection'
import { ContactSection } from '@/components/home/ContactSection'
import { GamesSection } from '@/components/home/GamesSection'
import { Hero } from '@/components/home/Hero'
import { SupportersSection } from '@/components/home/SupportersSection'
import { TeamSection } from '@/components/home/TeamSection'
import { useI18n } from '@/i18n'
import { useDocumentTitle } from '@/lib/use-document-title'

export default function Home() {
  const { t } = useI18n()
  useDocumentTitle(t.meta.homeTitle)
  return (
    <>
      <Hero />
      <GamesSection />
      <AboutSection />
      <TeamSection />
      <SupportersSection />
      <ContactSection />
    </>
  )
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LANGS, type Lang, type Text } from '@/content/types'
import en, { type Dictionary } from './locales/en'
import sr from './locales/sr'
import ru from './locales/ru'
import pl from './locales/pl'

const dictionaries: Record<Lang, Dictionary> = { en, sr, ru, pl }

export const LANGUAGE_NAMES: Record<Lang, string> = {
  sr: 'Srpski',
  en: 'English',
  pl: 'Polski',
  ru: 'Русский',
}

/** Value for <html lang>. Serbian content is written in Latin script. */
export const HTML_LANG: Record<Lang, string> = { sr: 'sr-Latn', en: 'en', pl: 'pl', ru: 'ru' }

const STORAGE_KEY = 'nn-lang'

const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value)

/** Line break rules: keeps one-letter words with the next word, and "3D-" with what follows it. */
function tidyBreaks(text: string): string {
  return text.replace(/(?<![\p{L}\p{N}])([iuoskawzIUOSKAWZ]|[а-яёА-ЯЁ]) (?=\S)/gu, '$1\u00a0').replace(/([23]D|UV)-(?=[а-яё])/g, '$1-\u2060')
}

/** Picks the right language from a translatable text value. */
export function resolveText(text: Text | undefined, lang: Lang): string {
  if (text == null) return ''
  if (typeof text === 'string') return text
  const value = text[lang] ?? text.en ?? text.sr ?? text.ru ?? text.pl ?? ''
  return lang === 'en' ? value : tidyBreaks(value)
}

function detectLanguage(): Lang {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang')
    if (fromUrl && isLang(fromUrl)) return fromUrl
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && isLang(saved)) return saved
  } catch {
    // Storage can be blocked. Fall through to the browser language.
  }
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const tag of preferred) {
    const base = tag.toLowerCase().split('-')[0]
    if (['sr', 'hr', 'bs', 'sh', 'cnr'].includes(base)) return 'sr'
    if (['ru', 'be', 'kk'].includes(base)) return 'ru'
    if (['pl', 'szl', 'csb'].includes(base)) return 'pl'
    if (base === 'en') return 'en'
  }
  return 'en'
}

interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Interface strings for the current language. */
  t: Dictionary
  /** Resolve a translatable content value. */
  tx: (text: Text | undefined) => string
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLanguage)

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang]
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore blocked storage.
    }
  }, [lang])

  const setLang = useCallback((next: Lang) => setLangState(next), [])
  const tx = useCallback((text: Text | undefined) => resolveText(text, lang), [lang])

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t: dictionaries[lang], tx }), [lang, setLang, tx])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}

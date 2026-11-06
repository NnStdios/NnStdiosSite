import { useEffect } from 'react'
import { useLenis } from 'lenis/react'
import type Lenis from 'lenis'

export const HEADER_OFFSET = 72

/** Smoothly scrolls to an element id, with or without Lenis. */
export function scrollToId(id: string, lenis?: Lenis, immediate = false) {
  const el = document.getElementById(id)
  if (!el) return false
  if (lenis) {
    lenis.scrollTo(el, { offset: -HEADER_OFFSET, immediate, duration: 1.4 })
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
    window.scrollTo({ top, behavior: immediate ? 'auto' : 'smooth' })
  }
  return true
}

export function scrollToTop(lenis?: Lenis, immediate = false) {
  if (lenis) lenis.scrollTo(0, { immediate, duration: 1.2 })
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

/** Pauses smooth scrolling while a dialog or sheet is open. */
export function useLenisLock(locked: boolean) {
  const lenis = useLenis()
  useEffect(() => {
    if (!lenis || !locked) return
    lenis.stop()
    return () => lenis.start()
  }, [lenis, locked])
}

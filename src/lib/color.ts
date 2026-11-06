import type { CSSProperties } from 'react'

function hexToRgb(hex: string): [number, number, number] {
  let h = hex.replace('#', '').trim()
  if (h.length === 3)
    h = h
      .split('')
      .map((c) => c + c)
      .join('')
  const n = parseInt(h.slice(0, 6), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

function luminance([r, g, b]: [number, number, number]) {
  const lin = (c: number) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

/** Dark text on bright accents, light text on dark ones. */
export function readableOn(hex: string) {
  return luminance(hexToRgb(hex)) > 0.32 ? 'oklch(0.19 0.02 60)' : 'oklch(0.98 0.005 260)'
}

/** CSS variables that re-theme everything inside an element with the `accent-scope` class. */
export function accentVars(hex: string): CSSProperties {
  return { '--brand': hex, '--brand-foreground': readableOn(hex) } as CSSProperties
}

/** Converts any CSS color (oklch, rgb, named...) to a hex string using the browser. */
export function cssColorToHex(color: string): string {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return '#000000'
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return '#' + [r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')
}

/** Reads a CSS custom property as a hex color. */
export function readCssColor(variable: string, el: Element = document.body): string {
  const probe = document.createElement('span')
  probe.style.color = `var(${variable})`
  probe.style.display = 'none'
  el.appendChild(probe)
  const value = getComputedStyle(probe).color
  probe.remove()
  return cssColorToHex(value)
}

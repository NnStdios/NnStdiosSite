import { useEffect, useState } from 'react'

/**
 * An image path or URL, or a list of them from best to most compatible:
 *   '/games/katana/cover.jxl'
 *   ['/games/katana/cover.jxl', '/games/katana/cover.webp']
 *
 * JPEG XL (.jxl) works everywhere. Browsers that cannot show it natively pick
 * the next file in the list, and when there is none the file is decoded in
 * the background and shown as a regular image.
 */
export type ImageSource = string | readonly string[]

export const sourceList = (src?: ImageSource): string[] => (src == null ? [] : typeof src === 'string' ? [src] : [...src]).filter(Boolean)

/** A stable string for React keys and effect dependencies. */
export const sourceKey = (src?: ImageSource) => sourceList(src).join('|')

export const isJxl = (url: string) => /\.jxl(?:$|[?#])/i.test(url)

const TYPES: Record<string, string> = {
  jxl: 'image/jxl',
  avif: 'image/avif',
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  svg: 'image/svg+xml',
}
export const imageType = (url: string) => TYPES[/\.([a-z0-9]+)(?:$|[?#])/i.exec(url)?.[1].toLowerCase() ?? '']

// A 1x1 JPEG XL. If the browser can draw it, it can draw any .jxl.
const PROBE = 'data:image/jxl;base64,/woAELASCAAQADAASxiLFcJJQR6A/vQH'
let nativeJxl: boolean | undefined
let probe: Promise<boolean> | undefined

export function jxlSupported(): Promise<boolean> {
  probe ??= new Promise<boolean>((resolve) => {
    if (typeof Image === 'undefined') return resolve(false)
    const img = new Image()
    img.onload = () => resolve(img.naturalWidth === 1)
    img.onerror = () => resolve(false)
    img.src = PROBE
  }).then((ok) => (nativeJxl = ok))
  return probe
}
// Start right away so the answer is usually known before the first image renders.
void jxlSupported()

let worker: Worker | undefined
let nextId = 0
const waiting = new Map<number, { resolve: (url: string) => void; reject: (error: Error) => void }>()
const decoded = new Map<string, Promise<string>>()

function getWorker() {
  if (worker) return worker
  worker = new Worker(new URL('./jxl.worker.ts', import.meta.url), { type: 'module', name: 'jxl-decoder' })
  worker.onmessage = (e: MessageEvent<{ id: number; blob?: Blob; error?: string }>) => {
    const job = waiting.get(e.data.id)
    if (!job) return
    waiting.delete(e.data.id)
    if (e.data.blob) job.resolve(URL.createObjectURL(e.data.blob))
    else job.reject(new Error(e.data.error ?? 'Could not decode JPEG XL'))
  }
  return worker
}

/** Decodes a .jxl file off the main thread and returns a URL the browser can show. */
export function decodeJxl(url: string): Promise<string> {
  const absolute = new URL(url, document.baseURI).href
  let job = decoded.get(absolute)
  if (!job) {
    job = new Promise<string>((resolve, reject) => {
      const id = nextId++
      waiting.set(id, { resolve, reject })
      getWorker().postMessage({ id, url: absolute })
    })
    decoded.set(absolute, job)
    job.catch(() => decoded.delete(absolute))
  }
  return job
}

/** Picks the URL to show right now, or undefined while that is not known yet. */
function pickNow(list: string[]): string | undefined {
  const [first] = list
  if (!first || !isJxl(first) || nativeJxl === true) return first
  if (nativeJxl === false) return list.find((u) => !isJxl(u))
  return undefined
}

/**
 * Resolves an image source to one URL the browser can display.
 * `enabled: false` holds off on decoding (used to wait until an image is near the screen).
 */
export function useImageUrl(src?: ImageSource, enabled = true): { url?: string; failed: boolean } {
  const list = sourceList(src)
  const key = list.join('|')
  const now = pickNow(list)
  const [state, setState] = useState<{ key: string; url?: string; failed: boolean }>()

  useEffect(() => {
    if (now || !key || !enabled) return
    let cancelled = false
    const items = key.split('|')
    jxlSupported()
      .then((native) => (native ? items[0] : (items.find((u) => !isJxl(u)) ?? decodeJxl(items[0]))))
      .then(
        (url) => !cancelled && setState({ key, url, failed: false }),
        () => !cancelled && setState({ key, failed: true }),
      )
    return () => {
      cancelled = true
    }
  }, [key, now, enabled])

  if (now) return { url: now, failed: false }
  if (state?.key === key) return state
  return { url: undefined, failed: list.length === 0 }
}

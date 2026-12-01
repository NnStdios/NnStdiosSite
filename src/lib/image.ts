import { useEffect, useState } from 'react'

/**
 * An image path or URL, or a list of them from best to most compatible:
 *   '/games/katana/cover.jxl'
 *   ['/games/katana/cover.jxl', '/games/katana/cover.webp']
 *
 * JPEG XL (.jxl) works everywhere. Browsers that cannot show it natively pick
 * the next file in the list, and when there is none the file is decoded in
 * the background and shown as a regular image. Animated .jxl files play too.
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

/** A decoded file. Animations get their first frame as `url` first, then the full animation. */
interface Decoded {
  url?: string
  failed: boolean
  listeners: Set<() => void>
}

let worker: Worker | undefined
let nextId = 0
const jobs = new Map<number, Decoded>()
const decoded = new Map<string, Decoded>()

function getWorker() {
  if (worker) return worker
  worker = new Worker(new URL('./jxl.worker.ts', import.meta.url), { type: 'module', name: 'jxl-decoder' })
  worker.onmessage = (e: MessageEvent<{ id: number; blob?: Blob; done?: boolean; error?: string }>) => {
    const { id, blob, done, error } = e.data
    const job = jobs.get(id)
    if (!job) return
    if (blob) job.url = URL.createObjectURL(blob)
    if (error) {
      console.warn(`JPEG XL: ${error}`)
      // A broken animation still has its first frame to show.
      job.failed = !job.url
    }
    if (done || error) jobs.delete(id)
    job.listeners.forEach((listener) => listener())
  }
  return worker
}

/** Decodes a .jxl file off the main thread. Each file is only ever decoded once, unless it failed. */
function decodeJxl(url: string): Decoded {
  const absolute = new URL(url, document.baseURI).href
  let job = decoded.get(absolute)
  if (!job || job.failed) {
    job = { failed: false, listeners: new Set() }
    decoded.set(absolute, job)
    const id = nextId++
    jobs.set(id, job)
    getWorker().postMessage({ id, url: absolute })
  }
  return job
}

/** Starts loading an image before it is needed. */
export function preloadImage(src?: ImageSource) {
  const list = sourceList(src)
  if (!list.length) return
  void jxlSupported().then((native) => {
    const url = native ? list[0] : list.find((u) => !isJxl(u))
    if (url) new Image().src = url
    else decodeJxl(list[0])
  })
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
    const items = key.split('|')
    let cancelled = false
    let unsubscribe: (() => void) | undefined
    void jxlSupported().then((native) => {
      if (cancelled) return
      const ready = native ? items[0] : items.find((u) => !isJxl(u))
      if (ready) return setState({ key, url: ready, failed: false })
      const job = decodeJxl(items[0])
      const update = () => {
        if (job.url || job.failed) setState({ key, url: job.url, failed: job.failed })
      }
      job.listeners.add(update)
      unsubscribe = () => job.listeners.delete(update)
      update()
    })
    return () => {
      cancelled = true
      unsubscribe?.()
    }
  }, [key, now, enabled])

  if (now) return { url: now, failed: false }
  if (state?.key === key) return state
  return { url: undefined, failed: list.length === 0 }
}

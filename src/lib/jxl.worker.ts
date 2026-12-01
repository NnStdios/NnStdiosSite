/**
 * Decodes JPEG XL files for browsers that cannot show them natively.
 * Only loaded when such a browser meets a .jxl image with no other format to fall back to.
 *
 * An animation is sent twice: its first frame right away, then the whole thing.
 */
import init, { JxlImage } from 'jxl-oxide-wasm'
import wasmUrl from 'jxl-oxide-wasm/module.wasm?url'
import { buildApng, type PngFrame } from './apng'
import { frameMs, tickRate, type TickRate } from './jxl-timing'

const ready = init({ module_or_path: wasmUrl })

function renderFrame(image: JxlImage, index: number, rate?: TickRate): PngFrame {
  const frame = image.render(index)
  const ms = rate ? frameMs(frame.durationNumerator, frame.durationDenominator, rate) : 100
  // encodeToPng() frees the frame itself.
  return { png: frame.encodeToPng() as Uint8Array<ArrayBuffer>, ms }
}

self.onmessage = async (e: MessageEvent<{ id: number; url: string }>) => {
  const { id, url } = e.data
  try {
    await ready
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
    const bytes = new Uint8Array(await res.arrayBuffer())
    const image = new JxlImage()
    try {
      image.feedBytes(bytes)
      if (!image.tryInit()) throw new Error(`Incomplete JPEG XL file: ${url}`)
      image.forceSrgb = true
      const count = image.animated ? image.numLoadedKeyframes : 1
      const rate = count > 1 ? tickRate(bytes) : undefined
      const first = renderFrame(image, 0, rate)
      self.postMessage({ id, blob: new Blob([first.png], { type: 'image/png' }), done: count < 2 })
      if (count < 2) return

      const frames = [first]
      for (let i = 1; i < count; i++) {
        // Let other images in between frames, so a long animation does not hold them up.
        await new Promise((next) => setTimeout(next))
        frames.push(renderFrame(image, i, rate))
      }
      self.postMessage({ id, blob: buildApng(frames, image.numLoops ?? 0), done: true })
    } finally {
      image.free()
    }
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) })
  }
}

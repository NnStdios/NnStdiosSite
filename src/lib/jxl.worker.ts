/**
 * Decodes JPEG XL files for browsers that cannot show them natively.
 * Only loaded when such a browser meets a .jxl image with no other format to fall back to.
 */
import init, { JxlImage } from 'jxl-oxide-wasm'
import wasmUrl from 'jxl-oxide-wasm/module.wasm?url'

const ready = init({ module_or_path: wasmUrl })

self.onmessage = async (e: MessageEvent<{ id: number; url: string }>) => {
  const { id, url } = e.data
  try {
    await ready
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`)
    const image = new JxlImage()
    try {
      image.feedBytes(new Uint8Array(await res.arrayBuffer()))
      if (!image.tryInit()) throw new Error(`Incomplete JPEG XL file: ${url}`)
      image.forceSrgb = true
      // encodeToPng() frees the frame itself.
      const png = image.render().encodeToPng()
      self.postMessage({ id, blob: new Blob([png as Uint8Array<ArrayBuffer>], { type: 'image/png' }) })
    } finally {
      image.free()
    }
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) })
  }
}

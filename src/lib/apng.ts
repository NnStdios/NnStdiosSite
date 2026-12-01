/** Joins PNG frames of the same size into one animated PNG. No re-encoding, only chunk shuffling. */
export interface PngFrame {
  png: Uint8Array<ArrayBuffer>
  /** Frame time in milliseconds. */
  ms: number
}

const CRC = new Uint32Array(256).map((_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1
  return n
})

function chunk(type: string, data: Uint8Array): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(data.length + 12)
  const view = new DataView(out.buffer)
  view.setUint32(0, data.length)
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i)
  out.set(data, 8)
  let crc = 0xffffffff
  for (let i = 4; i < data.length + 8; i++) crc = CRC[(crc ^ out[i]) & 255] ^ (crc >>> 8)
  view.setUint32(data.length + 8, ~crc >>> 0)
  return out
}

function* chunks(png: Uint8Array) {
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength)
  for (let at = 8; at < png.length; ) {
    const size = view.getUint32(at)
    const type = String.fromCharCode(...png.subarray(at + 4, at + 8))
    yield { type, data: png.subarray(at + 8, at + 8 + size), raw: png.subarray(at, at + 12 + size) }
    at += 12 + size
  }
}

/** `loops`: how many times to play, 0 for forever. */
export function buildApng(frames: PngFrame[], loops: number): Blob {
  const parts: Uint8Array<ArrayBuffer>[] = []
  let sequence = 0

  frames.forEach((frame, index) => {
    const list = [...chunks(frame.png)]
    const header = list.find((c) => c.type === 'IHDR')!.data
    if (index === 0) {
      const firstData = list.findIndex((c) => c.type === 'IDAT')
      parts.push(frame.png.slice(0, 8))
      for (const c of list.slice(0, firstData)) parts.push(c.raw.slice())
      const control = new DataView(new ArrayBuffer(8))
      control.setUint32(0, frames.length)
      control.setUint32(4, loops)
      parts.push(chunk('acTL', new Uint8Array(control.buffer)))
    }

    const info = new Uint8Array(26)
    const view = new DataView(info.buffer)
    view.setUint32(0, sequence++)
    info.set(header.subarray(0, 8), 4) // width and height
    view.setUint16(20, Math.min(0xffff, Math.round(frame.ms)))
    view.setUint16(22, 1000)
    parts.push(chunk('fcTL', info))

    for (const c of list) {
      if (c.type !== 'IDAT') continue
      if (index === 0) {
        parts.push(c.raw.slice())
      } else {
        const data = new Uint8Array(c.data.length + 4)
        new DataView(data.buffer).setUint32(0, sequence++)
        data.set(c.data, 4)
        parts.push(chunk('fdAT', data))
      }
    }
  })

  parts.push(chunk('IEND', new Uint8Array(0)))
  return new Blob(parts, { type: 'image/png' })
}

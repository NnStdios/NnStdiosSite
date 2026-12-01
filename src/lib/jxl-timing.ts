/**
 * Reads how many animation ticks per second a JPEG XL file uses.
 *
 * Needed because jxl-oxide-wasm 0.12 reports frame times as `ticks * rate` instead of
 * `ticks / rate`, and does not expose the rate itself.
 */
export interface TickRate {
  num: number
  den: number
}

/** The raw codestream, unwrapped from its container when there is one. */
function codestream(bytes: Uint8Array): Uint8Array | undefined {
  if (bytes[0] === 0xff && bytes[1] === 0x0a) return bytes
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  for (let at = 0; at + 8 <= bytes.length; ) {
    let size = view.getUint32(at)
    let header = 8
    const type = String.fromCharCode(...bytes.subarray(at + 4, at + 8))
    if (size === 1) {
      size = Number(view.getBigUint64(at + 8))
      header = 16
    }
    const end = size === 0 ? bytes.length : at + size
    if (type === 'jxlc') return bytes.subarray(at + header, end)
    // Parts start with a 4 byte index. The headers are always in the first one.
    if (type === 'jxlp') return bytes.subarray(at + header + 4, end)
    if (end <= at) return
    at = end
  }
}

export function tickRate(file: Uint8Array): TickRate | undefined {
  const data = codestream(file)
  if (!data) return

  let bit = 16 // past the FF 0A signature
  const u = (count: number) => {
    let value = 0
    for (let i = 0; i < count; i++, bit++) value += ((data[bit >> 3] >> (bit & 7)) & 1) * 2 ** i
    return value
  }
  /** One of four [base, extra bits] choices, picked by a 2 bit selector. */
  const pick = (...options: [base: number, bits: number][]) => {
    const [base, bits] = options[u(2)]
    return base + u(bits)
  }
  const skipSize = () => {
    const small = u(1)
    const side = () => (small ? u(5) : pick([1, 9], [1, 13], [1, 18], [1, 30]))
    side()
    if (u(3) === 0) side()
  }
  const skipPreview = () => {
    const div8 = u(1)
    const side = () => (div8 ? pick([16, 0], [32, 0], [1, 5], [33, 9]) : pick([1, 6], [65, 8], [321, 10], [1345, 12]))
    side()
    if (u(3) === 0) side()
  }

  skipSize()
  if (u(1) || !u(1)) return // all defaults, or no extra fields: not an animation
  u(3) // orientation
  if (u(1)) skipSize() // intrinsic size
  if (u(1)) skipPreview()
  if (!u(1)) return
  return {
    num: pick([100, 0], [1000, 0], [1, 10], [1, 30]),
    den: pick([1, 0], [1001, 0], [1, 8], [1, 10]),
  }
}

/** Frame time in milliseconds from what jxl-oxide reports. */
export function frameMs(numerator: number, denominator: number, rate: TickRate): number {
  // A version that divides correctly has the rate in the denominator, so this keeps working once it is fixed.
  if (denominator === rate.num) return (1000 * numerator) / denominator
  const ticks = numerator / rate.num
  return (1000 * ticks * rate.den) / rate.num
}

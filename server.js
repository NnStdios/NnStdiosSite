// Mali statički server za izbildan sajt (dist/). Bez npm zavisnosti, samo Node.
//  - /healthz za HEALTHCHECK
//  - /assets/* se kešira godinu dana (imena fajlova imaju hash)
//  - nepoznate stranice dobijaju index.html, a React router prikazuje pravu stranicu
//  - tekstualni fajlovi se šalju gzip-ovani
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

const DIST = fileURLToPath(new URL('./dist/', import.meta.url))
const PORT = Number(process.env.PORT ?? 3000)

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.jxl': 'image/jxl',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.avif': 'image/avif',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
}
const COMPRESSIBLE = new Set(['.html', '.js', '.css', '.json', '.txt', '.svg', '.wasm', '.glb'])

// Fajlovi se čitaju jednom i drže u memoriji (ceo sajt je par MB).
const cache = new Map()

async function load(file) {
  let entry = cache.get(file)
  if (!entry) {
    const body = await readFile(file)
    const ext = extname(file)
    entry = {
      body,
      gzip: COMPRESSIBLE.has(ext) && body.length > 1024 ? gzipSync(body) : null,
      type: TYPES[ext] ?? 'application/octet-stream',
    }
    cache.set(file, entry)
  }
  return entry
}

async function isFile(file) {
  try {
    return (await stat(file)).isFile()
  } catch {
    return false
  }
}

/** Finds the file for a URL path, never leaving the dist folder. */
async function resolve(pathname) {
  const clean = normalize(decodeURIComponent(pathname))
  for (const file of [join(DIST, clean), join(DIST, clean, 'index.html')]) {
    if (!file.startsWith(DIST.endsWith(sep) ? DIST : DIST + sep)) continue
    if (await isFile(file)) return file
  }
  return null
}

const server = createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url ?? '/', 'http://localhost')

    if (pathname === '/healthz') {
      res.writeHead(200, { 'content-type': 'text/plain' })
      return res.end('ok')
    }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { allow: 'GET, HEAD' })
      return res.end()
    }

    const isAsset = pathname.startsWith('/assets/')
    let file = await resolve(pathname)
    if (!file) {
      // Missing files (images, scripts...) are a real 404. Page URLs go to the app.
      if (isAsset || extname(pathname)) {
        res.writeHead(404, { 'content-type': 'text/plain' })
        return res.end('Not found')
      }
      file = join(DIST, 'index.html')
    }

    const { body, gzip, type } = await load(file)
    const acceptsGzip = /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')
    const payload = gzip && acceptsGzip ? gzip : body
    const headers = {
      'content-type': type,
      'content-length': payload.length,
      'cache-control': isAsset ? 'public, max-age=31536000, immutable' : file.endsWith('.html') ? 'no-cache' : 'public, max-age=3600',
      'x-content-type-options': 'nosniff',
      vary: 'Accept-Encoding',
    }
    if (payload === gzip) headers['content-encoding'] = 'gzip'

    res.writeHead(200, headers)
    res.end(req.method === 'HEAD' ? undefined : payload)
  } catch (err) {
    if (err instanceof URIError) {
      res.writeHead(400, { 'content-type': 'text/plain' })
      return res.end('Bad request')
    }
    console.error(err)
    res.writeHead(500, { 'content-type': 'text/plain' })
    res.end('Server error')
  }
})

server.listen(PORT, () => console.log(`NnStdios sajt radi na portu ${PORT}`))

// Uredno gašenje kad podman zaustavi kontejner.
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)))
}

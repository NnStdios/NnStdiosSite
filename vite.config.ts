import { fileURLToPath, URL } from 'node:url'
import { readdirSync, mkdirSync, copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Copies index.html to every page route after a build
 * (dist/games/<slug>/index.html, dist/404.html), so direct links like
 * nnstdios.com/games/katana work on any static host, no rewrite rules needed.
 * Game slugs come from the file names in src/content/games.
 */
function staticRoutes(): Plugin {
  return {
    name: 'nn-static-routes',
    apply: 'build',
    closeBundle() {
      const dist = fileURLToPath(new URL('./dist', import.meta.url))
      const index = join(dist, 'index.html')
      if (!existsSync(index)) return
      const gamesDir = fileURLToPath(new URL('./src/content/games', import.meta.url))
      const slugs = readdirSync(gamesDir)
        .filter((f) => f.endsWith('.ts') && !f.startsWith('_'))
        .map((f) => f.replace(/\.ts$/, ''))
      for (const slug of slugs) {
        const dir = join(dist, 'games', slug)
        mkdirSync(dir, { recursive: true })
        copyFileSync(index, join(dir, 'index.html'))
      }
      copyFileSync(index, join(dist, '404.html'))
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), staticRoutes()],
  // Lets .jxl files be imported like other images.
  assetsInclude: ['**/*.jxl'],
  // The JPEG XL decoder worker uses ES module imports.
  worker: { format: 'es' },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})

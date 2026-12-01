import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/unbounded'
import '@fontsource-variable/onest'
import '@fontsource-variable/jetbrains-mono'
import './index.css'
import { site } from '@/content'
import { accentVars } from '@/lib/color'
import App from './App'

// Apply the site accent from src/content/site.ts before the first render.
for (const [name, value] of Object.entries(accentVars(site.accent))) {
  document.documentElement.style.setProperty(name, String(value))
}

// A tab left open across a deploy asks for files that no longer exist. Reload once to get the new ones.
window.addEventListener('vite:preloadError', () => {
  try {
    const last = Number(sessionStorage.getItem('nn-reloaded') ?? 0)
    if (Date.now() - last < 60_000) return
    sessionStorage.setItem('nn-reloaded', String(Date.now()))
    location.reload()
  } catch {
    // Without storage there is no way to avoid a reload loop, so leave the page as it is.
  }
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

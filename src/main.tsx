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

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import '@fontsource-variable/space-grotesk'
import '@fontsource-variable/host-grotesk'
import './styles/globals.css'
import './styles/layout.css'
import App from './App'
import '@fontsource/noto-sans-telugu/500.css'
import '@fontsource/noto-sans-tamil/500.css'
import '@fontsource/noto-sans-kannada/500.css'
import '@fontsource/noto-sans-devanagari/500.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode><App /></StrictMode>,
)


import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router'

import '@fontsource/familjen-grotesk/400.css'
import '@fontsource/familjen-grotesk/500.css'
import '@fontsource/familjen-grotesk/600.css'
import '@fontsource/familjen-grotesk/700.css'
import '@fontsource/hanken-grotesk/400.css'
import '@fontsource/hanken-grotesk/500.css'
import '@fontsource/hanken-grotesk/600.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/500.css'
import 'lenis/dist/lenis.css'
import './index.css'

import App from './App'
import { bootMotion } from './lib/motion'

bootMotion()

/* Preview builds (VITE_PREVIEW=/services) keep routes in memory so the app runs from any URL or sub-folder. */
const preview = import.meta.env.VITE_PREVIEW as string | undefined

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {preview ? <MemoryRouter initialEntries={[preview]}><App /></MemoryRouter> : <BrowserRouter><App /></BrowserRouter>}
  </StrictMode>,
)

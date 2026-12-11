import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { Blog } from './pages/Blog'
import { captureAttribution } from './lib/attribution'

// gm-cz1.28: classify the arrival on EVERY page entry, as src/main.tsx does for home, before React renders.
captureAttribution()

hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <Blog />
  </StrictMode>,
)

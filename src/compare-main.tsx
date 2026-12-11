import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { CompareWellnessZ } from './pages/CompareWellnessZ'
import { captureAttribution } from './lib/attribution'

// gm-cz1.28: classify the arrival on EVERY page entry, as src/main.tsx does for home, before React renders.
captureAttribution()

// Body is prerendered (scripts/prerender.mjs) → hydrate rather than re-render.
hydrateRoot(
  document.getElementById('root')!,
  <StrictMode>
    <CompareWellnessZ />
  </StrictMode>,
)

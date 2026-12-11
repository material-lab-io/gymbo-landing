import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { ArticlePage } from './pages/ArticlePage'
import { reportBySlug, reportRelated } from './content/research/reports'
import { captureAttribution } from './lib/attribution'

// gm-cz1.28: classify the arrival on EVERY page entry, as src/main.tsx does for home, before React renders.
captureAttribution()

// Shared entry for every /research/<slug>/ data report.
const slug = location.pathname.replace(/^\/research\//, '').replace(/\/$/, '')
const post = reportBySlug(slug)
const root = document.getElementById('root')!
if (post) {
  hydrateRoot(
    root,
    <StrictMode>
      <ArticlePage post={post} back={{ href: '/', label: '← gymbo' }} showDate={false} related={reportRelated(slug)} />
    </StrictMode>,
  )
}

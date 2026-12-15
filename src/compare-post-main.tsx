import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { ArticlePage } from './pages/ArticlePage'
import { comparePageBySlug, COMPARE_RELATED } from './content/compare/pages'
import { captureAttribution } from './lib/attribution'

// gm-cz1.28: classify the arrival on EVERY page entry, as src/main.tsx does for home, before React renders.
captureAttribution()

// Shared entry for every /compare/<slug>/ comparison page (gm-705.23). Must match entry-server.tsx exactly.
const slug = location.pathname.replace(/^\/compare\//, '').replace(/\/$/, '')
const post = comparePageBySlug(slug)
const root = document.getElementById('root')!
if (post) {
  hydrateRoot(
    root,
    <StrictMode>
      <ArticlePage post={post} back={{ href: '/', label: '← gymbo' }} showDate={false} related={COMPARE_RELATED[slug]} ctaTop />
    </StrictMode>,
  )
}

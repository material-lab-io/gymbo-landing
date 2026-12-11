import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { ArticlePage } from './pages/ArticlePage'
import { alternativeBySlug, ALT_RELATED } from './content/alternatives/pages'
import { captureAttribution } from './lib/attribution'

// gm-cz1.28: classify the arrival on EVERY page entry, as src/main.tsx does for home, before React renders.
captureAttribution()

// Shared entry for every /alternatives/<slug>/ comparison page.
const slug = location.pathname.replace(/^\/alternatives\//, '').replace(/\/$/, '')
const post = alternativeBySlug(slug)
const root = document.getElementById('root')!
if (post) {
  hydrateRoot(
    root,
    <StrictMode>
      <ArticlePage post={post} back={{ href: '/', label: '← gymbo' }} showDate={false} related={ALT_RELATED[slug]} />
    </StrictMode>,
  )
}

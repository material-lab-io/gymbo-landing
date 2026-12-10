import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import './index.css'
import { ArticlePage } from './pages/ArticlePage'
import { buyerPageBySlug, BUYER_RELATED } from './content/buyer/pages'

// Shared entry for every buyer-search page at the site root (gm-cz1.13).
const slug = location.pathname.replace(/^\//, '').replace(/\/$/, '')
const post = buyerPageBySlug(slug)
const root = document.getElementById('root')!
if (post) {
  hydrateRoot(
    root,
    <StrictMode>
      <ArticlePage post={post} back={{ href: '/', label: '← gymbo' }} showDate={false} related={BUYER_RELATED[slug]} ctaTop />
    </StrictMode>,
  )
}

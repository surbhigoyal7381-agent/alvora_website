import type { Metadata } from 'next'
import Link from 'next/link'
import { contactHref } from '@/lib/site'

// Overrides the site-wide 'index, follow' so both robots tags on this page say noindex (Next.js adds its own as well).
export const metadata: Metadata = { title: 'Page not found', robots: { index: false, follow: true } }

export default function NotFound() {
  return (
    <section className="band c404">
      <div>
        <p className="cat">Error 404</p>
        <h1 style={{ fontSize: 'clamp(34px,5vw,52px)', margin: '8px 0 12px' }}>We could not find that page</h1>
        <p className="lede" style={{ margin: '0 auto' }}>It may have moved. Try one of these instead.</p>
        <div className="ctas" style={{ justifyContent: 'center' }}>
          <Link className="btn b1" href="/">Go to the home page</Link>
          <Link className="btn b2" href="/blog" style={{ color: 'var(--ph)' }}>Read the blog</Link>
          <Link className="btn b2" href={contactHref()} style={{ color: 'var(--ph)' }}>Book a demo</Link>
        </div>
      </div>
    </section>
  )
}

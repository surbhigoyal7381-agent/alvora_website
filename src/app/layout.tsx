import Link from 'next/link'
import { TiltCards } from '@/components/TiltCards'
import type { Metadata, Viewport } from 'next'
import { Inter, League_Spartan } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer, QuickContact } from '@/components/Footer'
import { JsonLd } from '@/components/Sections'
import { CATEGORIES, livePosts } from '@/lib/posts'
import { PLANS, SITE } from '@/lib/site'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const league = League_Spartan({ subsets: ['latin'], weight: ['600', '700', '800'], variable: '--font-league', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} | ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/blog/rss.xml', title: 'Alvora blog' }] } },
  openGraph: { type: 'website', siteName: SITE.name, locale: 'en_IN', url: '/', title: `${SITE.name} | ${SITE.tagline}`, description: SITE.description },
  twitter: { card: 'summary_large_image', site: '@alvoraa' },
  robots: { index: true, follow: true, 'max-image-preview': 'large' } as Metadata['robots'],
}

export const viewport: Viewport = { themeColor: '#923685', width: 'device-width', initialScale: 1 }

const orgLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization', '@id': `${SITE.url}/#org`, name: SITE.name, legalName: SITE.legalName, url: SITE.url + '/', logo: `${SITE.url}/brand/alvoraa-mark.png`,
      parentOrganization: { '@type': 'Organization', name: SITE.legalName, url: SITE.parentUrl, sameAs: SITE.socials.map((s) => s.href) },
      contactPoint: { '@type': 'ContactPoint', telephone: '+91-7696004555', contactType: 'sales', areaServed: 'IN', availableLanguage: ['English', 'Hindi'] },
    },
    { '@type': 'WebSite', '@id': `${SITE.url}/#site`, url: SITE.url + '/', name: SITE.name, publisher: { '@id': `${SITE.url}/#org` }, inLanguage: 'en-IN' },
    {
      '@type': 'SoftwareApplication', name: SITE.name, applicationCategory: 'BusinessApplication', applicationSubCategory: 'HR and performance management', operatingSystem: 'Web, Android, iOS',
      offers: { '@type': 'AggregateOffer', priceCurrency: 'INR', lowPrice: String(PLANS[0].fee), highPrice: String(PLANS[PLANS.length - 1].fee), offerCount: String(PLANS.length) },
      publisher: { '@id': `${SITE.url}/#org` },
    },
  ],
}

/** Blog topics that have at least one live article, for the Blog menu. Falls back to every topic. */
async function liveTopics(): Promise<string[]> {
  try {
    const used = new Set((await livePosts()).map((p) => p.category))
    const list = CATEGORIES.filter((c) => used.has(c))
    return list.length ? list : [...CATEGORIES]
  } catch {
    return [...CATEGORIES]
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const topics = await liveTopics()
  return (
    <html lang="en-IN" className={`${inter.variable} ${league.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
        <JsonLd data={orgLd} />
        <p className="announce"><b>New:</b> Free HR certification from AllAboutHR, launching soon. <Link href="/certification">Register for free <span aria-hidden="true">→</span></Link></p>
        <Header topics={topics} />
        <main id="main">{children}</main>
        <Footer />
        <QuickContact />
        <TiltCards />
      </body>
    </html>
  )
}

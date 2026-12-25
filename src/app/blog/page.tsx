import type { Metadata } from 'next'
import { Suspense } from 'react'
import { BlogBrowser, BlogBrowserFromUrl } from '@/components/Blog'
import { Icon, SocialIcon } from '@/components/Icon'
import { DemoBtn, JsonLd, PageHead, WaBtn, breadcrumbLd } from '@/components/Sections'
import { CATEGORIES, livePosts, toCard } from '@/lib/posts'
import { SITE } from '@/lib/site'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'HR blog for growing Indian companies',
  description: 'Practical guides on appraisals, increments, attendance and DPDP compliance for HR teams in Indian companies of 50 to 1,000 people.',
  alternates: { canonical: '/blog' },
  openGraph: { url: '/blog' },
}


export default async function BlogPage() {
  const posts = await livePosts()
  const cards = posts.map(toCard)
  // Only topics that have an article, as in the Blog menu, so no topic button leads to an empty list.
  const topics = CATEGORIES.filter((c) => posts.some((p) => p.category === c))
  const follow = (
    <div className="box">
      <h3>Follow the blog</h3>
      <p>Get new articles in your feed reader, or follow AllAboutHR, the team that builds Alvora.</p>
      <div className="share">
        <a href="/blog/rss.xml" aria-label="RSS feed of the Alvora blog"><Icon name="rss" size={20} stroke={1.8} /></a>
        {SITE.socials.map((s) => (
          <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={`${s.name === 'Website' ? 'AllAboutHR website' : `AllAboutHR on ${s.name}`} (opens in a new tab)`}><SocialIcon name={s.name} /></a>
        ))}
      </div>
    </div>
  )
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Blog', name: 'Alvora blog', url: `${SITE.url}/blog`, blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blog/${p.slug}`, datePublished: p.date })) }} />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Blog', '/blog']])} />
      <PageHead title="Practical HR for growing Indian companies" lede="Guides on appraisals, increments, attendance and compliance, written for HR teams of one to ten people." crumb={[['Home', '/'], ['Blog']]} />
      <section className="band" aria-labelledby="arts-h">
        <div className="wrap">
          <h2 id="arts-h" className="sr-only">All articles</h2>
          {/* The fallback is the full list, so the server page always carries every article link. */}
          <Suspense fallback={<BlogBrowser posts={cards} categories={topics}>{follow}</BlogBrowser>}>
            <BlogBrowserFromUrl posts={cards} categories={topics}>{follow}</BlogBrowserFromUrl>
          </Suspense>
          <div className="inline-cta" style={{ marginTop: 48 }}>
            <div><b>Want to see these ideas working in your company?</b><p style={{ color: 'var(--mute)', marginTop: 4 }}>Book a 30-minute demo or ask us on WhatsApp.</p></div>
            <div className="ctas" style={{ margin: 0 }}><DemoBtn /><WaBtn label="WhatsApp us" text="Hi Alvora, I was reading your blog and would like a demo." /></div>
          </div>
        </div>
      </section>
    </>
  )
}

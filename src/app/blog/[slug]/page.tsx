import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Cover, PostCardView } from '@/components/Blog'
import { Icon, SocialIcon } from '@/components/Icon'
import { DemoBtn, JsonLd, WaBtn } from '@/components/Sections'
import { CopyLink } from '@/components/CopyLink'
import { Helpful } from '@/components/Helpful'
import { ReadingProgress } from '@/components/ReadingProgress'
import { formatDate, getPost, isLive, livePosts, toCard } from '@/lib/posts'
import { headings, readingMinutes, renderMarkdown } from '@/lib/markdown'
import { SITE, type Interest } from '@/lib/site'

export const revalidate = 300

export async function generateStaticParams() {
  return (await livePosts()).map((p) => ({ slug: p.slug }))
}

async function load(slug: string) {
  const p = await getPost(slug)
  return p && isLive(p) ? p : null
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = await load((await params).slug)
  if (!p) return { title: 'Article not found', robots: { index: false } }
  const title = p.seoTitle || p.title
  const description = p.metaDescription || p.excerpt
  return {
    title,
    description,
    keywords: p.tags ? p.tags.split(',').map((t) => t.trim()).filter(Boolean) : undefined,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: { type: 'article', url: `/blog/${p.slug}`, title, description, publishedTime: p.date, section: p.category },
  }
}

const interestFor = (cat: string): Interest =>
  cat === 'Compensation' ? 'Compensation & increments' : cat === 'Attendance' ? 'Attendance & leave' : cat === 'Compliance' ? 'Security review' : 'Performance & appraisal'

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = await load((await params).slug)
  if (!p) notFound()
  const url = `${SITE.url}/blog/${p.slug}`
  const toc = headings(p.body)
  const tags = p.tags.split(',').map((t) => t.trim()).filter(Boolean)
  const live = await livePosts()
  // Posts are newest first: the next index is the older post, the one before is the newer post.
  const at = live.findIndex((x) => x.slug === p.slug)
  const older = at >= 0 ? live[at + 1] : undefined
  const newer = at > 0 ? live[at - 1] : undefined
  const related = live.filter((x) => x.slug !== p.slug).sort((a, b) => Number(b.category === p.category) - Number(a.category === p.category)).slice(0, 3)
  const share = [
    { n: 'LinkedIn' as const, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { n: 'X' as const, href: `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(p.title)}` },
    { n: 'Facebook' as const, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  ]
  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'BlogPosting', headline: p.title, description: p.metaDescription || p.excerpt, datePublished: p.date, dateModified: p.date, author: { '@type': 'Organization', name: p.author }, publisher: { '@id': `${SITE.url}/#org` }, mainEntityOfPage: url, keywords: p.tags, articleSection: p.category, inLanguage: 'en-IN' },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.url}/` }, { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE.url}/blog` }, { '@type': 'ListItem', position: 3, name: p.title }] },
    ],
  }

  return (
    <>
      <JsonLd data={ld} />
      <ReadingProgress target=".art-body" />
      <article className="band">
        <div className="wrap">
          <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/blog">Blog</Link><span aria-hidden="true">›</span><span>{p.category}</span></nav>
          <div className="art">
            <div>
              <span className="cat">{p.category}</span>
              <h1>{p.title}</h1>
              <p className="bmeta"><span>By {p.author}</span><span><time dateTime={p.date}>{formatDate(p.date)}</time></span><span>{readingMinutes(p.body)} min read</span></p>
              <Cover cover={p.cover} label={p.title} category={p.category} big />
              {/* renderMarkdown escapes all text before adding its own tags. */}
              <div className="prose art-body" dangerouslySetInnerHTML={{ __html: renderMarkdown(p.body) }} />
              <div className="inline-cta">
                <div><b>See this working in Alvora</b><p style={{ color: 'var(--mute)', marginTop: 4 }}>A 30-minute demo with your own goals and rules.</p></div>
                <div className="ctas" style={{ margin: 0 }}><DemoBtn interest={interestFor(p.category)} /><WaBtn text={`Hi Alvora, I read "${p.title}" and would like to know more.`} /></div>
              </div>
              <Helpful />
              {tags.length > 0 && (
                <p className="bmeta art-tags">Tags: {tags.map((t) => <Link key={t} href={`/blog?tag=${encodeURIComponent(t)}`}>{t}</Link>)}</p>
              )}
              {(older || newer) && (
                <nav className="nextprev" aria-label="More articles">
                  {older ? <Link href={`/blog/${older.slug}`}><small>← Previous article</small><b>{older.title}</b></Link> : <span />}
                  {newer ? <Link href={`/blog/${newer.slug}`} className="np-next"><small>Next article →</small><b>{newer.title}</b></Link> : <span />}
                </nav>
              )}
            </div>
            <aside className="side">
              {toc.length > 0 && (
                <div className="box"><h3>In this article</h3><ul className="toc">{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ul></div>
              )}
              <div className="box">
                <h3>Share</h3>
                <div className="share">
                  {share.map((s) => <a key={s.n} href={s.href} target="_blank" rel="noopener" aria-label={`Share on ${s.n}`}><SocialIcon name={s.n} /></a>)}
                  <a href={`https://wa.me/?text=${encodeURIComponent(`${p.title} ${url}`)}`} target="_blank" rel="noopener" aria-label="Share on WhatsApp"><Icon name="wa" size={20} stroke={1.8} /></a>
                  <CopyLink url={url} />
                </div>
              </div>
              <div className="box dark"><h3>Get a demo</h3><p>See goals, evidence and increments working together.</p><DemoBtn interest={interestFor(p.category)} /></div>
              <div className="box"><h3>Follow AllAboutHR</h3><div className="share">{SITE.socials.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={`${s.name === 'Website' ? 'AllAboutHR website' : `AllAboutHR on ${s.name}`} (opens in a new tab)`}><SocialIcon name={s.name} /></a>)}</div></div>
            </aside>
          </div>
        </div>
      </article>
      {related.length > 0 && (
        <section className="band soft" aria-labelledby="rel-h">
          <div className="wrap"><h2 id="rel-h">Keep reading</h2><div className="related">{related.map((x) => <PostCardView key={x.slug} p={toCard(x)} />)}</div></div>
        </section>
      )}
    </>
  )
}

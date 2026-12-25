'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'

import type { PostCard } from '@/lib/posts'

// One drawn cover picture per blog topic. A post in any other topic keeps the plain colour cover.
const TOPIC_COVERS: Record<string, string> = {
  Performance: '/images/blog/performance.svg',
  Compensation: '/images/blog/compensation.svg',
  Attendance: '/images/blog/attendance.svg',
  Compliance: '/images/blog/compliance.svg',
  'Product updates': '/images/blog/product-updates.svg',
}

export function Cover({ cover, label, category, big = false }: { cover: string; label: string; category?: string; big?: boolean }) {
  const pic = category ? TOPIC_COVERS[category] : undefined
  return (
    <div className={`cover cv-${cover}${pic ? ' has-pic' : ''}`} style={big ? { borderRadius: 18, margin: '24px 0 8px', aspectRatio: '16/6' } : undefined}>
      {pic ? <Image className="cover-pic" src={pic} alt="" fill unoptimized sizes="(max-width: 980px) 100vw, 800px" /> : <Image src="/brand/alvoraa-mark-white.png" alt="" width={340} height={204} />}
      {!pic && <span>{label}</span>}
    </div>
  )
}

export function PostCardView({ p, big = false }: { p: PostCard; big?: boolean }) {
  return (
    <Link className={`pcard${big ? ' big' : ''}`} href={`/blog/${p.slug}`}>
      <Cover cover={p.cover} label={p.category} category={p.category} />
      <div className="body">
        <span className="cat">{p.category}</span>
        <h3>{p.title}</h3>
        <p>{p.excerpt}</p>
        <span className="bmeta"><span>{p.author}</span><span>{p.dateLabel}</span><span>{p.minutes} min read</span></span>
        <span className="more">Read article →</span>
      </div>
    </Link>
  )
}

/** A post's tags, as written in its file ("DPDP, privacy"), split into a clean list. */
const tagList = (tags: string) => tags.split(',').map((t) => t.trim()).filter(Boolean)

type BrowserProps = { posts: PostCard[]; categories: readonly string[]; children?: React.ReactNode }

/** Opens on the topic or tag in the address (?topic=Performance, ?tag=DPDP), as linked from the Blog menu and articles. */
export function BlogBrowserFromUrl(props: BrowserProps) {
  const params = useSearchParams()
  const topic = params.get('topic') ?? ''
  const tag = params.get('tag') ?? ''
  const start = props.categories.includes(topic) ? topic : 'All'
  const startTag = props.posts.some((p) => tagList(p.tags).includes(tag)) ? tag : ''
  return <BlogBrowser key={`${start}|${startTag}`} {...props} start={start} startTag={startTag} />
}

export function BlogBrowser({ posts, categories, start = 'All', startTag = '', children }: BrowserProps & { start?: string; startTag?: string }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState(start)
  const [tag, setTag] = useState(startTag)
  const tags = useMemo(() => [...new Set(posts.flatMap((p) => tagList(p.tags)))].sort((a, b) => a.localeCompare(b)), [posts])
  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    return posts.filter((p) => (cat === 'All' || p.category === cat) && (!tag || tagList(p.tags).includes(tag)) && (!s || `${p.title} ${p.excerpt} ${p.tags}`.toLowerCase().includes(s)))
  }, [posts, q, cat, tag])
  const pickTag = (t: string) => {
    setTag(t)
    setCat('All')
    document.getElementById('bq')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  return (
    <>
      <div className="btools">
        <label htmlFor="bq" className="sr-only">Search articles</label>
        <input id="bq" type="search" placeholder="Search articles" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="cats" role="group" aria-label="Filter by topic">
          {['All', ...categories].map((c) => (
            <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
        {tag && (
          <button type="button" className="tag-on" onClick={() => setTag('')} aria-label={`Remove tag filter: ${tag}`}>
            Tag: {tag} <span aria-hidden="true">×</span>
          </button>
        )}
      </div>
      <p className="sr-only" role="status">{list.length} {list.length === 1 ? 'article' : 'articles'} shown</p>
      <div className="posts" style={{ marginTop: 32 }}>
        {list.length ? list.map((p, i) => <PostCardView key={p.slug} p={p} big={i === 0 && cat === 'All' && !q && !tag} />) : <p className="empty">No articles match. Try another word, topic or tag.</p>}
      </div>
      {(tags.length > 0 || children) && (
        <div className="bmore">
          {tags.length > 0 && (
            <div className="box">
              <h3>Browse by tag</h3>
              <div className="tags" role="group" aria-label="Filter by tag">
                {tags.map((t) => (
                  <button key={t} type="button" aria-pressed={t === tag} onClick={() => pickTag(t === tag ? '' : t)}>{t}</button>
                ))}
              </div>
            </div>
          )}
          {children}
        </div>
      )}
    </>
  )
}

'use client'

import Link from 'next/link'
import { startTransition, useActionState, useState } from 'react'
import { login, savePostAction, type LoginState, type SaveState } from './actions'
import { slugify, wordCount } from '@/lib/markdown'
import type { Post } from '@/lib/posts'

const CATEGORIES = ['Performance', 'Compensation', 'Attendance', 'Compliance', 'Product updates']
const COVERS: [string, string][] = [['purple', 'Purple'], ['blend', 'Purple to teal'], ['teal', 'Teal'], ['deep', 'Deep purple']]
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {})
  return (
    <form action={action} className="login">
      <h1 style={{ fontSize: 32 }}>Blog admin</h1>
      <p style={{ color: 'var(--mute)' }}>Staff only. Enter the admin password.</p>
      <label style={{ display: 'grid', gap: 6, fontWeight: 600, fontSize: 14 }}>Password<input type="password" name="password" autoComplete="current-password" required /></label>
      <p className="err" role="alert" style={{ color: '#b3261e' }}>{state.error}</p>
      <button className="btn b1" type="submit" disabled={pending}>{pending ? 'Checking…' : 'Log in'}</button>
    </form>
  )
}

type Draft = Omit<Post, 'tags' | 'keyword' | 'seoTitle' | 'metaDescription'> & { tags: string; keyword: string; seoTitle: string; metaDescription: string }

const blank = (): Draft => ({ slug: '', title: '', category: 'Performance', status: 'Draft', date: today(), author: 'Alvora team', cover: 'purple', excerpt: '', body: '', tags: '', keyword: '', seoTitle: '', metaDescription: '' })

export function PostEditor({ post, existingSlugs }: { post?: Post; existingSlugs: string[] }) {
  const [d, setD] = useState<Draft>(post ? { ...post } : blank())
  const [slugTouched, setSlugTouched] = useState(Boolean(post))
  const [state, action, pending] = useActionState<SaveState, FormData>(savePostAction, {})
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((x) => ({ ...x, [k]: v }))

  const slug = slugify(d.slug || d.title)
  const st = d.seoTitle || d.title
  const desc = d.metaDescription || d.excerpt
  const kw = d.keyword.trim().toLowerCase()
  const first = (d.body.split(/\n{2,}/)[0] || '').toLowerCase()
  const words = wordCount(d.body)
  const checks: [boolean, string][] = [
    [st.length >= 30 && st.length <= 60, 'SEO title is 30 to 60 characters'],
    [desc.length >= 120 && desc.length <= 160, 'Meta description is 120 to 160 characters'],
    [!!kw && st.toLowerCase().includes(kw), 'Focus keyword is in the SEO title'],
    [!!kw && first.includes(kw), 'Focus keyword is in the first paragraph'],
    [/^## /m.test(d.body), 'Article has at least one heading'],
    [words >= 300, 'Article has 300 words or more'],
    [!!d.excerpt, 'Summary is filled in'],
    [!existingSlugs.includes(slug) || slug === post?.slug, 'Web address is unique'],
  ]
  const counter = (n: number, lo: number, hi: number) => <span className={`cnt${n > 0 && (n < lo || n > hi) ? ' bad' : ''}`}>{n} characters · aim for {lo} to {hi}</span>

  return (
    <form
      className="ed"
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        const fd = new FormData(e.currentTarget)
        startTransition(() => action(fd))
      }}
    >
      <h2>{post ? 'Edit post' : 'New post'}</h2>
      <input type="hidden" name="previousSlug" value={post?.slug || ''} />
      <label>Title<input name="title" maxLength={120} required value={d.title} onChange={(e) => { set('title', e.target.value); if (!slugTouched) set('slug', slugify(e.target.value)) }} /></label>
      <label>Web address (slug)<input name="slug" maxLength={80} value={d.slug} onChange={(e) => { setSlugTouched(true); set('slug', e.target.value) }} /></label>
      <span className="cnt">alvoraa.co/blog/{slug || 'your-post'}{post && post.status === 'Published' && slug !== post.slug ? ' · changing a live address breaks old links' : ''}</span>
      <div className="f3">
        <label>Category<select name="category" value={d.category} onChange={(e) => set('category', e.target.value as Draft['category'])}>{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>Status<select name="status" value={d.status} onChange={(e) => set('status', e.target.value as Draft['status'])}><option>Draft</option><option>Published</option><option>Scheduled</option></select></label>
        <label>Publish date<input name="date" type="date" value={d.date} onChange={(e) => set('date', e.target.value)} /></label>
      </div>
      <div className="f2">
        <label>Author<input name="author" maxLength={60} value={d.author} onChange={(e) => set('author', e.target.value)} /></label>
        <label>Cover colour<select name="cover" value={d.cover} onChange={(e) => set('cover', e.target.value as Draft['cover'])}>{COVERS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
      </div>
      <label>Short summary (shown on the blog page)<textarea name="excerpt" rows={2} maxLength={220} value={d.excerpt} onChange={(e) => set('excerpt', e.target.value)} /></label>
      <label>Article<textarea name="body" rows={12} value={d.body} onChange={(e) => set('body', e.target.value)} placeholder={'Write paragraphs separated by a blank line.\n## for a heading, - for a list item, **bold** for bold.'} /></label>
      <span className="cnt">{words} words · {Math.max(1, Math.round(words / 200))} min read</span>
      <label>Tags (comma separated)<input name="tags" maxLength={200} value={d.tags} onChange={(e) => set('tags', e.target.value)} /></label>
      <div className="seo">
        <h3>Search engine settings</h3>
        <label>Focus keyword<input name="keyword" maxLength={80} placeholder="e.g. appraisal process" value={d.keyword} onChange={(e) => set('keyword', e.target.value)} /></label>
        <label>SEO title<input name="seoTitle" maxLength={80} value={d.seoTitle} onChange={(e) => set('seoTitle', e.target.value)} placeholder="Leave empty to use the title" /></label>
        {counter(st.length, 30, 60)}
        <label>Meta description<textarea name="metaDescription" rows={2} maxLength={200} value={d.metaDescription} onChange={(e) => set('metaDescription', e.target.value)} placeholder="Leave empty to use the summary" /></label>
        {counter(desc.length, 120, 160)}
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>Google preview</p>
          <div className="serp">
            <div className="u">alvoraa.co › blog › {slug || 'your-post'}</div>
            <div className="t">{(st || 'Your SEO title').slice(0, 60)}{st.length > 60 ? '…' : ''}</div>
            <div className="d">{(desc || 'Your meta description shows here.').slice(0, 160)}{desc.length > 160 ? '…' : ''}</div>
          </div>
        </div>
        <ul className="chk">
          {checks.map(([ok, t]) => <li key={t}><span className={ok ? 'y' : 'n'} aria-hidden="true">{ok ? '✓' : '✗'}</span><span>{t}{!ok && <span className="sr-only"> (not met)</span>}</span></li>)}
        </ul>
      </div>
      <p className="err" role="alert" style={{ color: '#b3261e' }}>{state.error}</p>
      {state.ok && <p className="note-bar" role="status" style={{ marginTop: 0 }}>{state.message} {state.slug && <Link href={`/admin/blog?edit=${state.slug}`}>Keep editing</Link>}</p>}
      <div className="edbtns">
        <button className="btn b1" type="submit" disabled={pending}>{pending ? 'Saving…' : 'Save'}</button>
        <Link className="btn ghost" href="/admin/blog">Clear</Link>
      </div>
    </form>
  )
}

import type { Metadata } from 'next'
import Link from 'next/link'
import { adminConfigured, isAdmin } from '@/lib/auth'
import { allPosts, formatDate, isLive } from '@/lib/posts'
import { LoginForm, PostEditor } from './ui'
import { deletePostAction, logout } from './actions'

export const metadata: Metadata = { title: 'Blog admin', robots: { index: false, follow: false } }
export const dynamic = 'force-dynamic'

export default async function AdminBlog({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams
  if (!adminConfigured()) {
    return (
      <section className="band"><div className="wrap" style={{ maxWidth: 720 }}>
        <h1 style={{ fontSize: 36 }}>Blog admin is not set up yet</h1>
        <p className="lede">Set <code>ADMIN_PASSWORD</code> and <code>ADMIN_SESSION_SECRET</code> (32 or more characters) in <code>.env.local</code> on the server, then restart the site. See <code>.env.example</code>.</p>
      </div></section>
    )
  }
  if (!(await isAdmin())) {
    return <section className="band"><div className="wrap"><LoginForm /></div></section>
  }

  const posts = await allPosts()
  const editing = sp.edit ? posts.find((p) => p.slug === sp.edit) : undefined
  const count = (s: string) => posts.filter((p) => p.status === s).length

  return (
    <section className="band soft">
      <div className="wrap">
        <div className="adm-top">
          <div>
            <nav className="crumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">›</span><Link href="/blog">Blog</Link><span aria-hidden="true">›</span><span>Admin</span></nav>
            <h1 style={{ fontSize: 'clamp(30px,4vw,44px)' }}>Blog admin</h1>
          </div>
          <div className="edbtns">
            <Link className="btn b1" href="/admin/blog">New post</Link>
            <form action={logout}><button className="btn ghost" type="submit">Log out</button></form>
          </div>
        </div>
        {sp.deleted && <p className="note-bar">Post deleted.</p>}
        <div className="stats">
          {[[posts.length, 'All posts'], [count('Published'), 'Published'], [count('Draft'), 'Drafts'], [count('Scheduled'), 'Scheduled']].map(([n, l]) => <div className="stat" key={l}><b>{n}</b><span>{l}</span></div>)}
        </div>
        <div className="adm">
          <div>
            <table className="tbl">
              <thead><tr><th>Post</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {posts.map((p) => (
                  <tr key={p.slug}>
                    <td><b>{p.title}</b><span className="bmeta"><span>{p.category}</span><span>{formatDate(p.date)}</span></span></td>
                    <td><span className={`st-pill st-${p.status}`}>{p.status}</span></td>
                    <td>
                      <div className="acts">
                        <Link href={`/admin/blog?edit=${p.slug}`}>Edit</Link>
                        {isLive(p) && <Link href={`/blog/${p.slug}`} target="_blank">View</Link>}
                        <details>
                          <summary className="del" style={{ font: '600 13px var(--font-text)', padding: '8px 10px', listStyle: 'none', cursor: 'pointer', color: '#b3261e' }}>Delete</summary>
                          <form action={deletePostAction} className="confirm show" style={{ marginTop: 6 }}>
                            <input type="hidden" name="slug" value={p.slug} />
                            Delete this post for good?
                            <button className="btn b1" type="submit" style={{ minHeight: 36 }}>Delete</button>
                          </form>
                        </details>
                      </div>
                    </td>
                  </tr>
                ))}
                {posts.length === 0 && <tr><td colSpan={3}>No posts yet. Write the first one.</td></tr>}
              </tbody>
            </table>
          </div>
          <PostEditor key={editing?.slug || 'new'} post={editing} existingSlugs={posts.map((p) => p.slug)} />
        </div>
      </div>
    </section>
  )
}

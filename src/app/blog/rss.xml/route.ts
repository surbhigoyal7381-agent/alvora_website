import { livePosts } from '@/lib/posts'
import { esc } from '@/lib/markdown'
import { SITE } from '@/lib/site'

export const revalidate = 300

export async function GET() {
  const posts = await livePosts()
  const items = posts
    .map((p) => `<item><title>${esc(p.title)}</title><link>${SITE.url}/blog/${p.slug}</link><guid>${SITE.url}/blog/${p.slug}</guid><pubDate>${new Date(p.date + 'T00:00:00+05:30').toUTCString()}</pubDate><category>${esc(p.category)}</category><description>${esc(p.excerpt)}</description></item>`)
    .join('')
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Alvora blog</title><link>${SITE.url}/blog</link><description>Practical HR for growing Indian companies</description><language>en-in</language>${items}</channel></rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}

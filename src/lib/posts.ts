import { promises as fs } from 'fs'
import path from 'path'
import { z } from 'zod'
import { readingMinutes } from './markdown'

// Blog posts are JSON files in content/blog/<slug>.json, so they are versioned in git.
// Note: writing files works when the site runs on a normal Node server (npm start, a VM, Docker).
// On a read-only host (e.g. Vercel) swap this module for a database or CMS; nothing else changes.

export const CATEGORIES = ['Performance', 'Compensation', 'Attendance', 'Compliance', 'Product updates'] as const
export const STATUSES = ['Draft', 'Published', 'Scheduled'] as const
export const COVERS = ['purple', 'blend', 'teal', 'deep'] as const

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const PostSchema = z.object({
  slug: z.string().min(3).max(80).regex(SLUG, 'Use lowercase letters, numbers and hyphens'),
  title: z.string().trim().min(5).max(120),
  category: z.enum(CATEGORIES),
  status: z.enum(STATUSES),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  author: z.string().trim().min(2).max(60),
  cover: z.enum(COVERS),
  excerpt: z.string().trim().min(10).max(220),
  body: z.string().trim().min(20).max(60000),
  tags: z.string().trim().max(200).default(''),
  keyword: z.string().trim().max(80).default(''),
  seoTitle: z.string().trim().max(80).default(''),
  metaDescription: z.string().trim().max(200).default(''),
})
export type Post = z.infer<typeof PostSchema>

const DIR = path.join(process.cwd(), 'content', 'blog')
const file = (slug: string) => {
  if (!SLUG.test(slug)) throw new Error('Invalid slug')
  return path.join(DIR, `${slug}.json`)
}

export const todayIST = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())

export async function allPosts(): Promise<Post[]> {
  let names: string[] = []
  try {
    names = (await fs.readdir(DIR)).filter((n) => n.endsWith('.json'))
  } catch {
    return []
  }
  const posts = await Promise.all(
    names.map(async (n) => {
      try {
        return PostSchema.parse(JSON.parse(await fs.readFile(path.join(DIR, n), 'utf8')))
      } catch {
        return null
      }
    }),
  )
  return posts.filter((p): p is Post => p !== null).sort((a, b) => b.date.localeCompare(a.date))
}

export const isLive = (p: Post, today = todayIST()) =>
  p.status === 'Published' || (p.status === 'Scheduled' && p.date <= today)

export async function livePosts() {
  const today = todayIST()
  return (await allPosts()).filter((p) => isLive(p, today))
}

export async function getPost(slug: string) {
  if (!SLUG.test(slug)) return null
  try {
    return PostSchema.parse(JSON.parse(await fs.readFile(file(slug), 'utf8')))
  } catch {
    return null
  }
}

export async function savePost(post: Post, previousSlug?: string) {
  await fs.mkdir(DIR, { recursive: true })
  await fs.writeFile(file(post.slug), JSON.stringify(post, null, 2) + '\n', 'utf8')
  if (previousSlug && previousSlug !== post.slug) await deletePost(previousSlug)
}

export async function deletePost(slug: string) {
  try {
    await fs.unlink(file(slug))
  } catch {
    /* already gone */
  }
}

export const formatDate = (d: string) => {
  const [y, m, dd] = d.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, dd)).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
}

export type PostCard = { slug: string; title: string; category: string; excerpt: string; author: string; dateLabel: string; minutes: number; cover: string; tags: string }

export const toCard = (p: Post): PostCard => ({
  slug: p.slug, title: p.title, category: p.category, excerpt: p.excerpt, author: p.author,
  dateLabel: formatDate(p.date), minutes: readingMinutes(p.body), cover: p.cover, tags: p.tags,
})

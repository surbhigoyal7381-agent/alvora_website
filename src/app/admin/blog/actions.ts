'use server'

import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { endSession, isAdmin, passwordMatches, startSession } from '@/lib/auth'
import { PostSchema, deletePost, getPost, savePost, todayIST } from '@/lib/posts'
import { slugify } from '@/lib/markdown'

export type LoginState = { error?: string }
export type SaveState = { ok?: boolean; error?: string; message?: string; slug?: string }

const attempts = new Map<string, number[]>()

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const key = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() || 'local'
  const now = Date.now()
  const recent = (attempts.get(key) || []).filter((t) => now - t < 15 * 60 * 1000)
  if (recent.length >= 10) return { error: 'Too many attempts. Wait 15 minutes and try again.' }
  attempts.set(key, [...recent, now])
  if (!passwordMatches(String(form.get('password') || ''))) return { error: 'That password is not right.' }
  attempts.delete(key)
  await startSession()
  redirect('/admin/blog')
}

export async function logout() {
  await endSession()
  redirect('/admin/blog')
}

function refresh(slug?: string) {
  revalidatePath('/blog')
  revalidatePath('/sitemap.xml')
  revalidatePath('/blog/rss.xml')
  if (slug) revalidatePath(`/blog/${slug}`)
}

export async function savePostAction(_prev: SaveState, form: FormData): Promise<SaveState> {
  if (!(await isAdmin())) return { error: 'Your session has ended. Please log in again.' }
  const get = (k: string) => String(form.get(k) ?? '')
  const previousSlug = get('previousSlug')
  const raw = {
    slug: slugify(get('slug') || get('title')),
    title: get('title'),
    category: get('category'),
    status: get('status'),
    date: get('date') || todayIST(),
    author: get('author') || 'Alvora team',
    cover: get('cover'),
    excerpt: get('excerpt'),
    body: get('body'),
    tags: get('tags'),
    keyword: get('keyword'),
    seoTitle: get('seoTitle'),
    metaDescription: get('metaDescription'),
  }
  if (raw.status === 'Published' && raw.date > todayIST()) raw.status = 'Scheduled'
  const parsed = PostSchema.safeParse(raw)
  if (!parsed.success) {
    const i = parsed.error.issues[0]
    return { error: `${i.path.join('.') || 'Post'}: ${i.message}` }
  }
  const post = parsed.data
  if (post.slug !== previousSlug && (await getPost(post.slug))) return { error: 'Another post already uses this web address.' }
  try {
    await savePost(post, previousSlug || undefined)
  } catch {
    return { error: 'Could not save the post on this server. See the README note on blog storage.' }
  }
  refresh(post.slug)
  if (previousSlug && previousSlug !== post.slug) refresh(previousSlug)
  return { ok: true, slug: post.slug, message: post.status === 'Published' ? 'Saved and published.' : post.status === 'Scheduled' ? `Scheduled for ${post.date}.` : 'Saved as draft.' }
}

export async function deletePostAction(form: FormData) {
  if (!(await isAdmin())) redirect('/admin/blog')
  const slug = String(form.get('slug') || '')
  await deletePost(slug)
  refresh(slug)
  redirect('/admin/blog?deleted=1')
}

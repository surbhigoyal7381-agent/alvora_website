import type { MetadataRoute } from 'next'
import { PORTAL_FEATURES } from '@/lib/portal'
import { livePosts } from '@/lib/posts'
import { SITE } from '@/lib/site'

export const revalidate = 300

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [string, number][] = [['', 1], ['/product', 0.9], ...PORTAL_FEATURES.map((f) => [`/product/${f.slug}`, 0.8] as [string, number]), ['/pricing', 0.9], ['/security', 0.7], ['/blog', 0.8], ['/about', 0.6], ['/contact', 0.8], ['/certification', 0.8], ['/privacy', 0.3], ['/terms', 0.3]]
  const posts = await livePosts()
  return [
    ...pages.map(([p, priority]) => ({ url: `${SITE.url}${p}`, changeFrequency: 'weekly' as const, priority })),
    ...posts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}`, lastModified: new Date(p.date + 'T00:00:00+05:30'), changeFrequency: 'monthly' as const, priority: 0.7 })),
  ]
}

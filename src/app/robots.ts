import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

export default function robots(): MetadataRoute.Robots {
  // Preview and staging deployments must not be indexed: set NEXT_PUBLIC_SITE_URL only on production,
  // and set NOINDEX=1 on previews.
  if (process.env.NOINDEX === '1') return { rules: [{ userAgent: '*', disallow: '/' }] }
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin/'] }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  }
}

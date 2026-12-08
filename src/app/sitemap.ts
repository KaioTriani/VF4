import type { MetadataRoute } from 'next'
import { siteUrl } from '@/lib/format'
import { CATEGORIES, sortedArticles } from '@/content/news'
import { publishedEditions } from '@/content/editions'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl()
  const articles = sortedArticles()
  const latest = articles[0]?.publishedAt
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/news`, lastModified: latest, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/play`, changeFrequency: 'daily', priority: 0.9 },
    { url: `${base}/news/semana`, changeFrequency: 'weekly', priority: 0.7 },
    ...articles.map((a) => ({ url: `${base}/news/${a.slug}`, lastModified: a.updatedAt ?? a.publishedAt, priority: 0.7 })),
    ...publishedEditions().map((e) => ({ url: `${base}/news/semana/${e.slug}`, lastModified: e.to, priority: 0.6 })),
    ...Object.keys(CATEGORIES).map((c) => ({ url: `${base}/news/categoria/${c}`, priority: 0.4 })),
  ]
}

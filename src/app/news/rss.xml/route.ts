import { CATEGORIES, sortedArticles } from '@/content/news'
import { siteUrl } from '@/lib/format'

export const revalidate = 900

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export function GET() {
  const base = siteUrl()
  const items = sortedArticles()
    .map(
      (a) => `<item><title>${esc(a.title)}</title><link>${base}/news/${a.slug}</link><guid>${base}/news/${a.slug}</guid><pubDate>${new Date(a.publishedAt).toUTCString()}</pubDate><category>${esc(CATEGORIES[a.category].label)}</category><description>${esc(a.dek)}</description></item>`,
    )
    .join('')
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>VF4 News</title><link>${base}/news</link><description>O jornal oficial do VF4 Futebol Clube</description><language>pt-BR</language>${items}</channel></rss>`
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}

import { getEdition, publishedEditions } from '@/content/editions'
import { renderEditionCover } from '@/lib/editionCover'

export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
export const alt = 'Capa do VF4 na Semana'

export function generateStaticParams() {
  return publishedEditions().map((e) => ({ ed: e.slug }))
}

export default async function OG({ params }: { params: Promise<{ ed: string }> }) {
  const { ed } = await params
  const e = getEdition(ed) ?? publishedEditions()[0]
  return renderEditionCover(e, size)
}

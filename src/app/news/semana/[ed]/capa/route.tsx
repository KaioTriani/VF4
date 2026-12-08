import { notFound } from 'next/navigation'
import { getEdition, publishedEditions } from '@/content/editions'
import { renderEditionCover } from '@/lib/editionCover'

export function generateStaticParams() {
  return publishedEditions().map((e) => ({ ed: e.slug }))
}

/** Capa 1080x1350 da edição, para postar no Instagram e mandar no WhatsApp. */
export async function GET(_req: Request, { params }: { params: Promise<{ ed: string }> }) {
  const { ed } = await params
  const e = getEdition(ed)
  if (!e) notFound()
  return renderEditionCover(e, { width: 1080, height: 1350 })
}

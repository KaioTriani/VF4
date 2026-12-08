import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import PlayStage from '@/components/play/PlayStage'
import VideoLibrary from '@/components/play/VideoLibrary'
import JsonLd from '@/components/JsonLd'
import { getVideos } from '@/lib/youtube'
import { siteUrl, tidyTitle } from '@/lib/format'
import s from '../../page.module.css'

export const revalidate = 300

type Props = { params: Promise<{ id: string }> }

async function find(id: string) {
  if (!/^[\w-]{11}$/.test(id)) return null
  const { videos, source } = await getVideos()
  const video = videos.find((v) => v.id === id) ?? null
  return { video, videos, source }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const r = await find(id)
  if (!r?.video) return { title: 'Vídeo | VF4 Play' }
  const title = tidyTitle(r.video.title)
  return {
    title: { absolute: `${title} | VF4 Play` },
    description: `Assista no VF4 Play: ${title}.`,
    alternates: { canonical: `/play/assistir/${id}` },
    openGraph: { title, type: 'video.other', images: [{ url: r.video.thumbnail }], url: `/play/assistir/${id}` },
  }
}

export default async function WatchPage({ params }: Props) {
  const { id } = await params
  const r = await find(id)
  if (!r) notFound()
  const { video, videos, source } = r

  // Vídeo fora dos 15 mais recentes do feed: mostramos o player oficial mesmo assim.
  const shown = video ?? {
    id,
    title: 'Vídeo da VF4 TV',
    publishedAt: '',
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    description: '',
    status: 'none' as const,
    competition: null,
    kind: 'conteudo' as const,
  }
  const more = videos.filter((v) => v.id !== id && v.status === 'none').slice(0, 8)

  return (
    <>
      {video && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'VideoObject',
            name: video.title,
            description: video.description || video.title,
            thumbnailUrl: video.thumbnail,
            uploadDate: video.publishedAt,
            embedUrl: `https://www.youtube-nocookie.com/embed/${video.id}`,
            url: `${siteUrl()}/play/assistir/${video.id}`,
            publisher: { '@type': 'SportsTeam', name: 'VF4 Futebol Clube' },
          }}
        />
      )}
      <PlayStage video={shown} source={source} />
      {more.length > 0 && <VideoLibrary id="mais" title="Mais da VF4 TV" videos={more} />}
      <p className={s.next}>
        <Link href="/play">Voltar para o VF4 Play</Link>
      </p>
    </>
  )
}

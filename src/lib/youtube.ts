import 'server-only'
import { CLUB } from '@/content/club'

/**
 * Integração com o canal oficial VF4 TV.
 *
 * 1. Sem credencial: feed RSS público e oficial do YouTube
 *    (https://www.youtube.com/feeds/videos.xml?channel_id=...). Traz os 15 envios mais
 *    recentes, incluindo transmissões encerradas. Não informa se algo está ao vivo.
 * 2. Com YOUTUBE_API_KEY: YouTube Data API v3. Lemos a playlist de envios (1 unidade)
 *    e os detalhes dos vídeos (1 unidade). O campo liveBroadcastContent diz se o vídeo
 *    está 'live', 'upcoming' ou 'none'. Custo: 2 unidades por checagem (cota diária: 10.000).
 */

export type YTVideo = {
  id: string
  title: string
  publishedAt: string
  thumbnail: string
  description: string
  views?: number
  status: 'live' | 'upcoming' | 'none'
  scheduledStart?: string
  actualStart?: string
  competition: string | null
  kind: 'jogo' | 'bastidores' | 'conteudo'
}

export type LiveState = {
  /** 'api' = status confirmado pela API; 'feed' = sem API, status desconhecido */
  source: 'api' | 'feed'
  live: YTVideo | null
  upcoming: YTVideo[]
  checkedAt: string
}

const CHANNEL_ID = CLUB.youtubeChannelId
const UPLOADS_PLAYLIST = 'UU' + CHANNEL_ID.slice(2)
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`

const COMPETITIONS: [RegExp, string][] = [
  [/PARAIBANO/i, 'Campeonato Paraibano'],
  [/COPA PARA[IÍ]BA/i, 'Copa Paraíba'],
  [/COPA METROPOLITANA/i, 'Copa Metropolitana'],
  [/SUPERCOPA|CIRCUITO/i, 'Supercopa VF4 Fut-7'],
  [/INTER?REGIONAL/i, 'Interregional'],
  [/AMISTOSO/i, 'Amistoso'],
]

export function classify(title: string): Pick<YTVideo, 'competition' | 'kind'> {
  const competition = COMPETITIONS.find(([re]) => re.test(title))?.[1] ?? null
  const isMatch = /\bVS\b|\bX\b|AO[- ]VIVO|RODADA|FINAL|SEMIFINAL|QUARTAS/i.test(title) && !/BASTIDORES/i.test(title)
  const kind: YTVideo['kind'] = /BASTIDORES|TREINO/i.test(title) ? 'bastidores' : isMatch ? 'jogo' : 'conteudo'
  return { competition, kind }
}

const decode = (s: string) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')

const tag = (xml: string, name: string) => {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`))
  return m ? decode(m[1].trim()) : ''
}

export async function getChannelFeed(): Promise<YTVideo[]> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 900, tags: ['yt-feed'] } })
    if (!res.ok) return []
    const xml = await res.text()
    const entries = xml.split('<entry>').slice(1)
    return entries.map((e) => {
      const id = tag(e, 'yt:videoId')
      const title = tag(e, 'title')
      const views = e.match(/<media:statistics views="(\d+)"/)?.[1]
      return {
        id,
        title,
        publishedAt: tag(e, 'published'),
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
        description: tag(e, 'media:description'),
        views: views ? Number(views) : undefined,
        status: 'none' as const,
        ...classify(title),
      }
    })
  } catch {
    return []
  }
}

type ApiVideo = {
  id: string
  snippet: {
    title: string
    publishedAt: string
    description: string
    liveBroadcastContent: 'live' | 'upcoming' | 'none'
    thumbnails: Record<string, { url: string }>
  }
  liveStreamingDetails?: { scheduledStartTime?: string; actualStartTime?: string; actualEndTime?: string }
  statistics?: { viewCount?: string }
}

async function apiVideos(key: string): Promise<YTVideo[] | null> {
  try {
    const pl = await fetch(
      `https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=20&playlistId=${UPLOADS_PLAYLIST}&key=${key}`,
      { next: { revalidate: 60, tags: ['yt-live'] } },
    )
    if (!pl.ok) return null
    const plJson = (await pl.json()) as { items: { contentDetails: { videoId: string } }[] }
    const ids = plJson.items.map((i) => i.contentDetails.videoId).join(',')
    if (!ids) return []
    const vr = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,liveStreamingDetails,statistics&id=${ids}&key=${key}`,
      { next: { revalidate: 60, tags: ['yt-live'] } },
    )
    if (!vr.ok) return null
    const vj = (await vr.json()) as { items: ApiVideo[] }
    return vj.items.map((v) => ({
      id: v.id,
      title: v.snippet.title,
      publishedAt: v.snippet.publishedAt,
      description: v.snippet.description,
      thumbnail: (v.snippet.thumbnails.maxres ?? v.snippet.thumbnails.high ?? v.snippet.thumbnails.default).url,
      views: v.statistics?.viewCount ? Number(v.statistics.viewCount) : undefined,
      status: v.snippet.liveBroadcastContent,
      scheduledStart: v.liveStreamingDetails?.scheduledStartTime,
      actualStart: v.liveStreamingDetails?.actualStartTime,
      ...classify(v.snippet.title),
    }))
  } catch {
    return null
  }
}

/** Lista de vídeos: API quando configurada, senão o feed oficial. */
export async function getVideos(): Promise<{ videos: YTVideo[]; source: 'api' | 'feed' }> {
  const key = process.env.YOUTUBE_API_KEY
  if (key) {
    const v = await apiVideos(key)
    if (v) return { videos: v, source: 'api' }
  }
  return { videos: await getChannelFeed(), source: 'feed' }
}

export async function getLiveState(): Promise<LiveState> {
  const { videos, source } = await getVideos()
  const live = videos.find((v) => v.status === 'live') ?? null
  const upcoming = videos
    .filter((v) => v.status === 'upcoming')
    .sort((a, b) => (a.scheduledStart ?? '').localeCompare(b.scheduledStart ?? ''))
  return { source, live, upcoming, checkedAt: new Date().toISOString() }
}

export const CHANNEL = {
  id: CHANNEL_ID,
  url: CLUB.social.youtube,
  subscribeUrl: `${CLUB.social.youtube}?sub_confirmation=1`,
  liveEmbed: `https://www.youtube-nocookie.com/embed/live_stream?channel=${CHANNEL_ID}`,
}

/**
 * Tipos do conteúdo editável do site.
 * Todo o conteúdo vive em /src/content como arquivos TypeScript tipados:
 * o build quebra se um campo obrigatório faltar, o que evita publicar dado pela metade.
 */

export type Source = {
  /** Nome legível da fonte, ex.: "Instagram oficial do VF4" */
  label: string
  url: string
}

export type Photo = {
  src: string
  alt: string
  width: number
  height: number
  /** Crédito exatamente como o clube publica */
  credit?: string
  /** true quando a imagem é provisória e deve ser trocada pelo original em alta */
  provisional?: boolean
}

export type Player = {
  slug: string
  name: string
  /** Número usado na súmula/escalação publicada. null = não divulgado */
  number: number | null
  /** null = posição ainda não informada pelo clube */
  position: string | null
  category: 'Sub-15' | 'Sub-14' | 'Sub-16' | 'Sub-17' | 'Sub-20' | 'Feminino'
  captain?: boolean
  starter?: boolean
  photo?: Photo
  stats?: { label: string; value: string }[]
  source: Source
}

export type Team = {
  name: string
  short: string
  /** caminho do escudo em /public; ausente = monograma provisório */
  crest?: string
}

export type Match = {
  id: string
  /** ISO com fuso de Brasília. Horário ausente = só a data */
  date: string
  hasTime: boolean
  competition: string
  stage?: string
  category: string
  home: Team
  away: Team
  venue: string
  city: string
  /** null = jogo futuro ou placar ainda não confirmado */
  score: { home: number; away: number } | null
  status: 'agendado' | 'encerrado' | 'a-confirmar'
  youtubeId?: string
  sources: Source[]
  note?: string
}

export type NewsCategory =
  | 'clube'
  | 'futebol'
  | 'bastidores'
  | 'jogos'
  | 'entrevistas'
  | 'imprensa'
  | 'base'
  | 'comunicados'

export type NewsBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'image'; photo: Photo; caption?: string }
  | { type: 'video'; youtubeId: string; title: string }
  | { type: 'facts'; items: { label: string; value: string }[] }

export type Article = {
  slug: string
  title: string
  dek: string
  category: NewsCategory
  publishedAt: string
  updatedAt?: string
  author: string
  cover: Photo
  body: NewsBlock[]
  sources: Source[]
  /** relevância editorial: 3 manchete, 2 destaque, 1 normal */
  weight: 1 | 2 | 3
}

export type PressItem = {
  id: string
  outlet: string
  title: string
  summary: string
  publishedAt: string
  url: string
  /** Só usamos imagem quando o veículo libera; por padrão mostramos tipografia */
  image?: Photo
}

export type Edition = {
  number: number
  slug: string
  /** período coberto, ISO yyyy-mm-dd */
  from: string
  to: string
  headline: string
  intro: string
  cover: Photo
  /** slugs de Article */
  stories: string[]
  /** ids de vídeos do canal oficial */
  videos: { youtubeId: string; title: string; kind: string }[]
  /** ids de PressItem */
  press: string[]
  closing: {
    nextMatches: string[]
    agenda: string[]
    upcomingContent: string[]
  }
  /** só edições com status 'publicada' aparecem no site */
  status: 'rascunho' | 'em-revisao' | 'publicada'
  reviewedBy?: string
}

export type Sponsor = {
  name: string
  tier: 'master' | 'oficial' | 'apoio'
  logo?: string
  url?: string
  source: Source
}

import type { Source } from './types'

/**
 * Dados institucionais VERIFICADOS. Cada fato tem a fonte ao lado.
 * Pesquisa feita em 08/12/2026. Não acrescente fato sem fonte.
 */

export const SOURCES = {
  instagram: { label: 'Instagram oficial @vf4futebolclube', url: 'https://www.instagram.com/vf4futebolclube/' },
  linktree: { label: 'Linktree oficial do VF4', url: 'https://linktr.ee/vf4futebolclube' },
  youtube: { label: 'VF4 TV no YouTube', url: 'https://www.youtube.com/@vf4futebolclube' },
  wikipedia: {
    label: 'Wikipédia: Campeonato Paraibano de Futebol Sub-15',
    url: 'https://pt.wikipedia.org/wiki/Campeonato_Paraibano_de_Futebol_Sub-15',
  },
  espn2022: {
    label: 'ESPN, 04/02/2022',
    url: 'https://www.espn.com.br/futebol/artigo/_/id/9878295/conheca-vf4-time-victor-ferraz-enviou-mais-60-atletas-brasileirao-comeca-crescer-futebol-feminino',
  },
  arena2024: {
    label: 'Arena Correio, 12/06/2024',
    url: 'https://arenacorreio.com.br/mixto-pb-vence-vf4-nos-penaltis-e-conquista-paraibano-sub-15/',
  },
} satisfies Record<string, Source>

export const CLUB = {
  name: 'VF4 Futebol Clube',
  shortName: 'VF4',
  nickname: 'Pantera',
  motto: 'Formando talentos. Construindo campeões.',
  hashtag: '#BaseForte',
  since: 2018,
  city: 'João Pessoa',
  state: 'PB',
  colors: ['preto', 'branco'],
  channelName: 'VF4 TV',
  youtubeChannelId: 'UCx9r5PShUz2Swxe-ahVeBtw',
  contact: {
    sponsorshipEmail: 'marketing.vf4@gmail.com',
    academyWhatsapp: '5583982068008',
    academyWhatsappLabel: '(83) 98206-8008',
    ctMapsUrl: 'https://share.google/4u8hWWKT4gywF4lf9',
  },
  social: {
    instagram: 'https://www.instagram.com/vf4futebolclube/',
    youtube: 'https://www.youtube.com/@vf4futebolclube',
    academyInstagram: 'https://www.instagram.com/vf4academy/',
    linktree: 'https://linktr.ee/vf4futebolclube',
  },
  staff: [{ name: 'Diego Guedes', role: 'Técnico do Sub-15', source: SOURCES.instagram }],
} as const

/** Títulos e campanhas com fonte. */
export const HONOURS = [
  { year: 2022, title: 'Campeão Paraibano Sub-15', kind: 'titulo' as const, source: SOURCES.wikipedia },
  { year: 2023, title: 'Campeão Paraibano Sub-15', kind: 'titulo' as const, source: SOURCES.wikipedia },
  {
    year: 2024,
    title: 'Vice-campeão Paraibano Sub-15',
    detail: 'Final decidida nos pênaltis contra o Mixto.',
    kind: 'campanha' as const,
    source: SOURCES.arena2024,
  },
  {
    year: 2026,
    title: 'Semifinalista do Paraibano Sub-15',
    detail: 'Eliminado pelo Treze no placar agregado de 2 a 0.',
    kind: 'campanha' as const,
    source: SOURCES.instagram,
  },
]

/** Texto institucional. Frases do clube estão marcadas como tais. */
export const STORY = {
  lead:
    'O VF4 nasceu em João Pessoa para dar à molecada da Paraíba o caminho que quase nunca existiu por aqui: formação de verdade, do primeiro treino ao futebol profissional.',
  founder:
    'O projeto é do lateral Victor Ferraz, paraibano que deixou o estado aos 11 anos para tentar a carreira. Em 2022, a ESPN contou como o clube se firmou como formador de atletas na Paraíba e começou a crescer também no futebol feminino.',
  base:
    'Depois da pausa do Paraibano Sub-15 na pandemia, o VF4 voltou ao campeonato e ganhou as duas primeiras edições seguintes, em 2022 e 2023. Em 2024, chegou à final de novo e perdeu o título nos pênaltis.',
  ct: 'Os jogos em casa acontecem no Centro de Treinamento do clube, em João Pessoa.',
  academy:
    'A VF4 Academy é a escolinha do clube, para quem está começando. Matrículas e informações direto pelo WhatsApp.',
}

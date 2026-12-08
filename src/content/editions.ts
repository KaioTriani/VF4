import type { Edition } from './types'
import { PHOTOS } from './gallery'

/**
 * VF4 NA SEMANA: o jornal semanal do clube.
 * Fluxo: `npm run semana:rascunho -- AAAA-MM-DD AAAA-MM-DD` monta um rascunho com as notícias e vídeos
 * da semana; a redação revisa, preenche `reviewedBy` e troca status para 'publicada'.
 * Nada com status diferente de 'publicada' aparece no site.
 */
export const EDITIONS: Edition[] = [
  {
    number: 1,
    slug: '001',
    from: '2026-11-30',
    to: '2026-12-06',
    headline: 'A semana em que a Pantera foi até o fim',
    intro:
      'A primeira edição do VF4 na Semana cobre os sete dias mais intensos da temporada: a definição do adversário na semifinal, a derrota em Campina Grande, a convocação da torcida e o empate no CT que encerrou a campanha no Paraibano Sub-15. Também tem bastidores, a transmissão completa dos dois jogos e o que a imprensa publicou sobre a decisão.',
    cover: PHOTOS.cobranca,
    stories: [
      'vf4-se-despede-do-paraibano-sub-15-na-semifinal',
      'treze-vence-a-ida-em-campina-grande',
      'diego-guedes-define-os-onze-para-a-decisao',
      'aquecimento-finalizado-bastidores-da-decisao',
      'torcedor-do-vf4-veste-a-camisa-do-vf4',
      'semifinal-definida-vf4-enfrenta-o-treze',
    ],
    videos: [
      { youtubeId: 'jcndnxNRN1s', title: 'Semifinal (volta) | VF4 x Treze | Camp. Paraibano Sub-15', kind: 'Jogo completo' },
      { youtubeId: 'G6nWpHpys8o', title: 'Treze x VF4 FC | Paraibano Sub-15 | Semifinal (ida)', kind: 'Jogo completo' },
      { youtubeId: 'C8-iLnAFMuI', title: 'Copa Paraíba Sub-15 | VF4 x Atl. Pratense | Jogo do título', kind: 'Jogo completo' },
    ],
    press: ['jornal-opiniao-2026-12-05'],
    closing: {
      nextMatches: [],
      agenda: ['O calendário de 2027 será divulgado pelo clube nos canais oficiais.'],
      upcomingContent: ['Retrospectiva 2026 em fotografia, publicada pelo clube em 07/12.'],
    },
    status: 'publicada',
    reviewedBy: 'Edição piloto, montada a partir das publicações oficiais',
  },
]

export const publishedEditions = () =>
  EDITIONS.filter((e) => e.status === 'publicada').sort((a, b) => b.number - a.number)

export const getEdition = (slug: string) => publishedEditions().find((e) => e.slug === slug)

export const editionLabel = (n: number) => `Edição ${String(n).padStart(3, '0')}`

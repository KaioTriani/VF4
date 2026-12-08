import type { PressItem } from './types'

/**
 * VF4 NA MÍDIA: só matérias reais que citam o VF4, com link para o original.
 * Resumo próprio e curto. Nunca copie o texto da matéria.
 */
export const PRESS: PressItem[] = [
  {
    id: 'jornal-opiniao-2026-12-05',
    outlet: 'Jornal Opinião',
    title: 'Finalistas do Campeonato Paraibano Sub-15 2026 serão conhecidos neste sábado',
    summary: 'Prévia das semifinais de volta, com VF4 x Treze no CT do VF4, em João Pessoa, e o cenário que o time precisava para reverter a ida.',
    publishedAt: '2026-12-05',
    url: 'https://jornalopiniao.net/finalistas-do-campeonato-paraibano-sub-15-2026-serao-conhecidos-neste-sabado/',
  },
  {
    id: 'arena-correio-2024-06-12',
    outlet: 'Arena Correio',
    title: 'Mixto-PB vence VF4 nos pênaltis e conquista Paraibano Sub-15',
    summary: 'A final de 2024 que terminou com o vice do VF4 depois de dois títulos seguidos.',
    publishedAt: '2024-06-12',
    url: 'https://arenacorreio.com.br/mixto-pb-vence-vf4-nos-penaltis-e-conquista-paraibano-sub-15/',
  },
  {
    id: 'espn-2022-02-04',
    outlet: 'ESPN',
    title: 'Conheça o VF4, time de Victor Ferraz que já enviou mais de 60 atletas para o Brasileirão e que começa a crescer no futebol feminino',
    summary: 'Reportagem sobre a origem do projeto do lateral Victor Ferraz na Paraíba, a formação de atletas e a chegada do futebol feminino.',
    publishedAt: '2022-02-04',
    url: 'https://www.espn.com.br/futebol/artigo/_/id/9878295/conheca-vf4-time-victor-ferraz-enviou-mais-60-atletas-brasileirao-comeca-crescer-futebol-feminino',
  },
]

export const getPress = (id: string) => PRESS.find((p) => p.id === id)

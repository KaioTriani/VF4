import type { Sponsor } from './types'

/**
 * Parceiros que aparecem nas artes oficiais do clube em dezembro de 2026.
 * O clube ainda não divulgou hierarquia (master/oficial/apoio): todos estão como 'oficial'.
 * Logos: coloque o SVG em /public/brand/parceiros/ e preencha `logo`. Sem logo, o site
 * mostra o nome em tipografia. Link só com URL confirmada pelo parceiro.
 */
const SRC = { label: 'Artes oficiais do VF4, dezembro de 2026', url: 'https://www.instagram.com/vf4futebolclube/' }

export const SPONSORS: Sponsor[] = [
  { name: 'R2 Sports', tier: 'oficial', source: SRC },
  { name: 'Squadra Sports', tier: 'oficial', source: SRC },
  { name: 'The Hub Virtual Reality', tier: 'oficial', source: SRC },
]

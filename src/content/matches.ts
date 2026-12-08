import type { Match, Team } from './types'
import { SOURCES } from './club'

/**
 * Jogos. Regra: placar só entra com fonte oficial. Jogos com transmissão no canal
 * mas sem placar publicado ficam com status 'a-confirmar'.
 * Para cadastrar o próximo jogo: copie um item, troque os campos e use status 'agendado'.
 */

export const VF4: Team = { name: 'VF4 Futebol Clube', short: 'VF4', crest: '/brand/vf4-escudo.svg' }
const TREZE: Team = { name: 'Treze FC', short: 'TRE' }

const ig = (id: string, label: string) => ({
  label: `Instagram oficial, ${label}`,
  url: `https://www.instagram.com/vf4futebolclube/p/${id}/`,
})

export const MATCHES: Match[] = [
  {
    id: '2026-12-05-vf4-treze',
    date: '2026-12-05T15:00:00-03:00',
    hasTime: true,
    competition: 'Campeonato Paraibano',
    stage: 'Semifinal, volta',
    category: 'Sub-15',
    home: VF4,
    away: TREZE,
    venue: 'CT do VF4',
    city: 'João Pessoa, PB',
    score: { home: 0, away: 0 },
    status: 'encerrado',
    youtubeId: 'jcndnxNRN1s',
    note: 'Treze avançou à final pelo placar agregado de 2 a 0.',
    sources: [ig('DglDIaSvDLB', 'fim de jogo 05/12/2026')],
  },
  {
    id: '2026-12-03-treze-vf4',
    date: '2026-12-03T00:00:00-03:00',
    hasTime: false,
    competition: 'Campeonato Paraibano',
    stage: 'Semifinal, ida',
    category: 'Sub-15',
    home: TREZE,
    away: VF4,
    venue: 'Estádio Presidente Vargas',
    city: 'Campina Grande, PB',
    score: { home: 2, away: 0 },
    status: 'encerrado',
    youtubeId: 'G6nWpHpys8o',
    sources: [ig('Dgf5zKzvAY0', 'fim de jogo 03/12/2026'), ig('DgX_FZxv5ZB', 'confronto definido')],
  },
  {
    id: '2026-11-19-vf4-treze-de-maio',
    date: '2026-11-19T00:00:00-03:00',
    hasTime: false,
    competition: 'Campeonato Paraibano',
    category: 'Sub-15',
    home: VF4,
    away: { name: 'Treze de Maio', short: 'TDM' },
    venue: 'A confirmar',
    city: 'Paraíba',
    score: null,
    status: 'a-confirmar',
    youtubeId: 'qkSJrotBxW0',
    sources: [SOURCES.youtube],
  },
  {
    id: '2026-11-12-vf4-ponte-preta',
    date: '2026-11-12T00:00:00-03:00',
    hasTime: false,
    competition: 'Campeonato Paraibano',
    category: 'Sub-15',
    home: VF4,
    away: { name: 'Ponte Preta FCR', short: 'PON' },
    venue: 'A confirmar',
    city: 'Paraíba',
    score: null,
    status: 'a-confirmar',
    youtubeId: '--m7r4oe4Jc',
    sources: [SOURCES.youtube],
  },
]

export const upcomingMatches = () =>
  MATCHES.filter((m) => m.status === 'agendado').sort((a, b) => a.date.localeCompare(b.date))

export const pastMatches = () =>
  MATCHES.filter((m) => m.status !== 'agendado').sort((a, b) => b.date.localeCompare(a.date))

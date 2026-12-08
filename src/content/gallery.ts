import type { Photo } from './types'

/**
 * Fotos oficiais publicadas pelo VF4 no Instagram (versão 640px, a única pública sem login).
 * Todas marcadas como provisional: troque pelos arquivos originais em alta
 * mantendo o mesmo nome em /public/media/instagram.
 */
const ig = (id: string, alt: string, credit?: string): Photo => ({
  src: `/media/instagram/${id}.jpg`,
  alt,
  width: 513,
  height: 640,
  credit: credit ? `${credit} / VF4 Futebol Clube` : 'VF4 Futebol Clube',
  provisional: true,
})

export const PHOTOS = {
  aquecimento: ig('Dgk2novo89K', 'Atleta do VF4 com colete laranja no aquecimento antes da semifinal no CT', 'Arthur Diniz'),
  cobranca: ig('Dgk8c9zPfVf', 'Atleta do VF4 cobra falta durante a semifinal contra o Treze no CT do VF4', 'Arthur Diniz'),
  presidenteVargas: ig('Dgfy0OEvcDQ', 'Disputa de bola no Estádio Presidente Vargas, em Campina Grande', 'Arthur Diniz'),
  placarIda: ig('Dgf5zKzvAY0', 'Arte de fim de jogo: Treze 2 a 0 VF4, semifinal de ida', 'João Gabriel'),
  placarVolta: ig('DglDIaSvDLB', 'Arte de fim de jogo: VF4 0 a 0 Treze, semifinal de volta', 'João Gabriel'),
  escalacaoIda: ig('DgfM_TovEkW', 'Arte com os onze iniciais do VF4 para a semifinal de ida'),
  escalacaoVolta: ig('DgkW_HMPYB8', 'Arte com a escalação do VF4 para a semifinal de volta, com o técnico Diego Guedes'),
  confronto: ig('DgX_FZxv5ZB', 'Arte do confronto definido contra o Treze na semifinal do Paraibano Sub-15'),
  tudoOuNada: ig('Dgi8Ovzv_jE', 'Arte com os escudos do VF4 e do Treze: agora é tudo ou nada'),
  grandeDia: ig('DgkWwLbPzFD', 'Montagem com atletas do VF4 no dia da semifinal de volta'),
  camisa: ig('Dgkkk0LvcbO', 'Atleta com a camisa branca do VF4 e a braçadeira, mão no peito'),
  temporada: ig('DgqAdomEVxl', 'Bola de jogo sobre pedestal com a marca VF4: o nosso 2026 em fotografia'),
} satisfies Record<string, Photo>

export type GalleryItem =
  | { kind: 'photo'; photo: Photo; postUrl: string }
  | { kind: 'video'; youtubeId: string; title: string }

const post = (src: string) =>
  `https://www.instagram.com/vf4futebolclube/p/${src.split('/').pop()!.replace('.jpg', '')}/`

export const GALLERY: GalleryItem[] = [
  { kind: 'photo', photo: PHOTOS.cobranca, postUrl: post(PHOTOS.cobranca.src) },
  { kind: 'photo', photo: PHOTOS.camisa, postUrl: post(PHOTOS.camisa.src) },
  { kind: 'video', youtubeId: 'jcndnxNRN1s', title: 'Semifinal (volta): VF4 x Treze, Paraibano Sub-15' },
  { kind: 'photo', photo: PHOTOS.aquecimento, postUrl: post(PHOTOS.aquecimento.src) },
  { kind: 'photo', photo: PHOTOS.presidenteVargas, postUrl: post(PHOTOS.presidenteVargas.src) },
  { kind: 'photo', photo: PHOTOS.grandeDia, postUrl: post(PHOTOS.grandeDia.src) },
  { kind: 'photo', photo: PHOTOS.escalacaoVolta, postUrl: post(PHOTOS.escalacaoVolta.src) },
  { kind: 'video', youtubeId: 'RKYN9wL4zTI', title: 'Bastidores do amistoso: VF4 FC x Maceió EC' },
  { kind: 'photo', photo: PHOTOS.tudoOuNada, postUrl: post(PHOTOS.tudoOuNada.src) },
  { kind: 'photo', photo: PHOTOS.temporada, postUrl: post(PHOTOS.temporada.src) },
  { kind: 'photo', photo: PHOTOS.placarVolta, postUrl: post(PHOTOS.placarVolta.src) },
  { kind: 'photo', photo: PHOTOS.confronto, postUrl: post(PHOTOS.confronto.src) },
]

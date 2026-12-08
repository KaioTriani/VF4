import type { Article, NewsCategory } from './types'
import { PHOTOS } from './gallery'

/**
 * Notícias do VF4 NEWS. Todas reescritas a partir das publicações oficiais do clube,
 * com link para o post original em `sources`.
 * Para publicar: adicione um objeto no topo do array. O site ordena por data.
 */

const ig = (id: string, date: string) => ({
  label: `Instagram oficial do VF4, ${date}`,
  url: `https://www.instagram.com/vf4futebolclube/p/${id}/`,
})

export const CATEGORIES: Record<NewsCategory, { label: string; description: string }> = {
  clube: { label: 'Clube', description: 'Institucional, diretoria e o dia a dia do VF4.' },
  futebol: { label: 'Futebol', description: 'Elenco, comissão técnica e escalações.' },
  bastidores: { label: 'Bastidores', description: 'O que acontece longe das câmeras de jogo.' },
  jogos: { label: 'Jogos', description: 'Pré-jogo, cobertura e resultados.' },
  entrevistas: { label: 'Entrevistas', description: 'Atletas, comissão e diretoria falando.' },
  imprensa: { label: 'Imprensa', description: 'O VF4 nos jornais e portais.' },
  base: { label: 'Categorias de base', description: 'Sub-14, Sub-15, Sub-16 e VF4 Academy.' },
  comunicados: { label: 'Comunicados', description: 'Avisos oficiais para atletas, famílias e torcida.' },
}

export const ARTICLES: Article[] = [
  {
    slug: 'obrigado-2026',
    title: 'Obrigado, 2026: o VF4 fecha a temporada olhando para a próxima',
    dek: 'Em mensagem à torcida, o clube agradece atletas, comissão e diretoria e avisa que 2027 já começou.',
    category: 'clube',
    publishedAt: '2026-12-07T12:00:00-03:00',
    author: 'Redação VF4',
    cover: PHOTOS.temporada,
    weight: 2,
    body: [
      { type: 'p', text: 'Dois dias depois da eliminação na semifinal do Paraibano Sub-15, o VF4 publicou sua mensagem de encerramento da temporada. O tom é de balanço: houve vitória, houve derrota, e o clube diz que saiu do ano maior do que entrou.' },
      { type: 'p', text: 'O agradecimento vai para cada atleta, para a comissão técnica, para a diretoria e, principalmente, para a torcida que acompanhou a Pantera em casa e fora dela.' },
      { type: 'h2', text: 'O que vem agora' },
      { type: 'p', text: 'A frase que fecha o texto é a mesma que o clube repete desde o fim do jogo contra o Treze: 2027 já começou. O lema continua o de sempre, formar talentos e construir campeões.' },
    ],
    sources: [ig('DgqAdomEVxl', '07/12/2026')],
  },
  {
    slug: 'vf4-se-despede-do-paraibano-sub-15-na-semifinal',
    title: 'Empate sem gols no CT encerra a campanha do VF4 no Paraibano Sub-15',
    dek: 'Precisando reverter o 2 a 0 da ida, a Pantera ficou no 0 a 0 com o Treze e caiu na semifinal.',
    category: 'jogos',
    publishedAt: '2026-12-05T18:30:00-03:00',
    author: 'Redação VF4',
    cover: PHOTOS.cobranca,
    weight: 3,
    body: [
      { type: 'facts', items: [
        { label: 'Placar', value: 'VF4 0 x 0 Treze' },
        { label: 'Agregado', value: 'Treze 2 x 0 VF4' },
        { label: 'Local', value: 'CT do VF4, João Pessoa' },
        { label: 'Competição', value: 'Paraibano Sub-15, semifinal (volta)' },
      ] },
      { type: 'p', text: 'O VF4 recebeu o Treze no sábado (5), às 15h, no seu Centro de Treinamento, com a missão de tirar a diferença de dois gols construída pelo adversário em Campina Grande. O primeiro tempo terminou 0 a 0, e o clube foi para o intervalo lembrando que ainda havia 35 minutos para buscar a classificação.' },
      { type: 'p', text: 'O placar não mudou. Com o empate, o Treze avançou à final pelo agregado de 2 a 0, com os gols marcados na partida de ida.' },
      { type: 'video', youtubeId: 'jcndnxNRN1s', title: 'Semifinal (volta): VF4 x Treze, transmissão da VF4 TV' },
      { type: 'p', text: 'Na publicação de fim de jogo, o clube parabenizou atletas e comissão técnica pela entrega ao longo da competição e deixou o recado para a torcida: a caminhada continua.' },
    ],
    sources: [ig('DglDIaSvDLB', '05/12/2026'), ig('Dgk8c9zPfVf', '05/12/2026')],
  },
  {
    slug: 'diego-guedes-define-os-onze-para-a-decisao',
    title: 'Diego Guedes define os onze para a decisão contra o Treze',
    dek: 'Rafael Early com a braçadeira e 21 atletas relacionados para a semifinal de volta.',
    category: 'futebol',
    publishedAt: '2026-12-05T13:00:00-03:00',
    author: 'Redação VF4',
    cover: PHOTOS.escalacaoVolta,
    weight: 1,
    body: [
      { type: 'p', text: 'O técnico Diego Guedes divulgou os onze iniciais do VF4 para a partida de volta da semifinal do Campeonato Paraibano Sub-15.' },
      { type: 'facts', items: [
        { label: 'Titulares', value: 'Pita, Miquéias, Ismael, Rafael Early (capitão), William, Lucas Felipe, Luis Fabiano, Luis Henrique, Matheus Miguel, Mozzini e Juninho' },
        { label: 'Banco', value: 'Diego, Pietro, Morais, Guilherme, Ítalo, Erick, Mauro, Sartori, Alysson e Luiz Otávio' },
        { label: 'Técnico', value: 'Diego Guedes' },
      ] },
      { type: 'p', text: 'É hora de lutar por cada bola, escreveu o clube ao anunciar o time.' },
    ],
    sources: [ig('DgkW_HMPYB8', '05/12/2026')],
  },
  {
    slug: 'aquecimento-finalizado-bastidores-da-decisao',
    title: 'Bastidores: o aquecimento antes do jogo mais importante do ano',
    dek: 'As imagens de Arthur Diniz mostram o time se preparando no CT para a semifinal.',
    category: 'bastidores',
    publishedAt: '2026-12-05T14:40:00-03:00',
    author: 'Redação VF4',
    cover: PHOTOS.aquecimento,
    weight: 1,
    body: [
      { type: 'p', text: 'Antes de a bola rolar contra o Treze, o elenco fez o aquecimento no próprio CT. O registro foi do fotógrafo Arthur Diniz, que acompanhou a decisão para o clube.' },
      { type: 'image', photo: PHOTOS.aquecimento, caption: 'Aquecimento no CT do VF4. Foto: Arthur Diniz / VF4 Futebol Clube' },
      { type: 'p', text: 'Tudo pronto para a decisão, resumiu o clube minutos antes da partida.' },
    ],
    sources: [ig('Dgk2novo89K', '05/12/2026')],
  },
  {
    slug: 'torcedor-do-vf4-veste-a-camisa-do-vf4',
    title: 'Em dia de decisão, o recado do clube: torcedor do VF4 veste a camisa do VF4',
    dek: 'O VF4 pediu à torcida que fosse ao CT com as cores do clube para empurrar o time.',
    category: 'comunicados',
    publishedAt: '2026-12-05T10:00:00-03:00',
    author: 'Redação VF4',
    cover: PHOTOS.camisa,
    weight: 1,
    body: [
      { type: 'p', text: 'Na manhã da semifinal de volta, o VF4 fez um chamado direto à torcida: quem vai apoiar o clube, vai de preto e branco.' },
      { type: 'p', text: 'O texto fala em união dentro e fora de campo, em mostrar identidade e compromisso, e em torcer até o último minuto. A torcida foi convocada a ser o 12º jogador.' },
    ],
    sources: [ig('Dgkkk0LvcbO', '05/12/2026'), ig('DgkWwLbPzFD', '05/12/2026')],
  },
  {
    slug: 'treze-vence-a-ida-em-campina-grande',
    title: 'Treze vence a ida em Campina Grande e leva vantagem para João Pessoa',
    dek: 'Fora de casa, o VF4 perdeu por 2 a 0 no Estádio Presidente Vargas.',
    category: 'jogos',
    publishedAt: '2026-12-03T19:00:00-03:00',
    author: 'Redação VF4',
    cover: PHOTOS.presidenteVargas,
    weight: 2,
    body: [
      { type: 'facts', items: [
        { label: 'Placar', value: 'Treze 2 x 0 VF4' },
        { label: 'Local', value: 'Estádio Presidente Vargas, Campina Grande' },
        { label: 'Competição', value: 'Paraibano Sub-15, semifinal (ida)' },
      ] },
      { type: 'p', text: 'O VF4 foi para o intervalo perdendo por 1 a 0 e viu o Treze ampliar no segundo tempo. A partida foi transmitida ao vivo pela VF4 TV.' },
      { type: 'video', youtubeId: 'G6nWpHpys8o', title: 'Treze x VF4 FC, semifinal (ida), transmissão da VF4 TV' },
      { type: 'p', text: 'A volta ficou marcada para sábado (5), às 15h, no CT do VF4.' },
    ],
    sources: [ig('Dgf5zKzvAY0', '03/12/2026'), ig('Dgfy0OEvcDQ', '03/12/2026')],
  },
  {
    slug: 'semifinal-definida-vf4-enfrenta-o-treze',
    title: 'Semifinal definida: VF4 enfrenta o Treze no Paraibano Sub-15',
    dek: 'Ida em Campina Grande, volta no CT do VF4, em João Pessoa.',
    category: 'jogos',
    publishedAt: '2026-11-30T12:00:00-03:00',
    author: 'Redação VF4',
    cover: PHOTOS.confronto,
    weight: 1,
    body: [
      { type: 'p', text: 'O adversário do VF4 na semifinal do Campeonato Paraibano Sub-15 é o Treze FC, em jogos de ida e volta. O primeiro duelo é na quinta-feira (3), em Campina Grande. A volta é no sábado (5), no Centro de Treinamento do VF4.' },
      { type: 'p', text: 'O clube pediu o apoio da torcida na busca pela vaga na final.' },
    ],
    sources: [ig('DgX_FZxv5ZB', '30/11/2026')],
  },
]

export const sortedArticles = () =>
  [...ARTICLES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug)

export const articlesByCategory = (c: NewsCategory) => sortedArticles().filter((a) => a.category === c)

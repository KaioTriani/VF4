// Monta o RASCUNHO da próxima edição do "VF4 na Semana".
// Uso: npm run semana:rascunho -- 2026-12-07 2026-12-13
// Lê as notícias já publicadas no site (src/content/news.ts) e os vídeos do feed oficial
// da VF4 TV no período. Gera um arquivo em rascunhos/ para a redação revisar.
// Nada é publicado: o rascunho sai com status 'rascunho' e precisa de revisão humana.
import { readFile, writeFile, mkdir } from 'node:fs/promises'

const [from, to] = process.argv.slice(2)
if (!/^\d{4}-\d{2}-\d{2}$/.test(from ?? '') || !/^\d{4}-\d{2}-\d{2}$/.test(to ?? '')) {
  console.error('Informe o período: npm run semana:rascunho -- AAAA-MM-DD AAAA-MM-DD')
  process.exit(1)
}
const inRange = (iso) => iso.slice(0, 10) >= from && iso.slice(0, 10) <= to

const news = await readFile('src/content/news.ts', 'utf8')
const stories = []
for (const m of news.matchAll(/slug: '([^']+)'[\s\S]*?publishedAt: '([^']+)'/g)) if (inRange(m[2])) stories.push(m[1])

const club = await readFile('src/content/club.ts', 'utf8')
const channel = club.match(/youtubeChannelId: '([^']+)'/)?.[1]
let videos = []
try {
  const xml = await (await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`)).text()
  videos = xml
    .split('<entry>')
    .slice(1)
    .map((e) => ({ id: e.match(/<yt:videoId>(.*?)</)?.[1], title: e.match(/<title>(.*?)</)?.[1], date: e.match(/<published>(.*?)</)?.[1] }))
    .filter((v) => v.id && inRange(v.date))
} catch {
  console.warn('Feed da VF4 TV indisponível; preencha os vídeos à mão.')
}

const editions = await readFile('src/content/editions.ts', 'utf8')
const next = Math.max(0, ...[...editions.matchAll(/number: (\d+)/g)].map((m) => Number(m[1]))) + 1
const num = String(next).padStart(3, '0')

const out = `  // RASCUNHO gerado em ${new Date().toISOString()}. Revise tudo antes de publicar.
  {
    number: ${next},
    slug: '${num}',
    from: '${from}',
    to: '${to}',
    headline: 'PREENCHER: manchete da semana',
    intro: 'PREENCHER: abertura escrita pela redação, só com fatos confirmados.',
    cover: PHOTOS.PREENCHER,
    stories: ${JSON.stringify(stories)},
    videos: [
${videos.map((v) => `      { youtubeId: '${v.id}', title: ${JSON.stringify(v.title)}, kind: 'Transmissão' },`).join('\n')}
    ],
    press: [],
    closing: { nextMatches: [], agenda: [], upcomingContent: [] },
    status: 'rascunho',
  },
`
await mkdir('rascunhos', { recursive: true })
const file = `rascunhos/edicao-${num}.txt`
await writeFile(file, out)
console.log(out)
console.log(`Rascunho salvo em ${file}. Cole em src/content/editions.ts, revise e só então mude o status para 'publicada'.`)

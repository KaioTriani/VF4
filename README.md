# VF4 Futebol Clube: site oficial, VF4 News e VF4 Play

Next.js 16 (App Router) + React 19 + TypeScript, GSAP, Lenis e Three.js.
Todo o conteúdo fica em arquivos tipados em `src/content/`, cada fato com a sua fonte.

## Rodar

```bash
npm install
cp .env.example .env.local   # preencha as variáveis abaixo
npm run dev                  # http://localhost:3090
npm run build && npm start   # produção, porta da variável PORT (padrão 3000)
```

Node 20.9 ou mais novo.

## Variáveis de ambiente

| Variável | Obrigatória | Para que serve |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Sim, em produção | Domínio final, sem barra no fim (ex.: `https://vf4fc.com.br`). Usado em canonical, Open Graph, sitemap, RSS e JSON-LD. |
| `YOUTUBE_API_KEY` | Não | Liga a detecção automática de jogo ao vivo e transmissões agendadas no VF4 Play. |

### Como criar a `YOUTUBE_API_KEY` (gratuita)

1. Acesse https://console.cloud.google.com e crie um projeto (ex.: "VF4 Site").
2. Em "APIs e serviços > Biblioteca", ative **YouTube Data API v3**.
3. Em "Credenciais > Criar credenciais > Chave de API", gere a chave.
4. Restrinja a chave: em "Restrições de API" marque só a YouTube Data API v3. A chave é usada apenas no servidor, nunca vai para o navegador.
5. Coloque em `.env.local` (ou nas variáveis de ambiente da hospedagem) e reinicie.

Custo: 2 unidades de cota a cada checagem, no máximo uma por minuto (cache de 60 s). Fica muito abaixo das 10.000 unidades diárias gratuitas.

### O que muda com e sem a chave

| | Sem chave | Com chave |
| --- | --- | --- |
| Lista de vídeos | Feed RSS oficial do canal (15 mais recentes, atualiza a cada 15 min) | API (20 mais recentes, atualiza a cada 1 min) |
| Saber se está ao vivo | Não. O Play mostra o último jogo e o botão "Carregar sinal ao vivo do canal", que usa o embed oficial `live_stream` | Sim. O palco troca sozinho para o jogo ao vivo, com chat, e o menu acende o selo AO VIVO |
| Transmissões agendadas | Mostra só os jogos marcados em `src/content/matches.ts` | Mostra as transmissões agendadas no YouTube com contagem regressiva e lembrete |

O site nunca simula um jogo ao vivo: sem a chave, ele apenas não sabe e diz isso.

## Onde editar o conteúdo

| O quê | Arquivo |
| --- | --- |
| Dados do clube, contatos, redes, títulos, história | `src/content/club.ts` |
| Números da home (com fonte) | `src/components/site/NumbersSection.tsx` |
| Faça parte (escolinha, CT, canal, patrocínio) | `src/components/site/JoinSection.tsx` |
| Jogos e resultados | `src/content/matches.ts` |
| Notícias do VF4 News | `src/content/news.ts` |
| Clube na imprensa | `src/content/press.ts` |
| Edições do VF4 na Semana | `src/content/editions.ts` |
| Fotos e galeria | `src/content/gallery.ts` |
| Patrocinadores | `src/content/sponsors.ts` |
| Vídeo do hero | `src/content/media.ts` |
| Menu | `src/content/nav.ts` |

Regras da casa: nada de data, placar, título, jogador ou patrocinador sem fonte. O clube não tem elenco fixo, então o site não mostra lista de atletas. Jogo sem placar confirmado fica com `status: 'a-confirmar'` e `score: null`.

### Fotos

As fotos atuais vêm dos posts oficiais do Instagram do clube (512 px de largura), com crédito em `gallery.ts`. Para trocar por arquivos originais em alta:

1. Salve em `public/media/` (JPG ou WebP, lado maior de 2000 px).
2. Troque o `src` da foto em `src/content/gallery.ts` mantendo `alt` e `credit`.

**Atletas menores de idade (LGPD art. 14 e ECA):** publique só imagens com autorização dos responsáveis, já cedidas ao clube. Não exponha data de nascimento, escola ou endereço. Prefira nome esportivo.

### Vídeo do hero

Siga o comentário em `src/content/media.ts`: 1920x1080, H.264, 12 a 20 s em loop, sem áudio, até 8 MB, com pôster JPG. Enquanto `HERO_VIDEO` for `null`, o hero usa a foto do aquecimento.

### Patrocinadores

Coloque o logo em SVG em `public/brand/parceiros/` e preencha `logo` (e `url`, se confirmada) em `sponsors.ts`.

## VF4 na Semana (fluxo editorial)

1. Ao fim da semana, gere o rascunho:
   ```bash
   npm run semana:rascunho -- 2026-12-07 2026-12-13
   ```
   O script lista as notícias do período e os vídeos do canal oficial e salva em `rascunhos/edicao-NNN.txt`.
2. A redação escreve manchete, abertura e fechamento, escolhe a capa e confere cada item. Recortes de imprensa entram em `press.ts` só com link real do veículo.
3. Cole o bloco em `editions.ts`, preencha `reviewedBy` e mude `status` para `'publicada'`. Só então a edição aparece no site.
4. A capa para Instagram e WhatsApp sai pronta em `/news/semana/NNN/capa` (1080x1350).

## VF4 Play

- `/play`: palco principal. Prioridade: ao vivo, depois a próxima agendada, depois o último jogo.
- `/play/assistir/[id]`: página de cada vídeo, com JSON-LD de vídeo para o Google.
- `/play/teste-estados`: só em `npm run dev`. Mostra o palco nos estados ao vivo, agendada e encerrada, com um vídeo real, para revisão visual. Em produção responde 404.
- Chat ao vivo: usa o chat oficial do YouTube e só funciona se o chat estiver ativo na transmissão. Exige o domínio real do site (o YouTube valida o `embed_domain`).

## Abertura e animações

- Abertura da home: `src/components/motion/Intro.tsx`. Roda uma vez por sessão, dura cerca de 3 segundos e o toque pula. Não roda para quem ativou "reduzir movimento" no aparelho.
- Faixas em movimento: `src/components/motion/Marquee.tsx` (as frases ficam em `src/app/(site)/page.tsx`).
- Efeitos de rolagem por atributo (`data-reveal`, `data-draw`, `data-parallax`): `src/components/motion/ScrollEffects.tsx`.
- No celular, a barra de atalhos inferior fica em `src/components/site/MobileDock.tsx`.

## SEO

Metadata e Open Graph por página, `sitemap.xml`, `robots.txt`, manifest, ícone em SVG, JSON-LD (`SportsTeam`, `NewsArticle`, `VideoObject`) e RSS em `/news/rss.xml`. Depois do deploy, cadastre o sitemap no Google Search Console.

## Deploy

**Hostinger (atual):** site Node.js ligado ao repositório `KaioTriani/VF4`, branch `main`. Cada push na `main` gera um build novo sozinho.

O servidor de build da Hostinger tem uma GLIBC antiga, e o compilador nativo do Next (que também move o Turbopack) não carrega lá. Por isso:

- `npm run build` roda `next build --webpack` (o Next usa o compilador em WebAssembly);
- a configuração fica em `next.config.mjs`, em JavaScript puro;
- as imagens são servidas sem otimização (`images.unoptimized`), porque o otimizador também depende dessa biblioteca.

Não volte para `next.config.ts` nem para o build com Turbopack, ou o deploy volta a falhar.

Na Hostinger, `NEXT_PUBLIC_SITE_URL` fica em Node.js > Variáveis de ambiente. Ao trocar o domínio, mude a variável e gere um build novo.

**Outras hospedagens:**

Funciona em qualquer hospedagem Node.js (Vercel, Hostinger Node.js, VPS):

1. Configure `NEXT_PUBLIC_SITE_URL` (e `YOUTUBE_API_KEY`, se houver).
2. Build `npm run build`, start `npm start`.

## Fontes da pesquisa

- Instagram oficial: https://www.instagram.com/vf4futebolclube/
- Linktree do clube: https://linktr.ee/vf4futebolclube
- Canal VF4 TV: https://www.youtube.com/@vf4futebolclube
- Victor Ferraz, fundador: ESPN (fev. 2022) e Wikipédia
- Imprensa: Jornal Opinião (dez. 2026) e Arena Correio (jun. 2024)

Os links exatos de cada fato estão em `src/content/club.ts` e `src/content/press.ts`.

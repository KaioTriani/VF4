import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import ShareButtons from '@/components/news/ShareButtons'
import YouTubeLite from '@/components/media/YouTubeLite'
import { editionLabel, getEdition, publishedEditions } from '@/content/editions'
import { CATEGORIES, getArticle } from '@/content/news'
import { getPress } from '@/content/press'
import { CLUB } from '@/content/club'
import { fmtDate, fmtRange } from '@/lib/format'
import s from './edition.module.css'

export function generateStaticParams() {
  return publishedEditions().map((e) => ({ ed: e.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ ed: string }> }): Promise<Metadata> {
  const { ed } = await params
  const e = getEdition(ed)
  if (!e) return {}
  return {
    title: `VF4 na Semana, ${editionLabel(e.number)}: ${e.headline}`,
    description: e.intro.slice(0, 180),
    alternates: { canonical: `/news/semana/${e.slug}` },
  }
}

export default async function EditionPage({ params }: { params: Promise<{ ed: string }> }) {
  const { ed } = await params
  const e = getEdition(ed)
  if (!e) notFound()
  const stories = e.stories.map(getArticle).filter((a) => !!a)
  const [main, ...others] = stories
  const press = e.press.map(getPress).filter((p) => !!p)
  const all = publishedEditions()
  const idx = all.findIndex((x) => x.slug === e.slug)
  const older = all[idx + 1]
  const newer = all[idx - 1]

  return (
    <article className={s.ed}>
      {/* ABERTURA */}
      <header className={s.open}>
        <div className={s.openText}>
          <p className={s.brand}>VF4 na Semana</p>
          <p className={s.num}>
            <span className="t-num">{String(e.number).padStart(3, '0')}</span>
          </p>
          <h1 className={s.headline}>{e.headline}</h1>
          <p className={s.period}>
            {editionLabel(e.number)}. Período: {fmtRange(e.from, e.to)}.
          </p>
          <p className={s.intro}>{e.intro}</p>
          <div className={s.openActions}>
            <a href={`/news/semana/${e.slug}/capa`} download={`vf4-na-semana-${e.slug}.png`} className={s.btn}>
              Baixar capa para o Instagram
            </a>
            <ShareButtons title={`VF4 na Semana, ${editionLabel(e.number)}`} path={`/news/semana/${e.slug}`} tone="dark" />
          </div>
        </div>
        <figure className={s.cover}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/news/semana/${e.slug}/capa`} alt={`Capa da ${editionLabel(e.number)}`} width={1080} height={1350} />
        </figure>
      </header>

      <nav className={s.toc} aria-label="Nesta edição">
        <a href="#giro">Giro de notícias</a>
        <a href="#video">Resumo em vídeo</a>
        <a href="#midia">VF4 na Mídia</a>
        <a href="#fechamento">Fechamento</a>
      </nav>

      {/* GIRO */}
      <section id="giro" className={s.block} aria-labelledby="giro-t">
        <h2 id="giro-t" className={s.blockTitle}>
          Giro de notícias
        </h2>
        {main && (
          <Link href={`/news/${main.slug}`} className={s.mainStory}>
            <figure className={s.mainImg}>
              <Image src={main.cover.src} alt={main.cover.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
            </figure>
            <span className={s.mainText}>
              <span className={s.cat}>{CATEGORIES[main.category].label}</span>
              <span className={s.mainTitle}>{main.title}</span>
              <span className={s.dek}>{main.dek}</span>
              <time dateTime={main.publishedAt} className={s.time}>
                {fmtDate(main.publishedAt)}
              </time>
              <span className={s.more}>Ler matéria completa</span>
            </span>
          </Link>
        )}
        <ol className={s.giro}>
          {others.map((a) => (
            <li key={a.slug}>
              <Link href={`/news/${a.slug}`} className={s.giroItem}>
                <figure className={s.giroImg}>
                  <Image src={a.cover.src} alt="" fill sizes="(max-width: 700px) 100vw, 25vw" />
                </figure>
                <span className={s.cat}>{CATEGORIES[a.category].label}</span>
                <span className={s.giroTitle}>{a.title}</span>
                <span className={s.giroDek}>{a.dek}</span>
                <time dateTime={a.publishedAt} className={s.time}>
                  {fmtDate(a.publishedAt)}
                </time>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* VÍDEO */}
      {e.videos.length > 0 && (
        <section id="video" className={`${s.block} ${s.dark}`} aria-labelledby="video-t">
          <h2 id="video-t" className={s.blockTitle}>
            Resumo em vídeo
          </h2>
          <div className={s.videoGrid}>
            <div className={s.videoMain}>
              <YouTubeLite id={e.videos[0].youtubeId} title={e.videos[0].title} />
              <p className={s.videoKind}>{e.videos[0].kind}</p>
              <p className={s.videoTitle}>{e.videos[0].title}</p>
            </div>
            <ul className={s.videoList}>
              {e.videos.slice(1).map((v) => (
                <li key={v.youtubeId}>
                  <Link href={`/play/assistir/${v.youtubeId}`} className={s.videoItem}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" />
                    <span>
                      <span className={s.videoKind}>{v.kind}</span>
                      <span className={s.videoItemTitle}>{v.title}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* MÍDIA */}
      <section id="midia" className={s.block} aria-labelledby="midia-t">
        <h2 id="midia-t" className={s.blockTitle}>
          VF4 na Mídia
        </h2>
        {press.length ? (
          <ul className={s.press}>
            {press.map((p) => (
              <li key={p.id}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className={s.pressItem}>
                  <span className={s.outlet}>{p.outlet}</span>
                  <span className={s.pressTitle}>{p.title}</span>
                  <span className={s.giroDek}>{p.summary}</span>
                  <span className={s.time}>{fmtDate(p.publishedAt + 'T12:00:00-03:00')}. Leia no site do veículo.</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className={s.empty}>Nenhuma matéria externa sobre o VF4 nesta semana.</p>
        )}
      </section>

      {/* FECHAMENTO */}
      <section id="fechamento" className={`${s.block} ${s.closing}`} aria-labelledby="fech-t">
        <h2 id="fech-t" className={s.blockTitle}>
          Fechamento
        </h2>
        <div className={s.closingGrid}>
          <div>
            <h3>Próximos jogos</h3>
            {e.closing.nextMatches.length ? (
              <ul>
                {e.closing.nextMatches.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            ) : (
              <p>Sem jogos marcados até o fechamento desta edição.</p>
            )}
          </div>
          <div>
            <h3>Agenda do clube</h3>
            <ul>
              {e.closing.agenda.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Vem aí</h3>
            <ul>
              {e.closing.upcomingContent.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Acompanhe o VF4</h3>
            <ul>
              <li>
                <a href={CLUB.social.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram @vf4futebolclube
                </a>
              </li>
              <li>
                <a href={CLUB.social.youtube} target="_blank" rel="noopener noreferrer">
                  VF4 TV no YouTube
                </a>
              </li>
              <li>
                <Link href="/play">VF4 Play</Link>
              </li>
            </ul>
          </div>
        </div>
        {e.reviewedBy && <p className={s.review}>Revisão editorial: {e.reviewedBy}.</p>}
      </section>

      <nav className={s.pager} aria-label="Outras edições">
        {older ? <Link href={`/news/semana/${older.slug}`}>Edição anterior: {editionLabel(older.number)}</Link> : <span />}
        <Link href="/news/semana">Arquivo de edições</Link>
        {newer ? <Link href={`/news/semana/${newer.slug}`}>Próxima: {editionLabel(newer.number)}</Link> : <span />}
      </nav>
    </article>
  )
}

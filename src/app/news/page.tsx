import Image from 'next/image'
import Link from 'next/link'
import { ViewTransition } from 'react'
import YouTubeLite from '@/components/media/YouTubeLite'
import { CATEGORIES, sortedArticles } from '@/content/news'
import { editionLabel, publishedEditions } from '@/content/editions'
import { PRESS } from '@/content/press'
import { getVideos } from '@/lib/youtube'
import { fmtDate, fmtRange, tidyTitle } from '@/lib/format'
import s from './home.module.css'

export const revalidate = 900

export default async function NewsHome() {
  const articles = sortedArticles()
  const lead = [...articles].sort((a, b) => b.weight - a.weight || b.publishedAt.localeCompare(a.publishedAt))[0]
  const rest = articles.filter((a) => a.slug !== lead.slug)
  const second = rest.slice(0, 2)
  const river = rest.slice(2)
  const edition = publishedEditions()[0]
  const { videos } = await getVideos()
  const [featured, ...moreVideos] = videos

  return (
    <>
      <section className={s.top} aria-label="Manchetes">
        <article className={s.lead}>
          <Link href={`/news/${lead.slug}`} className={s.leadLink}>
            <ViewTransition name={`cover-${lead.slug}`} share="morph" default="none">
              <figure className={s.leadImg}>
                <Image src={lead.cover.src} alt={lead.cover.alt} fill priority sizes="(max-width: 900px) 100vw, 60vw" />
              </figure>
            </ViewTransition>
            <div className={s.leadText}>
              <span className={s.kicker}>{CATEGORIES[lead.category].label}</span>
              <h1 className={s.leadTitle}>{lead.title}</h1>
              <p className={s.dek}>{lead.dek}</p>
              <time className={s.meta} dateTime={lead.publishedAt}>
                {fmtDate(lead.publishedAt, { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </time>
            </div>
          </Link>
        </article>

        <div className={s.second}>
          {second.map((a) => (
            <article key={a.slug}>
              <Link href={`/news/${a.slug}`} className={s.card}>
                <ViewTransition name={`cover-${a.slug}`} share="morph" default="none">
                  <figure className={s.cardImg}>
                    <Image src={a.cover.src} alt={a.cover.alt} fill sizes="(max-width: 900px) 100vw, 30vw" />
                  </figure>
                </ViewTransition>
                <span className={s.kicker}>{CATEGORIES[a.category].label}</span>
                <h2 className={s.cardTitle}>{a.title}</h2>
                <time className={s.meta} dateTime={a.publishedAt}>
                  {fmtDate(a.publishedAt)}
                </time>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {edition && (
        <section className={s.week} aria-labelledby="semana-title">
          <Link href={`/news/semana/${edition.slug}`} className={s.weekCover}>
            {/* capa gerada pelo próprio site, a mesma que vai para Instagram e WhatsApp */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/news/semana/${edition.slug}/capa`} alt={`Capa da ${editionLabel(edition.number)} do VF4 na Semana`} width={1080} height={1350} loading="lazy" />
          </Link>
          <div className={s.weekBody}>
            <p className={s.weekBrand}>VF4 na Semana</p>
            <h2 id="semana-title" className={s.weekTitle}>
              {edition.headline}
            </h2>
            <p className={s.weekMeta}>
              {editionLabel(edition.number)}, {fmtRange(edition.from, edition.to)}
            </p>
            <p className={s.weekIntro}>{edition.intro}</p>
            <ol className={s.weekList}>
              {edition.stories.slice(0, 4).map((slug) => {
                const a = articles.find((x) => x.slug === slug)
                return a ? <li key={slug}>{a.title}</li> : null
              })}
            </ol>
            <div className={s.weekCtas}>
              <Link href={`/news/semana/${edition.slug}`} className={s.btnDark}>
                Ler a edição completa
              </Link>
              <Link href="/news/semana" className={s.btnLine}>
                Todas as edições
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className={s.columns}>
        <section aria-labelledby="ultimas-title" className={s.riverWrap}>
          <h2 id="ultimas-title" className={s.sectionTitle}>
            Últimas
          </h2>
          <ol className={s.river}>
            {river.map((a) => (
              <li key={a.slug}>
                <Link href={`/news/${a.slug}`} className={s.riverItem}>
                  <time dateTime={a.publishedAt} className={s.riverTime}>
                    {fmtDate(a.publishedAt, { day: '2-digit', month: '2-digit' })}
                    <span>{fmtDate(a.publishedAt, { hour: '2-digit', minute: '2-digit' })}</span>
                  </time>
                  <span>
                    <span className={s.kicker}>{CATEGORIES[a.category].label}</span>
                    <span className={s.riverTitle}>{a.title}</span>
                    <span className={s.riverDek}>{a.dek}</span>
                  </span>
                  <figure className={s.riverImg}>
                    <Image src={a.cover.src} alt="" fill sizes="160px" />
                  </figure>
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <aside aria-labelledby="midia-title" className={s.press}>
          <h2 id="midia-title" className={s.sectionTitle}>
            VF4 na Mídia
          </h2>
          <ul>
            {PRESS.map((p) => (
              <li key={p.id}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className={s.pressItem}>
                  <span className={s.outlet}>{p.outlet}</span>
                  <span className={s.pressTitle}>{p.title}</span>
                  <span className={s.pressSummary}>{p.summary}</span>
                  <span className={s.meta}>
                    {fmtDate(p.publishedAt + 'T12:00:00-03:00')}. Abre o site do veículo.
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {featured && (
        <section className={s.tv} aria-labelledby="tv-title">
          <div className={s.tvHead}>
            <h2 id="tv-title" className={s.tvTitle}>
              Vídeos da VF4 TV
            </h2>
            <Link href="/play" className={s.tvLink}>
              Ver tudo na VF4 Play
            </Link>
          </div>
          <div className={s.tvGrid}>
            <div className={s.tvMain}>
              <YouTubeLite id={featured.id} title={featured.title} />
              <p className={s.tvMainTitle}>{tidyTitle(featured.title)}</p>
              <time className={s.tvMeta} dateTime={featured.publishedAt}>
                Publicado em {fmtDate(featured.publishedAt)}
              </time>
            </div>
            <ul className={s.tvList}>
              {moreVideos.slice(0, 5).map((v) => (
                <li key={v.id}>
                  <Link href={`/play/assistir/${v.id}`} className={s.tvItem}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={v.thumbnail} alt="" width={480} height={360} loading="lazy" />
                    <span>
                      <span className={s.tvItemTitle}>{tidyTitle(v.title)}</span>
                      <time className={s.tvMeta} dateTime={v.publishedAt}>
                        {fmtDate(v.publishedAt)}
                      </time>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}

import Image from 'next/image'
import Link from 'next/link'
import { ViewTransition } from 'react'
import type { Article, Edition } from '@/content/types'
import { CATEGORIES } from '@/content/news'
import { editionLabel } from '@/content/editions'
import type { LiveState, YTVideo } from '@/lib/youtube'
import { fmtDate, fmtDateTime, fmtRange, tidyTitle } from '@/lib/format'
import styles from './MediaHub.module.css'

type Props = {
  articles: Article[]
  edition: Edition | undefined
  videos: YTVideo[]
  live: LiveState
}

/** Chamadas da home para VF4 NEWS, VF4 NA SEMANA e VF4 PLAY. */
export default function MediaHub({ articles, edition, videos, live }: Props) {
  const [lead, ...rest] = articles
  const next = live.upcoming[0]
  return (
    <section id="noticias" className={`${styles.hub} section`} aria-labelledby="noticias-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="noticias-title" className="t-display" data-reveal="lines">
            <span className="line-mask">
              <span>Notícias</span>
            </span>
          </h2>
          <Link href="/news" className="btn btn--ghost">
            Abrir o VF4 News
          </Link>
        </div>

        <div className={styles.grid}>
          {lead && (
            <article className={styles.lead}>
              <Link href={`/news/${lead.slug}`} className={styles.leadLink}>
                <ViewTransition name={`cover-${lead.slug}`} share="morph" default="none">
                  <figure className={`${styles.leadImg} photo-bw`} data-reveal="photo">
                    <Image src={lead.cover.src} alt={lead.cover.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
                  </figure>
                </ViewTransition>
                <span className={styles.cat}>{CATEGORIES[lead.category].label}</span>
                <h3 className={styles.leadTitle}>{lead.title}</h3>
                <p className={styles.dek}>{lead.dek}</p>
                <time dateTime={lead.publishedAt} className={styles.time}>
                  {fmtDate(lead.publishedAt)}
                </time>
              </Link>
            </article>
          )}

          <ol className={styles.list} data-reveal="stagger">
            {rest.slice(0, 4).map((a) => (
              <li key={a.slug}>
                <Link href={`/news/${a.slug}`} className={styles.item}>
                  <span className={styles.cat}>{CATEGORIES[a.category].label}</span>
                  <span className={styles.itemTitle}>{a.title}</span>
                  <time dateTime={a.publishedAt} className={styles.time}>
                    {fmtDate(a.publishedAt)}
                  </time>
                </Link>
              </li>
            ))}
          </ol>

          {edition && (
            <Link href={`/news/semana/${edition.slug}`} className={styles.edition} data-reveal="rise">
              <span className={styles.editionStripes} aria-hidden="true" />
              <span className={styles.editionBrand}>VF4 na Semana</span>
              <span className={`${styles.editionNum} t-num`}>{String(edition.number).padStart(3, '0')}</span>
              <span className={styles.editionHead}>{edition.headline}</span>
              <span className={styles.editionMeta}>
                {editionLabel(edition.number)}, {fmtRange(edition.from, edition.to)}
              </span>
              <span className={styles.editionCta}>Ler a edição</span>
            </Link>
          )}
        </div>

        <div className={styles.playRow}>
          <Link href="/play" className={styles.playCard} data-live={live.live ? '' : undefined}>
            <span className={styles.playBrand}>
              VF4 <b>Play</b>
            </span>
            {live.live ? (
              <>
                <span className={styles.liveTag}>Ao vivo agora</span>
                <span className={styles.playTitle}>{tidyTitle(live.live.title)}</span>
              </>
            ) : next ? (
              <>
                <span className={styles.playKicker}>Próxima transmissão</span>
                <span className={styles.playTitle}>{tidyTitle(next.title)}</span>
                {next.scheduledStart && <span className={styles.playWhen}>{fmtDateTime(next.scheduledStart)}</span>}
              </>
            ) : (
              <>
                <span className={styles.playKicker}>Jogos completos da VF4 TV</span>
                <span className={styles.playTitle}>Assista às transmissões oficiais sem sair do site.</span>
              </>
            )}
          </Link>

          <ul className={styles.videos} data-reveal="stagger" aria-label="Últimos vídeos da VF4 TV">
            {videos.slice(0, 3).map((v) => (
              <li key={v.id}>
                <Link href={`/play/assistir/${v.id}`} className={styles.video}>
                  <span className={styles.thumb}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={v.thumbnail} alt="" width={480} height={360} loading="lazy" decoding="async" />
                  </span>
                  <span className={styles.vTitle}>{tidyTitle(v.title)}</span>
                  <time dateTime={v.publishedAt} className={styles.time}>
                    {fmtDate(v.publishedAt)}
                  </time>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import type { YTVideo } from '@/lib/youtube'
import { fmtDate, tidyTitle } from '@/lib/format'
import s from './VideoLibrary.module.css'

/** Histórico de transmissões, filtrável por competição. */
export default function VideoLibrary({ videos, id, title }: { videos: YTVideo[]; id: string; title: string }) {
  const comps = useMemo(() => ['Todas', ...Array.from(new Set(videos.map((v) => v.competition ?? 'Outros')))], [videos])
  const [comp, setComp] = useState('Todas')
  const list = comp === 'Todas' ? videos : videos.filter((v) => (v.competition ?? 'Outros') === comp)

  return (
    <section id={id} className={s.lib} aria-labelledby={`${id}-t`}>
      <div className={s.head}>
        <h2 id={`${id}-t`} className={s.title}>
          {title}
        </h2>
        {comps.length > 2 && (
          <div className={s.chips} role="group" aria-label="Filtrar por competição">
            {comps.map((c) => (
              <button key={c} type="button" aria-pressed={comp === c} onClick={() => setComp(c)} className={s.chip}>
                {c}
              </button>
            ))}
          </div>
        )}
      </div>
      <ul className={s.grid}>
        {list.map((v) => (
          <li key={v.id}>
            <Link href={`/play/assistir/${v.id}`} className={s.card}>
              <span className={s.thumb}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={v.thumbnail} alt="" width={480} height={360} loading="lazy" decoding="async" />
                <span className={s.play} aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" fill="currentColor" />
                  </svg>
                </span>
                {v.status === 'live' && <span className={s.live}>Ao vivo</span>}
              </span>
              {v.competition && <span className={s.comp}>{v.competition}</span>}
              <span className={s.vTitle}>{tidyTitle(v.title)}</span>
              <time dateTime={v.publishedAt} className={s.date}>
                {fmtDate(v.publishedAt)}
              </time>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

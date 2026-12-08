import type { Metadata } from 'next'
import Link from 'next/link'
import { editionLabel, publishedEditions } from '@/content/editions'
import { fmtRange } from '@/lib/format'
import s from './archive.module.css'

export const metadata: Metadata = {
  title: 'VF4 na Semana: todas as edições',
  description: 'Arquivo do jornal semanal do VF4 Futebol Clube. Cada edição reúne notícias, vídeos e imprensa de uma semana.',
  alternates: { canonical: '/news/semana' },
}

export default function ArchivePage() {
  const eds = publishedEditions()
  return (
    <>
      <header className={s.head}>
        <p className={s.brand}>VF4 na Semana</p>
        <h1 className={s.title}>Arquivo de edições</h1>
        <p className={s.desc}>
          Toda semana, uma edição fechada com o que aconteceu no clube. As capas podem ser baixadas e compartilhadas no Instagram e no WhatsApp.
        </p>
      </header>
      <ol className={s.grid}>
        {eds.map((e) => (
          <li key={e.slug}>
            <Link href={`/news/semana/${e.slug}`} className={s.card}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/news/semana/${e.slug}/capa`} alt="" width={1080} height={1350} loading="lazy" />
              <span className={s.label}>{editionLabel(e.number)}</span>
              <span className={s.cardTitle}>{e.headline}</span>
              <span className={s.period}>{fmtRange(e.from, e.to)}</span>
            </Link>
          </li>
        ))}
        <li className={s.next} aria-label="Próxima edição">
          <span className={s.label}>{editionLabel((eds[0]?.number ?? 0) + 1)}</span>
          <span className={s.cardTitle}>Em produção</span>
          <span className={s.period}>Publicada depois da revisão da redação.</span>
        </li>
      </ol>
    </>
  )
}

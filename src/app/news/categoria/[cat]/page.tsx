import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CATEGORIES, articlesByCategory } from '@/content/news'
import type { NewsCategory } from '@/content/types'
import { fmtDate } from '@/lib/format'
import s from './cat.module.css'

export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((cat) => ({ cat }))
}

const isCat = (c: string): c is NewsCategory => c in CATEGORIES

export async function generateMetadata({ params }: { params: Promise<{ cat: string }> }): Promise<Metadata> {
  const { cat } = await params
  if (!isCat(cat)) return {}
  return { title: CATEGORIES[cat].label, description: CATEGORIES[cat].description, alternates: { canonical: `/news/categoria/${cat}` } }
}

export default async function CategoryPage({ params }: { params: Promise<{ cat: string }> }) {
  const { cat } = await params
  if (!isCat(cat)) notFound()
  const list = articlesByCategory(cat)
  const c = CATEGORIES[cat]

  return (
    <>
      <header className={s.head}>
        <h1 className={s.title}>{c.label}</h1>
        <p className={s.desc}>{c.description}</p>
      </header>

      {list.length ? (
        <ol className={s.list}>
          {list.map((a, i) => (
            <li key={a.slug} data-first={i === 0 || undefined}>
              <Link href={`/news/${a.slug}`} className={s.item}>
                <figure className={s.img}>
                  <Image src={a.cover.src} alt="" fill sizes={i === 0 ? '(max-width: 800px) 100vw, 50vw' : '240px'} />
                </figure>
                <span className={s.text}>
                  <time dateTime={a.publishedAt}>{fmtDate(a.publishedAt)}</time>
                  <span className={s.itemTitle}>{a.title}</span>
                  <span className={s.dek}>{a.dek}</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      ) : (
        <div className={s.empty}>
          <p className={s.emptyTitle}>Nenhuma matéria nesta editoria ainda.</p>
          <p>Quando o clube publicar {c.label.toLowerCase()}, elas aparecem aqui primeiro.</p>
          <Link href="/news">Voltar para a capa do VF4 News</Link>
        </div>
      )}
    </>
  )
}

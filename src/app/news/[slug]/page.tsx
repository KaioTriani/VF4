import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ViewTransition } from 'react'
import JsonLd from '@/components/JsonLd'
import ShareButtons from '@/components/news/ShareButtons'
import YouTubeLite from '@/components/media/YouTubeLite'
import { ARTICLES, CATEGORIES, getArticle, sortedArticles } from '@/content/news'
import { fmtDate, siteUrl } from '@/lib/format'
import s from './article.module.css'

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) return {}
  return {
    title: a.title,
    description: a.dek,
    alternates: { canonical: `/news/${a.slug}` },
    openGraph: {
      type: 'article',
      title: a.title,
      description: a.dek,
      publishedTime: a.publishedAt,
      section: CATEGORIES[a.category].label,
      images: [{ url: a.cover.src, width: a.cover.width, height: a.cover.height, alt: a.cover.alt }],
    },
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const a = getArticle(slug)
  if (!a) notFound()
  const related = sortedArticles()
    .filter((x) => x.slug !== a.slug)
    .sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category))
    .slice(0, 3)

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: a.title,
    description: a.dek,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt ?? a.publishedAt,
    image: [`${siteUrl()}${a.cover.src}`],
    author: { '@type': 'Organization', name: a.author },
    publisher: { '@type': 'SportsTeam', name: 'VF4 Futebol Clube', logo: { '@type': 'ImageObject', url: `${siteUrl()}/brand/vf4-escudo.svg` } },
    mainEntityOfPage: `${siteUrl()}/news/${a.slug}`,
    articleSection: CATEGORIES[a.category].label,
  }

  return (
    <article className={s.article}>
      <JsonLd data={ld} />
      <header className={s.head}>
        <nav aria-label="Trilha" className={s.crumbs}>
          <Link href="/news">VF4 News</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/news/categoria/${a.category}`}>{CATEGORIES[a.category].label}</Link>
        </nav>
        <h1 className={s.title}>{a.title}</h1>
        <p className={s.dek}>{a.dek}</p>
        <div className={s.byline}>
          <span>
            Por <strong>{a.author}</strong>
          </span>
          <time dateTime={a.publishedAt}>
            {fmtDate(a.publishedAt, { day: '2-digit', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </time>
        </div>
      </header>

      <ViewTransition name={`cover-${a.slug}`} share="morph" default="none">
        <figure className={s.cover}>
          <div className={s.coverImg}>
            <Image src={a.cover.src} alt={a.cover.alt} fill priority sizes="(max-width: 900px) 100vw, 900px" />
          </div>
          <figcaption>
            {a.cover.alt}. Foto: {a.cover.credit}
          </figcaption>
        </figure>
      </ViewTransition>

      <div className={s.body}>
        {a.body.map((b, i) => {
          switch (b.type) {
            case 'p':
              return <p key={i}>{b.text}</p>
            case 'h2':
              return <h2 key={i}>{b.text}</h2>
            case 'image':
              return (
                <figure key={i} className={s.inlineFig}>
                  <Image src={b.photo.src} alt={b.photo.alt} width={b.photo.width} height={b.photo.height} sizes="(max-width: 700px) 100vw, 640px" />
                  {b.caption && <figcaption>{b.caption}</figcaption>}
                </figure>
              )
            case 'video':
              return (
                <figure key={i} className={s.video}>
                  <YouTubeLite id={b.youtubeId} title={b.title} />
                  <figcaption>{b.title}</figcaption>
                </figure>
              )
            case 'facts':
              return (
                <dl key={i} className={s.facts}>
                  {b.items.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              )
          }
        })}

        <aside className={s.sources}>
          <h2>Fontes</h2>
          <ul>
            {a.sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <ShareButtons title={a.title} path={`/news/${a.slug}`} />
      </div>

      <section className={s.related} aria-labelledby="leia-tambem">
        <h2 id="leia-tambem">Leia também</h2>
        <ul>
          {related.map((r) => (
            <li key={r.slug}>
              <Link href={`/news/${r.slug}`}>
                <span className={s.relCat}>{CATEGORIES[r.category].label}</span>
                <span className={s.relTitle}>{r.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

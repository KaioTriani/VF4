import type { Metadata } from 'next'
import Link from 'next/link'
import Crest from '@/components/brand/Crest'
import LiveBadge from '@/components/play/LiveBadge'
import ScrollEffects from '@/components/motion/ScrollEffects'
import { CATEGORIES } from '@/content/news'
import { CLUB } from '@/content/club'
import { fmtLong } from '@/lib/format'
import styles from './news.module.css'

export const metadata: Metadata = {
  title: { absolute: 'VF4 News | O jornal do VF4 Futebol Clube', template: '%s | VF4 News' },
  description: 'Notícias, cobertura dos jogos, bastidores, vídeos da VF4 TV e a edição semanal VF4 na Semana.',
  alternates: { canonical: '/news', types: { 'application/rss+xml': '/news/rss.xml' } },
}

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  const t = fmtLong(new Date().toISOString())
  const today = t.charAt(0).toUpperCase() + t.slice(1)
  return (
    <div className={styles.paper}>
      <div className={styles.util}>
        <div className={styles.utilInner}>
          <Link href="/" className={styles.back}>
            <Crest className={styles.utilCrest} />
            Site oficial do VF4
          </Link>
          <span className={styles.date}>{today}</span>
          <LiveBadge variant="news" />
        </div>
      </div>

      <header className={styles.mast}>
        <Link href="/news" className={styles.logo} aria-label="VF4 News, capa">
          <span className={styles.logoVf4}>VF4</span>
          <span className={styles.logoNews}>News</span>
        </Link>
        <p className={styles.tagline}>O jornal oficial do VF4 Futebol Clube. João Pessoa, Paraíba.</p>
      </header>

      <nav className={styles.cats} aria-label="Editorias">
        <ul>
          <li>
            <Link href="/news">Todas</Link>
          </li>
          {Object.entries(CATEGORIES).map(([key, c]) => (
            <li key={key}>
              <Link href={`/news/categoria/${key}`}>{c.label}</Link>
            </li>
          ))}
          <li className={styles.catSemana}>
            <Link href="/news/semana">VF4 na Semana</Link>
          </li>
        </ul>
      </nav>

      <main id="conteudo" className={styles.main}>
        {children}
      </main>

      <footer className={styles.foot}>
        <div className={styles.footInner}>
          <p>
            <strong>VF4 News</strong> é produzido pela comunicação do VF4 Futebol Clube. Pautas e correções:{' '}
            <a href={`mailto:${CLUB.contact.sponsorshipEmail}`}>{CLUB.contact.sponsorshipEmail}</a>
          </p>
          <ul>
            <li>
              <Link href="/news/semana">Edições anteriores</Link>
            </li>
            <li>
              <Link href="/play">VF4 Play</Link>
            </li>
            <li>
              <a href="/news/rss.xml">RSS</a>
            </li>
            <li>
              <a href={CLUB.social.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </footer>
      <ScrollEffects />
    </div>
  )
}

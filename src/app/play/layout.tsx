import type { Metadata } from 'next'
import Link from 'next/link'
import Crest from '@/components/brand/Crest'
import { CHANNEL } from '@/lib/youtube'
import s from './play.module.css'

export const metadata: Metadata = {
  title: { absolute: 'VF4 Play | Transmissões oficiais do VF4 Futebol Clube', template: '%s | VF4 Play' },
  description: 'Assista aos jogos do VF4 ao vivo e às transmissões anteriores da VF4 TV, direto no site oficial.',
  alternates: { canonical: '/play' },
}

export default function PlayLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={s.app}>
      <header className={s.top}>
        <Link href="/play" className={s.logo} aria-label="VF4 Play, início">
          <Crest className={s.crest} />
          <span>
            VF4 <b>Play</b>
          </span>
        </Link>
        <nav aria-label="VF4 Play" className={s.nav}>
          <Link href="/play#agora">Agora</Link>
          <Link href="/play#transmissoes">Transmissões</Link>
          <Link href="/play#bastidores">Bastidores</Link>
          <Link href="/news">VF4 News</Link>
        </nav>
        <div className={s.topRight}>
          <a href={CHANNEL.subscribeUrl} target="_blank" rel="noopener noreferrer" className={s.sub}>
            Inscrever-se na VF4 TV
          </a>
          <Link href="/" className={s.site}>
            Site do clube
          </Link>
        </div>
      </header>
      <main id="conteudo">{children}</main>
      <footer className={s.foot}>
        <p>
          Os vídeos são exibidos pelo player oficial do YouTube, a partir do canal{' '}
          <a href={CHANNEL.url} target="_blank" rel="noopener noreferrer">
            VF4 TV
          </a>
          . Direitos de transmissão do VF4 Futebol Clube.
        </p>
      </footer>
    </div>
  )
}

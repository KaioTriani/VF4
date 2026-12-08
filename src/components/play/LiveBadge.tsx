'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import styles from './LiveBadge.module.css'

type Status = {
  source: 'api' | 'feed'
  live: { id: string; title: string } | null
  next: { id: string; title: string; scheduledStart: string | null } | null
}

/** Atalho para a VF4 PLAY. Vira selo vermelho AO VIVO quando a API confirma transmissão. */
export default function LiveBadge({ variant = 'nav' }: { variant?: 'nav' | 'news' }) {
  const [s, setS] = useState<Status | null>(null)

  useEffect(() => {
    let alive = true
    const load = () =>
      fetch('/api/youtube/status')
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => alive && j && setS(j))
        .catch(() => {})
    load()
    const id = window.setInterval(load, 90_000)
    return () => {
      alive = false
      window.clearInterval(id)
    }
  }, [])

  if (s?.live) {
    return (
      <Link href={`/play?v=${s.live.id}`} className={styles.badge} data-live data-variant={variant}>
        <span className={styles.dot} aria-hidden="true" />
        Ao vivo <span className={styles.sr}>: {s.live.title}</span>
      </Link>
    )
  }
  return (
    <Link href="/play" className={styles.badge} data-variant={variant}>
      <svg viewBox="0 0 16 16" aria-hidden="true" className={styles.icon}>
        <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
      </svg>
      VF4 Play
    </Link>
  )
}

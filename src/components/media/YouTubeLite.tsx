'use client'

import { useState } from 'react'
import styles from './YouTubeLite.module.css'

type Props = {
  id: string
  title: string
  /** carrega o iframe direto (página de player) */
  eager?: boolean
  live?: boolean
  className?: string
}

/**
 * Player oficial do YouTube incorporado (youtube-nocookie).
 * Até o clique mostramos só a miniatura: economiza ~600 KB por vídeo e não liga cookies.
 */
export default function YouTubeLite({ id, title, eager, live, className }: Props) {
  const [on, setOn] = useState(Boolean(eager))
  const src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=${eager ? 0 : 1}&rel=0&modestbranding=1&playsinline=1`
  return (
    <div className={`${styles.frame} ${className ?? ''}`}>
      {on ? (
        <iframe
          src={src}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
        />
      ) : (
        <button type="button" className={styles.poster} onClick={() => setOn(true)} aria-label={`Reproduzir: ${title}`}>
          {/* miniatura oficial do YouTube; usamos img simples para não passar pelo otimizador */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" decoding="async" />
          <span className={styles.play} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
          </span>
          {live && <span className={styles.live}>Ao vivo</span>}
        </button>
      )}
    </div>
  )
}

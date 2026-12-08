'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import styles from './MobileDock.module.css'

/**
 * Barra de atalhos fixa no rodapé da tela, só no celular (onde o site é mais usado).
 * Fica ao alcance do polegar. Some ao rolar para baixo e volta ao rolar para cima.
 * O item da seção visível fica destacado. O Play acende em vermelho com jogo ao vivo.
 */
const ITEMS = [
  { href: '/#top', id: 'top', label: 'Início', icon: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z' },
  { href: '/#jogos', id: 'jogos', label: 'Jogos', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4 3 2.2-1.1 3.6h-3.8L9 9.2Z' },
  { href: '/play', id: 'play', label: 'Play', icon: 'M8 5v14l11-7z' },
  { href: '/news', id: 'news', label: 'News', icon: 'M4 5h13v14H6a2 2 0 0 1-2-2Zm13 4h3v8a2 2 0 0 1-2 2M7 8h7M7 12h7M7 16h4' },
  { href: '/#faca-parte', id: 'faca-parte', label: 'Faça parte', icon: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z' },
]

function toTop() {
  const lenis = (window as unknown as { __lenis?: { scrollTo(t: number): void } }).__lenis
  if (lenis) lenis.scrollTo(0)
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export default function MobileDock() {
  const [active, setActive] = useState('top')
  const [hidden, setHidden] = useState(false)
  const [live, setLive] = useState(false)

  useEffect(() => {
    const ids = ['jogos', 'faca-parte']
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const id = e.target.id
          if (e.isIntersecting) setActive(id)
          else setActive((cur) => (cur === id ? '' : cur))
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })

    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (y < window.innerHeight * 0.5) setActive('top')
      if (Math.abs(y - lastY) > 8) {
        setHidden(y > lastY && y > 200)
        lastY = y
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    fetch('/api/youtube/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => setLive(Boolean(j?.live)))
      .catch(() => {})

    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <nav className={styles.dock} data-hidden={hidden || undefined} aria-label="Atalhos">
      {ITEMS.map((it) => (
        <Link
          key={it.id}
          href={it.href}
          className={styles.item}
          aria-current={active === it.id ? 'location' : undefined}
          data-live={it.id === 'play' && live ? true : undefined}
          onClick={it.id === 'top' ? (e) => { e.preventDefault(); toTop() } : undefined}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={it.icon} />
          </svg>
          <span>{it.id === 'play' && live ? 'Ao vivo' : it.label}</span>
        </Link>
      ))}
    </nav>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Marquee.module.css'

/**
 * Faixa de texto infinita. Anda sozinha e acelera com a velocidade da rolagem,
 * invertendo o sentido quando a pessoa rola para cima. Parada em movimento reduzido.
 */
export default function Marquee({ words, tone = 'gold', reverse = false }: { words: string[]; tone?: 'gold' | 'dark'; reverse?: boolean }) {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = track.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const dir = reverse ? 1 : -1
    let x = 0
    let boost = 0
    let sign = 1
    const half = () => el.scrollWidth / 2
    const tick = (_t: number, dt: number) => {
      const speed = 0.06 + boost
      x += dir * sign * speed * dt
      const h = half()
      if (x <= -h) x += h
      if (x > 0) x -= h
      el.style.transform = `translate3d(${x}px,0,0)`
      boost *= 0.92
    }
    gsap.ticker.add(tick)
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        sign = self.direction
        boost = Math.min(Math.abs(self.getVelocity()) / 2500, 1.2)
      },
    })
    return () => {
      gsap.ticker.remove(tick)
      st.kill()
    }
  }, [reverse])

  const row = words.map((w, i) => (
    <span key={i} className={styles.item}>
      {w}
      <svg viewBox="0 0 20 24" aria-hidden="true" className={styles.mark}>
        <path d="M2 2h16v12l-8 8-8-8z" fill="currentColor" />
      </svg>
    </span>
  ))

  return (
    <div className={styles.band} data-tone={tone} aria-hidden="true">
      <div ref={track} className={styles.track}>
        <div className={styles.group}>{row}</div>
        <div className={styles.group}>{row}</div>
      </div>
    </div>
  )
}

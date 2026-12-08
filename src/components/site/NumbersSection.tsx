'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SOURCES } from '@/content/club'
import styles from './NumbersSection.module.css'

/** Números com fonte. Atualize os do Instagram quando mudarem. */
const STATS = [
  { value: 2018, from: 1990, suffix: '', label: 'Ano de fundação, em João Pessoa', source: SOURCES.instagram },
  { value: 60, from: 0, suffix: '+', label: 'Atletas enviados ao Brasileirão até 2022', source: SOURCES.espn2022 },
  { value: 2, from: 0, suffix: '', label: 'Títulos paraibanos sub-15, em 2022 e 2023', source: SOURCES.wikipedia },
  { value: 49, from: 0, suffix: ' mil', label: 'Seguidores no Instagram, dezembro de 2026', source: SOURCES.instagram },
]

export default function NumbersSection() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>('[data-count]').forEach((n, i) => {
        const to = Number(n.dataset.count)
        const obj = { v: Number(n.dataset.from) }
        n.textContent = String(obj.v)
        gsap.to(obj, {
          v: to,
          duration: 1.8,
          delay: i * 0.12,
          ease: 'expo.out',
          onUpdate: () => (n.textContent = String(Math.round(obj.v))),
          scrollTrigger: { trigger: el, start: 'top 75%', once: true },
        })
      })
      gsap.from(el.querySelectorAll('[data-item]'), {
        y: 60,
        autoAlpha: 0,
        duration: 1.1,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })
      gsap.from(el.querySelectorAll('[data-bar]'), {
        scaleX: 0,
        transformOrigin: 'left',
        duration: 1.4,
        ease: 'expo.inOut',
        stagger: 0.12,
        scrollTrigger: { trigger: el, start: 'top 80%', once: true },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} id="numeros" className={styles.numbers} aria-labelledby="numeros-title">
      <div className="wrap">
        <h2 id="numeros-title" className={`${styles.title} t-display`} data-reveal="lines">
          <span className="line-mask">
            <span>O VF4</span>
          </span>
          <span className="line-mask">
            <span className={styles.gold}>em números</span>
          </span>
        </h2>
        <ul className={styles.grid}>
          {STATS.map((s) => (
            <li key={s.label} className={styles.item} data-item>
              <span className={styles.bar} data-bar aria-hidden="true" />
              <span className={`${styles.value} t-num`}>
                <span data-count={s.value} data-from={s.from}>
                  {s.value}
                </span>
                {s.suffix && <span className={styles.suffix}>{s.suffix}</span>}
              </span>
              <span className={styles.label}>{s.label}</span>
              <a href={s.source.url} target="_blank" rel="noopener noreferrer" className={styles.src}>
                Fonte: {s.source.label.split(/[:,]/)[0]}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

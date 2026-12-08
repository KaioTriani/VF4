'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { CREST } from '@/components/brand/crestPaths'
import Crest from '@/components/brand/Crest'
import styles from './Intro.module.css'
import { INTRO_KEY } from './introGate'

/**
 * Abertura do site (só na home, uma vez por sessão).
 * Listras da camisa descem, o contorno do escudo se desenha, o escudo ganha cor,
 * o nome sobe e uma cortina revela a página. Toque ou tecla pula.
 * O script em INTRO_GATE (no layout) decide antes da primeira pintura se ela roda.
 */

export default function Intro() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const html = document.documentElement
    const el = root.current
    if (!el || !html.classList.contains('intro-on')) return
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis
    lenis?.stop()
    window.scrollTo(0, 0)

    const q = gsap.utils.selector(el)
    let finished = false
    const finish = () => {
      if (finished) return
      finished = true
      try {
        sessionStorage.setItem(INTRO_KEY, '1')
      } catch {}
      html.classList.remove('intro-on')
      html.classList.add('intro-done')
      lenis?.start()
      window.dispatchEvent(new Event('vf4:intro-done'))
    }

    const outline = el.querySelector<SVGPathElement>('[data-outline]') ?? undefined
    const len = outline?.getTotalLength() ?? 1000

    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
    tl.from(q('[data-stripe]'), { scaleY: 0, transformOrigin: 'top', duration: 0.9, stagger: { each: 0.035, from: 'center' } })
      .fromTo(outline ?? {}, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, 0.15)
      .from(q('[data-fill]'), { autoAlpha: 0, scale: 0.96, duration: 0.5 }, 0.95)
      .to(outline ?? {}, { autoAlpha: 0, duration: 0.3 }, 1.1)
      .from(q('[data-word] > span'), { yPercent: 110, duration: 0.8, stagger: 0.06 }, 1)
      .from(q('[data-tag]'), { autoAlpha: 0, y: 10, duration: 0.6 }, 1.25)
      .addLabel('exit', 1.9)
      .to(q('[data-center]'), { scale: 0.9, autoAlpha: 0, duration: 0.6, ease: 'power3.in' }, 'exit')
      .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }, 'exit+=0.15')
      .to(q('[data-edge]'), { y: () => -window.innerHeight, duration: 0.9, ease: 'expo.inOut' }, 'exit+=0.15')
      .call(() => window.dispatchEvent(new Event('vf4:intro-reveal')), [], 'exit+=0.45')
      .call(finish)

    const skip = () => tl.progress() < 0.75 && tl.seek('exit')
    el.addEventListener('pointerdown', skip)
    window.addEventListener('keydown', skip)
    return () => {
      el.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
      tl.kill()
      finish()
    }
  }, [])

  return (
    <div ref={root} className={styles.intro} aria-hidden="true">
      <div className={styles.stripes}>
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} data-stripe />
        ))}
      </div>
      <div className={styles.center} data-center>
        <div className={styles.crestBox}>
          <svg viewBox="0 0 200 240" className={styles.outline}>
            <path data-outline d={CREST.outer} fill="none" stroke="#fff" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
          <div data-fill className={styles.fill}>
            <Crest title="" />
          </div>
        </div>
        <p className={styles.name}>
          <span className={styles.mask} data-word>
            <span>VF4</span>
          </span>{' '}
          <span className={styles.mask} data-word>
            <span className={styles.gold}>Futebol Clube</span>
          </span>
        </p>
        <p className={styles.tag} data-tag>
          Formando talentos. Construindo campeões.
        </p>
      </div>
      <span className={styles.edge} data-edge />
      <span className={styles.skip}>Toque para pular</span>
    </div>
  )
}

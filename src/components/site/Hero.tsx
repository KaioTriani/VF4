'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Crest3D from '@/components/brand/Crest3D'
import { PHOTOS } from '@/content/gallery'
import { HERO_VIDEO } from '@/content/media'
import styles from './Hero.module.css'

type Props = { lastResult: string | null }

export default function Hero({ lastResult }: Props) {
  const root = useRef<HTMLElement>(null)
  const progress = useRef({ current: 0 }).current

  useEffect(() => {
    const el = root.current
    if (!el) return
    gsap.registerPlugin(ScrollTrigger)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = gsap.utils.selector(el)

    const ctx = gsap.context(() => {
      if (!reduce) {
        // Se a abertura estiver rodando, a entrada do hero espera a cortina subir.
        const waiting = document.documentElement.classList.contains('intro-on')
        const intro = gsap
          .timeline({ defaults: { ease: 'expo.out' }, paused: waiting })
          .from(q('[data-stripe]'), { scaleY: 0, transformOrigin: 'top', duration: 1.4, stagger: { each: 0.05, from: 'random' } })
          .from(q('[data-photo]'), { autoAlpha: 0, scale: 1.12, duration: 2.2 }, 0)
          .from(q('[data-line] > span'), { yPercent: 108, duration: 1.2, stagger: 0.09 }, 0.25)
          .from(q('[data-crest]'), { autoAlpha: 0, scale: 0.82, y: 40, duration: 1.6 }, 0.35)
          .from(q('[data-fade]'), { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.08 }, 0.85)
        if (waiting) {
          const go = () => intro.play()
          window.addEventListener('vf4:intro-reveal', go, { once: true })
          window.addEventListener('vf4:intro-done', go, { once: true })
        }
      }

      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (st) => {
          progress.current = st.progress
        },
      })

      if (!reduce) {
        gsap.to(q('[data-photo]'), { yPercent: 18, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
        gsap.to(q('[data-copy]'), { yPercent: -22, autoAlpha: 0.15, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
        gsap.to(q('[data-stripes]'), { yPercent: 30, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
      }
    }, el)
    return () => ctx.revert()
  }, [progress])

  return (
    <section ref={root} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.media} data-photo>
        {HERO_VIDEO ? (
          <video className={styles.video} autoPlay muted loop playsInline preload="metadata" poster={HERO_VIDEO.poster} aria-hidden="true">
            <source src={HERO_VIDEO.src} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={PHOTOS.aquecimento.src}
            alt=""
            fill
            priority
            sizes="(max-width: 900px) 100vw, 60vw"
            className={styles.photo}
          />
        )}
        <div className={`${styles.grain} grain`} aria-hidden="true" />
      </div>

      <div className={styles.stripes} data-stripes aria-hidden="true">
        {Array.from({ length: 11 }).map((_, i) => (
          <span key={i} data-stripe style={{ ['--i' as string]: i }} />
        ))}
      </div>

      <div className={styles.crest} data-crest>
        <Crest3D scrollProgress={progress} />
      </div>

      <div className={`${styles.copy} wrap`} data-copy>
        <h1 id="hero-title" className={styles.title}>
          <span className="line-mask" data-line>
            <span>Formando</span>
          </span>
          <span className="line-mask" data-line>
            <span>talentos.</span>
          </span>
          <span className="line-mask" data-line>
            <span className={styles.titleAlt}>Construindo</span>
          </span>
          <span className="line-mask" data-line>
            <span className={styles.titleAlt}>campeões.</span>
          </span>
        </h1>

        <div className={styles.foot}>
          <p className={styles.sub} data-fade>
            Clube formador de João Pessoa desde 2018. Bicampeão paraibano sub-15 e casa da Pantera.
          </p>
          <div className={styles.ctas} data-fade>
            <Link href="/#clube" className="btn">
              Conheça o VF4
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </Link>
            <Link href="/play" className="btn btn--ghost">
              Assistir na VF4 Play
            </Link>
          </div>
        </div>
      </div>

      <dl className={styles.ticker} data-fade>
        <div>
          <dt>Títulos</dt>
          <dd>Paraibano Sub-15 2022 e 2023</dd>
        </div>
        {lastResult && (
          <div>
            <dt>Último jogo</dt>
            <dd className="t-num">{lastResult}</dd>
          </div>
        )}
        <div className={styles.scrollCue}>
          <dt className="sr-only">Navegação</dt>
          <dd>
            <a href="#clube" className={styles.cue}>
              Role para descer
              <span aria-hidden="true" />
            </a>
          </dd>
        </div>
      </dl>

      {!HERO_VIDEO && <p className={styles.credit}>Foto: {PHOTOS.aquecimento.credit}</p>}
    </section>
  )
}

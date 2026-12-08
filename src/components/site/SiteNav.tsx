'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import Crest from '@/components/brand/Crest'
import LiveBadge from '@/components/play/LiveBadge'
import { CLUB } from '@/content/club'
import { NAV } from '@/content/nav'
import styles from './SiteNav.module.css'


export default function SiteNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const panel = useRef<HTMLDivElement>(null)
  const btn = useRef<HTMLButtonElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = panel.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = gsap.utils.selector(el)
    tl.current = gsap
      .timeline({ paused: true, defaults: { ease: 'expo.out' } })
      .set(el, { visibility: 'visible' })
      .fromTo(q('[data-stripe]'), { scaleY: 0 }, { scaleY: 1, duration: reduce ? 0 : 0.7, stagger: { each: 0.035, from: 'start' }, transformOrigin: 'top' })
      .fromTo(el, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: reduce ? 0 : 0.8 }, 0.05)
      .fromTo(q('[data-item]'), { yPercent: 110 }, { yPercent: 0, duration: reduce ? 0 : 0.9, stagger: 0.045 }, 0.25)
      .fromTo(q('[data-meta]'), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: reduce ? 0 : 0.6, stagger: 0.06 }, 0.5)
    return () => {
      tl.current?.kill()
    }
  }, [])

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis
    if (open) {
      tl.current?.timeScale(1).play()
      lenis?.stop()
      document.body.style.overflow = 'hidden'
      const first = panel.current?.querySelector('a') as HTMLElement | null
      first?.focus({ preventScroll: true })
    } else {
      tl.current?.timeScale(1.8).reverse()
      lenis?.start()
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btn.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={styles.bar} data-scrolled={scrolled || undefined} data-open={open || undefined}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="VF4 Futebol Clube, página inicial">
          <Crest className={styles.crest} />
          <span className={styles.brandName}>
            VF4 <span>Futebol Clube</span>
          </span>
        </Link>

        <nav className={styles.quick} aria-label="Atalhos">
          <Link href="/news" className={styles.quickLink}>
            VF4 News
          </Link>
          <LiveBadge variant="nav" />
        </nav>

        <button
          ref={btn}
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((v) => !v)}
        >
          <span className={styles.toggleLabel}>{open ? 'Fechar' : 'Menu'}</span>
          <span className={styles.burger} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>

      <div id="menu-principal" ref={panel} className={styles.panel} role="dialog" aria-modal="true" aria-label="Menu principal" inert={!open}>
        <div className={styles.stripes} aria-hidden="true">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} data-stripe />
          ))}
        </div>
        <nav className={styles.menuNav} aria-label="Principal">
          <ol className={styles.list}>
            {NAV.map((item) => (
              <li key={item.href} className={styles.item}>
                <span className={styles.mask}>
                  <Link href={item.href} data-item className={styles.link} onClick={() => setOpen(false)}>
                    {item.label}
                  </Link>
                </span>
              </li>
            ))}
          </ol>
        </nav>
        <aside className={styles.meta}>
          <p data-meta className={styles.motto}>
            {CLUB.motto}
          </p>
          <ul data-meta className={styles.social}>
            <li>
              <a href={CLUB.social.instagram} target="_blank" rel="noopener noreferrer" className="link-line">
                Instagram
              </a>
            </li>
            <li>
              <a href={CLUB.social.youtube} target="_blank" rel="noopener noreferrer" className="link-line">
                VF4 TV no YouTube
              </a>
            </li>
            <li>
              <a href={CLUB.social.academyInstagram} target="_blank" rel="noopener noreferrer" className="link-line">
                VF4 Academy
              </a>
            </li>
          </ul>
          <p data-meta className={styles.contact}>
            Patrocínio:{' '}
            <a href={`mailto:${CLUB.contact.sponsorshipEmail}`} className="link-line">
              {CLUB.contact.sponsorshipEmail}
            </a>
          </p>
        </aside>
      </div>
    </header>
  )
}

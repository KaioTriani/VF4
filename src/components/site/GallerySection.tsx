'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import type { GalleryItem } from '@/content/gallery'
import YouTubeLite from '@/components/media/YouTubeLite'
import styles from './GallerySection.module.css'

export default function GallerySection({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const opener = useRef<HTMLElement | null>(null)

  const open = (i: number, el: HTMLElement) => {
    opener.current = el
    setIndex(i)
  }
  const close = useCallback(() => setIndex(null), [])
  const go = useCallback((d: number) => setIndex((i) => (i == null ? i : (i + d + items.length) % items.length)), [items.length])

  useEffect(() => {
    const dlg = dialog.current
    if (!dlg) return
    if (index != null && !dlg.open) {
      dlg.showModal()
      ;(window as unknown as { __lenis?: { stop: () => void } }).__lenis?.stop()
    }
    if (index == null && dlg.open) {
      dlg.close()
      ;(window as unknown as { __lenis?: { start: () => void } }).__lenis?.start()
      opener.current?.focus()
    }
  }, [index])

  useEffect(() => {
    if (index == null || !stage.current) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(stage.current, { clipPath: 'inset(8% 8% 8% 8%)', autoAlpha: 0.2, scale: 1.04 }, { clipPath: 'inset(0% 0% 0% 0%)', autoAlpha: 1, scale: 1, duration: 0.7, ease: 'expo.out' })
  }, [index])

  useEffect(() => {
    if (index == null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, go])

  const current = index != null ? items[index] : null

  return (
    <section id="galeria" className={`${styles.gallery} section`} aria-labelledby="galeria-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="galeria-title" className="t-display" data-reveal="lines">
            <span className="line-mask">
              <span>Galeria</span>
            </span>
          </h2>
          <p className="t-body">
            Registros oficiais da reta final de 2026. Fotos de Arthur Diniz e João Gabriel para o VF4 Futebol Clube.
          </p>
        </div>

        <ul className={styles.grid}>
          {items.map((it, i) => (
            <li key={i} className={styles.cell} data-shape={i % 6}>
              <button
                type="button"
                className={styles.tile}
                onClick={(e) => open(i, e.currentTarget)}
                aria-label={it.kind === 'photo' ? `Ampliar foto: ${it.photo.alt}` : `Assistir vídeo: ${it.title}`}
                data-reveal="photo"
              >
                {it.kind === 'photo' ? (
                  <Image src={it.photo.src} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" className={styles.img} />
                ) : (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`https://i.ytimg.com/vi/${it.youtubeId}/hqdefault.jpg`} alt="" width={480} height={360} className={styles.img} loading="lazy" />
                    <span className={styles.videoTag}>Vídeo</span>
                  </>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog ref={dialog} className={styles.dialog} onClose={close} aria-label="Galeria ampliada">
        {current && (
          <div className={styles.lb}>
            <div className={styles.bar}>
              <span className="t-num">
                {String((index ?? 0) + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button type="button" onClick={close} className={styles.close} autoFocus>
                Fechar
              </button>
            </div>
            <div ref={stage} className={styles.stage}>
              {current.kind === 'photo' ? (
                <Image src={current.photo.src} alt={current.photo.alt} width={current.photo.width} height={current.photo.height} className={styles.full} sizes="90vw" />
              ) : (
                <YouTubeLite id={current.youtubeId} title={current.title} eager className={styles.player} />
              )}
            </div>
            <div className={styles.caption}>
              {current.kind === 'photo' ? (
                <>
                  <p>{current.photo.alt}</p>
                  <p className={styles.credit}>
                    Foto: {current.photo.credit}.{' '}
                    <a href={current.postUrl} target="_blank" rel="noopener noreferrer">
                      Ver publicação original
                    </a>
                  </p>
                </>
              ) : (
                <p>{current.title}</p>
              )}
            </div>
            <button type="button" className={styles.prev} onClick={() => go(-1)} aria-label="Anterior">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </button>
            <button type="button" className={styles.next} onClick={() => go(1)} aria-label="Próxima">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2" fill="none" />
              </svg>
            </button>
          </div>
        )}
      </dialog>
    </section>
  )
}

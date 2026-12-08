import Image from 'next/image'
import { CLUB, HONOURS, SOURCES, STORY } from '@/content/club'
import { PHOTOS } from '@/content/gallery'
import styles from './ClubSection.module.css'

export default function ClubSection() {
  return (
    <section id="clube" className={`${styles.club} section`} aria-labelledby="clube-title">
      <div className={styles.year} aria-hidden="true" data-parallax="0.25">
        {CLUB.since}
      </div>

      <div className={`${styles.grid} wrap`}>
        <header className={styles.head}>
          <h2 id="clube-title" className="t-display" data-reveal="lines">
            <span className="line-mask">
              <span>Base forte,</span>
            </span>
            <span className="line-mask">
              <span>feita em casa.</span>
            </span>
          </h2>
          <p className={`${styles.lead} t-lead`} data-reveal="rise">
            {STORY.lead}
          </p>
        </header>

        <figure className={`${styles.photoA} photo-bw`} data-reveal="photo">
          <Image src={PHOTOS.cobranca.src} alt={PHOTOS.cobranca.alt} fill sizes="(max-width: 900px) 100vw, 55vw" />
          <figcaption>Semifinal no CT, 05/12/2026. Foto: {PHOTOS.cobranca.credit}</figcaption>
        </figure>

        <figure className={`${styles.photoB} photo-bw`} data-reveal="photo" data-from="left">
          <Image src={PHOTOS.presidenteVargas.src} alt={PHOTOS.presidenteVargas.alt} fill sizes="(max-width: 900px) 60vw, 26vw" />
          <figcaption>Estádio Presidente Vargas, 03/12/2026. Foto: {PHOTOS.presidenteVargas.credit}</figcaption>
        </figure>

        <div className={styles.text} data-reveal="rise">
          <p className="t-body">{STORY.founder}</p>
          <p className="t-body">{STORY.base}</p>
          <p className="t-body">{STORY.ct}</p>
          <p className={styles.sources}>
            Fontes:{' '}
            <a href={SOURCES.espn2022.url} target="_blank" rel="noopener noreferrer" className="link-line">
              ESPN
            </a>
            ,{' '}
            <a href={SOURCES.wikipedia.url} target="_blank" rel="noopener noreferrer" className="link-line">
              Wikipédia
            </a>{' '}
            e{' '}
            <a href={SOURCES.arena2024.url} target="_blank" rel="noopener noreferrer" className="link-line">
              Arena Correio
            </a>
            .
          </p>
        </div>
      </div>

      <div className={`${styles.honours} wrap`}>
        <h3 className={styles.honoursTitle}>Linha do tempo no Paraibano Sub-15</h3>
        <ol className={styles.timeline} data-reveal="stagger">
          <li className={styles.track} aria-hidden="true" data-draw />
          {HONOURS.map((h) => (
            <li key={`${h.year}-${h.title}`} className={styles.honour} data-kind={h.kind}>
              <span className={`${styles.hYear} t-num`}>{h.year}</span>
              <span className={styles.hTitle}>{h.title}</span>
              {'detail' in h && h.detail && <span className={styles.hDetail}>{h.detail}</span>}
              <a href={h.source.url} target="_blank" rel="noopener noreferrer" className={styles.hSource}>
                Fonte: {h.source.label.split(':')[0]}
              </a>
            </li>
          ))}
        </ol>
      </div>

    </section>
  )
}

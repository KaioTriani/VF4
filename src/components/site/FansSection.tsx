import Image from 'next/image'
import { CLUB } from '@/content/club'
import { PHOTOS } from '@/content/gallery'
import styles from './FansSection.module.css'

/** Torcida e comunidade. Frases tiradas das convocações oficiais do clube. */
export default function FansSection() {
  return (
    <section id="torcida" className={styles.fans} aria-labelledby="torcida-title">
      <div className={styles.photo} aria-hidden="true">
        <div className={styles.photoInner} data-parallax="0.3">
          <Image src={PHOTOS.camisa.src} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
        </div>
      </div>

      <div className={`${styles.copy} wrap`}>
        <h2 id="torcida-title" className={styles.title} data-reveal="lines">
          <span className="line-mask">
            <span>Torcedor</span>
          </span>
          <span className="line-mask">
            <span>do VF4 veste</span>
          </span>
          <span className="line-mask">
            <span className={styles.gold}>a camisa</span>
          </span>
          <span className="line-mask">
            <span>do VF4.</span>
          </span>
        </h2>

        <div className={styles.body} data-reveal="rise">
          <p className="t-lead">
            Em dia de decisão, o clube chama a torcida para vestir preto e branco, ir ao CT e ser o 12º jogador. Juntos, somos mais fortes.
          </p>
          <ul className={styles.calls}>
            <li>Vista preto e branco.</li>
            <li>Chegue cedo ao CT.</li>
            <li>Acompanhe a transmissão na VF4 TV quando não puder ir.</li>
          </ul>
          <div className={styles.ctas}>
            <a href={CLUB.social.instagram} target="_blank" rel="noopener noreferrer" className="btn">
              Seguir no Instagram
            </a>
            <a href={CLUB.contact.ctMapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              Como chegar ao CT
            </a>
          </div>
          <p className={styles.small}>Foto: {PHOTOS.camisa.credit}</p>
        </div>
      </div>
    </section>
  )
}

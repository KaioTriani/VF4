import Image from 'next/image'
import { CLUB } from '@/content/club'
import type { Sponsor } from '@/content/types'
import styles from './PartnersSection.module.css'

const TIERS: { key: Sponsor['tier']; label: string }[] = [
  { key: 'master', label: 'Patrocínio master' },
  { key: 'oficial', label: 'Parceiros oficiais' },
  { key: 'apoio', label: 'Apoio' },
]

function Mark({ s }: { s: Sponsor }) {
  const inner = s.logo ? (
    <Image src={s.logo} alt={s.name} width={220} height={80} className={styles.logo} />
  ) : (
    <span className={styles.word}>{s.name}</span>
  )
  return s.url ? (
    <a href={s.url} target="_blank" rel="noopener noreferrer sponsored" className={styles.mark}>
      {inner}
    </a>
  ) : (
    <span className={styles.mark}>{inner}</span>
  )
}

export default function PartnersSection({ sponsors }: { sponsors: Sponsor[] }) {
  return (
    <section id="parceiros" className={`${styles.partners} section`} aria-labelledby="parceiros-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="parceiros-title" className="t-head">
            Quem joga junto
          </h2>
          <p className="t-body">Marcas presentes nas artes oficiais do VF4 em 2026.</p>
        </div>

        {TIERS.map((t) => {
          const list = sponsors.filter((s) => s.tier === t.key)
          if (!list.length) return null
          return (
            <div key={t.key} className={styles.tier} data-tier={t.key}>
              <h3 className={styles.tierLabel}>{t.label}</h3>
              <ul className={styles.row} data-reveal="stagger">
                {list.map((s) => (
                  <li key={s.name}>
                    <Mark s={s} />
                  </li>
                ))}
              </ul>
            </div>
          )
        })}

        <div className={styles.cta}>
          <p className="t-head">Sua marca na camisa de quem forma campeões.</p>
          <a className="btn" href={`mailto:${CLUB.contact.sponsorshipEmail}?subject=Patroc%C3%ADnio%20VF4`}>
            Quero patrocinar o VF4
          </a>
        </div>
      </div>
    </section>
  )
}

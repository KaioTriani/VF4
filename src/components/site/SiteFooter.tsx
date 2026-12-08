import Link from 'next/link'
import Crest from '@/components/brand/Crest'
import { CLUB } from '@/content/club'
import { SPONSORS } from '@/content/sponsors'
import { NAV } from '@/content/nav'
import styles from './SiteFooter.module.css'

export default function SiteFooter() {
  return (
    <footer id="contato" className={styles.footer}>
      <div className={styles.stripes} aria-hidden="true" />
      <div className={`${styles.top} wrap`}>
        <div className={styles.brand}>
          <Crest className={styles.crest} />
          <p className={styles.motto}>{CLUB.motto}</p>
        </div>

        <nav aria-label="Rodapé" className={styles.col}>
          <h2 className={styles.h}>Site</h2>
          <ul>
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="link-line">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.h}>Contato</h2>
          <ul>
            <li>
              <span className={styles.lbl}>Patrocínio e imprensa</span>
              <a href={`mailto:${CLUB.contact.sponsorshipEmail}`} className="link-line">
                {CLUB.contact.sponsorshipEmail}
              </a>
            </li>
            <li>
              <span className={styles.lbl}>VF4 Academy (escolinha)</span>
              <a href={`https://wa.me/${CLUB.contact.academyWhatsapp}`} target="_blank" rel="noopener noreferrer" className="link-line">
                WhatsApp {CLUB.contact.academyWhatsappLabel}
              </a>
            </li>
            <li>
              <span className={styles.lbl}>Centro de Treinamento</span>
              <a href={CLUB.contact.ctMapsUrl} target="_blank" rel="noopener noreferrer" className="link-line">
                Ver no mapa, João Pessoa (PB)
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h2 className={styles.h}>Redes oficiais</h2>
          <ul>
            <li>
              <a href={CLUB.social.instagram} target="_blank" rel="noopener noreferrer" className="link-line">
                Instagram @vf4futebolclube
              </a>
            </li>
            <li>
              <a href={CLUB.social.youtube} target="_blank" rel="noopener noreferrer" className="link-line">
                YouTube VF4 TV
              </a>
            </li>
            <li>
              <a href={CLUB.social.academyInstagram} target="_blank" rel="noopener noreferrer" className="link-line">
                Instagram @vf4academy
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`${styles.sponsors} wrap`}>
        <span className={styles.h}>Parceiros</span>
        <ul>
          {SPONSORS.map((s) => (
            <li key={s.name}>{s.name}</li>
          ))}
        </ul>
      </div>

      <p className={styles.giant} aria-hidden="true">
        VF4
      </p>

      <div className={`${styles.legal} wrap`}>
        <p>© {new Date().getFullYear()} VF4 Futebol Clube. Todos os direitos reservados.</p>
        <p>Fotos: Arthur Diniz e João Gabriel / VF4 Futebol Clube.</p>
      </div>
    </footer>
  )
}

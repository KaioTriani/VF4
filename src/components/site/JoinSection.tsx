import { CLUB, STORY } from '@/content/club'
import styles from './JoinSection.module.css'

/** Caminhos reais para se aproximar do clube, todos com contato oficial. */
const PATHS = [
  {
    n: '01',
    title: 'Escolinha VF4 Academy',
    text: STORY.academy,
    cta: 'Falar no WhatsApp',
    href: `https://wa.me/${CLUB.contact.academyWhatsapp}`,
    extra: { label: 'Instagram da Academy', href: CLUB.social.academyInstagram },
  },
  {
    n: '02',
    title: 'Torcer no CT',
    text: 'Os jogos em casa são no Centro de Treinamento do clube, em João Pessoa. Vista preto e branco e chegue cedo.',
    cta: 'Como chegar ao CT',
    href: CLUB.contact.ctMapsUrl,
  },
  {
    n: '03',
    title: 'Assistir na VF4 TV',
    text: 'Os jogos do VF4 são transmitidos no canal oficial do clube no YouTube. Ative as notificações para saber quando começa.',
    cta: 'Inscrever-se no canal',
    href: `${CLUB.social.youtube}?sub_confirmation=1`,
  },
  {
    n: '04',
    title: 'Patrocinar o clube',
    text: 'Sua marca ao lado da formação de atletas na Paraíba. Fale com o marketing do VF4.',
    cta: CLUB.contact.sponsorshipEmail,
    href: `mailto:${CLUB.contact.sponsorshipEmail}?subject=Patroc%C3%ADnio%20VF4`,
  },
]

export default function JoinSection() {
  return (
    <section id="faca-parte" className={styles.join} aria-labelledby="faca-parte-title">
      <div className="wrap">
        <h2 id="faca-parte-title" className="t-display" data-reveal="lines">
          <span className="line-mask">
            <span>Faça parte</span>
          </span>
          <span className="line-mask">
            <span className={styles.gold}>da Pantera.</span>
          </span>
        </h2>

        <ol className={styles.list} data-reveal="stagger">
          {PATHS.map((p) => (
            <li key={p.n} className={styles.row}>
              <span className={`${styles.n} t-num`} aria-hidden="true">
                {p.n}
              </span>
              <div className={styles.body}>
                <h3 className={styles.rowTitle}>{p.title}</h3>
                <p className={styles.text}>{p.text}</p>
                {p.extra && (
                  <a href={p.extra.href} target="_blank" rel="noopener noreferrer" className={styles.extra}>
                    {p.extra.label}
                  </a>
                )}
              </div>
              <a
                href={p.href}
                className={styles.cta}
                {...(p.href.startsWith('mailto:') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <span>{p.cta}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h13M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
                </svg>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

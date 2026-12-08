'use client'

import Link from 'next/link'
import { useId, useState } from 'react'
import Crest from '@/components/brand/Crest'
import type { Match, Team } from '@/content/types'
import { fmtDate } from '@/lib/format'
import styles from './MatchesSection.module.css'

function TeamMark({ team }: { team: Team }) {
  if (team.short === 'VF4') return <Crest className={styles.crest} />
  return (
    <span className={styles.mono} title="Escudo do adversário a cadastrar">
      {team.short}
    </span>
  )
}

function Row({ m }: { m: Match }) {
  const day = fmtDate(m.date, { day: '2-digit' })
  const mon = fmtDate(m.date, { month: 'short' })
  const vf4Home = m.home.short === 'VF4'
  const outcome =
    m.score == null
      ? null
      : m.score.home === m.score.away
        ? 'E'
        : (m.score.home > m.score.away) === vf4Home
          ? 'V'
          : 'D'
  return (
    <li className={styles.row}>
      <time className={styles.date} dateTime={m.date}>
        <span className="t-num">{day}</span>
        <span>{mon}</span>
        <span className={styles.year}>{fmtDate(m.date, { year: 'numeric' })}</span>
      </time>
      <div className={styles.comp}>
        <span className={styles.compName}>
          {m.competition} {m.category}
        </span>
        {m.stage && <span>{m.stage}</span>}
        <span className={styles.venue}>
          {m.venue}, {m.city}
          {m.hasTime && `, ${fmtDate(m.date, { hour: '2-digit', minute: '2-digit' })}`}
        </span>
      </div>
      <div className={styles.board}>
        <span className={styles.team} data-side="home">
          <span className={styles.teamName}>{m.home.name}</span>
          <TeamMark team={m.home} />
        </span>
        <span className={`${styles.score} t-num`} data-pending={m.score == null || undefined}>
          {m.score ? (
            <>
              {m.score.home}
              <i aria-hidden="true">:</i>
              {m.score.away}
            </>
          ) : (
            <small>placar a confirmar</small>
          )}
        </span>
        <span className={styles.team} data-side="away">
          <TeamMark team={m.away} />
          <span className={styles.teamName}>{m.away.name}</span>
        </span>
      </div>
      <div className={styles.actions}>
        {outcome && (
          <span className={styles.outcome} data-o={outcome} aria-label={{ V: 'Vitória', E: 'Empate', D: 'Derrota' }[outcome]}>
            {outcome}
          </span>
        )}
        {m.youtubeId && (
          <Link href={`/play/assistir/${m.youtubeId}`} className={styles.watch}>
            Assistir jogo
          </Link>
        )}
        <a href={m.sources[0].url} target="_blank" rel="noopener noreferrer" className={styles.src}>
          Fonte
        </a>
      </div>
      {m.note && <p className={styles.noteRow}>{m.note}</p>}
    </li>
  )
}

export default function MatchesSection({ upcoming, past }: { upcoming: Match[]; past: Match[] }) {
  const [tab, setTab] = useState<'proximos' | 'resultados'>(upcoming.length ? 'proximos' : 'resultados')
  const id = useId()
  const tabs = [
    { key: 'proximos' as const, label: 'Próximos jogos', count: upcoming.length },
    { key: 'resultados' as const, label: 'Resultados', count: past.length },
  ]
  return (
    <section id="jogos" className={`${styles.matches} section`} aria-labelledby="jogos-title">
      <div className="wrap">
        <div className={styles.head}>
          <h2 id="jogos-title" className="t-display" data-reveal="lines">
            <span className="line-mask">
              <span>Jogos</span>
            </span>
          </h2>
          <div role="tablist" aria-label="Jogos" className={styles.tabs}>
            {tabs.map((t) => (
              <button
                key={t.key}
                role="tab"
                id={`${id}-${t.key}`}
                aria-selected={tab === t.key}
                aria-controls={`${id}-${t.key}-panel`}
                className={styles.tab}
                onClick={() => setTab(t.key)}
              >
                {t.label}
                <span className="t-num">{t.count}</span>
              </button>
            ))}
          </div>
        </div>

        <div role="tabpanel" id={`${id}-proximos-panel`} aria-labelledby={`${id}-proximos`} hidden={tab !== 'proximos'}>
          {upcoming.length ? (
            <ol className={styles.list}>
              {upcoming.map((m) => (
                <Row key={m.id} m={m} />
              ))}
            </ol>
          ) : (
            <div className={styles.empty}>
              <p className="t-head">O calendário de 2027 ainda não saiu.</p>
              <p className="t-body">
                Assim que o clube divulgar os próximos jogos, eles aparecem aqui com data, local e link da transmissão.
              </p>
              <Link href="/play" className="btn btn--ghost">
                Rever jogos na VF4 Play
              </Link>
            </div>
          )}
        </div>
        <div role="tabpanel" id={`${id}-resultados-panel`} aria-labelledby={`${id}-resultados`} hidden={tab !== 'resultados'}>
          <ol className={styles.list}>
            {past.map((m) => (
              <Row key={m.id} m={m} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

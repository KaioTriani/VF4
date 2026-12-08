'use client'

import { useEffect, useState } from 'react'
import styles from './Countdown.module.css'

const parts = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
}

/** Contagem regressiva até o início agendado da transmissão. */
export default function Countdown({ to }: { to: string }) {
  const target = new Date(to).getTime()
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    setNow(Date.now())
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  if (now == null) return <div className={styles.cd} aria-hidden="true" />
  const left = target - now
  if (left <= 0) return <p className={styles.soon}>A transmissão deve começar a qualquer momento. Atualize a página.</p>
  const p = parts(left)
  const cells = [
    { v: p.d, l: 'dias' },
    { v: p.h, l: 'horas' },
    { v: p.m, l: 'min' },
    { v: p.s, l: 'seg' },
  ]
  return (
    <div className={styles.cd} role="timer" aria-label={`Começa em ${p.d} dias, ${p.h} horas e ${p.m} minutos`}>
      {cells.map((c) => (
        <span key={c.l} className={styles.cell}>
          <span className={`${styles.v} t-num`}>{String(c.v).padStart(2, '0')}</span>
          <span className={styles.l}>{c.l}</span>
        </span>
      ))}
    </div>
  )
}

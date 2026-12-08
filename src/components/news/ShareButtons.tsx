'use client'

import { useEffect, useState } from 'react'
import styles from './ShareButtons.module.css'

/** Compartilhar: menu nativo do aparelho quando existe, WhatsApp e copiar link. */
export default function ShareButtons({ title, path, tone = 'light' }: { title: string; path: string; tone?: 'light' | 'dark' }) {
  const [copied, setCopied] = useState(false)
  const [canShare, setCanShare] = useState(false)
  useEffect(() => setCanShare('share' in navigator), [])
  const url = () => new URL(path, window.location.origin).toString()

  const native = async () => {
    try {
      await navigator.share({ title, url: url() })
    } catch {
      /* o usuário cancelou */
    }
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.prompt('Copie o link:', url())
    }
  }
  const wa = () => window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url()}`)}`, '_blank', 'noopener')

  return (
    <div className={styles.share} data-tone={tone}>
      <span className={styles.label}>Compartilhar</span>
      {canShare && (
        <button type="button" onClick={native} className={styles.btn}>
          Enviar
        </button>
      )}
      <button type="button" onClick={wa} className={styles.btn}>
        WhatsApp
      </button>
      <button type="button" onClick={copy} className={styles.btn} aria-live="polite">
        {copied ? 'Link copiado' : 'Copiar link'}
      </button>
    </div>
  )
}

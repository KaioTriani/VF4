'use client'

import { useEffect, useState } from 'react'
import styles from './PlayStage.module.css'

/**
 * Chat ao vivo oficial do YouTube. O embed exige o domínio do site em embed_domain,
 * então só montamos no cliente. Se o canal desligou o chat, o YouTube mostra o aviso.
 */
export default function LiveChat({ videoId }: { videoId: string }) {
  const [host, setHost] = useState<string | null>(null)
  const [open, setOpen] = useState(true)
  useEffect(() => setHost(window.location.hostname), [])
  if (!host) return null
  return (
    <div className={styles.chat}>
      <button type="button" className={styles.chatToggle} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? 'Esconder chat' : 'Mostrar chat ao vivo'}
      </button>
      {open && (
        <iframe
          title="Chat ao vivo do YouTube"
          src={`https://www.youtube.com/live_chat?v=${videoId}&embed_domain=${host}`}
          className={styles.chatFrame}
          loading="lazy"
        />
      )}
    </div>
  )
}

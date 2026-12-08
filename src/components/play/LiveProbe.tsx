'use client'

import { useState } from 'react'
import { CHANNEL_LIVE_EMBED } from './channel'
import styles from './LiveProbe.module.css'

/**
 * Sem chave da API não dá para saber, do servidor, se o canal está ao vivo.
 * Este bloco usa o embed oficial "live_stream" do canal: se houver transmissão,
 * o YouTube a exibe; se não houver, o próprio player informa.
 */
export default function LiveProbe() {
  const [on, setOn] = useState(false)
  return (
    <div className={styles.probe}>
      {on ? (
        <div className={styles.frame}>
          <iframe
            src={`${CHANNEL_LIVE_EMBED}&autoplay=1`}
            title="Transmissão ao vivo do canal VF4 TV"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
      ) : (
        <div className={styles.text}>
          <p className={styles.title}>Tem jogo agora?</p>
          <p>Carregue o sinal do canal VF4 TV. Se houver transmissão ao vivo, ela começa aqui mesmo.</p>
          <button type="button" className={styles.btn} onClick={() => setOn(true)}>
            Carregar sinal ao vivo do canal
          </button>
        </div>
      )}
    </div>
  )
}

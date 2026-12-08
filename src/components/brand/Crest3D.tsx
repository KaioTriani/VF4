'use client'

import { useEffect, useRef, useState } from 'react'
import Crest from './Crest'
import styles from './Crest3D.module.css'
import type { CrestSceneHandle } from './crestScene'

function canUseWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Escudo com profundidade. Começa como SVG (pinta no primeiro frame, sem custo),
 * e troca para WebGL quando o navegador aguenta. Em movimento reduzido fica no SVG
 * com uma inclinação discreta por CSS.
 */
export default function Crest3D({ scrollProgress }: { scrollProgress?: { current: number } }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [mode, setMode] = useState<'svg' | 'gl'>('svg')

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const lowMem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory
    if (reduce || !canUseWebGL() || (lowMem && lowMem < 3)) return

    let handle: CrestSceneHandle | null = null
    let cancelled = false
    let raf = 0

    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      handle?.setPointer(x, y)
      if (wrapRef.current) {
        wrapRef.current.style.setProperty('--mx', String(x))
        wrapRef.current.style.setProperty('--my', String(y))
      }
    }
    const onTilt = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return
      handle?.setPointer(Math.max(-1, Math.min(1, e.gamma / 30)), Math.max(-1, Math.min(1, (e.beta - 45) / 30)))
    }

    const start = () =>
      import('./crestScene').then(({ createCrestScene }) => {
        if (cancelled || !canvasRef.current) return
        handle = createCrestScene(canvasRef.current)
        setMode('gl')
        const sync = () => {
          if (scrollProgress) handle?.setScroll(scrollProgress.current)
          raf = requestAnimationFrame(sync)
        }
        sync()
      })

    // espera o navegador ficar ocioso para não competir com o primeiro paint
    const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
    const id = ric ? ric(start, { timeout: 1200 }) : window.setTimeout(start, 300)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('deviceorientation', onTilt, { passive: true })
    return () => {
      cancelled = true
      cancelAnimationFrame(raf)
      if (!ric) window.clearTimeout(id)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('deviceorientation', onTilt)
      handle?.destroy()
    }
  }, [scrollProgress])

  return (
    <div ref={wrapRef} className={styles.wrap} data-mode={mode}>
      <Crest className={styles.svg} />
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
    </div>
  )
}

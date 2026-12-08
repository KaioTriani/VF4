'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Efeitos de rolagem declarativos via atributos:
 *  data-reveal="lines"  -> filhos .line-mask > span sobem de dentro da máscara
 *  data-reveal="photo"  -> foto abre por clip-path e a imagem assenta (escala 1.18 -> 1)
 *  data-reveal="rise"   -> bloco sobe e aparece (para grupos de texto)
 *  data-reveal="stagger" -> filhos da lista entram em sequência
 *  data-draw            -> linha cresce acompanhando a rolagem
 *  data-progress        -> barra de progresso da página
 *  data-parallax="0.2"  -> desloca em Y proporcional à rolagem
 * Tudo começa visível no HTML. Só animamos quando o usuário aceita movimento.
 */
export default function ScrollEffects() {
  const pathname = usePathname()

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        gsap.from(el.querySelectorAll('.line-mask > span'), {
          yPercent: 110,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal="photo"]').forEach((el) => {
        const img = el.querySelector('img, video')
        const from = el.dataset.from ?? 'bottom'
        const clip =
          from === 'left' ? 'inset(0 100% 0 0)' : from === 'right' ? 'inset(0 0 0 100%)' : 'inset(100% 0 0 0)'
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', once: true } })
        tl.fromTo(el, { clipPath: clip }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: 'expo.inOut' })
        if (img) tl.from(img, { scale: 1.22, duration: 1.8, ease: 'expo.out' }, 0.1)
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal="rise"]').forEach((el) => {
        gsap.from(el, {
          y: 36,
          autoAlpha: 0,
          filter: 'blur(6px)',
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      // Listas: filhos entram em sequência (ignora itens decorativos aria-hidden)
      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
        const kids = Array.from(el.children).filter((c) => !c.hasAttribute('aria-hidden'))
        gsap.from(kids, {
          y: 48,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      // Linhas que se desenham acompanhando a rolagem
      gsap.utils.toArray<HTMLElement>('[data-draw]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          { scaleX: 1, ease: 'none', transformOrigin: 'left', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top 85%', end: 'bottom 55%', scrub: 0.6 } },
        )
      })

      // Títulos com escala sutil ao entrar (efeito de câmera)
      gsap.utils.toArray<HTMLElement>('.t-display').forEach((el) => {
        gsap.fromTo(el, { scale: 0.94 }, { scale: 1, ease: 'none', transformOrigin: 'left bottom', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 45%', scrub: true } })
      })

      // Barra de progresso da página
      const bar = document.querySelector<HTMLElement>('[data-progress]')
      if (bar) {
        gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
      }

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const k = Number(el.dataset.parallax) || 0.15
        gsap.fromTo(
          el,
          { yPercent: -k * 50 },
          { yPercent: k * 50, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })
    })

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => {
      window.clearTimeout(refresh)
      ctx.revert()
    }
  }, [pathname])

  return null
}

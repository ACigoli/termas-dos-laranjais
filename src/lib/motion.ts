import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'
import type Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export { gsap, ScrollTrigger, useGSAP }

export const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Velocidade do scroll (px/frame), alimentada pelo Lenis. As ondas ficam mais agitadas com ela. */
export const scroll = { velocity: 0 }

let lenis: Lenis | null = null
export const registrarLenis = (instance: Lenis | null) => {
  lenis = instance
}
export function rolarAte(el: HTMLElement, offset = 0) {
  if (lenis) {
    // a página pode ter crescido neste instante, com uma lista que abriu
    lenis.resize()
    lenis.scrollTo(el, { offset, force: true })
  } else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset })
}

/**
 * Chama draw(tempo) a cada frame, só enquanto o elemento está na tela.
 * Com movimento reduzido, desenha uma vez (e de novo ao redimensionar).
 */
export function useFrameWhenVisible(ref: RefObject<Element | null>, draw: (time: number) => void) {
  const latest = useRef(draw)
  useEffect(() => {
    latest.current = draw
  })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const tick = (time: number) => latest.current(time)
    const once = () => tick(0)

    if (prefersStill()) {
      once()
      window.addEventListener('resize', once)
      return () => window.removeEventListener('resize', once)
    }

    const io = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(tick)
      if (entry.isIntersecting) gsap.ticker.add(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      gsap.ticker.remove(tick)
    }
  }, [ref])
}

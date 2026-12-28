import { useEffect, useRef } from 'react'
import { gsap, prefersStill, useGSAP } from '../lib/motion'
import { wavePath } from '../lib/wave'
import Sol from './Sol'

type Props = { curto: boolean; progress: number; onOpen: () => void; onDone: () => void }

/**
 * O sol nasce conforme o carregamento real avança. Quando tudo está pronto,
 * a água sobe, cobre a tela e segue para cima, revelando a página.
 */
export default function Loader({ curto, progress, onOpen, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null)
  const sun = useRef<SVGGElement>(null)
  const back = useRef<SVGPathElement>(null)
  const front = useRef<SVGPathElement>(null)
  const sky = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLParagraphElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  // top/bottom: bordas da água, em fração da altura da tela
  const state = useRef({ loaded: 0, top: curto ? -0.12 : 0.66, bottom: 1.08 })
  const target = Math.max(progress, 0.25)

  useEffect(() => {
    const draw = (time: number) => {
      const w = window.innerWidth
      const h = window.innerHeight
      const { loaded, top, bottom } = state.current
      const amp = Math.min(h * 0.03, w * 0.03, 26)
      const radius = Math.min(w, h) * 0.2
      sun.current?.setAttribute(
        'transform',
        `translate(${w / 2} ${h * 0.66 + radius * 1.1 - loaded * radius * 2.1}) scale(${radius / 100})`,
      )
      back.current?.setAttribute(
        'd',
        wavePath(w, h, { y: top * h - amp * 1.6, amp, phase: time * 1.3 }, { y: bottom * h - amp * 1.6, amp, phase: time * 1.3 }),
      )
      front.current?.setAttribute(
        'd',
        wavePath(w, h, { y: top * h, amp: amp * 1.2, phase: 2 - time * 1.8 }, { y: bottom * h, amp: amp * 1.2, phase: 2 - time * 1.8 }),
      )
      const percent = Math.round(loaded * 100)
      if (label.current) label.current.textContent = `Enchendo a piscina, ${percent}%`
      bar.current?.setAttribute('aria-valuenow', String(percent))
    }
    draw(0)
    if (prefersStill()) return
    gsap.ticker.add(draw)
    return () => gsap.ticker.remove(draw)
  }, [])

  useGSAP(
    () => {
      const s = state.current
      if (prefersStill()) {
        if (target < 1) return
        onOpen()
        gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onComplete: onDone })
        return
      }
      // o progresso mudou: a animação anterior não pode disputar os mesmos valores
      gsap.killTweensOf(s)
      if (curto) {
        if (target < 1) return
        gsap.set([sky.current, sun.current, label.current], { autoAlpha: 0 })
        gsap
          .timeline()
          .add(onOpen)
          .to(s, { bottom: -0.15, duration: 0.8, ease: 'power1.inOut' })
          .add(onDone)
        return
      }
      const tl = gsap.timeline()
      tl.to(s, { loaded: target, duration: target < 1 ? 1 : 0.7, ease: 'power2.out' })
      if (target < 1) return
      tl.to(label.current, { autoAlpha: 0, duration: 0.25 })
        .to(s, { top: -0.12, duration: 0.8, ease: 'power2.in' }, '<')
        .set(sky.current, { autoAlpha: 0 })
        .set(sun.current, { autoAlpha: 0 })
        .add(onOpen)
        .to(s, { bottom: -0.15, duration: 0.95, ease: 'power1.inOut' })
        .add(onDone)
    },
    { dependencies: [target] },
  )

  return (
    <div className="loader" ref={root}>
      <div className="loader__sky" ref={sky} />
      <svg aria-hidden="true">
        <g ref={sun}>
          <Sol />
        </g>
        <path ref={back} fill="#013e7f" />
        <path ref={front} fill="#2abdef" />
      </svg>
      <div ref={bar} role="progressbar" aria-label="Carregando a página" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0}>
        <p ref={label} hidden={curto} />
      </div>
    </div>
  )
}

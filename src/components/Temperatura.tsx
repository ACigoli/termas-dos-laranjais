import { useRef } from 'react'
import { gsap, scroll, ScrollTrigger, useFrameWhenVisible, useGSAP } from '../lib/motion'
import { wavePath } from '../lib/wave'
import Onda from './Onda'

const COLORS = ['#7fdcf7', '#ffd25e', '#ff9d2e', '#f76707']

/** A água da seção sobe e esquenta com o scroll, como um termômetro. */
export default function Temperatura() {
  const root = useRef<HTMLElement>(null)
  const number = useRef<HTMLSpanElement>(null)
  const path = useRef<SVGPathElement>(null)
  const heat = useRef(0)

  const draw = (time: number) => {
    const w = window.innerWidth
    const h = window.innerHeight
    const amp = 12 + Math.min(Math.abs(scroll.velocity) * 0.5, 26)
    const y = gsap.utils.interpolate(h * 0.84, -70, heat.current)
    path.current?.setAttribute('d', wavePath(w, h, { y, amp, phase: time * 1.5 }))
    path.current?.setAttribute('fill', gsap.utils.interpolate(COLORS, heat.current))
    if (number.current) number.current.textContent = String(Math.round(26 + heat.current * 12))
  }
  useFrameWhenVisible(root, draw)

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: root.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        heat.current = Math.min(self.progress / 0.88, 1)
        draw(gsap.ticker.time)
      },
    })
  })

  return (
    <>
      <section className="heat" id="agua" ref={root}>
        <Onda color="#effbff" />
        <div className="heat__stage">
          <svg aria-hidden="true">
            <path ref={path} />
          </svg>
          <p className="heat__number" aria-hidden="true">
            <span ref={number}>26</span> ºC
          </p>
          <div className="heat__text">
            <h2>A água já sai quente da terra</h2>
            <p>
              Ela vem do Aquífero Guarani e enche as piscinas com temperaturas entre 26 ºC e 38 ºC. O parque abre nos 365
              dias do ano.
            </p>
          </div>
        </div>
      </section>
      <section className="claim">
        <h2>O parque aquático mais visitado das Américas, e o terceiro do mundo</h2>
        <p>
          Em 2025, 1,95 milhão de pessoas entraram nesta água, segundo o TEA Global Experience Index. São 300 mil metros
          quadrados para dividir com elas.
        </p>
      </section>
    </>
  )
}

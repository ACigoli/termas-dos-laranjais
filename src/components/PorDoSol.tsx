import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/motion'
import { LOJA } from '../data/parque'
import Onda from './Onda'
import Sol from './Sol'

/** O sol que nasceu no loading se põe no fim da página. */
export default function PorDoSol() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.fromTo(
        '.sunset__sun',
        { yPercent: -55 },
        { yPercent: 38, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 70%', end: 'bottom bottom', scrub: true } },
      )
    },
    { scope: root },
  )

  return (
    <section className="sunset" id="visita" ref={root}>
      <Onda color="#ffc233" />
      <div className="sunset__sky">
        <h2>O dia acaba, a água continua quente</h2>
        <a className="button" href={LOJA}>
          Comprar ingressos
        </a>
        <svg className="sunset__sun" viewBox="-100 -100 200 200" aria-hidden="true">
          <Sol />
        </svg>
      </div>
    </section>
  )
}

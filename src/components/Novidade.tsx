import { useRef } from 'react'
import { useGSAP, ScrollTrigger } from '../lib/motion'
import Onda from './Onda'

const D = 'M-80 90C240 40 330 330 620 330S960 60 1180 130S1420 420 1700 360'

/** Faixa do Gigante Nações: a boia atravessa a tela conforme a página rola. */
export default function Novidade() {
  const root = useRef<HTMLElement>(null)
  const tube = useRef<SVGPathElement>(null)
  const raft = useRef<SVGGElement>(null)

  useGSAP(() => {
    const path = tube.current!
    const total = path.getTotalLength()
    const draw = (p: number) => {
      const at = path.getPointAtLength(total * (0.08 + p * 0.84))
      raft.current!.setAttribute('transform', `translate(${at.x} ${at.y}) rotate(${p * 540})`)
    }
    draw(0.35)
    ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: (self) => draw(self.progress) })
  })

  return (
    <section className="news-ride" ref={root}>
      <Onda color="#0b7a55" />
      <svg viewBox="0 0 1600 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none">
        <path d={D} stroke="#043a29" strokeOpacity=".45" strokeWidth="124" transform="translate(18 30)" />
        <path d={D} stroke="#fff" strokeWidth="124" />
        <path d={D} stroke="#f76707" strokeWidth="124" strokeDasharray="66 66" />
        <path d={D} stroke="#2abdef" strokeWidth="86" ref={tube} />
        <path d={D} stroke="#fff" strokeOpacity=".45" strokeWidth="40" strokeDasharray="6 90" />
        <g ref={raft}>
          <circle r="42" fill="#013e7f" stroke="#ffc233" strokeWidth="24" />
          {['#fff', '#e8357a', '#2abdef', '#fff', '#e8357a', '#2abdef'].map((cor, i) => (
            <circle key={i} cx={Math.cos((i * Math.PI) / 3) * 31} cy={Math.sin((i * Math.PI) / 3) * 31} r="12" fill={cor} />
          ))}
        </g>
      </svg>
      <div>
        <h2>Chegou o Gigante Nações</h2>
        <p>Uma torre de 33 metros, dois percursos e boias para até seis pessoas.</p>
        <a className="button button--light" href="/sobre.html#nacoes">
          Descer o toboágua
        </a>
      </div>
    </section>
  )
}

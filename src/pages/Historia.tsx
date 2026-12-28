import { useEffect, useRef } from 'react'
import Shell from '../components/Shell'
import FichaAtracao from '../components/FichaAtracao'
import Onda from '../components/Onda'
import { ATRACOES, idDe } from '../data/atracoes'
import { HISTORIA } from '../data/historia'
import { useFicha } from '../lib/endereco'
import { prefersStill, ScrollTrigger } from '../lib/motion'

export default function Historia() {
  const rio = useRef<HTMLDivElement>(null)
  const curso = useRef<SVGPathElement>(null)
  const margem = useRef<SVGPathElement>(null)
  const boia = useRef<SVGGElement>(null)
  const [aberta, abrir] = useFicha('atracao')

  // o rio serpenteia pela altura da lista, e a boia desce junto com o scroll
  useEffect(() => {
    const el = rio.current!
    const path = curso.current!
    let progresso = 0
    let total = 0
    const boiar = () => {
      const p = path.getPointAtLength(total * progresso)
      boia.current!.setAttribute('transform', `translate(${p.x} ${p.y}) rotate(${progresso * 1400})`)
    }
    const tracar = () => {
      const h = el.clientHeight
      const voltas = HISTORIA.length
      const passo = h / voltas
      let d = 'M60 0'
      for (let i = 0; i < voltas; i++) d += `S${i % 2 ? 14 : 106} ${(i + 0.5) * passo} 60 ${(i + 1) * passo}`
      path.setAttribute('d', d)
      margem.current!.setAttribute('d', d)
      total = path.getTotalLength()
      boiar()
    }
    tracar()
    const olho = new ResizeObserver(tracar)
    olho.observe(el)
    const gatilho = ScrollTrigger.create({
      trigger: el,
      start: 'top 45%',
      end: 'bottom 60%',
      onUpdate: (self) => {
        if (prefersStill()) return
        progresso = self.progress
        boiar()
      },
    })
    return () => {
      olho.disconnect()
      gatilho.kill()
    }
  }, [])

  return (
    <Shell
      topo={{
        titulo: 'Nossa história',
        cor: 'var(--orange)',
        cena: 'toboagua-hula-hula',
        children: (
          <>
            <p className="top__lead">De clube de Olímpia a um dos três parques aquáticos mais visitados do mundo.</p>
            <p>Desça o rio e reveja os brinquedos do ano em que você foi.</p>
          </>
        ),
      }}
    >
      <section className="river">
        <Onda color="#effbff" />
        <h2 className="sr-only">Linha do tempo</h2>
        <div className="river__course" ref={rio}>
          <svg aria-hidden="true">
            <path ref={margem} fill="none" stroke="#b9e6f6" strokeWidth="44" strokeLinecap="round" />
            <path ref={curso} fill="none" stroke="#2abdef" strokeWidth="30" strokeLinecap="round" />
            <g ref={boia}>
              <circle r="26" fill="none" stroke="#fff" strokeWidth="18" />
              <circle r="26" fill="none" stroke="#f76707" strokeWidth="18" pathLength="80" strokeDasharray="10 10" />
            </g>
          </svg>
          <ol>
            {HISTORIA.map((h) => {
              const atracao = ATRACOES.find((a) => idDe(a) === h.atracao)
              return (
                <li key={h.ano}>
                  <h3>
                    <span>{h.ano}</span> {h.titulo}
                  </h3>
                  {h.itens.map((i) => (
                    <p key={i}>{i}</p>
                  ))}
                  {atracao && (
                    <button type="button" className="button button--light" aria-haspopup="dialog" onClick={() => abrir(idDe(atracao))}>
                      Rever: {atracao.nome}
                    </button>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </section>
      <FichaAtracao id={aberta} onFechar={() => abrir(null)} />
    </Shell>
  )
}

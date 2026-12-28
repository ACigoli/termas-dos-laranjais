import { useMemo, useRef, useState } from 'react'
import { ScrollTrigger, useGSAP } from '../lib/motion'
import { analisar, caminho, DESCIDAS } from '../lib/descidas'
import Onda from './Onda'

const FOLHAS = Array.from({ length: 9 }, (_, i) => i * 40)
const PESSOAS = ['#fff', '#e8357a', '#2abdef', '#fff', '#e8357a', '#2abdef']

/** O scroll leva a boia pelo toboágua; a câmera, vista de cima, acompanha. */
export default function Nacoes() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const world = useRef<SVGGElement>(null)
  const raft = useRef<SVGGElement>(null)
  const flow = useRef<SVGPathElement>(null)
  const progress = useRef(0)
  const [escolha, setEscolha] = useState(0)
  const [trecho, setTrecho] = useState(-1)

  const descida = DESCIDAS[escolha]
  const mapa = useMemo(() => analisar(descida), [descida])
  const d = caminho(descida)

  useGSAP(
    () => {
      const draw = () => {
        // sobra um respiro no começo (para ler) e no fim (para chegar)
        const p = Math.min(Math.max((progress.current - 0.06) / 0.88, 0), 1)
        const w = stage.current!.clientWidth
        const h = stage.current!.clientHeight
        const wide = w > 800
        const scale = wide ? Math.min(w / 1500, h / 820) : w / 820
        const at = mapa.path.getPointAtLength(p * mapa.total)
        world.current!.setAttribute(
          'transform',
          `translate(${w * (wide ? 0.62 : 0.5) - at.x * scale} ${h * (wide ? 0.5 : 0.36) - at.y * scale}) scale(${scale})`,
        )
        raft.current!.setAttribute('transform', `translate(${at.x} ${at.y}) rotate(${p * 1260})`)
        flow.current!.setAttribute('stroke-dashoffset', String(-p * mapa.total * 1.5))
        const index = p <= 0 ? -1 : mapa.trechos.findIndex((t) => p <= t.to)
        // trechos de ligação, sem nome, mantêm o texto anterior
        if (index < 0) setTrecho(-1)
        else if (mapa.trechos[index].nome) setTrecho(index)
      }
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progress.current = self.progress
          draw()
        },
        onRefresh: draw,
      })
      draw()
    },
    { dependencies: [mapa], revertOnUpdate: true },
  )

  const atual = trecho >= 0 ? mapa.trechos[trecho] : undefined

  return (
    <section className="ride" id="nacoes" ref={root}>
      <Onda color="#0b7a55" />
      <div className="ride__stage" ref={stage}>
        <svg aria-hidden="true">
          <defs>
            <g id="palmeira">
              {FOLHAS.map((a) => (
                <path key={a} d="M0 0Q38-26 78 4Q40 12 0 0" transform={`rotate(${a})`} />
              ))}
            </g>
          </defs>
          <g ref={world} fill="none" strokeLinejoin="round">
            <circle cx={descida.piscina[0]} cy={descida.piscina[1] + 90} r="330" fill="#fff3d6" />
            <circle cx={descida.piscina[0]} cy={descida.piscina[1] + 90} r="290" fill="#2abdef" />
            <circle cx={descida.piscina[0]} cy={descida.piscina[1] + 90} r="215" stroke="#fff" strokeOpacity=".35" strokeWidth="10" />
            <circle cx={descida.piscina[0]} cy={descida.piscina[1] + 90} r="140" stroke="#fff" strokeOpacity=".35" strokeWidth="10" />

            {mapa.palmeiras.map((p, i) => (
              <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>
                <use href="#palmeira" fill="#064d36" transform={`translate(16 22) rotate(${p.r})`} />
                <use href="#palmeira" fill="#3cc07f" transform={`rotate(${p.r})`} />
              </g>
            ))}

            <path d={d} stroke="#043a29" strokeOpacity=".45" strokeWidth="132" transform="translate(26 40)" />
            {descida.tigela && (
              <>
                <circle cx="700" cy="1160" r="330" fill="#043a29" fillOpacity=".45" transform="translate(26 40)" />
                <circle cx="700" cy="1160" r="330" fill="#f76707" />
                <circle cx="700" cy="1160" r="300" fill="#2abdef" />
              </>
            )}
            <path d={d} stroke="#fff" strokeWidth="132" />
            <path d={d} stroke="#f76707" strokeWidth="132" strokeDasharray="70 70" />
            {mapa.trechos.map(
              (t) =>
                t.largo && (
                  <g key={t.d}>
                    <path d={t.sozinho} stroke="#fff" strokeWidth="230" />
                    <path d={t.sozinho} stroke="#ffc233" strokeWidth="230" strokeDasharray="70 70" />
                    <path d={t.sozinho} stroke="#2abdef" strokeWidth="180" />
                  </g>
                ),
            )}
            {descida.tigela && <circle cx="700" cy="1160" r="300" fill="#2abdef" />}
            <path d={d} stroke="#2abdef" strokeWidth="92" />
            <path ref={flow} d={d} stroke="#fff" strokeOpacity=".45" strokeWidth="44" strokeDasharray="6 90" />

            <g transform="translate(700 110)">
              <rect x="-150" y="-150" width="300" height="230" rx="26" fill="#043a29" fillOpacity=".45" transform="translate(30 46)" />
              <rect x="-150" y="-150" width="300" height="230" rx="26" fill="#013e7f" />
              <path d="M-110-105h220M-110-65h220M-110-25h220" stroke="#2abdef" strokeWidth="12" strokeLinecap="round" />
            </g>

            <g ref={raft}>
              <circle r="62" fill="#013e7f" fillOpacity=".3" cx="6" cy="10" />
              <circle r="46" fill="#013e7f" stroke="#ffc233" strokeWidth="26" />
              {PESSOAS.map((cor, i) => (
                <circle key={i} cx={Math.cos((i * Math.PI) / 3) * 34} cy={Math.sin((i * Math.PI) / 3) * 34} r="13" fill={cor} />
              ))}
            </g>
          </g>
        </svg>

        <div className="ride__panel">
          <h2>Gigante Nações</h2>
          <div className="ride__choice" role="group" aria-label="Escolha a descida">
            {DESCIDAS.map((item, i) => (
              <button key={item.nome} type="button" aria-pressed={i === escolha} onClick={() => setEscolha(i)}>
                {item.nome}
              </button>
            ))}
          </div>
          <div className="ride__copy" aria-hidden="true">
            <h3>{atual?.nome ?? `Descida ${descida.nome}`}</h3>
            <p>{atual?.texto ?? `${descida.resumo} Boias para até seis pessoas saem de uma torre de 33 metros. Role para descer.`}</p>
          </div>
          <div className="sr-only">
            <p>{descida.resumo} Boias para até seis pessoas saem de uma torre de 33 metros.</p>
            <ul>
              {descida.trechos.map((t) => t.nome && <li key={t.nome}>{`${t.nome}: ${t.texto}`}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import Shell from '../components/Shell'
import Chips from '../components/Chips'
import DesenhoMapa from '../components/DesenhoMapa'
import FichaAtracao from '../components/FichaAtracao'
import { ATRACOES, CATEGORIAS, emMetros, idDe, type Categoria } from '../data/atracoes'
import { momento } from '../data/horarios'
import { POSICOES, SERVICOS, vizinhas, type Servico } from '../data/mapa'
import { SITE } from '../data/parque'
import { useFicha } from '../lib/endereco'
import { prefersStill, rolarAte } from '../lib/motion'

const LARGURA = 1560
const ALTURA = 430
const ZOOMS = [1, 1.5, 2.2]
const NO_MAPA = ATRACOES.filter((a) => POSICOES[idDe(a)])
const porId = (id: string | null) => NO_MAPA.find((a) => idDe(a) === id)
type Filtro = 'todas' | Categoria | 'servicos'

export default function Mapa() {
  const secao = useRef<HTMLElement>(null)
  const janela = useRef<HTMLDivElement>(null)
  const arrasto = useRef<{ x: number; y: number; left: number; top: number; andou: boolean } | null>(null)
  const [zoom, setZoom] = useState(0)
  const [filtro, setFiltro] = useState<Filtro>('todas')
  const [lugar, escolher, vez] = useFicha('lugar')
  const [ficha, abrir] = useFicha('atracao')
  const atual = porId(lugar)

  // leva o ponto escolhido para o meio da janela
  useEffect(() => {
    const el = janela.current
    if (!el || !lugar || !POSICOES[lugar]) return
    const [x, y] = POSICOES[lugar]
    el.scrollTo({
      left: (x / LARGURA) * el.scrollWidth - el.clientWidth / 2,
      top: (y / ALTURA) * el.scrollHeight - el.clientHeight / 2,
      behavior: prefersStill() ? 'auto' : 'smooth',
    })
  }, [lugar, vez])

  // veio de um link ou da busca: pula a abertura e vai direto ao mapa
  useEffect(() => {
    if (vez) rolarAte(secao.current!, -72)
  }, [vez])

  const mudarZoom = (passo: number) => {
    const el = janela.current!
    const novo = Math.min(Math.max(zoom + passo, 0), ZOOMS.length - 1)
    // mantém o mesmo centro depois de aproximar
    const cx = (el.scrollLeft + el.clientWidth / 2) / el.scrollWidth
    const cy = (el.scrollTop + el.clientHeight / 2) / el.scrollHeight
    setZoom(novo)
    requestAnimationFrame(() => {
      el.scrollLeft = cx * el.scrollWidth - el.clientWidth / 2
      el.scrollTop = cy * el.scrollHeight - el.clientHeight / 2
    })
  }

  // no toque, o scroll nativo já arrasta; no mouse, fazemos aqui
  const pegar = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = janela.current!
    arrasto.current = { x: e.clientX, y: e.clientY, left: el.scrollLeft, top: el.scrollTop, andou: false }
  }
  const levar = (e: PointerEvent) => {
    const a = arrasto.current
    if (!a) return
    if (e.buttons === 0) {
      arrasto.current = null
      return
    }
    const dx = e.clientX - a.x
    const dy = e.clientY - a.y
    if (Math.hypot(dx, dy) > 6) a.andou = true
    if (!a.andou) return
    janela.current!.scrollLeft = a.left - dx
    janela.current!.scrollTop = a.top - dy
  }

  const acesa = (cat: Categoria) => filtro === 'todas' || filtro === cat
  const posicao = ([x, y]: [number, number]) => ({ left: `${(x / LARGURA) * 100}%`, top: `${(y / ALTURA) * 100}%` })

  return (
    <Shell
      topo={{
        titulo: 'Mapa do parque',
        cor: 'var(--pool)',
        cena: 'rio-lento',
        children: (
          <>
            <p className="top__lead">Toque numa boia para ver o que é e o que tem por perto.</p>
            <p>
              No parque, use o aplicativo oficial: <a href="https://apps.apple.com/br/app/termas-dos-laranjais/id6760119066">iPhone</a> ou{' '}
              <a href="https://play.google.com/store/apps/details?id=br.com.termas">Android</a>.
            </p>
          </>
        ),
      }}
    >
      <section className="map" ref={secao}>
        <h2 className="sr-only">Mapa interativo</h2>
        <div className="map__bar">
          <Chips
            rotulo="O que mostrar no mapa"
            opcoes={[
              ['todas', 'Todas'],
              ...(Object.entries(CATEGORIAS) as [Categoria, { nome: string }][]).map(([id, c]) => [id, c.nome] as const),
              ['servicos', 'Serviços'],
            ]}
            valor={filtro}
            onMudar={(f: Filtro) => {
              setFiltro(f)
              if (atual && f !== 'todas' && f !== atual.cat) escolher(null)
            }}
          />
          <div className="map__zoom" role="group" aria-label="Zoom">
            <button type="button" aria-label="Afastar" disabled={zoom === 0} onClick={() => mudarZoom(-1)}>
              −
            </button>
            <button type="button" aria-label="Aproximar" disabled={zoom === ZOOMS.length - 1} onClick={() => mudarZoom(1)}>
              +
            </button>
          </div>
        </div>
        <div className="map__frame">
          <div
            className="map__window"
            ref={janela}
            tabIndex={0}
            role="region"
            aria-label="Mapa. Use as setas para andar."
            onPointerDown={pegar}
            onPointerMove={levar}
            onPointerUp={() => setTimeout(() => (arrasto.current = null))}
            onClickCapture={(e) => {
              if (arrasto.current?.andou) e.stopPropagation()
            }}
          >
            <div className="map__ground" data-perto={zoom > 0} style={{ '--zoom': ZOOMS[zoom] } as React.CSSProperties}>
              <DesenhoMapa />
              {NO_MAPA.map((a) => {
                const id = idDe(a)
                return (
                  <button
                    key={id}
                    type="button"
                    className="pin"
                    style={{ ...posicao(POSICOES[id]), '--cor': CATEGORIAS[a.cat].cor } as React.CSSProperties}
                    data-off={!acesa(a.cat)}
                    tabIndex={acesa(a.cat) ? undefined : -1}
                    aria-pressed={lugar === id}
                    onClick={() => escolher(lugar === id ? null : id)}
                  >
                    <span>{a.nome}</span>
                  </button>
                )
              })}
              {(filtro === 'todas' || filtro === 'servicos') &&
                (Object.entries(SERVICOS) as [Servico, (typeof SERVICOS)[Servico]][]).map(([id, s]) =>
                  s.pontos.map((p, i) => (
                    <span key={`${id}-${i}`} className="spot" style={{ ...posicao(p), background: s.cor, color: s.cor === '#ffc233' ? 'var(--ink)' : '#fff' }} aria-hidden="true">
                      {s.sinal}
                    </span>
                  )),
                )}
            </div>
          </div>
          <div className="map__card" aria-live="polite" data-open={Boolean(atual)} data-lado={lugar && POSICOES[lugar]?.[0] < LARGURA * 0.4 ? 'direita' : 'esquerda'}>
            {atual && (
              <>
                <p>{CATEGORIAS[atual.cat].nome}</p>
                <h3>{atual.nome}</h3>
                <p>{momento(atual)}</p>
                {atual.altura && <p>A partir de {emMetros(atual.altura)}</p>}
                <div className="map__actions">
                  <button type="button" className="button" aria-haspopup="dialog" onClick={() => abrir(idDe(atual))}>
                    Ver como é
                  </button>
                  <button type="button" className="link" onClick={() => escolher(null)}>
                    Fechar
                  </button>
                </div>
                <h4>Por perto</h4>
                <div className="map__near">
                  {vizinhas(idDe(atual)).map((id) => (
                    <button
                      key={id}
                      type="button"
                      className="tag"
                      onClick={() => {
                        if (!acesa(porId(id)!.cat)) setFiltro('todas')
                        escolher(id)
                      }}
                    >
                      {porId(id)?.nome}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
        <ul className="map__key" aria-label="Serviços marcados no mapa">
          {Object.values(SERVICOS).map((s) => (
            <li key={s.nome}>
              <span className="spot" style={{ background: s.cor, color: s.cor === '#ffc233' ? 'var(--ink)' : '#fff' }}>
                {s.sinal}
              </span>
              {s.nome}
            </li>
          ))}
        </ul>
        <p className="map__source">
          Posições aproximadas, copiadas do <a href={`${SITE}/pdf/new-map-about-us.pdf`}>mapa em PDF do parque</a>, feito antes da abertura do Gigante Nações. O desenho
          não está em escala. As quadras de beach tennis não aparecem no PDF. Criança perdida? <a href="/#duvida-crianca-perdida">Veja o que fazer</a>.
        </p>
      </section>
      <FichaAtracao id={ficha} onFechar={() => abrir(null)} noMapa />
    </Shell>
  )
}

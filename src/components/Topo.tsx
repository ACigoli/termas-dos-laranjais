import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useFrameWhenVisible } from '../lib/motion'
import type { Cena } from '../cenas/kit'

/** Uma cena das atrações rodando dentro de uma boia. */
function JanelaBoia({ id }: { id: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const cena = useRef<Cena | null>(null)
  const [pronta, setPronta] = useState(false)

  useEffect(() => {
    let vivo = true
    import('../cenas').then(({ CENAS }) => {
      if (!vivo) return
      cena.current = CENAS[id]?.() ?? null
      setPronta(true)
    })
    return () => {
      vivo = false
    }
  }, [id])

  const desenhar = (tempo: number) => {
    const el = canvas.current
    const atual = cena.current
    if (!el || !atual) return
    const lado = Math.round(el.clientWidth * Math.min(devicePixelRatio, 2))
    if (!lado) return
    if (el.width !== lado) el.width = el.height = lado
    const c = el.getContext('2d')!
    const k = lado / 400
    // a cena tem 640 x 400; a boia mostra o quadrado do meio
    c.setTransform(k, 0, 0, k, -120 * k, 0)
    atual.draw(c, tempo ? (atual.dur ? tempo % atual.dur : tempo) : atual.pose)
  }
  useFrameWhenVisible(canvas, desenhar)
  // com movimento reduzido o quadro é desenhado uma vez só, quando a cena chega
  useEffect(() => {
    if (pronta) desenhar(0)
  }, [pronta])

  return (
    <div className="porthole" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  )
}

export type TopoProps = { titulo: string; children: ReactNode; cor: string; cena?: string; ilustracao?: ReactNode; claro?: boolean }

/** Abertura das páginas internas: título, resposta rápida e uma ilustração. */
export default function Topo({ titulo, children, cor, cena, ilustracao, claro }: TopoProps) {
  return (
    <section className="top" style={{ background: cor, color: claro ? '#fff' : undefined }}>
      <div className="top__text">
        <h1>{titulo}</h1>
        {children}
      </div>
      {cena ? <JanelaBoia id={cena} /> : ilustracao}
    </section>
  )
}

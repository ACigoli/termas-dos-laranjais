import { useEffect, useRef, useState } from 'react'
import { prefersStill } from '../lib/motion'
import type { Cena } from '../cenas/kit'

/** Mostra a cena animada de uma atração. O desenho só é baixado quando a ficha abre. */
export default function Amostra({ id, nome }: { id: string; nome: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const relogio = useRef(0)
  const [cena, setCena] = useState<Cena | null>(null)
  const [semCena, setSemCena] = useState(false)
  const [tocando, setTocando] = useState(() => !prefersStill())

  useEffect(() => {
    let vivo = true
    import('../cenas').then(({ CENAS }) => {
      const criar = CENAS[id]
      if (!vivo) return
      if (!criar) return setSemCena(true)
      const nova = criar()
      relogio.current = prefersStill() ? nova.pose : 0
      setCena(nova)
    })
    return () => {
      vivo = false
    }
  }, [id])

  useEffect(() => {
    const el = canvas.current
    if (!cena || !el) return
    const c = el.getContext('2d')!
    const desenhar = () => {
      const largura = Math.round(el.clientWidth * Math.min(devicePixelRatio, 2))
      if (!largura) return
      if (el.width !== largura) {
        el.width = largura
        el.height = Math.round(largura * 0.625)
      }
      const k = largura / 640
      c.setTransform(k, 0, 0, k, 0, 0)
      cena.draw(c, cena.dur ? relogio.current % cena.dur : relogio.current)
    }
    const ro = new ResizeObserver(desenhar)
    ro.observe(el)
    let raf = 0
    let antes = 0
    const quadro = (agora: number) => {
      relogio.current += antes ? Math.min((agora - antes) / 1000, 0.05) : 0
      antes = agora
      desenhar()
      raf = requestAnimationFrame(quadro)
    }
    if (tocando) raf = requestAnimationFrame(quadro)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [cena, tocando])

  const recomecar = () => {
    relogio.current = 0
    setTocando(true)
  }

  if (semCena) return null

  return (
    <div className="scene">
      <canvas ref={canvas} role="img" aria-label={`Animação de como é a atração ${nome}`} />
      <div className="scene__controls">
        {cena?.acao && (
          <button type="button" className="button" onClick={recomecar}>
            {cena.acao}
          </button>
        )}
        <button type="button" className="button button--light" onClick={() => setTocando((v) => !v)}>
          {tocando ? 'Pausar' : 'Ver animação'}
        </button>
      </div>
    </div>
  )
}

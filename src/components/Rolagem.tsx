import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react'

const MENOR = 48

/**
 * Área com scroll nativo (roda, toque e teclado) e uma barra fina desenhada por cima,
 * que não rouba largura do conteúdo nem corta os cantos arredondados.
 */
export default function Rolagem({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  const area = useRef<HTMLDivElement>(null)
  const trilho = useRef<HTMLDivElement>(null)
  const alca = useRef<HTMLSpanElement>(null)
  const pega = useRef<number | null>(null)

  useEffect(() => {
    const el = area.current!
    const medir = () => {
      const sobra = el.scrollHeight - el.clientHeight
      const pista = trilho.current!.clientHeight
      const tamanho = Math.max((el.clientHeight / el.scrollHeight) * pista, MENOR)
      const caixa = el.parentElement!
      caixa.dataset.rola = String(sobra > 1)
      caixa.dataset.fim = String(el.scrollTop >= sobra - 2)
      alca.current!.style.height = `${tamanho}px`
      alca.current!.style.transform = `translateY(${sobra > 0 ? (el.scrollTop / sobra) * (pista - tamanho) : 0}px)`
    }
    medir()
    el.addEventListener('scroll', medir, { passive: true })
    const olho = new ResizeObserver(medir)
    olho.observe(el)
    olho.observe(el.firstElementChild!)
    return () => {
      el.removeEventListener('scroll', medir)
      olho.disconnect()
    }
  }, [])

  const levar = (e: PointerEvent) => {
    if (pega.current === null) return
    const el = area.current!
    const pista = trilho.current!.getBoundingClientRect()
    const livre = pista.height - alca.current!.offsetHeight
    el.scrollTop = ((e.clientY - pista.top - pega.current) / livre) * (el.scrollHeight - el.clientHeight)
  }
  const pegar = (e: PointerEvent) => {
    if (e.button !== 0) return
    e.preventDefault()
    const r = alca.current!.getBoundingClientRect()
    const naAlca = e.clientY >= r.top && e.clientY <= r.bottom
    pega.current = naAlca ? e.clientY - r.top : r.height / 2
    trilho.current!.setPointerCapture(e.pointerId)
    levar(e)
  }
  const soltar = () => {
    pega.current = null
  }

  return (
    <div className="scroller">
      <div className="scroller__area" ref={area} tabIndex={0} role="region" aria-label={rotulo}>
        <div>{children}</div>
      </div>
      <div
        className="scroller__bar"
        ref={trilho}
        aria-hidden="true"
        onPointerDown={pegar}
        onPointerMove={levar}
        onPointerUp={soltar}
        onPointerCancel={soltar}
      >
        <span ref={alca} />
      </div>
    </div>
  )
}

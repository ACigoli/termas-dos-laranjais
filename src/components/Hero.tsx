import { useEffect, useRef, useState, type FormEvent, type PointerEvent, type ReactNode } from 'react'
import { gsap, prefersStill } from '../lib/motion'
import type { Water } from '../lib/water'
import Boia from './Boia'

export type HeroProps = {
  /** título pintado no fundo da piscina */
  linhas: string[]
  conteudo: ReactNode
  fontsReady: boolean
  open: boolean
  onReady: () => void
}
type Body = { x: number; y: number; vx: number; vy: number; angle: number; spin: number; trail: number }

/** Posição inicial, em fração da piscina: [computador, celular]. `busca` é a piscina com o campo de busca. */
const BOIAS = [
  { color: '#f76707', busca: [[0.13, 0.72], [0.2, 0.84]], livre: [[0.13, 0.72], [0.2, 0.59]] },
  { color: '#ffc233', busca: [[0.93, 0.32], [0.2, 0.1]], livre: [[0.6, 0.12], [0.24, 0.13]] },
  { color: '#e8357a', busca: [[0.86, 0.8], [0.76, 0.87]], livre: [[0.86, 0.78], [0.78, 0.65]] },
]

export default function Hero({ linhas, conteudo, fontsReady, open, onReady }: HeroProps) {
  // com a busca na piscina, o título sobe e abre espaço
  const compact = linhas[0] === 'Termas dos'
  const titulo = linhas.join('\n')
  const root = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const water = useRef<Water | null>(null)
  const boias = useRef<(HTMLDivElement | null)[]>([])
  const pointer = useRef({ x: -999, y: -999, vx: 0, vy: 0, active: false })
  const [plain, setPlain] = useState(false)

  // o Three.js vem num arquivo separado; sem WebGL a página continua com o título em HTML
  useEffect(() => {
    if (!fontsReady) return
    let alive = true
    import('../lib/water')
      .then(({ createWater }) => {
        if (alive && canvas.current) water.current = createWater(canvas.current, prefersStill(), titulo.split('\n'), compact)
      })
      .catch(() => alive && setPlain(true))
      .finally(() => alive && onReady())
    return () => {
      alive = false
      water.current?.dispose()
      water.current = null
    }
  }, [fontsReady, onReady, titulo, compact])

  // o iPhone pode desligar o WebGL de uma aba em segundo plano; o título em HTML assume até ele voltar
  useEffect(() => {
    const el = canvas.current!
    const caiu = () => setPlain(true)
    const voltou = () => setPlain(false)
    el.addEventListener('webglcontextlost', caiu)
    el.addEventListener('webglcontextrestored', voltou)
    return () => {
      el.removeEventListener('webglcontextlost', caiu)
      el.removeEventListener('webglcontextrestored', voltou)
    }
  }, [])

  // gotas caem na piscina assim que a onda do loading passa
  useEffect(() => {
    if (!open) return
    const spots = [[0.3, 0.35], [0.7, 0.5], [0.48, 0.2], [0.2, 0.6]]
    const calls = spots.map(([x, y], i) =>
      gsap.delayedCall(0.35 + i * 0.22, () => {
        const el = root.current
        if (el) water.current?.drop(el.clientWidth * x, el.clientHeight * y, 46, 0.9)
      }),
    )
    return () => calls.forEach((call) => call.kill())
  }, [open])

  // boias: flutuam, são empurradas pelo ponteiro, batem na borda e umas nas outras
  useEffect(() => {
    const el = root.current!
    let bodies: Body[] = []
    const place = () => {
      bodies = BOIAS.map((b, i) => {
        const [x, y] = b[compact ? 'busca' : 'livre'][el.clientWidth < 700 ? 1 : 0]
        return {
          x: el.clientWidth * x,
          y: el.clientHeight * y,
          vx: 0,
          vy: 0,
          angle: i * 40,
          spin: 0.1 * (i % 2 ? 1 : -1),
          trail: 0,
        }
      })
    }
    const paint = () =>
      bodies.forEach((b, i) => {
        const node = boias.current[i]
        if (node) node.style.transform = `translate(${b.x}px, ${b.y}px) translate(-50%, -50%) rotate(${b.angle}deg)`
      })
    const tick = (time: number, deltaMs: number) => {
      const step = Math.min(deltaMs, 40) / 16.67
      const w = el.clientWidth
      const h = el.clientHeight
      const r = (boias.current[0]?.offsetWidth ?? 120) / 2
      const p = pointer.current
      bodies.forEach((b, i) => {
        b.vx += Math.sin(time * 0.5 + i * 2.1) * 0.008 * step
        b.vy += Math.cos(time * 0.4 + i * 1.7) * 0.008 * step
        const dx = b.x - p.x
        const dy = b.y - p.y
        const distance = Math.hypot(dx, dy) || 1
        if (p.active && distance < r * 1.25) {
          const push = (1 - distance / (r * 1.25)) * 1.1 * step
          b.vx += (dx / distance) * push + p.vx * 0.03
          b.vy += (dy / distance) * push + p.vy * 0.03
          b.spin += (dx * p.vy - dy * p.vx) * 0.00025
        }
        for (const other of bodies.slice(i + 1)) {
          const ox = b.x - other.x
          const oy = b.y - other.y
          const gap = Math.hypot(ox, oy) || 1
          if (gap < r * 2) {
            const force = ((r * 2 - gap) / gap) * 0.04
            b.vx += ox * force
            b.vy += oy * force
            other.vx -= ox * force
            other.vy -= oy * force
          }
        }
        if (b.x < r) b.vx += (r - b.x) * 0.02 * step
        if (b.x > w - r) b.vx -= (b.x - w + r) * 0.02 * step
        if (b.y < r) b.vy += (r - b.y) * 0.02 * step
        if (b.y > h - r) b.vy -= (b.y - h + r) * 0.02 * step
        const drag = 0.978 ** step
        b.vx *= drag
        b.vy *= drag
        b.spin = gsap.utils.clamp(-4, 4, b.spin * 0.99 ** step)
        b.x += b.vx * step
        b.y += b.vy * step
        b.angle += b.spin * step
        const speed = Math.hypot(b.vx, b.vy)
        b.trail += speed * step
        if (b.trail > 16) {
          b.trail = 0
          water.current?.drop(b.x, b.y, r * 0.9, Math.min(speed * 0.035, 0.22))
        }
      })
      p.vx *= 0.8
      p.vy *= 0.8
      paint()
    }

    place()
    paint()
    const reset = () => {
      place()
      paint()
    }
    let lastWidth = window.innerWidth
    const onResize = () => {
      // no celular a barra do navegador muda só a altura; ignorar
      if (window.innerWidth === lastWidth) return
      lastWidth = window.innerWidth
      reset()
    }
    window.addEventListener('resize', onResize)
    if (prefersStill()) return () => window.removeEventListener('resize', onResize)
    const io = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(tick)
      if (entry.isIntersecting) gsap.ticker.add(tick)
    })
    io.observe(el)
    return () => {
      window.removeEventListener('resize', onResize)
      io.disconnect()
      gsap.ticker.remove(tick)
    }
  }, [compact])

  const locate = (event: PointerEvent) => {
    const box = root.current!.getBoundingClientRect()
    return { x: event.clientX - box.left, y: event.clientY - box.top }
  }
  const onMove = (event: PointerEvent) => {
    const { x, y } = locate(event)
    const p = pointer.current
    const jump = p.active ? Math.hypot(x - p.x, y - p.y) : 0
    if (p.active) {
      p.vx = x - p.x
      p.vy = y - p.y
    }
    Object.assign(p, { x, y, active: true })
    if (jump > 1) water.current?.drop(x, y, 20, Math.min(jump * 0.008, 0.2))
  }
  const onDown = (event: PointerEvent) => {
    const { x, y } = locate(event)
    Object.assign(pointer.current, { x, y, vx: 0, vy: 0, active: true })
    water.current?.drop(x, y, 44, 1)
  }
  // cada letra digitada na busca pinga na água
  const onInput = (event: FormEvent) => {
    const box = (event.target as HTMLElement).getBoundingClientRect()
    const area = root.current!.getBoundingClientRect()
    const x = box.left - area.left + box.width * Math.random()
    water.current?.drop(x, box.top - area.top - 14, 34, 0.7)
  }
  const onLeave = () => {
    pointer.current.active = false
  }

  return (
    <section
      className={`hero${plain ? ' hero--plain' : ''}${compact ? ' hero--busca' : ''}`}
      ref={root}
      onPointerMove={onMove}
      onPointerDown={onDown}
      onPointerLeave={onLeave}
      onPointerCancel={onLeave}
      onInput={onInput}
    >
      <canvas ref={canvas} aria-hidden="true" />
      <h1 className={plain ? undefined : 'sr-only'}>{linhas.join(' ')}</h1>
      <div className="hero__boias" aria-hidden="true">
        {BOIAS.map((b, i) => (
          <Boia
            key={b.color}
            color={b.color}
            ref={(node) => {
              boias.current[i] = node
            }}
          />
        ))}
      </div>
      {conteudo}
    </section>
  )
}

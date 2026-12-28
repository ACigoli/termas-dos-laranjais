import { useRef } from 'react'
import { useFrameWhenVisible } from '../lib/motion'

export type Jeito = 'corredeira' | 'respingo' | 'calma' | 'ondas'

/** Cada categoria tem a sua água, desenhada em canvas 2D. */
export default function Agua({ jeito, cor }: { jeito: Jeito; cor: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  useFrameWhenVisible(canvas, (time) => {
    const el = canvas.current!
    const w = el.clientWidth
    const h = el.clientHeight
    const ratio = Math.min(devicePixelRatio, 1.5)
    if (el.width !== Math.round(w * ratio) || el.height !== Math.round(h * ratio)) {
      el.width = Math.round(w * ratio)
      el.height = Math.round(h * ratio)
    }
    const c = el.getContext('2d')!
    c.setTransform(ratio, 0, 0, ratio, 0, 0)
    c.clearRect(0, 0, w, h)
    c.strokeStyle = c.fillStyle = cor
    c.lineCap = 'round'

    if (jeito === 'corredeira') {
      for (let i = 0; i < 26; i++) {
        const length = 60 + ((i * 53) % 130)
        const speed = 420 + ((i * 97) % 380)
        const y = ((time * speed + i * 211) % (h + length * 2)) - length
        const x = ((i * 83) % 100) / 100
        c.lineWidth = 5 + (i % 4) * 4
        c.beginPath()
        c.moveTo(x * w, y - length)
        c.lineTo(x * w, y)
        c.stroke()
      }
    } else if (jeito === 'respingo') {
      for (let i = 0; i < 16; i++) {
        const life = (time * (0.55 + (i % 5) * 0.09) + i * 0.37) % 1
        const x = (((i * 61) % 100) / 100) * w
        const y = h * 0.62 - Math.sin(life * Math.PI) * h * (0.22 + (i % 4) * 0.09)
        c.beginPath()
        c.arc(x, y, (7 + (i % 4) * 5) * (1 - life * 0.4), 0, 7)
        c.fill()
      }
      c.fillRect(0, h * 0.62, w, h)
    } else if (jeito === 'calma') {
      c.lineWidth = 7
      for (let i = 0; i < 6; i++) {
        const life = (time * 0.07 + i / 6) % 1
        c.globalAlpha = 1 - life
        c.beginPath()
        c.arc(w / 2, h * 0.36, life * Math.max(w, h) * 0.62, 0, 7)
        c.stroke()
      }
      c.globalAlpha = 1
    } else {
      c.lineWidth = 14
      for (let row = 0; row < 9; row++) {
        c.beginPath()
        for (let x = -20; x <= w + 20; x += 14) {
          const y = (h / 8) * row + Math.sin(x * 0.016 + time * 1.6 + row * 0.7) * 20
          c.lineTo(x, y)
        }
        c.stroke()
      }
    }
  })

  return <canvas ref={canvas} aria-hidden="true" />
}

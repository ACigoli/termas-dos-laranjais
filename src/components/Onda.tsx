import { useRef } from 'react'
import { scroll, useFrameWhenVisible } from '../lib/motion'
import { wavePath } from '../lib/wave'

/** Borda ondulada no topo de uma seção. Fica mais agitada quando a pessoa rola rápido. */
export default function Onda({ color }: { color: string }) {
  const svg = useRef<SVGSVGElement>(null)
  const path = useRef<SVGPathElement>(null)
  useFrameWhenVisible(svg, (time) => {
    const amp = 12 + Math.min(Math.abs(scroll.velocity) * 0.45, 20)
    path.current?.setAttribute('d', wavePath(window.innerWidth, 90, { y: 50, amp, phase: time * 1.4 }))
  })
  return (
    <svg className="wave" ref={svg} aria-hidden="true">
      <path ref={path} fill={color} />
    </svg>
  )
}

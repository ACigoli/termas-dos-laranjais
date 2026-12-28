type Edge = { y: number; amp: number; phase: number }

const height = (x: number, w: number, { y, amp, phase }: Edge) => {
  // comprimento de onda proporcional à tela, com limites para celular e telas largas
  const k = (Math.PI * 2) / Math.min(Math.max(w * 0.45, 260), 760)
  return y + Math.sin(x * k + phase) * amp + Math.sin(x * k * 2.3 - phase * 1.4) * amp * 0.35
}

/** Faixa de água com superfície ondulada. Sem `bottom`, a base é reta em `h`. */
export function wavePath(w: number, h: number, top: Edge, bottom?: Edge) {
  const steps = 48
  const at = (i: number) => (w * i) / steps
  let d = ''
  for (let i = 0; i <= steps; i++) d += `${i ? 'L' : 'M'}${at(i).toFixed(1)} ${height(at(i), w, top).toFixed(1)}`
  if (!bottom) return `${d}L${w} ${h}L0 ${h}Z`
  for (let i = steps; i >= 0; i--) d += `L${at(i).toFixed(1)} ${height(at(i), w, bottom).toFixed(1)}`
  return `${d}Z`
}

/** Peças para montar as cenas: tudo desenhado em canvas 2D, num quadro de 640 x 400. */
export type C = CanvasRenderingContext2D
export type Cena = {
  /** duração em segundos; sem ela, a cena é contínua */
  dur?: number
  /** momento mostrado parado, para quem prefere menos movimento */
  pose: number
  /** texto do botão que recomeça a cena */
  acao?: string
  draw: (c: C, t: number) => void
}
export type Ponto = [number, number]

export const W = 640
export const H = 400
export const TAU = Math.PI * 2
export const COR = {
  marinho: '#013e7f', piscina: '#2abdef', claro: '#8fdef8', laranja: '#f76707', sol: '#ffc233', rosa: '#e8357a',
  vermelho: '#e5303a', folha: '#1f9d63', folhaEscura: '#0b7a55', terra: '#c98b52', areia: '#ffe9bd', rocha: '#a5714a', branco: '#fff',
}

export const prender = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b)
export const fase = (t: number, a: number, b: number) => prender((t - a) / (b - a))
export const suave = (p: number) => p * p * (3 - 2 * p)
export const mix = (a: number, b: number, p: number) => a + (b - a) * p
/** número "aleatório" fixo, para a cena ser igual a cada volta */
export const sorte = (i: number) => {
  const x = Math.sin(i * 127.1 + 11.7) * 43758.5453
  return x - Math.floor(x)
}

export function linha(c: C, pts: Ponto[], cor: string, largura: number) {
  c.beginPath()
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  c.strokeStyle = cor
  c.lineWidth = largura
  c.stroke()
}
export function forma(c: C, pts: Ponto[], cor: string | CanvasGradient) {
  c.beginPath()
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
  c.closePath()
  c.fillStyle = cor
  c.fill()
}
export function oval(c: C, x: number, y: number, rx: number, ry: number, cor: string, ang = 0) {
  c.beginPath()
  c.ellipse(x, y, rx, ry, ang, 0, TAU)
  c.fillStyle = cor
  c.fill()
}
export function caixa(c: C, x: number, y: number, w: number, h: number, cor: string, r = 0) {
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fillStyle = cor
  c.fill()
}

/* ---------- cenário ---------- */

export function ceu(c: C, t: number, horizonte = 300) {
  const g = c.createLinearGradient(0, 0, 0, horizonte)
  g.addColorStop(0, '#6fd0f7')
  g.addColorStop(1, '#dff6ff')
  c.fillStyle = g
  c.fillRect(0, 0, W, H)
  for (let i = 0; i < 3; i++) {
    const x = ((i * 260 + t * 5) % (W + 200)) - 100
    const y = 40 + i * 26
    oval(c, x, y, 40, 11, 'rgba(255,255,255,.8)')
    oval(c, x + 24, y - 9, 24, 12, 'rgba(255,255,255,.8)')
  }
}
export const chao = (c: C, y: number, cor = '#5cc487') => {
  c.fillStyle = cor
  c.fillRect(0, y, W, H - y)
}
export function palmeira(c: C, x: number, y: number, h: number, t: number) {
  const topo = x + h * 0.08 + Math.sin(t * 0.9 + x) * 2
  c.lineCap = 'round'
  c.beginPath()
  c.moveTo(x, y)
  c.quadraticCurveTo(x - h * 0.05, y - h * 0.5, topo, y - h)
  c.strokeStyle = '#a87748'
  c.lineWidth = h * 0.06
  c.stroke()
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 + (i - 3.5) * 0.52 + Math.sin(t * 1.3 + i + x) * 0.04
    const l = h * 0.42
    const px = topo + Math.cos(a) * l
    const py = y - h + Math.sin(a) * l * 0.7 + l * 0.34
    c.beginPath()
    c.moveTo(topo, y - h)
    c.quadraticCurveTo(topo + Math.cos(a) * l * 0.6, y - h + Math.sin(a) * l * 0.8 - l * 0.12, px, py)
    c.strokeStyle = i % 2 ? COR.folha : '#2fb877'
    c.lineWidth = h * 0.075
    c.stroke()
  }
}
/** Mata ao fundo: uma fileira de palmeiras. `dx` desloca, para cenas que andam. */
export function mata(c: C, t: number, y = 300, dx = 0) {
  const passo = 107
  for (let i = -1; i < 8; i++) {
    const n = i + Math.floor(dx / passo)
    palmeira(c, i * passo - (((dx % passo) + passo) % passo) + sorte(n) * 40, y + 6, 92 + sorte(n + 50) * 54, t)
  }
}
export function pedras(c: C, x: number, y: number, w: number, h: number, cor = COR.rocha, semente = 1) {
  // pedra alta também é larga, senão vira espeto
  const n = Math.max(Math.round(w / Math.max(34, h * 0.62)), 2)
  for (let k = 0; k < 2; k++)
    for (let i = 0; i < n; i++) {
      const r = sorte(semente + i * 3 + k * 40)
      const px = x + ((i + 0.5) / n) * w
      const alto = h * (0.65 + r * 0.45) * (k ? 0.6 : 1)
      c.beginPath()
      c.ellipse(px, y, (w / n) * 0.78, alto, 0, Math.PI, TAU)
      c.fillStyle = cor
      c.fill()
      c.fillStyle = k ? 'rgba(255,225,180,.13)' : 'rgba(70,35,10,.16)'
      c.fill()
    }
}
export function agua(c: C, y: number, t: number, cor = COR.piscina, amp = 3, x0 = 0, x1 = W, fundo = H) {
  c.beginPath()
  c.moveTo(x0, fundo)
  for (let x = x0; x <= x1; x += 8) c.lineTo(x, y + Math.sin(x * 0.045 + t * 2.4) * amp + Math.sin(x * 0.021 - t * 1.6) * amp)
  c.lineTo(x1, fundo)
  c.closePath()
  c.fillStyle = cor
  c.fill()
  c.save()
  c.clip()
  c.lineCap = 'round'
  for (let i = 0; i < 9; i++) {
    const px = x0 + ((sorte(i) * (x1 - x0) + t * (6 + i)) % (x1 - x0))
    const py = y + 14 + sorte(i + 20) * (fundo - y - 14)
    linha(c, [[px, py], [px + 22 + sorte(i + 9) * 26, py]], 'rgba(255,255,255,.38)', 3)
  }
  c.restore()
}
/** Gotas que sobem e caem; p vai de 0 a 1. */
export function respingo(c: C, x: number, y: number, p: number, forca = 1, n = 22) {
  if (p <= 0 || p >= 1) return
  for (let i = 0; i < n; i++) {
    const vx = (sorte(i) - 0.5) * 190 * forca
    const vy = (90 + sorte(i + 60) * 150) * forca
    const q = p * 1.15
    const py = y - vy * q + 210 * forca * q * q
    if (py > y + 4) continue
    oval(c, x + vx * q, py, (2 + sorte(i + 30) * 4) * (1 - p * 0.5), (2 + sorte(i + 30) * 5) * (1 - p * 0.5), i % 3 ? '#fff' : '#bdeefc')
  }
}
/** Jato de água entre dois pontos, com queda. */
export function jato(c: C, x0: number, y0: number, x1: number, y1: number, arco: number, t: number, largura = 6) {
  c.lineCap = 'round'
  for (let i = 0; i < 16; i++) {
    const p = (i / 16 + t * 1.5) % 1
    oval(c, mix(x0, x1, p), mix(y0, y1, p) - Math.sin(p * Math.PI) * arco, largura * (0.4 + p * 0.7), largura * (0.4 + p * 0.7), i % 3 ? 'rgba(255,255,255,.92)' : 'rgba(143,222,248,.95)')
  }
}
/** Cortina de água caindo. */
export function cortina(c: C, x: number, y0: number, w: number, y1: number, t: number) {
  c.fillStyle = 'rgba(214,244,255,.75)'
  c.fillRect(x, y0, w, y1 - y0)
  c.lineCap = 'round'
  for (let i = 0; i < w / 5; i++) {
    const px = x + 3 + i * 5
    const p = (t * 1.6 + sorte(i)) % 1
    const py = mix(y0, y1 - 14, p)
    linha(c, [[px, py], [px, py + 14]], '#fff', 3)
  }
  for (let i = 0; i < 6; i++) oval(c, x + sorte(i) * w, y1 - Math.abs(Math.sin(t * 6 + i)) * 8, 6, 5, '#fff')
}
export function bolhas(c: C, x: number, y: number, w: number, h: number, t: number, n = 24) {
  for (let i = 0; i < n; i++) {
    const p = (t * (0.5 + sorte(i) * 0.5) + sorte(i + 5)) % 1
    oval(c, x + sorte(i + 11) * w + Math.sin(t * 3 + i) * 3, y + h * (1 - p), 3 + p * 5, 2.5 + p * 4, `rgba(255,255,255,${0.35 + p * 0.5})`)
  }
}
export function vapor(c: C, x: number, y: number, w: number, t: number, n = 6, forca = 1) {
  for (let i = 0; i < n; i++) {
    const p = (t * 0.28 * forca + i / n) % 1
    oval(c, x + sorte(i) * w + Math.sin(t + i) * 8, y - p * 90, 10 + p * 24, 8 + p * 16, `rgba(255,255,255,${0.42 * (1 - p)})`)
  }
}
/** Cobertura de palha, comum nas piscinas do parque. */
export function quiosque(c: C, x: number, y: number, w: number, base: number, poste = '#1d7fc4') {
  for (let i = 0; i <= 3; i++) caixa(c, x + 14 + (i * (w - 36)) / 3, y, 8, base - y, poste)
  forma(c, [[x - 10, y + 10], [x + 22, y - 24], [x + w - 22, y - 24], [x + w + 10, y + 10]], '#a98556')
  for (let i = 0; i < w / 9; i++) linha(c, [[x + i * 9, y + 6], [x + i * 9 - 2, y + 15]], '#8a693f', 4)
}

/* ---------- pessoas ---------- */

// ângulos em radianos, no sentido do relógio: 0 aponta para cima
type Pose = { t: number; b: [number, number]; p: [[number, number], [number, number]]; braco?: number }
export const POSE = {
  pe: { t: 0, b: [2.8, 3.5], p: [[3.0, 3.1], [3.3, 3.2]] },
  festa: { t: 0, b: [0.5, -0.5], p: [[3.0, 3.1], [3.3, 3.2]] },
  sentado: { t: -0.25, b: [0.55, -0.35], p: [[1.35, 1.75], [1.5, 1.9]] },
  segurando: { t: -0.2, b: [2.2, 2.4], p: [[1.35, 1.75], [1.5, 1.9]] },
  costas: { t: -1.32, b: [1.1, 0.8], p: [[1.62, 1.58], [1.52, 1.6]], braco: 0.55 },
  bruco: { t: 1.35, b: [1.25, 1.5], p: [[-1.6, -1.5], [-1.5, -1.6]] },
  cruzado: { t: 0, b: [0.9, -0.9], p: [[3.08, 3.14], [3.2, 3.14]], braco: 0.4 },
  surfe: { t: 0.22, b: [1.55, -1.2], p: [[2.35, 3.35], [3.95, 3.05]] },
  empurrando: { t: 0.42, b: [1.55, 1.75], p: [[2.7, 3.2], [3.6, 3.75]] },
  relaxado: { t: -0.72, b: [1.75, 2.1], p: [[1.4, 1.7], [1.55, 1.75]], braco: 0.75 },
  pendurado: { t: 0, b: [0.14, -0.14], p: [[2.75, 3.3], [2.95, 3.5]] },
} satisfies Record<string, Pose>

export const GENTE = [
  { pele: '#8a5638', roupa: '#2a6fd6', cabelo: '#24150f', maio: false },
  { pele: '#c98a5e', roupa: '#a44bd1', cabelo: '#2b1a12', maio: true },
  { pele: '#f0c4a0', roupa: '#e8357a', cabelo: '#8a4b20', maio: true },
  { pele: '#e2ab80', roupa: '#17a566', cabelo: '#33211a', maio: false },
  { pele: '#5d3a28', roupa: '#ffc233', cabelo: '#170e0a', maio: true },
  { pele: '#f3cfae', roupa: '#013e7f', cabelo: '#d9d5cf', maio: false },
]

type Pessoa = { quem?: number; pose?: Pose; ang?: number; s?: number; vira?: boolean; camisa?: string; bone?: boolean }
/** (x, y) é o quadril. */
export function pessoa(c: C, x: number, y: number, { quem = 0, pose = POSE.pe, ang = 0, s = 1, vira = false, camisa, bone }: Pessoa = {}) {
  const g = GENTE[quem % GENTE.length]
  c.save()
  c.translate(x, y)
  c.rotate(ang)
  c.scale(vira ? -s : s, s)
  c.lineCap = c.lineJoin = 'round'
  const dir = (a: number, l: number): Ponto => [Math.sin(a) * l, -Math.cos(a) * l]
  const [ox, oy] = dir(pose.t, 23)
  const perna = ([a, b]: [number, number]) => {
    const [jx, jy] = dir(a, 17)
    const [dx, dy] = dir(b, 17)
    linha(c, [[0, 0], [jx, jy], [jx + dx, jy + dy]], g.pele, 8)
    linha(c, [[0, 0], [jx * 0.55, jy * 0.55]], camisa ? COR.marinho : g.roupa, 10)
  }
  const braco = (a: number) => {
    const [dx, dy] = dir(a, 27 * (pose.braco ?? 1))
    linha(c, [[ox, oy], [ox + dx, oy + dy]], g.pele, 6.5)
    if (camisa) linha(c, [[ox, oy], [ox + dx * 0.35, oy + dy * 0.35]], camisa, 9)
  }
  perna(pose.p[0])
  braco(pose.b[0])
  const [hx, hy] = dir(pose.t, 37)
  if (g.maio) {
    const [qx, qy] = dir(pose.t - 0.22, 27)
    oval(c, qx, qy, 6, 11, g.cabelo, pose.t)
  }
  linha(c, [[0, 0], [ox, oy]], camisa ?? (g.maio ? g.roupa : g.pele), 14)
  perna(pose.p[1])
  oval(c, hx, hy, 9.5, 10, g.pele)
  c.beginPath()
  c.arc(hx, hy - 0.5, 10.5, pose.t + Math.PI * 0.95, pose.t + Math.PI * 1.95)
  c.fillStyle = bone ? COR.laranja : g.cabelo
  c.fill()
  // olho e sorriso, virados para a frente
  const [ex, ey] = [Math.cos(pose.t), Math.sin(pose.t)]
  oval(c, hx + ex * 4.5, hy + ey * 4.5 + 0.5, 1.3, 1.6, '#1b1b1b')
  c.beginPath()
  c.arc(hx + ex * 4, hy + ey * 4 + 3.5, 2.6, 0.1, 2.5)
  c.strokeStyle = '#fff'
  c.lineWidth = 1.6
  c.stroke()
  braco(pose.b[1])
  c.restore()
}
/** Monitor do parque. empurrao: 0 parado, 1 com os braços estendidos. */
export function monitor(c: C, x: number, y: number, empurrao = 0, vira = false) {
  const a = POSE.pe
  const b = POSE.empurrando
  const m = (i: number, j: number) => mix(i, j, empurrao)
  pessoa(c, x, y, {
    quem: 3, vira, camisa: COR.laranja, bone: true,
    pose: { t: m(a.t, b.t), b: [m(2.6, b.b[0]), m(3.0, b.b[1])], p: [[m(3, 2.7), m(3.1, 3.2)], [m(3.3, 3.6), m(3.2, 3.6)]] },
  })
}

/* ---------- boias ---------- */

export function boia(c: C, x: number, y: number, r: number, cor: string, ang = 0) {
  c.save()
  c.translate(x, y)
  c.rotate(ang)
  caixa(c, -r, -r * 0.3, r * 2, r * 0.62, cor, r * 0.31)
  caixa(c, -r * 0.82, -r * 0.2, r * 1.3, r * 0.12, 'rgba(255,255,255,.55)', 4)
  caixa(c, -r, r * 0.08, r * 2, r * 0.24, 'rgba(0,30,70,.14)', r * 0.12)
  c.restore()
}
/** Boia com gente em cima: uma, duas (dupla) ou seis pessoas. (x, y) é a base. */
export function boiaCheia(c: C, x: number, y: number, ang: number, quem: number[], cor: string, festa = true, vira = false) {
  const dupla = quem.length === 2
  const r = quem.length > 2 ? 58 : dupla ? 40 : 27
  c.save()
  c.translate(x, y)
  c.rotate(ang)
  if (vira) c.scale(-1, 1)
  const pose = festa ? POSE.sentado : POSE.segurando
  if (quem.length > 2) {
    quem.forEach((q, i) => pessoa(c, mix(-r * 0.74, r * 0.7, i / (quem.length - 1)), -r * 0.42, { quem: q, s: 0.72, pose, vira: i > (quem.length - 1) / 2 }))
    boia(c, 0, -r * 0.3, r, cor)
  } else {
    boia(c, 0, -r * 0.3, r, cor)
    quem.forEach((q, i) => pessoa(c, dupla ? 4 - i * 25 : -5, -r * 0.62, { quem: q, s: 0.86, pose: i ? POSE.segurando : pose }))
  }
  c.restore()
}
/** Boia vista de cima. */
export function boiaDeCima(c: C, x: number, y: number, r: number, cor: string, ang: number, quem: number[]) {
  c.save()
  c.translate(x, y)
  c.rotate(ang)
  const n = quem.length > 1 ? 2 : 1
  for (let k = 0; k < n; k++) {
    const cx = n > 1 ? (k ? -r * 0.85 : r * 0.85) : 0
    c.beginPath()
    c.arc(cx, 0, r * 0.72, 0, TAU)
    c.strokeStyle = cor
    c.lineWidth = r * 0.56
    c.stroke()
    c.beginPath()
    c.arc(cx, 0, r * 0.72, 3.5, 4.6)
    c.strokeStyle = 'rgba(255,255,255,.7)'
    c.lineWidth = r * 0.12
    c.stroke()
    corpoDeCima(c, cx, 0, 0, quem[k], r / 24)
  }
  c.restore()
}
/** Pessoa deitada vista de cima, com os pés para a direita. */
export function corpoDeCima(c: C, x: number, y: number, ang: number, quem: number, s = 1) {
  const g = GENTE[quem % GENTE.length]
  c.save()
  c.translate(x, y)
  c.rotate(ang)
  c.scale(s, s)
  c.lineCap = 'round'
  linha(c, [[2, -4], [26, -5]], g.pele, 6)
  linha(c, [[2, 4], [26, 5]], g.pele, 6)
  linha(c, [[-10, -8], [2, -17]], g.pele, 5)
  linha(c, [[-10, 8], [2, 17]], g.pele, 5)
  linha(c, [[-11, 0], [2, 0]], g.maio ? g.roupa : g.pele, 15)
  linha(c, [[2, -2], [8, -2]], g.roupa, 9)
  linha(c, [[2, 3], [8, 3]], g.roupa, 9)
  oval(c, -23, 0, 8.5, 8, g.cabelo)
  oval(c, -20, 0, 6.5, 6.5, g.pele)
  c.restore()
}

/* ---------- percursos ---------- */

export type Trilho = { pts: { x: number; y: number; a: number; s: number }[]; total: number; em: (s: number) => { x: number; y: number; a: number } }

/** Curva suave que passa pelos pontos dados (Catmull-Rom), com posição e ângulo por distância. */
export function trilho(base: Ponto[]): Trilho {
  const pts: Trilho['pts'] = []
  const p = [base[0], ...base, base[base.length - 1]]
  for (let i = 1; i < p.length - 2; i++)
    for (let k = 0; k < 24; k++) {
      const u = k / 24
      const f = (j: 0 | 1) =>
        0.5 * (2 * p[i][j] + (p[i + 1][j] - p[i - 1][j]) * u + (2 * p[i - 1][j] - 5 * p[i][j] + 4 * p[i + 1][j] - p[i + 2][j]) * u * u + (3 * p[i][j] - p[i - 1][j] - 3 * p[i + 1][j] + p[i + 2][j]) * u ** 3)
      pts.push({ x: f(0), y: f(1), a: 0, s: 0 })
    }
  const fim = base[base.length - 1]
  pts.push({ x: fim[0], y: fim[1], a: 0, s: 0 })
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(i - 1, 0)]
    const b = pts[Math.min(i + 1, pts.length - 1)]
    pts[i].a = Math.atan2(b.y - a.y, b.x - a.x)
    if (i) pts[i].s = pts[i - 1].s + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
  }
  const total = pts[pts.length - 1].s
  return {
    pts,
    total,
    em(s) {
      const alvo = prender(s, 0, total)
      let a = 0
      let b = pts.length - 1
      while (b - a > 1) {
        const m = (a + b) >> 1
        if (pts[m].s <= alvo) a = m
        else b = m
      }
      const u = (alvo - pts[a].s) / (pts[b].s - pts[a].s || 1)
      let da = pts[b].a - pts[a].a
      if (da > Math.PI) da -= TAU
      if (da < -Math.PI) da += TAU
      return { x: mix(pts[a].x, pts[b].x, u), y: mix(pts[a].y, pts[b].y, u), a: pts[a].a + da * u }
    },
  }
}
/** Descida com gravidade: devolve a distância percorrida em cada instante. */
export function corrida(tr: Trilho, { g = 420, atrito = 0.55, minimo = 70, v0 = 40 } = {}) {
  const passos: number[] = []
  let s = 0
  let v = v0
  while (s < tr.total && passos.length < 1500) {
    passos.push(s)
    v = Math.max(v + (g * Math.sin(tr.em(s).a) - atrito * v) / 60, minimo)
    s += v / 60
  }
  passos.push(tr.total)
  return { dur: passos.length / 60, vfim: v, em: (t: number) => passos[prender(Math.floor(t * 60), 0, passos.length - 1)] }
}
export function tracar(c: C, tr: Trilho, cor: string, largura: number, dx = 0, dy = 0, tracejado?: number[], desloca = 0) {
  c.save()
  c.translate(dx, dy)
  c.beginPath()
  tr.pts.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)))
  c.lineCap = 'butt'
  c.lineJoin = 'round'
  if (tracejado) c.setLineDash(tracejado)
  c.lineDashOffset = desloca
  c.strokeStyle = cor
  c.lineWidth = largura
  c.stroke()
  c.restore()
}

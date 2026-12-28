import {
  agua, boiaCheia, boiaDeCima, caixa, ceu, chao, COR, corpoDeCima, corrida, cortina, fase, forma, linha, mata, mix, monitor, oval,
  palmeira, pedras, pessoa, POSE, prender, respingo, sorte, suave, TAU, tracar, trilho, W, H, type C, type Cena, type Ponto,
} from './kit'

type Quem = 'costas' | 'boia' | 'dupla' | 'tapete' | 'bote'
type Opcoes = {
  pts: Ponto[]
  cor: string
  cor2?: string
  largura?: number
  fechado?: boolean
  quem: Quem
  corBoia?: string
  torre?: string
  /** distância deslizada sobre a piscina depois da saída */
  deslize?: number
  minimo?: number
  /** cor da água da piscina */
  piscina?: string
  fundo?: (c: C, t: number) => void
  frente?: (c: C, t: number) => void
}

const NIVEL = 348

function torreDe(c: C, x: number, y: number, cor: string) {
  for (const px of [6, x + 8]) caixa(c, px, y + 10, 9, NIVEL - y, cor)
  for (let py = y + 40; py < NIVEL; py += 56) {
    linha(c, [[10, py], [x + 12, py + 40]], cor, 4)
    linha(c, [[x + 12, py], [10, py + 40]], cor, 4)
  }
  caixa(c, 0, y + 8, x + 22, 10, cor)
  forma(c, [[-14, y - 72], [x * 0.5, y - 104], [x + 26, y - 72], [x + 14, y - 64], [-6, y - 64]], '#b8452c')
  caixa(c, 8, y - 66, 5, 76, cor)
}

/** Toboágua visto de lado: espera no topo, empurrão do monitor, descida e mergulho. */
export function toboagua(o: Opcoes): Cena {
  // com torre, o topo desce um pouco para o monitor e o telhado caberem no quadro
  const topo = Math.min(...o.pts.map((p) => p[1]))
  const k = o.torre !== undefined && topo < 112 ? (NIVEL - 112) / (NIVEL - topo) : 1
  const pts = o.pts.map(([x, y]): Ponto => [x, NIVEL - (NIVEL - y) * k])
  const tr = trilho(pts)
  const co = corrida(tr, { minimo: o.minimo ?? 80 })
  const [x0, y0] = pts[0]
  const [xf, yf] = pts[pts.length - 1]
  const largura = o.largura ?? 26
  const deslize = o.deslize ?? 46
  const SAI = 1.7
  const CHEGA = SAI + co.dur
  const dur = CHEGA + 2.6
  const beira = xf - 70

  const quem = (c: C, x: number, y: number, a: number, festa: boolean) => {
    if (o.quem === 'bote') boiaCheia(c, x, y + 4, a, [0, 2, 1, 3, 4, 5], o.corBoia ?? COR.sol, festa)
    else if (o.quem === 'dupla') boiaCheia(c, x, y + 4, a, [0, 1], o.corBoia ?? COR.vermelho, festa)
    else if (o.quem === 'boia') boiaCheia(c, x, y + 4, a, [2], o.corBoia ?? COR.sol, festa)
    else if (o.quem === 'tapete') {
      c.save()
      c.translate(x, y)
      c.rotate(a)
      caixa(c, -32, -7, 74, 9, COR.sol, 5)
      pessoa(c, 0, -11, { quem: 0, pose: POSE.bruco, s: 0.9 })
      c.restore()
    } else pessoa(c, x + Math.sin(a) * 6, y - Math.cos(a) * 6, { quem: 0, pose: POSE.costas, ang: a, s: 0.9 })
  }

  return {
    dur,
    pose: SAI + co.dur * 0.55,
    acao: 'Descer de novo',
    draw(c, t) {
      ceu(c, t)
      mata(c, t, 318)
      chao(c, 314)
      o.fundo?.(c, t)
      agua(c, NIVEL - 14, t, '#1ba6da', 2, beira)
      if (o.torre !== undefined) torreDe(c, x0, y0, o.torre)
      for (let s = 90; s < tr.total - 60; s += 95) {
        const p = tr.em(s)
        if (p.y < NIVEL - 40) caixa(c, p.x - 4, p.y, 8, NIVEL - p.y, '#e8eef2')
      }

      const s = co.em(t - SAI)
      const p = tr.em(s)
      const descendo = t < CHEGA
      const vibra = t < SAI ? Math.sin(t * 9) * 1.5 * fase(t, 0.4, 1) : 0

      if (o.fechado) {
        if (t < SAI) quem(c, x0 + 6 + vibra, y0 - 2, 0, false)
        tracar(c, tr, o.cor, largura + 14)
        if (o.cor2) tracar(c, tr, o.cor2, largura + 14, 0, 0, [30, 30])
        tracar(c, tr, 'rgba(255,255,255,.35)', 6, 0, -largura * 0.3)
        tracar(c, tr, 'rgba(0,30,70,.16)', 8, 0, largura * 0.42)
        if (t >= SAI && descendo) {
          // dentro do tubo, a silhueta aparece como contra a luz
          c.save()
          c.globalAlpha = 0.62
          quem(c, p.x, p.y + 9, p.a, true)
          c.restore()
        }
      } else {
        tracar(c, tr, o.cor, 14, 0, -8)
        tracar(c, tr, 'rgba(0,30,70,.22)', 14, 0, -8)
        tracar(c, tr, '#d9f5ff', 9, 0, 0)
        tracar(c, tr, '#ffffff', 4, 0, -1, [14, 26], -t * 190)
        if (descendo) quem(c, p.x + vibra, p.y, p.a, t > SAI + 0.3)
        tracar(c, tr, o.cor, largura * 0.62, 0, largura * 0.38)
        if (o.cor2) tracar(c, tr, o.cor2, largura * 0.62, 0, largura * 0.38, [30, 30])
        if (t > SAI && descendo) {
          for (let i = 0; i < 9; i++) {
            const q = tr.em(s - 14 - i * 8)
            oval(c, q.x, q.y - 8 - sorte(i + Math.floor(t * 20)) * 16, 3.5 - i * 0.25, 3.5 - i * 0.25, '#fff')
          }
        }
      }
      if (o.torre !== undefined) monitor(c, x0 - 40 + 10 * fase(t, 1.2, SAI), y0 - 28, suave(fase(t, 0.9, 1.4)) * (1 - fase(t, 2, 2.5)))

      if (!descendo) {
        const q = t - CHEGA
        const x = xf + deslize * (1 - (1 - fase(q, 0, 1.3)) ** 2)
        const y = yf + Math.sin(q * 5) * 3 + (o.quem === 'costas' ? 8 : 0)
        if (o.quem === 'costas') pessoa(c, x, NIVEL + 12 - 12 * suave(fase(q, 0.25, 0.7)), { quem: 0, pose: POSE.festa })
        else quem(c, x, Math.max(y, NIVEL - 2), 0, true)
      }
      agua(c, NIVEL, t, o.piscina ?? COR.piscina, 3, beira)
      respingo(c, xf + 16, NIVEL, fase(t, CHEGA - 0.05, CHEGA + 1.1), o.quem === 'bote' ? 1.25 : 1, 34)
      if (o.quem === 'tapete') respingo(c, xf + 90, NIVEL, fase(t, CHEGA + 0.25, CHEGA + 1.2), 0.6)
      o.frente?.(c, t)
    },
  }
}

/** Percurso visto de cima, como nas fotos aéreas do parque. */
export function deCima(o: { pts: Ponto[]; cor: string; borda: string; cor2?: string; largura?: number; quem: 'costas' | 'dupla' | 'boia'; corBoia?: string; piscina: [number, number, number]; v?: number }): Cena {
  const tr = trilho(o.pts)
  const v = o.v ?? 175
  const DESCE = tr.total / v
  const larg = o.largura ?? 44
  const [px, py, pr] = o.piscina
  const fim = tr.em(tr.total)
  const plantas: Ponto[] = []
  for (let i = 0; i < 400 && plantas.length < 15; i++) {
    const x = sorte(i) * W
    const y = sorte(i + 500) * H
    if (tr.pts.every((p) => Math.hypot(p.x - x, p.y - y) > 60) && Math.hypot(px - x, py - y) > pr + 34 && plantas.every((q) => Math.hypot(q[0] - x, q[1] - y) > 56)) plantas.push([x, y])
  }
  return {
    dur: DESCE + 2.2,
    pose: DESCE * 0.55,
    acao: 'Descer de novo',
    draw(c, t) {
      c.fillStyle = COR.folhaEscura
      c.fillRect(0, 0, W, H)
      oval(c, px, py, pr + 12, pr + 12, COR.areia)
      oval(c, px, py, pr, pr, COR.piscina)
      for (let i = 0; i < 3; i++) {
        c.beginPath()
        c.arc(px, py, ((t * 16 + (i * pr) / 3) % pr) + 1, 0, TAU)
        c.strokeStyle = 'rgba(255,255,255,.3)'
        c.lineWidth = 4
        c.stroke()
      }
      plantas.forEach(([x, y], i) => {
        for (const [d, cor] of [[7, '#075a3e'], [0, i % 2 ? '#3cc07f' : '#2fae70']] as const)
          for (let k = 0; k < 8; k++) {
            const a = k * 0.785 + i + Math.sin(t + i) * 0.03
            c.beginPath()
            c.ellipse(x + d + Math.cos(a) * 14, y + d + Math.sin(a) * 14, 15, 5, a, 0, TAU)
            c.fillStyle = cor
            c.fill()
          }
      })
      tracar(c, tr, 'rgba(0,40,25,.4)', larg, 10, 16)
      // desenha em pedaços para o cruzamento mostrar quem passa por cima
      tracar(c, tr, o.borda, larg)
      if (o.cor2) tracar(c, tr, o.cor2, larg, 0, 0, [28, 28])
      tracar(c, tr, o.cor, larg - 14)
      tracar(c, tr, 'rgba(255,255,255,.7)', 4, 0, 0, [18, 40], -t * 240)
      const s = prender(t * v, 0, tr.total)
      const p = tr.em(s)
      const q = fase(t, DESCE, DESCE + 1.2)
      const solto = suave(q)
      const x = mix(p.x, mix(fim.x, px, 0.55), solto)
      const y = mix(p.y, mix(fim.y, py, 0.55), solto)
      const a = p.a + solto * 2 + (o.quem === 'costas' ? 0 : Math.sin(t * 1.7) * 0.5)
      if (t < DESCE) for (let i = 1; i < 7; i++) {
        const r = tr.em(s - 22 - i * 7)
        oval(c, r.x + (sorte(i) - 0.5) * 16, r.y + (sorte(i + 8) - 0.5) * 16, 4, 4, 'rgba(255,255,255,.8)')
      }
      if (o.quem === 'costas') corpoDeCima(c, x, y, a, 0, 0.95)
      else boiaDeCima(c, x, y, 21, o.corBoia ?? COR.vermelho, a, o.quem === 'dupla' ? [0, 1] : [2])
      if (q > 0 && q < 1) {
        c.beginPath()
        c.arc(fim.x, fim.y, 14 + q * 60, 0, TAU)
        c.strokeStyle = `rgba(255,255,255,${1 - q})`
        c.lineWidth = 9
        c.stroke()
      }
    },
  }
}

/**
 * Asa Delta: o half pipe laranja. Começa de perto, com o monitor empurrando a boia dupla de leve;
 * a câmera se afasta, a boia vai e volta e, no fim, escorrega até a piscina.
 */
export function asaDelta(): Cena {
  const CX = 350
  const MEIA = 236
  const perfil = (u: number): Ponto => [CX + u * MEIA, 330 - 212 * Math.abs(u) ** 2.25]
  const base: Ponto[] = []
  for (let i = 0; i <= 40; i++) base.push(perfil(i / 20 - 1))
  const tr = trilho(base)
  const meio = tr.total / 2
  const PROF = 54
  const [BX, BY] = perfil(-1)
  const PISO = BY - 26

  // vai e vem: gravidade ao longo da curva, com atrito da água
  const EMPURRA = 3.2
  const INICIO = 30
  const passos: number[] = []
  let s = INICIO
  let v = 60
  while (passos.length < 60 * 14) {
    passos.push(s)
    v += (400 * Math.sin(tr.em(s).a) - 0.58 * v) / 60
    s = prender(s + v / 60, 0, tr.total)
    if (passos.length > 60 * 6 && Math.abs(v) < 45 && Math.abs(s - meio) < 24) break
  }
  const DESCE = EMPURRA + passos.length / 60 + 0.3
  const ultimo = tr.em(passos[passos.length - 1])
  const onde = (t: number) => passos[prender(Math.floor((t - EMPURRA) * 60), 0, passos.length - 1)]

  return {
    dur: DESCE + 4.4,
    pose: 2.3,
    acao: 'Empurrar de novo',
    draw(c, t) {
      const q = Math.max(t - DESCE, 0)
      const rampa = fase(q, 0, 1.25) ** 2
      const cam = suave(fase(q, 0.1, 1.5)) * 276
      const zoom = mix(1.95, 1, suave(fase(t, EMPURRA - 0.1, EMPURRA + 1.1)))
      ceu(c, t)
      c.save()
      c.translate(0, mix(0, 200 - 74 * 1.95, (zoom - 1) / 0.95) - cam)
      c.scale(zoom, zoom)
      mata(c, t, 344)
      c.fillStyle = '#b5563c'
      c.fillRect(0, 340, W, 400)
      // estrutura de metal
      for (const lado of [-1, 1])
        for (const u of [0.62, 0.8, 1]) {
          const [x, y] = perfil(u * lado)
          caixa(c, x - 4, y, 8, 350 - y, '#cfd8de')
          linha(c, [[x, y + 24], [x - lado * 50, 344]], '#cfd8de', 5)
        }
      // a pista: borda de trás, superfície e borda da frente
      const atras = tr.pts.map((p): Ponto => [p.x, p.y - PROF])
      const frente = tr.pts.map((p): Ponto => [p.x, p.y])
      const pista = [...atras, ...frente.slice().reverse()]
      forma(c, pista, '#f9761b')
      c.save()
      c.beginPath()
      pista.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)))
      c.clip()
      for (let i = 0; i < 4; i++) tracar(c, tr, 'rgba(255,255,255,.4)', 3, 0, -10 - i * 11, [22 + i * 6, 46], -t * (90 + i * 25))
      c.restore()
      c.lineJoin = c.lineCap = 'round'
      linha(c, atras, '#d9540a', 5)

      // rampa de saída, na frente do half pipe
      forma(c, [[CX - 46, 328], [CX + 46, 328], [CX + 64, 600], [CX - 64, 600]], '#1d8fd0')
      forma(c, [[CX - 36, 328], [CX + 36, 328], [CX + 52, 600], [CX - 52, 600]], COR.claro)
      for (let i = 0; i < 9; i++) {
        const p = (t * 0.9 + i / 9) % 1
        const x = CX + (sorte(i) - 0.5) * 60
        linha(c, [[x, 332 + p * 240], [x, 348 + p * 240]], '#fff', 4)
      }

      // plataforma
      caixa(c, 0, PISO, BX + 6, 10, '#6b7d8a')
      caixa(c, 6, PISO + 10, 7, 340 - PISO, '#cfd8de')
      caixa(c, 60, PISO + 10, 7, 340 - PISO, '#cfd8de')

      // três empurrõezinhos de leve, e o último solta a boia
      const ritmo = t < 2.5 ? Math.max(Math.sin((t - 0.5) * 4.7), 0) * fase(t, 0.5, 0.7) : 0
      const solta = fase(t, 2.65, EMPURRA)
      const s = onde(t)
      const p = tr.em(s)
      const alvo = tr.em(INICIO)
      const forca = Math.max(ritmo * 0.75 + 0.2 * fase(t, 0.3, 0.6), suave(solta)) * (1 - fase(t, EMPURRA + 0.5, EMPURRA + 1.1))
      const passo = ritmo * 5 + suave(solta) * 20
      monitor(c, 17 + passo, PISO - 34, forca)

      if (t < EMPURRA) {
        // apoiada na beira; no fim tomba para dentro da curva
        const x = mix(72 + ritmo * 6, alvo.x, suave(solta))
        const y = mix(PISO - 1, alvo.y - 20, solta ** 2)
        boiaCheia(c, x, y, ritmo * 0.05 + alvo.a * solta ** 2, [0, 1], COR.vermelho, solta > 0.2)
      } else if (q === 0) {
        const vel = (onde(t + 0.05) - onde(t - 0.05)) / 0.1
        const rapido = Math.min(Math.abs(vel) / 300, 1)
        const sopro = Math.floor(t * 24)
        for (let i = 0; i < 20 * rapido; i++) {
          const r = tr.em(s - Math.sign(vel) * (28 + i * 6))
          oval(c, r.x + (sorte(i + sopro) - 0.5) * 12, r.y - 24 - sorte(i + 7 + sopro) * 28, 4.5 - i * 0.13, 4.5 - i * 0.13, 'rgba(255,255,255,.9)')
        }
        boiaCheia(c, p.x, p.y - 20, p.a, [0, 1], COR.vermelho)
      }
      // a borda da frente passa por cima, menos na saída
      for (const lado of [-1, 1]) linha(c, frente.filter(([x]) => (x - CX) * lado > 46), '#f76707', 9)

      if (q > 0) {
        agua(c, 598, t, COR.piscina, 4, 0, W, 720)
        const x = CX + mix(ultimo.x - CX, 0, fase(q, 0, 0.4)) + 26 * suave(fase(q, 1.3, 3))
        const y = mix(ultimo.y - 20, 622, rampa) + Math.sin(q * 4) * 3 * fase(q, 1.25, 1.6)
        c.save()
        c.translate(x, y)
        c.scale(1 + rampa * 0.4, 1 + rampa * 0.4)
        boiaCheia(c, 0, 0, mix(ultimo.a, 0, fase(q, 0, 0.3)) + Math.sin(q * 3) * 0.05, [0, 1], COR.vermelho)
        c.restore()
        if (rampa === 1) agua(c, 622, t + 1, 'rgba(42,189,239,.8)', 3, 0, W, 720)
        respingo(c, x, 618, fase(q, 1.15, 2.4), 1.4, 46)
      }
      c.restore()
    },
  }
}

/** Lendário: na cápsula, a pessoa cruza os braços, espera as luzes e o chão abre. */
export function capsula(): Cena {
  const tr = trilho([[150, 150], [152, 220], [176, 290], [250, 322], [330, 290], [340, 220], [280, 200], [250, 258], [320, 330], [440, 340], [540, 346]])
  const ABRE = 3.2
  const co = corrida(tr, { g: 620, v0: 180, minimo: 210 })
  const CHEGA = ABRE + 0.28 + co.dur
  return {
    dur: CHEGA + 2.2,
    pose: 2,
    acao: 'Abrir o chão de novo',
    draw(c, t) {
      ceu(c, t)
      mata(c, t, 318)
      chao(c, 314)
      agua(c, NIVEL - 14, t, '#1ba6da', 2, 470)
      for (const x of [40, 104, 196, 250]) caixa(c, x, 138, 9, 220, '#c4552b')
      for (let y = 170; y < 330; y += 60) linha(c, [[44, y], [250, y + 48]], '#c4552b', 4)
      caixa(c, 20, 130, 250, 12, '#c4552b')
      forma(c, [[10, 26], [145, -14], [280, 26], [262, 36], [28, 36]], '#b8452c')
      caixa(c, 30, 34, 6, 98, '#c4552b')
      caixa(c, 252, 34, 6, 98, '#c4552b')

      const cai = fase(t, ABRE, ABRE + 0.28)
      const aberto = fase(t, ABRE - 0.05, ABRE + 0.12) * (1 - fase(t, ABRE + 1.6, ABRE + 2))
      tracar(c, tr, COR.laranja, 42)
      tracar(c, tr, COR.sol, 42, 0, 0, [34, 34])
      tracar(c, tr, 'rgba(255,255,255,.4)', 7, -4, -10)
      // cápsula transparente
      caixa(c, 122, 38, 56, 94, 'rgba(255,255,255,.4)', 24)
      if (cai < 1) {
        const medo = t > 1.2 && t < ABRE ? Math.sin(t * 34) * 0.8 : 0
        pessoa(c, 150 + medo, 96 + cai * cai * 70, { quem: 0, pose: cai > 0 ? POSE.pendurado : POSE.cruzado })
      }
      caixa(c, 121, 36, 58, 98, 'rgba(120,220,250,.25)', 24)
      c.strokeStyle = '#fff'
      c.lineWidth = 4
      c.beginPath()
      c.roundRect(122, 38, 56, 94, 24)
      c.stroke()
      c.save()
      c.translate(124, 133)
      c.rotate(aberto * 1.45)
      caixa(c, 0, -3, 53, 7, COR.marinho, 3)
      c.restore()
      // contagem: três luzes acendem, depois tudo verde
      for (let i = 0; i < 3; i++) oval(c, 208, 58 + i * 20, 7, 7, t > ABRE - 0.1 && t < ABRE + 1.6 ? '#22c55e' : t > 0.8 + i * 0.8 && t < ABRE ? '#ff3b30' : '#6b4a3c')
      monitor(c, 78, 96, 0.35 * fase(t, 2.4, 3) * (1 - fase(t, 3.6, 4)))

      if (t > ABRE + 0.28 && t < CHEGA) {
        const p = tr.em(co.em(t - ABRE - 0.28))
        c.save()
        c.globalAlpha = 0.65
        pessoa(c, p.x, p.y + 4, { quem: 0, pose: POSE.costas, ang: p.a, s: 0.9 })
        c.restore()
      }
      if (t >= CHEGA) pessoa(c, 566, NIVEL + 12 - 12 * suave(fase(t, CHEGA + 0.25, CHEGA + 0.7)), { quem: 0, pose: POSE.festa })
      agua(c, NIVEL, t, COR.piscina, 3, 470)
      respingo(c, 558, NIVEL, fase(t, CHEGA - 0.05, CHEGA + 1.1), 1.2, 36)
    },
  }
}

/** Xícara Maluca: tubo com cara de bambu que joga a pessoa numa xícara gigante. */
export function xicara(): Cena {
  const tr = trilho([[30, 70], [100, 76], [170, 150], [240, 150], [300, 196]])
  const co = corrida(tr, { minimo: 110 })
  const [X, Y, RX, RY] = [430, 216, 156, 50]
  const ENTRA = 0.8 + co.dur
  const GIRA = 4.2
  return {
    dur: ENTRA + GIRA + 2.4,
    pose: ENTRA + 1,
    acao: 'Descer de novo',
    draw(c, t) {
      ceu(c, t)
      mata(c, t, 318)
      chao(c, 314)
      agua(c, 356, t, COR.piscina, 3, 300, 570)
      for (const s of [80, 190]) {
        const p = tr.em(s)
        caixa(c, p.x - 7, p.y, 14, 340 - p.y, '#c98a1b')
      }
      // xícara: asa, corpo e boca
      c.beginPath()
      c.arc(X + RX - 4, Y + 48, 34, -1.3, 1.5)
      c.strokeStyle = COR.piscina
      c.lineWidth = 16
      c.stroke()
      c.beginPath()
      c.moveTo(X - RX, Y)
      c.bezierCurveTo(X - RX + 10, Y + 110, X - 60, Y + 118, X - 44, Y + 120)
      c.lineTo(X + 44, Y + 120)
      c.bezierCurveTo(X + 60, Y + 118, X + RX - 10, Y + 110, X + RX, Y)
      c.fillStyle = '#1d9fd8'
      c.fill()
      oval(c, X, Y, RX, RY, COR.piscina)
      oval(c, X, Y + 5, RX - 12, RY - 8, '#6fd6f8')
      for (let i = 0; i < 3; i++) {
        c.beginPath()
        c.ellipse(X, Y + 5, RX * (0.8 - i * 0.2), RY * (0.75 - i * 0.2), 0, t * 2 + i * 2, t * 2 + i * 2 + 2.2)
        c.strokeStyle = 'rgba(255,255,255,.75)'
        c.lineWidth = 4
        c.stroke()
      }
      oval(c, X, Y + 6, 25, 10, '#06426f')

      tracar(c, tr, '#f0a92a', 40)
      tracar(c, tr, '#9a6212', 40, 0, 0, [6, 28])
      tracar(c, tr, 'rgba(255,255,255,.35)', 6, 0, -10)
      if (t < ENTRA) {
        const p = tr.em(co.em(t - 0.8))
        c.save()
        c.globalAlpha = 0.6
        pessoa(c, p.x, p.y + 4, { quem: 2, pose: POSE.costas, ang: p.a, s: 0.85 })
        c.restore()
      } else if (t < ENTRA + GIRA) {
        const q = (t - ENTRA) / GIRA
        const a = Math.PI + q * (9 + q * 13)
        const r = mix(0.86, 0, q ** 1.5)
        c.save()
        c.translate(X + Math.cos(a) * RX * r, Y + 4 + Math.sin(a) * RY * r + 46 * fase(q, 0.95, 1))
        c.scale(1, 0.62)
        c.globalAlpha = 1 - fase(q, 0.95, 1)
        corpoDeCima(c, 0, 0, a + Math.PI / 2, 2, 1)
        c.restore()
      } else {
        const q = t - ENTRA - GIRA
        pessoa(c, 330, 374 - 14 * suave(fase(q, 0.35, 0.8)), { quem: 2, pose: POSE.festa, s: 0.9 })
      }
      agua(c, 362, t, COR.piscina, 3, 290, 580)
      respingo(c, 334, 362, fase(t, ENTRA + GIRA + 0.1, ENTRA + GIRA + 1.2), 0.9)
    },
  }
}

const jorro = (x: number, y: number, h: number) => (c: C, t: number) => {
  for (let i = 0; i < 40; i++) {
    const p = (t * 0.8 + sorte(i)) % 1
    const alto = h * (0.7 + sorte(i + 9) * 0.3)
    oval(c, x + (sorte(i + 3) - 0.5) * 46 * p, y - alto * Math.sin(p * Math.PI), 4 + p * 5, 5 + p * 5, 'rgba(255,255,255,.8)')
  }
}

export const everest = () => toboagua({ pts: [[78, 78], [140, 82], [205, 168], [262, 196], [312, 204], [392, 312], [450, 340], [540, 346]], cor: '#1faa59', quem: 'costas', torre: '#c4552b' })
export const kamikaze = () => toboagua({ pts: [[78, 66], [132, 70], [196, 222], [262, 318], [350, 342], [540, 346]], cor: '#ffb51f', quem: 'costas', torre: '#c4552b' })
export const crazy = () =>
  toboagua({
    pts: [[78, 92], [140, 97], [330, 304], [392, 338], [540, 346]], cor: '#33b5ee', quem: 'costas', torre: '#e06a22',
    fundo: (c, t) => palmeira(c, 560, 330, 190, t),
    frente: (c, t) => respingo(c, 392, 334, (t * 1.1) % 1, 0.4, 12),
  })
export const maluquinho = () =>
  toboagua({
    pts: [[78, 104], [140, 108], [186, 172], [238, 166], [286, 228], [342, 222], [392, 292], [446, 290], [540, 346]], cor: '#7fd0f2', quem: 'costas', torre: '#8d6e4f',
    fundo: (c) => pedras(c, 470, 344, 170, 84, COR.rocha, 4),
  })
export const toboaguaRio = () =>
  toboagua({
    pts: [[60, 160], [140, 166], [230, 226], [320, 232], [420, 304], [540, 346]], cor: '#2456d6', largura: 34, quem: 'costas', torre: '#8d6e4f',
    fundo: (c) => forma(c, [[0, 200], [140, 196], [330, 262], [470, 346], [0, 346]], '#d9a441'),
  })
export const hulaHula = () =>
  toboagua({
    pts: [[190, 150], [246, 156], [350, 268], [410, 330], [470, 346]], cor: '#1f8fe0', quem: 'costas', piscina: '#4cc9b0',
    fundo: (c, t) => {
      pedras(c, 80, 346, 230, 196, COR.rocha, 9)
      palmeira(c, 120, 200, 120, t)
      palmeira(c, 60, 260, 140, t)
      monitor(c, 154, 126, suave(fase(t, 0.9, 1.4)) * (1 - fase(t, 2, 2.5)))
    },
  })
export const tapete = () =>
  toboagua({
    pts: [[78, 88], [138, 92], [300, 300], [372, 344]], cor: '#1faa59', quem: 'tapete', torre: '#c4552b', deslize: 190, minimo: 120,
    fundo: (c) => {
      linha(c, [[116, 92], [286, 292], [352, 338]], '#cfd6da', 22)
      linha(c, [[96, 92], [262, 292], [328, 338]], COR.sol, 22)
    },
  })
export const montanhaRussa = () =>
  toboagua({
    pts: [[60, 96], [120, 100], [176, 226], [226, 250], [286, 150], [334, 138], [394, 256], [440, 264], [486, 214], [520, 226], [560, 346]], cor: '#f4a259', cor2: '#1d9fd8', largura: 30,
    quem: 'dupla', corBoia: COR.sol, torre: '#8d6e4f', deslize: 24, minimo: 130, fundo: jorro(300, 316, 250),
  })
export const nacoes = () =>
  toboagua({
    pts: [[92, 86], [150, 90], [214, 218], [276, 236], [336, 164], [386, 170], [456, 300], [530, 346]], cor: '#2abdef', cor2: '#f76707', largura: 40,
    quem: 'bote', torre: '#013e7f', deslize: 40, minimo: 130,
  })

const lacos: Ponto[] = []
for (let i = 0; i <= 38; i++) {
  const a = 0.6 + (i / 38) * TAU * 2.62
  lacos.push([44 + a * 27 - Math.sin(a) * 78, 176 + Math.cos(a) * 82 + i * 1.5])
}
export const caracol = () => deCima({ pts: lacos, cor: '#8fcdf5', borda: '#4f9fe0', quem: 'costas', piscina: [556, 318, 78], v: 260 })
export const toboaguaEmS = () =>
  deCima({ pts: [[-30, 62], [180, 58], [410, 62], [506, 124], [420, 190], [230, 194], [130, 256], [220, 326], [400, 330], [500, 326]], cor: '#d8f3fb', borda: '#f4f1ea', largura: 58, quem: 'dupla', piscina: [556, 312, 76], v: 170 })
export const toboaguaFamilia = () =>
  deCima({ pts: [[670, 34], [520, 58], [400, 130], [378, 236], [448, 318], [548, 296], [578, 200], [500, 128], [360, 134], [230, 196], [130, 268]], cor: '#6fd6f8', borda: '#1aa7e0', largura: 54, quem: 'dupla', corBoia: COR.sol, piscina: [92, 300, 80], v: 180 })

/** Expansão Play Kids: rampa laranja larga, boia pequena e a boca azul do funil. */
export const expansaoKids = () =>
  toboagua({
    pts: [[150, 150], [200, 156], [330, 278], [420, 336], [480, 346]], cor: '#f0592a', largura: 36, quem: 'boia', corBoia: COR.sol, deslize: 70,
    fundo: (c, t) => {
      caixa(c, 60, 166, 130, 180, '#a5714a', 6)
      caixa(c, 120, 60, 6, 110, '#8d6e4f')
      forma(c, [[70, 82], [122, 44], [176, 82]], '#f0592a')
      monitor(c, 108, 126, suave(fase(t, 0.9, 1.4)) * (1 - fase(t, 2, 2.5)))
      pedras(c, 520, 346, 120, 90, COR.rocha, 3)
      oval(c, 560, 290, 40, 44, '#1d7fd0')
      oval(c, 554, 292, 28, 32, '#0b4d8c')
      cortina(c, 540, 306, 30, 350, t)
    },
  })

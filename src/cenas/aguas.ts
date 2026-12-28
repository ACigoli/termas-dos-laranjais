import {
  agua, boia, boiaCheia, bolhas, caixa, ceu, chao, COR, corpoDeCima, cortina, fase, forma, H, jato, linha, mata, mix, monitor, oval, palmeira, pedras,
  pessoa, POSE, prender, quiosque, respingo, sorte, suave, TAU, vapor, W, type C, type Cena, type Ponto,
} from './kit'

/* ---------- rios ---------- */

export const rioLento = (): Cena => ({
  pose: 2,
  draw(c, t) {
    const dx = t * 26
    ceu(c, t)
    mata(c, t, 268, dx)
    chao(c, 262, '#3cae72')
    for (let i = -1; i < 9; i++) {
      const x = i * 90 - (dx % 90)
      caixa(c, x, 252, 94, 22, '#efe3cf', 9)
    }
    agua(c, 276, t, '#5fd4ee', 3)
    ;[[90, 306, 2, COR.sol], [270, 322, 0, COR.piscina], [440, 304, 4, COR.sol], [590, 330, 3, COR.piscina]].forEach(([x, y, q, cor], i) => {
      const px = (((x as number) + Math.sin(t * 0.5 + i) * 26 + t * 7) % (W + 120)) - 40
      const py = (y as number) + Math.sin(t * 1.6 + i * 2) * 4
      const a = Math.sin(t * 1.1 + i) * 0.07
      c.save()
      c.translate(px, py)
      c.rotate(a)
      boia(c, 0, -4, 38, cor === COR.piscina ? '#1597dc' : (cor as string))
      pessoa(c, -4, -17, { quem: q as number, pose: POSE.relaxado, s: 0.95 })
      c.restore()
    })
    agua(c, 334, t + 2, 'rgba(42,189,239,.72)', 3)
  },
})

export const rioSelvagem = (): Cena => ({
  dur: 14,
  pose: 2.5,
  acao: 'Entrar no túnel de novo',
  draw(c, t) {
    const dx = t * 120
    ceu(c, t)
    mata(c, t, 236, dx * 0.5)
    chao(c, 230, '#2f9a62')
    for (let i = -1; i < 7; i++) pedras(c, i * 130 - (dx % 130), 278, 134, 50, COR.rocha, i + Math.floor(dx / 130))
    // o túnel passa pela boia no meio da volta
    const tx = 1150 - dx
    const escuro = suave(fase(330, tx - 30, tx + 40)) * (1 - suave(fase(330, tx + 420, tx + 480)))
    caixa(c, tx, 112, 450, 300, '#6e4a30', 40)
    caixa(c, tx + 26, 150, 398, 260, '#2a1a3f', 24)
    for (let i = 0; i < 7; i++) oval(c, tx + 60 + i * 55, 184 + (i % 2) * 22, 9, 9, ['#ff4fa3', '#ffd23f', '#4be3ff'][(i + Math.floor(t * 4)) % 3])
    agua(c, 292, t * 2, '#d8f4fc', 7)
    const y = 320 + Math.sin(t * 5.2) * 9 + Math.sin(t * 3.1) * 6
    c.save()
    c.translate(322 + Math.sin(t * 1.4) * 24, y)
    c.rotate(Math.sin(t * 4.1) * 0.09)
    ;[0, 2, 4, 1, 3, 5].forEach((q, i) => pessoa(c, -62 + i * 25, -38, { quem: q, s: 0.78, pose: { ...POSE.festa, b: [0.4 + Math.sin(t * 7 + i) * 0.3, -0.5 - Math.sin(t * 6 + i) * 0.3] }, vira: i > 2 }))
    caixa(c, -78, -46, 156, 26, COR.sol, 12)
    caixa(c, -94, -26, 188, 38, '#1d2530', 19)
    caixa(c, -76, -18, 130, 6, 'rgba(255,255,255,.28)', 3)
    c.restore()
    for (let i = 0; i < 4; i++) respingo(c, 230 + i * 70, 330, (t * 1.3 + i * 0.27) % 1, 0.5, 9)
    agua(c, 336, t * 2 + 1, COR.piscina, 6)
    if (escuro > 0) {
      c.fillStyle = `rgba(28,12,60,${0.34 * escuro})`
      c.fillRect(0, 0, W, H)
    }
  },
})

export const vulcano = (): Cena => ({
  pose: 1.5,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 310)
    chao(c, 300, '#3cae72')
    const pulso = 0.65 + 0.35 * Math.sin(t * 1.8)
    for (let i = 0; i < 46; i++) {
      const p = (t * 0.75 + sorte(i)) % 1
      const vx = (sorte(i + 7) - 0.5) * 330
      oval(c, 320 + vx * p, 118 - 360 * pulso * p + 420 * p * p, 4 + p * 5, 5 + p * 5, i % 4 ? '#fff' : COR.claro)
    }
    forma(c, [[150, 330], [212, 226], [252, 124], [282, 110], [360, 110], [388, 126], [430, 230], [496, 330]], '#8b5a3a')
    for (let i = 0; i < 7; i++) {
      const x = 264 + i * 19
      c.lineCap = 'round'
      linha(c, [[x, 116], [x + (i - 3) * 6, 150 + sorte(i) * 40], [x + (i - 3) * 10, 172 + sorte(i + 3) * 84]], i % 2 ? COR.laranja : COR.sol, 10)
    }
    oval(c, 320, 114, 48, 10, '#4c2a18')
    agua(c, 322, t * 1.5, COR.piscina, 5)
    for (let i = 0; i < 3; i++) {
      const x = ((i * 240 + t * 95) % (W + 140)) - 70
      boiaCheia(c, x, 352 + Math.sin(t * 3 + i) * 6, Math.sin(t * 2 + i) * 0.1, [[2], [4], [0]][i], [COR.sol, '#1597dc', COR.rosa][i])
    }
    agua(c, 362, t * 1.5 + 2, '#1ea9de', 4)
  },
})

/* ---------- ondas e surfe ---------- */

const mar = (rochas: boolean, alto: number): Cena => ({
  pose: 2.4,
  draw(c, t) {
    ceu(c, t)
    if (rochas) {
      pedras(c, -20, 262, 680, 170, COR.rocha, 12)
      cortina(c, 470, 130, 46, 262, t)
      cortina(c, 90, 150, 30, 262, t + 1)
    } else mata(c, t, 262)
    const altura = (x: number, k: number) => {
      const f = x * 0.0125 + t * 1.25 + k
      return Math.max(Math.sin(f), -0.3) ** 1 * alto * (0.4 + 0.6 * (1 - x / 900))
    }
    const camada = (y: number, k: number, cor: string) => {
      const pts: Ponto[] = [[0, H]]
      for (let x = 0; x <= W; x += 8) pts.push([x, y - altura(x, k)])
      forma(c, [...pts, [W, H]], cor)
      c.lineCap = 'round'
      linha(c, pts.slice(1), 'rgba(255,255,255,.75)', 5)
    }
    camada(262, 0, '#1b9fd4')
    const gente = (x: number, y: number, k: number, q: number, cor: string) => {
      const a = Math.atan2(altura(x + 6, k) - altura(x - 6, k), -12)
      boiaCheia(c, x, y - altura(x, k) + 10, Math.atan(Math.tan(a)), [q], cor)
    }
    gente(470, 262, 0, 4, COR.sol)
    gente(130, 262, 0, 2, '#1597dc')
    camada(300, 1.5, COR.piscina)
    gente(300, 300, 1.5, 0, COR.sol)
    if (!rochas) {
      // a areia fica à direita; a espuma sobe e desce nela
      const maré = Math.sin(t * 1.25) * 16
      forma(c, [[W, 300], [540, 330], [440, H], [W, H]], COR.areia)
      forma(c, [[540 - maré, 322], [556 - maré, 330], [470 - maré, H], [430 - maré, H]], 'rgba(255,255,255,.85)')
      caixa(c, 596, 236, 5, 96, '#8d6e4f')
      forma(c, [[552, 250], [598, 214], [644, 250]], COR.vermelho)
      pessoa(c, 566, 320 - Math.abs(Math.sin(t * 5)) * 9, { quem: 1, pose: POSE.festa, s: 0.72 })
    }
    camada(350, 3, 'rgba(66,205,244,.92)')
  },
})
export const piscinaDeOndas = () => mar(false, 24)
export const marAzul = () => mar(true, 40)

export const surfMaster = (): Cena => ({
  dur: 12,
  pose: 2,
  acao: 'Surfar de novo',
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 190)
    caixa(c, -10, 168, 660, 70, '#1c62c4', 10)
    caixa(c, -10, 168, 660, 10, '#4a90ea', 5)
    const onda = (x: number) => 250 - 46 * Math.sin((x / W) * Math.PI * 1.5 + 0.5) + Math.sin(x * 0.03 + t * 5) * 4
    const pts: Ponto[] = [[0, H]]
    for (let x = 0; x <= W; x += 8) pts.push([x, onda(x)])
    forma(c, [...pts, [W, H]], '#f3f8fb')
    c.lineCap = 'round'
    for (let i = 0; i < 38; i++) {
      const p = (t * 1.7 + sorte(i)) % 1
      const x = W - p * (W + 60)
      const y = onda(prender(x, 0, W)) + 14 + sorte(i + 40) * 130
      linha(c, [[x, y], [x + 34 + sorte(i) * 40, y - 3]], i % 3 ? '#cfe9f6' : '#a9d9f0', 6)
    }
    for (let i = 0; i < 16; i++) oval(c, i * 43 + Math.sin(t * 4 + i) * 9, onda(i * 43) - Math.abs(Math.sin(t * 6 + i * 2)) * 13, 9, 8, '#fff')
    // o primeiro aguenta até o fim; o segundo cai no meio
    const surfista = (x: number, q: number, camisa: string | undefined, cor: string, queda: number) => {
      const y = onda(x) + 52
      const k = fase(t, queda, queda + 0.8)
      if (k >= 1) return
      const a = Math.sin(t * 2.3 + q) * 0.16 + k * 1.8
      c.save()
      c.translate(x + k * 130, y - Math.sin(k * Math.PI) * 60)
      c.rotate(a)
      caixa(c, -40, -4, 80, 9, cor, 5)
      pessoa(c, 0, -32, { quem: q, camisa, pose: { ...POSE.surfe, b: [1.55 + Math.sin(t * 3) * 0.3, -1.2 - Math.sin(t * 2.6) * 0.3] } })
      c.restore()
      if (k === 0) for (let i = 0; i < 9; i++) oval(c, x + 40 + i * 9, y + 3 - sorte(i + Math.floor(t * 18)) * (22 - i), 5 - i * 0.3, 5 - i * 0.3, '#fff')
    }
    surfista(210 + Math.sin(t * 0.9) * 74, 0, '#ff7a1a', '#b7e34b', 99)
    surfista(452 + Math.sin(t * 1.2 + 1) * 48, 2, undefined, COR.sol, 6.5)
    respingo(c, 590, 320, fase(t, 7.2, 8.3), 1.2, 30)
  },
})

export const pistaDeSurf = (): Cena => ({
  pose: 2,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 160)
    pedras(c, 230, 150, 180, 70, COR.rocha, 5)
    caixa(c, 0, 128, W, 9, COR.sol, 4)
    for (let x = 10; x < W; x += 42) caixa(c, x, 128, 6, 40, COR.sol)
    // parede curva por onde a lâmina de água sobe
    const g = c.createLinearGradient(0, 150, 0, H)
    g.addColorStop(0, '#1580d8')
    g.addColorStop(0.5, '#45b8f2')
    g.addColorStop(1, '#8edcfa')
    forma(c, [[0, 168], [W, 156], [W, H], [0, H]], g)
    c.lineCap = 'round'
    for (let i = 0; i < 60; i++) {
      const p = (t * 1.9 + sorte(i)) % 1
      const x = sorte(i + 80) * W
      const y = H - p * 235
      linha(c, [[x, y], [x + (x - 320) * 0.02, y + 26 * (1 - p * 0.5)]], `rgba(255,255,255,${0.85 - p * 0.35})`, 6 - p * 3)
    }
    for (let i = 0; i < 24; i++) oval(c, i * 28 + 6, 166 - i * 0.5 + Math.sin(t * 7 + i * 1.7) * 5, 15, 10, '#fff')
    const x = 320 + Math.sin(t * 0.8) * 150
    const y = 292 + Math.sin(t * 1.6) * 26
    const a = Math.cos(t * 0.8) * 0.3
    for (let i = 0; i < 16; i++) oval(c, x + (sorte(i + Math.floor(t * 16)) - 0.5) * 110, y + 16 + sorte(i + 5) * 26, 7, 6, '#fff')
    c.save()
    c.translate(x, y)
    c.rotate(a)
    caixa(c, -42, 0, 84, 11, '#37b24d', 6)
    pessoa(c, -10, -8, { quem: 0, camisa: '#ff7a1a', s: 1.15, pose: { t: 0.75, b: [2.3, 2.1], p: [[2.1, 4.5], [2.2, 4.6]] } })
    c.restore()
  },
})

/* ---------- aventura ---------- */

export const hidroBalanco = (): Cena => ({
  pose: 1.3,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 306)
    pedras(c, -20, 312, 700, 70, COR.rocha, 8)
    c.fillStyle = '#d99a68'
    c.fillRect(0, 306, W, 100)
    oval(c, 320, 356, 230, 26, 'rgba(255,255,255,.35)')
    c.lineCap = 'round'
    linha(c, [[560, 356], [560, 40]], COR.sol, 17)
    linha(c, [[560, 44], [318, 18]], COR.sol, 13)
    linha(c, [[560, 120], [470, 34]], COR.sol, 8)
    // o balanço cresce com o jato e depois se acalma
    const amp = 0.28 + 0.34 * (0.5 - 0.5 * Math.cos(t * 0.42))
    const a = Math.sin(t * 2.1) * amp
    const [px, py, l] = [320, 20, 205]
    const x = px + Math.sin(a) * l
    const y = py + Math.cos(a) * l
    linha(c, [[px, py], [x, y]], '#6b7d8a', 5)
    c.save()
    c.translate(x, y)
    c.rotate(-a)
    c.scale(1.35, 1.35)
    pessoa(c, -33, 28, { quem: 0, vira: true, pose: { ...POSE.sentado, b: [1.7, 0.4], p: [[1.7, 2.7], [1.9, 2.9]] } })
    pessoa(c, 33, 28, { quem: 1, pose: { ...POSE.sentado, b: [0.6, 1.8], p: [[1.7, 2.7], [1.9, 2.9]] } })
    forma(c, [[-5, -14], [5, -14], [20, 36], [44, 38], [44, 47], [-44, 47], [-44, 38], [-20, 36]], COR.laranja)
    c.restore()
    // a água empurra para o lado contrário
    const [jx, jy] = [x + Math.cos(-a) * 76, y + 18 - Math.sin(a) * 70]
    const forca = 0.6 + 0.4 * Math.sin(t * 2.1 + 1.6)
    jato(c, jx, jy, jx + 150 * forca + 40, 350, 14, t, 6)
    respingo(c, jx + 150 * forca + 40, 352, (t * 2) % 1, 0.35, 9)
  },
})

export const tirolesa = (): Cena => ({
  dur: 7.2,
  pose: 2.5,
  acao: 'Soltar de novo',
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 296)
    chao(c, 290)
    const cabo = (p: number): Ponto => [mix(120, 660, p), mix(94, 150, p) + Math.sin(p * Math.PI) * 24]
    // casinha de madeira com telhado em ponta
    caixa(c, 20, 186, 130, 160, '#7a5233')
    caixa(c, 40, 206, 90, 60, '#4c3120')
    forma(c, [[2, 196], [84, 34], [166, 196]], '#5b3a22')
    forma(c, [[30, 186], [84, 78], [138, 186]], '#8d6340')
    caixa(c, 20, 184, 150, 10, '#8d6340')
    const pts: Ponto[] = []
    for (let i = 0; i <= 20; i++) pts.push(cabo(i / 20))
    linha(c, pts, '#33424e', 4)
    agua(c, 318, t, '#1ba6da', 2, 170)
    const SAI = 1.4
    const SOLTA = 3.7
    const p = 0.045 + 0.62 * fase(t, SAI, SOLTA) ** 1.35
    const [x, y] = cabo(p)
    const [sx, sy] = cabo(0.665)
    monitor(c, 66, 156, suave(fase(t, 0.8, 1.3)) * (1 - fase(t, 1.7, 2.2)))
    if (t < SOLTA) {
      const a = -0.35 * fase(t, SAI, SAI + 0.8) + Math.sin(t * 5) * 0.06
      caixa(c, x - 9, y - 6, 18, 12, COR.sol, 4)
      c.save()
      c.translate(x, y)
      c.rotate(-a)
      linha(c, [[0, 0], [0, 26]], '#33424e', 4)
      linha(c, [[-11, 26], [11, 26]], COR.sol, 6)
      pessoa(c, 0, 76, { quem: 2, pose: POSE.pendurado })
      c.restore()
    } else {
      const q = t - SOLTA
      caixa(c, cabo(Math.min(0.665 + q * 0.12, 0.97))[0] - 9, cabo(Math.min(0.665 + q * 0.12, 0.97))[1] - 6, 18, 12, COR.sol, 4)
      const queda = sy + 76 + 340 * q * q
      if (queda < 350) pessoa(c, sx + q * 120, queda, { quem: 2, pose: POSE.festa, ang: q * 0.3 })
      else pessoa(c, sx + 96, 346 - 14 * suave(fase(q, 0.9, 1.3)), { quem: 2, pose: POSE.festa })
    }
    agua(c, 334, t, COR.piscina, 3, 160)
    respingo(c, sx + 80, 336, fase(t, SOLTA + 0.62, SOLTA + 1.8), 1.15, 34)
  },
})

export const piscinaMaluca = (): Cena => ({
  dur: 8,
  pose: 1.15,
  acao: 'Atravessar de novo',
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 258)
    agua(c, 262, t, '#5fd4ee', 2)
    for (const x of [60, 580]) caixa(c, x, 50, 14, 260, COR.sol, 6)
    caixa(c, 40, 46, 574, 13, '#1c62c4', 6)
    for (let i = 0; i < 26; i++) {
      const x = 88 + i * 19
      const l = 70 + sorte(i) * 70
      c.beginPath()
      c.moveTo(x, 58)
      c.quadraticCurveTo(x, 58 + l * 0.6, x + Math.sin(t * 1.5 + i) * 7, 58 + l)
      c.strokeStyle = i % 2 ? '#1f7be0' : '#4aa3f2'
      c.lineWidth = 4
      c.stroke()
    }
    const discos = [90, 200, 310, 420, 530]
    const PULO = 0.85
    const n = Math.min(Math.floor((t - 0.5) / PULO), 9)
    const passo = prender(n, 0, 3)
    const caiu = n >= 3
    discos.forEach((x, i) => {
      const peso = !caiu && i === passo ? 6 : 0
      const y = 330 + Math.sin(t * 2 + i * 1.3) * 4 + peso
      oval(c, x, y + 7, 50, 14, '#0d59ad')
      oval(c, x, y, 50, 14, '#2b8cf0')
      oval(c, x - 8, y - 3, 26, 5, 'rgba(255,255,255,.3)')
    })
    // três pulos certos; no quarto, água
    const inicio = 0.5 + passo * PULO
    const u = fase(t, inicio + 0.35, inicio + PULO)
    if (!caiu) pessoa(c, mix(discos[passo], discos[passo + 1], suave(t < 0.5 ? 0 : u)), 296 - Math.sin(u * Math.PI) * 52, { quem: 0, s: 0.95, pose: u > 0 && u < 1 ? POSE.festa : { ...POSE.pe, b: [1.5 + Math.sin(t * 14) * 0.4, -1.5 + Math.sin(t * 14) * 0.4] } })
    else {
      const q = t - (0.5 + 3 * PULO)
      const y = 296 + q * q * 520
      if (y < 350) pessoa(c, 420 + q * 90, y, { quem: 0, pose: POSE.festa, ang: q * 2.2 })
      else pessoa(c, 474, 366 - 16 * suave(fase(q, 0.9, 1.4)), { quem: 0, pose: POSE.festa })
    }
    agua(c, 346, t, COR.piscina, 3)
    respingo(c, 456, 346, fase(t, 3.35, 4.4), 1.1, 30)
  },
})

/* ---------- crianças ---------- */

const crianca = (c: C, x: number, y: number, q: number, t: number) =>
  pessoa(c, x, y - Math.abs(Math.sin(t * 4.5 + q * 1.3)) * 13, { quem: q, s: 0.74, pose: { ...POSE.festa, b: [0.5 + Math.sin(t * 9 + q) * 0.25, -0.5 - Math.sin(t * 9 + q) * 0.25] } })

export const clubeDasCriancas = (): Cena => ({
  pose: 1,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 292)
    chao(c, 286, '#8adcf3')
    // flor amarela que derrama água
    caixa(c, 306, 110, 24, 220, '#ffd766', 6)
    for (let i = 0; i < 9; i++) cortina(c, 214 + i * 24, 110, 8, 326, t + i)
    for (let i = 0; i < 7; i++) oval(c, 222 + i * 32, 104, 22, 22, COR.sol)
    oval(c, 318, 84, 116, 38, COR.sol)
    oval(c, 300, 74, 74, 16, 'rgba(255,255,255,.35)')
    // roda e canhão
    oval(c, 120, 262, 48, 48, '#d98a35')
    for (let i = 0; i < 6; i++) linha(c, [[120, 262], [120 + Math.cos(i * 1.047 + t) * 44, 262 + Math.sin(i * 1.047 + t) * 44]], '#9a5a1b', 5)
    oval(c, 120, 262, 9, 9, '#9a5a1b')
    caixa(c, 510, 150, 12, 170, COR.sol, 5)
    linha(c, [[516, 150], [474, 132]], COR.laranja, 22)
    jato(c, 462, 128, 372, 316, 18, t, 5)
    crianca(c, 262, 316, 2, t)
    crianca(c, 330, 320, 0, t)
    crianca(c, 396, 314, 4, t)
    crianca(c, 566, 318, 3, t)
    agua(c, 336, t, COR.piscina, 3)
  },
})

export const playKids = (): Cena => ({
  dur: 4.5,
  pose: 1.7,
  acao: 'Escorregar de novo',
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 300)
    chao(c, 296, '#8adcf3')
    for (const x of [70, 200, 330, 460]) caixa(c, x, 80, 11, 250, '#f2b01e', 4)
    caixa(c, 60, 170, 424, 13, '#f2b01e', 4)
    for (let x = 74; x < 470; x += 18) if (x < 196 || x > 270) caixa(c, x, 130, 4, 42, '#f2b01e')
    caixa(c, 66, 126, 134, 7, '#f2b01e', 3)
    caixa(c, 280, 126, 196, 7, '#f2b01e', 3)
    forma(c, [[52, 84], [270, 30], [488, 84]], '#c4552b')
    // barril que vira e joga água
    const vira = fase((t * 0.9) % 3, 2, 2.3) * (1 - fase((t * 0.9) % 3, 2.7, 3))
    c.save()
    c.translate(420, 92)
    c.rotate(vira * 2)
    caixa(c, -24, -28, 48, 50, '#a8683a', 8)
    caixa(c, -26, -16, 52, 7, '#6e4120')
    caixa(c, -26, 8, 52, 7, '#6e4120')
    c.restore()
    if (vira > 0.3) cortina(c, 424, 110, 40, 336, t)
    forma(c, [[196, 176], [270, 176], [408, 330], [292, 338]], '#f0703a')
    forma(c, [[208, 176], [258, 176], [384, 326], [312, 332]], '#ff9560')
    linha(c, [[196, 172], [292, 336]], '#d9540a', 9)
    linha(c, [[270, 172], [408, 328]], '#d9540a', 9)
    ;[0, 1].forEach((i) => {
      const p = fase(t, 0.7 + i * 0.35, 2.2 + i * 0.35) ** 1.7
      const x = mix(218 + i * 26, 334 + i * 32, p)
      const y = mix(162, 322, p)
      const fora = t - 2.2 - i * 0.35
      if (p < 1) pessoa(c, x, y, { quem: i ? 0 : 2, s: 0.72, pose: p > 0 ? { ...POSE.sentado, t: -0.4 } : POSE.festa, ang: 0.35 * p })
      else crianca(c, x + 22 + fora * 14, 318, i ? 0 : 2, t)
      respingo(c, x + 14, 334, fase(fora, 0, 0.9), 0.6, 16)
    })
    agua(c, 338, t, COR.piscina, 3)
  },
})

export const baleiaAzul = (): Cena => ({
  dur: 5,
  pose: 1.9,
  acao: 'Sair da baleia de novo',
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 300)
    chao(c, 296, '#c97b56')
    pedras(c, 470, 330, 190, 60, COR.rocha, 6)
    // cauda e corpo
    c.lineCap = 'round'
    c.beginPath()
    c.moveTo(400, 240)
    c.quadraticCurveTo(500, 210, 536, 96)
    c.strokeStyle = '#1764b8'
    c.lineWidth = 58
    c.stroke()
    oval(c, 516, 78, 44, 17, '#1764b8', -0.5)
    oval(c, 566, 84, 44, 17, '#1764b8', 0.45)
    c.beginPath()
    c.ellipse(330, 246, 142, 104, 0, 0, TAU)
    c.fillStyle = '#2277cf'
    c.fill()
    for (let i = 0; i < 5; i++) {
      c.beginPath()
      c.ellipse(350, 250, 120 - i * 14, 90 - i * 17, 0, Math.PI * 1.08, Math.PI * 1.8)
      c.strokeStyle = '#4b97e3'
      c.lineWidth = 5
      c.stroke()
    }
    oval(c, 254, 278, 74, 50, '#3a0f1c')
    oval(c, 312, 196, 15, 17, '#fff')
    oval(c, 308, 198, 7, 9, '#12263f')
    const sopro = fase(t, 2.2, 3.9)
    for (let i = 0; i < 34; i++) {
      const p = (sopro * 1.8 + sorte(i) * 0.6) % 1
      if (sopro > 0 && sopro < 1) oval(c, 366 + (sorte(i + 4) - 0.5) * 150 * p, 142 - 150 * p + 170 * p * p, 5, 6, '#fff')
    }
    // a língua é o escorregador
    forma(c, [[200, 268], [306, 276], [170, 356], [40, 350]], '#c8142c')
    forma(c, [[212, 274], [290, 281], [160, 346], [62, 342]], '#ef3a50')
    const p = fase(t, 0.6, 2.1) ** 1.6
    if (p < 1) {
      c.save()
      c.beginPath()
      c.rect(0, 0, 306, H)
      c.clip()
      pessoa(c, mix(286, 112, p), mix(268, 334, p), { quem: 2, s: 0.8, vira: true, ang: -0.35, pose: POSE.sentado })
      c.restore()
    } else crianca(c, 92 - fase(t, 2.1, 3) * 26, 330, 2, t)
    respingo(c, 100, 350, fase(t, 2.05, 3), 0.7, 20)
    oval(c, 84, 366, 110, 17, COR.piscina)
    for (let i = 0; i < 3; i++) oval(c, 40 + i * 44, 364 + Math.sin(t * 3 + i) * 2, 14, 3, 'rgba(255,255,255,.6)')
  },
})

export const bolhaInfantil = (): Cena => ({
  dur: 6,
  pose: 2.2,
  acao: 'Escorregar de novo',
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 292)
    agua(c, 286, t, '#5fd4ee', 2)
    const pulsa = Math.sin(t * 2.2) * 3
    const domo = (x: number, r: number, h: number) => {
      c.save()
      c.beginPath()
      c.ellipse(x, 336, r, h + pulsa, 0, Math.PI, TAU)
      c.closePath()
      c.clip()
      c.fillStyle = '#1c5fc0'
      c.fillRect(x - r, 100, r * 2, 260)
      for (let i = 0; i < 4; i++) {
        c.beginPath()
        c.ellipse(x, 336, r * (0.94 - i * 0.25), h + pulsa, 0, Math.PI, TAU)
        c.fillStyle = i % 2 ? '#1c5fc0' : '#f7a072'
        c.fill()
      }
      oval(c, x - r * 0.35, 336 - h * 0.72, r * 0.25, 9, 'rgba(255,255,255,.5)', -0.4)
      c.restore()
    }
    domo(500, 116, 96)
    domo(250, 190, 158)
    jato(c, 250, 180, 170, 260, 30, t, 4)
    jato(c, 250, 180, 330, 260, 30, t + 0.3, 4)
    // sobe por um lado, comemora no alto e escorrega pelo outro
    const arco = (a: number): Ponto => [250 + Math.cos(a) * 190, 336 + Math.sin(a) * (158 + pulsa)]
    const sobe = fase(t, 0.2, 2)
    const desce = fase(t, 2.8, 4) ** 1.5
    const a = mix(mix(Math.PI * 1.06, Math.PI * 1.5, sobe), Math.PI * 1.96, desce)
    const [x, y] = arco(a)
    if (desce < 1) pessoa(c, x + Math.cos(a) * 22, y + Math.sin(a) * 22, { quem: 4, s: 0.78, ang: a + Math.PI / 2, pose: desce > 0 ? { ...POSE.sentado, t: -0.6 } : sobe < 1 ? { ...POSE.empurrando, p: [[2.7 + Math.sin(t * 12) * 0.4, 3.2], [3.5 - Math.sin(t * 12) * 0.4, 3.5]] } : POSE.festa })
    else crianca(c, 456, 330, 4, t)
    crianca(c, 580, 326, 3, t)
    crianca(c, 40, 330, 0, t)
    agua(c, 340, t, COR.piscina, 3)
    respingo(c, 446, 340, fase(t, 3.95, 4.9), 0.7, 20)
  },
})

export const baleDasAguas = (): Cena => ({
  pose: 1.2,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 292)
    chao(c, 286, '#f1e3c4')
    oval(c, 320, 350, 300, 44, '#57c8ee')
    for (let i = 0; i < 7; i++) {
      const x = 100 + i * 73
      const alto = 70 + 80 * (0.5 + 0.5 * Math.sin(t * 2.2 + i * 0.9))
      const inclina = Math.sin(t * 1.1 + i * 0.4) * 46
      for (let k = 0; k < 18; k++) {
        const p = (k / 18 + t * 0.9) % 1
        oval(c, x + inclina * p * 1.3, 348 - Math.sin(p * Math.PI) * alto, 4 + p * 3, 5 + p * 3, k % 3 ? '#fff' : COR.claro)
      }
      oval(c, x, 350, 9, 4, '#1c62c4')
    }
    crianca(c, 210, 344, 2, t)
    crianca(c, 356, 350, 0, t)
    crianca(c, 470, 344, 4, t)
  },
})

export const baldao = (): Cena => ({
  dur: 7,
  pose: 4,
  acao: 'Encher de novo',
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 306)
    chao(c, 300, '#8adcf3')
    c.lineCap = 'round'
    for (const x of [214, 400]) linha(c, [[x, 350], [x === 214 ? 238 : 376, 74]], COR.sol, 13)
    linha(c, [[230, 160], [386, 160]], COR.sol, 9)
    const enche = fase(t, 0, 3.2)
    const vira = suave(fase(t, 3.2, 3.8)) * (1 - suave(fase(t, 5.6, 6.5)))
    jato(c, 440, 40, 322, 84, 26, t, enche < 1 ? 5 : 0.01)
    c.save()
    c.translate(307, 96)
    c.rotate(vira * 1.9 + Math.sin(t * 7) * 0.025 * enche * (1 - vira))
    forma(c, [[-50, -34], [50, -34], [38, 54], [-38, 54]], '#178a4c')
    forma(c, [[-50, -34], [50, -34], [48, -20], [-48, -20]], '#25b066')
    if (vira < 0.4) forma(c, [[-46, mix(48, -30, enche)], [46, mix(48, -30, enche)], [38, 52], [-38, 52]], 'rgba(143,222,248,.55)')
    c.restore()
    linha(c, [[236, 96], [378, 96]], COR.sol, 9)
    // arara no alto da estrutura
    oval(c, 307, 34, 12, 23, '#e0262f', 0.15)
    oval(c, 301, 40, 6, 17, '#1f6fd6', 0.25)
    linha(c, [[303, 54], [297, 76]], '#1f6fd6', 6)
    oval(c, 311, 13, 10, 10, '#e0262f')
    oval(c, 315, 13, 5, 5, '#fff')
    oval(c, 316, 12, 1.7, 1.7, '#111')
    forma(c, [[319, 9], [328, 15], [319, 20]], '#222')
    const cai = fase(t, 3.45, 3.7) * (1 - fase(t, 5, 5.5))
    ;[2, 0, 4].forEach((q, i) => {
      const susto = cai > 0
      if (susto) crianca(c, 330 + i * 46, 332, q, t)
      else pessoa(c, 330 + i * 46, 332, { quem: q, s: 0.8, pose: { ...POSE.pe, b: enche > 0.6 ? [0.3, -0.2] : [2.8, 3.5] } })
    })
    if (cai > 0) {
      cortina(c, 338, 122, 92 * cai, 356, t)
      for (let i = 0; i < 3; i++) respingo(c, 340 + i * 44, 350, (t * 1.5 + i * 0.3) % 1, 0.9, 16)
    }
    agua(c, 356, t, COR.piscina, 2 + cai * 4)
  },
})

export const fogueteDeVapor = (): Cena => ({
  dur: 7,
  pose: 3.2,
  acao: 'Soltar vapor de novo',
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 318)
    chao(c, 312, '#c97b56')
    const f = fase(t, 2, 2.5) * (1 - fase(t, 5, 6))
    const treme = f * Math.sin(t * 60) * 1.6
    c.save()
    c.translate(treme, 0)
    c.lineCap = 'round'
    for (const lado of [-1, 1]) {
      c.beginPath()
      c.moveTo(320 + lado * 30, 218)
      c.quadraticCurveTo(320 + lado * 84, 222, 320 + lado * 122, 350)
      c.strokeStyle = '#c8202f'
      c.lineWidth = 27
      c.stroke()
    }
    oval(c, 320, 154, 54, 92, '#f7f7f5')
    c.save()
    c.beginPath()
    c.rect(240, 40, 160, 62)
    c.clip()
    oval(c, 320, 154, 54, 92, '#c8202f')
    c.restore()
    linha(c, [[320, 66], [320, 38]], '#c8202f', 7)
    caixa(c, 270, 226, 100, 18, '#c8202f', 8)
    oval(c, 320, 158, 23, 23, COR.laranja)
    for (let i = 0; i < 3; i++) linha(c, [[302, 160 + i * 7], [338, 160 + i * 7]], '#fff', 3)
    c.restore()
    if (f > 0) {
      c.save()
      c.globalAlpha = f
      for (let i = 0; i < 40; i++) {
        const p = (t * 0.7 + sorte(i)) % 1
        oval(c, 320 + (sorte(i + 3) - 0.5) * 420 * p, 250 + 96 * Math.min(p * 2, 1) - p * 20, 12 + p * 36, 10 + p * 26, `rgba(255,255,255,${0.75 * (1 - p)})`)
      }
      c.restore()
    }
    ;[[130, 0], [180, 2], [490, 4], [540, 3]].forEach(([x, q]) => (f > 0.2 ? crianca(c, x, 340, q, t) : pessoa(c, x, 340, { quem: q, s: 0.78, vira: x > 320 })))
  },
})

/* ---------- relaxar ---------- */

export const hidroSpa = (): Cena => ({
  pose: 1,
  draw(c, t) {
    // vista de cima: piscina redonda com fonte em estrela
    c.fillStyle = COR.folhaEscura
    c.fillRect(0, 0, W, H)
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * TAU
      const [x, y] = [320 + Math.cos(a) * (300 + sorte(i) * 40), 200 + Math.sin(a) * (206 + sorte(i + 5) * 26)]
      for (let k = 0; k < 7; k++) oval(c, x + Math.cos(k * 0.9 + i) * 15, y + Math.sin(k * 0.9 + i) * 15, 16, 5, k % 2 ? '#2fae70' : '#3cc07f', k * 0.9 + i)
    }
    oval(c, 320, 200, 268, 182, COR.rocha)
    oval(c, 320, 200, 250, 166, '#6fd8e4')
    for (const [ini, fim] of [[2.5, 3.8], [5.6, 6.9]]) {
      c.beginPath()
      c.ellipse(320, 200, 232, 150, 0, ini, fim)
      c.strokeStyle = '#8a5a38'
      c.lineWidth = 42
      c.stroke()
      c.setLineDash([7, 8])
      c.strokeStyle = '#b98455'
      c.stroke()
      c.setLineDash([])
    }
    for (let k = 0; k < 6; k++) {
      const a = (k * TAU) / 6 + 0.3
      for (let i = 0; i < 14; i++) {
        const p = (i / 14 + t * 1.2) % 1
        oval(c, 320 + Math.cos(a) * (28 + p * 96), 200 + Math.sin(a) * (22 + p * 74), 4 + p * 9, 3 + p * 7, `rgba(255,255,255,${0.95 - p * 0.7})`)
      }
    }
    forma(c, Array.from({ length: 6 }, (_, i): Ponto => [320 + Math.cos((i * TAU) / 6) * 32, 200 + Math.sin((i * TAU) / 6) * 25]), '#9a5a3a')
    oval(c, 320, 198, 15, 11, '#c98252')
    ;[[0.3, 2], [1.35, 5], [2.25, 0], [4.3, 1], [5.2, 3]].forEach(([a, q], i) => {
      const x = 320 + Math.cos(a) * 158
      const y = 200 + Math.sin(a) * 106 + Math.sin(t * 1.5 + i) * 2
      bolhas(c, x - 26, y - 16, 52, 30, t + i, 9)
      corpoDeCima(c, x, y, a + Math.PI, q, 0.92)
    })
    vapor(c, 160, 330, 320, t, 7)
  },
})

export const ofuros = (): Cena => ({
  pose: 1,
  draw(c, t) {
    c.fillStyle = '#7d5232'
    c.fillRect(0, 0, W, H)
    pedras(c, -30, 200, 700, 190, '#9a6a42', 3)
    pedras(c, -30, 292, 700, 130, COR.rocha, 21)
    palmeira(c, 596, 180, 130, t)
    // placa com a temperatura da água
    caixa(c, 262, 52, 116, 66, '#4a2a18', 26)
    c.fillStyle = COR.sol
    c.font = '700 15px "Onest Variable", sans-serif'
    c.textAlign = 'center'
    c.fillText('Água', 320, 78)
    c.fillStyle = '#ff5a3c'
    c.font = '700 24px "Onest Variable", sans-serif'
    c.fillText(`${36 + Math.round(1 + Math.sin(t * 0.3))} ºC`, 320, 104)
    agua(c, 262, t, '#2d8fb8', 2, 60, 580)
    const respira = Math.sin(t * 1.3) * 2
    pessoa(c, 262, 296 + respira, { quem: 5, s: 1.45, pose: { ...POSE.relaxado, t: -0.12, b: [1.7, -1.6] } })
    pessoa(c, 352, 296 - respira, { quem: 2, s: 1.45, vira: true, pose: { ...POSE.relaxado, t: -0.12, b: [1.9, -1.6] } })
    agua(c, 282, t, '#3aa5cf', 3, 50, 590)
    bolhas(c, 80, 286, 480, 60, t, 46)
    pedras(c, -20, 408, 680, 62, '#b07d52', 33)
    vapor(c, 100, 280, 440, t, 11)
  },
})

export const hidroterapia = (): Cena => ({
  pose: 0.6,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 236)
    quiosque(c, 400, 168, 220, 262)
    chao(c, 250, '#e9d9bd')
    // instrutora na borda; a turma acompanha dentro da água
    const ritmo = t * 4.2
    const dança = (f: number) => ({ t: Math.sin(f) * 0.18, b: [0.7 + Math.sin(f) * 0.7, -0.7 + Math.sin(f) * 0.7] as [number, number], p: [[2.9 + Math.sin(f) * 0.3, 3.1], [3.4 + Math.sin(f) * 0.3, 3.2]] as [[number, number], [number, number]] })
    pessoa(c, 110, 216 - Math.abs(Math.sin(ritmo)) * 8, { quem: 1, camisa: COR.laranja, bone: true, pose: dança(ritmo), s: 1.1 })
    caixa(c, 26, 214, 36, 48, '#26313b', 5)
    oval(c, 44, 228, 8 + Math.abs(Math.sin(ritmo)) * 2, 8 + Math.abs(Math.sin(ritmo)) * 2, '#8fa3b3')
    oval(c, 44, 248, 10, 10, '#8fa3b3')
    agua(c, 268, t, '#5fd4ee', 3)
    for (let i = 0; i < 4; i++) pessoa(c, 210 + i * 116, 300 - Math.abs(Math.sin(ritmo - 0.25)) * 7, { quem: [2, 5, 4, 0][i], pose: dança(ritmo - 0.25), s: 0.95 })
    agua(c, 300, t + 1, 'rgba(42,189,239,.88)', 4)
    for (let i = 0; i < 4; i++) pessoa(c, 148 + i * 128, 352 - Math.abs(Math.sin(ritmo - 0.4)) * 7, { quem: [3, 1, 0, 2][i], pose: dança(ritmo - 0.4), s: 1.1 })
    agua(c, 352, t + 2, 'rgba(30,169,222,.92)', 4)
    vapor(c, 120, 290, 440, t, 6)
  },
})

export const piscinaDePedras = (): Cena => ({
  pose: 1,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 236)
    pedras(c, 130, 268, 390, 190, COR.rocha, 14)
    pedras(c, -30, 270, 700, 70, '#b98253', 25)
    cortina(c, 296, 120, 62, 282, t)
    agua(c, 270, t, '#3a9fb6', 3)
    pessoa(c, 326, 300, { quem: 2, s: 1.2, pose: POSE.festa })
    pessoa(c, 190, 300 + Math.sin(t * 1.5) * 3, { quem: 0, s: 1.2, pose: { ...POSE.relaxado, t: -0.2 } })
    pessoa(c, 474, 302 + Math.sin(t * 1.5 + 1) * 3, { quem: 5, s: 1.2, vira: true, pose: { ...POSE.relaxado, t: -0.2 } })
    agua(c, 298, t, 'rgba(58,165,190,.86)', 4)
    // o fundo de pedras aparece pela água
    for (let i = 0; i < 26; i++) oval(c, i * 26 + sorte(i) * 12, 384 - sorte(i + 3) * 22, 20, 11, ['#8b6a4c', '#a88763', '#6f5540'][i % 3])
    c.fillStyle = 'rgba(58,165,190,.42)'
    c.fillRect(0, 340, W, 60)
    bolhas(c, 60, 304, 520, 74, t, 40)
  },
})

export const marDeIsrael = (): Cena => ({
  pose: 1,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 250)
    quiosque(c, 10, 70, 620, 250, '#3b5548')
    // tanque de vidro: dá para ver o corpo inteiro boiando
    agua(c, 206, t, '#4fd3da', 3, 24, 616, 356)
    ;[[150, 0], [320, 2], [490, 5]].forEach(([x, q], i) => {
      const y = 214 + Math.sin(t * 1.3 + i * 2) * 5
      if (i === 1) pessoa(c, x, y - 2, { quem: q, s: 1.3, pose: { t: -1.4, b: [-1.2, -2], p: [[1.5, 1.6], [1.6, 1.5]] } })
      else pessoa(c, x, y + 14, { quem: q, s: 1.3, pose: { t: 0, b: [1.45 + Math.sin(t + i) * 0.15, -1.45], p: [[2.9 + Math.sin(t * 2 + i) * 0.25, 3.1], [3.35 - Math.sin(t * 2 + i) * 0.25, 3.2]] } })
    })
    c.fillStyle = 'rgba(79,211,218,.42)'
    c.fillRect(24, 212, 592, 144)
    for (let i = 0; i < 24; i++) oval(c, 40 + sorte(i) * 560, 340 - ((t * 9 + sorte(i + 9) * 110) % 110), 2, 2, 'rgba(255,255,255,.8)')
    caixa(c, 14, 344, 612, 60, '#dcd3c2')
    for (let i = 0; i < 5; i++) caixa(c, 18 + i * 149, 192, 8, 156, '#eef4f6')
    caixa(c, 14, 188, 612, 8, '#eef4f6', 4)
    for (let i = 0; i < 4; i++) linha(c, [[60 + i * 149, 216], [34 + i * 149, 320]], 'rgba(255,255,255,.35)', 8)
  },
})

export const sonolencia = (): Cena => ({
  pose: 1,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 250)
    quiosque(c, 60, 140, 520, 292, '#1f7be0')
    agua(c, 254, t, '#5fd4ee', 2)
    ;[[150, 5], [320, 2], [490, 0]].forEach(([x, q], i) => {
      const y = 304 + Math.sin(t * 1.1 + i) * 2
      c.lineCap = 'round'
      linha(c, [[x - 58, y - 46], [x - 8, y + 6], [x + 62, y + 12]], '#e8eef2', 12)
      pessoa(c, x - 6, y - 6, { quem: q, s: 1.25, pose: POSE.relaxado })
      for (let k = 0; k < 3; k++) {
        const p = (t * 0.28 + k / 3 + i * 0.2) % 1
        c.fillStyle = `rgba(1,62,127,${Math.sin(p * Math.PI)})`
        c.font = `400 ${14 + p * 14}px "Bagel Fat One", sans-serif`
        c.fillText('z', x - 48 + p * 26 + Math.sin(p * 7) * 6, y - 66 - p * 56)
      }
    })
    agua(c, 322, t, 'rgba(42,189,239,.8)', 3)
  },
})

export const ressurgencia = (): Cena => ({
  pose: 1,
  draw(c, t) {
    ceu(c, t)
    quiosque(c, 40, 92, 560, 250, '#2456a8')
    chao(c, 236, '#5fd4ee')
    // a água sobe pela areia e empurra todo mundo para cima
    oval(c, 320, 318, 272, 84, '#b7a58c')
    oval(c, 320, 312, 254, 72, '#f2efe6')
    for (let i = 0; i < 90; i++) {
      const a = sorte(i) * TAU
      const r = Math.sqrt(sorte(i + 100))
      const p = (t * 1.1 + sorte(i + 7)) % 1
      oval(c, 320 + Math.cos(a) * 236 * r, 316 + Math.sin(a) * 60 * r - p * 13, 6 + p * 9, 5 + p * 6, `rgba(255,255,255,${0.95 - p * 0.5})`)
    }
    ;[[170, 0, 0], [320, 4, 1], [462, 3, 2]].forEach(([x, q, i]) => {
      const y = 316 + (i === 1 ? 26 : 0) - Math.abs(Math.sin(t * 3 + i * 1.2)) * 12
      linha(c, [[x - 50, y + 4], [x + 50, y + 2]], [COR.vermelho, COR.sol, '#17a566'][i], 11)
      pessoa(c, x, y - 4, { quem: q, s: 1.1, pose: { ...POSE.sentado, b: [0.5 + Math.sin(t * 6 + i) * 0.3, -0.6] } })
      for (let k = 0; k < 9; k++) oval(c, x - 46 + k * 12, y + 14 + Math.sin(t * 8 + k * 2) * 4, 11, 8, '#fff')
    })
  },
})

/* ---------- animais e esportes ---------- */

export const zoologico = (): Cena => ({
  pose: 1.5,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 262)
    chao(c, 256, '#d9b27c')
    forma(c, [[400, 122], [520, 44], [640, 122]], '#a98556')
    for (const x of [424, 606]) caixa(c, x, 118, 11, 190, '#7a5233')
    for (let i = 0; i < 6; i++) caixa(c, i * 122 - 20, 226, 13, 76, '#8d6340', 4)
    caixa(c, -10, 240, W + 20, 9, '#8d6340', 4)
    caixa(c, -10, 270, W + 20, 9, '#8d6340', 4)
    const alpaca = (x: number, y: number, cor: string, come: number, vira: boolean) => {
      c.save()
      c.translate(x, y)
      if (vira) c.scale(-1, 1)
      for (const px of [-34, -18, 20, 36]) caixa(c, px, 20, 9, 46, cor, 4)
      oval(c, 0, 0, 56, 33, cor)
      for (let i = 0; i < 7; i++) oval(c, -44 + i * 15, -18 + Math.abs(i - 3) * 3, 14, 13, cor)
      c.save()
      c.translate(44, -12)
      c.rotate(come)
      caixa(c, -12, -58, 26, 66, cor, 12)
      oval(c, 6, -64, 20, 16, cor)
      oval(c, 20, -60, 12, 9, '#f6e6d2')
      oval(c, 10, -68, 2.6, 3, '#1c130d')
      oval(c, -4, -82, 5, 11, cor, -0.3)
      oval(c, 6, -84, 5, 11, cor, 0.1)
      oval(c, 0, -76, 13, 8, '#fff3e0')
      c.restore()
      c.restore()
    }
    const mastiga = 0.42 + Math.sin(t * 2) * 0.1
    alpaca(236, 300, '#d39a5e', mastiga, false)
    alpaca(536, 306, '#f3e2c8', 0.1 + Math.sin(t * 1.1) * 0.12, true)
    pessoa(c, 372, 318, { quem: 2, s: 1.15, vira: true, pose: { t: 0.1, b: [1.7 + Math.sin(t * 2) * 0.08, 3.3], p: POSE.pe.p } })
    linha(c, [[334, 292], [316, 284]], COR.folha, 6)
    pessoa(c, 416, 326, { quem: 0, s: 0.85, vira: true, pose: POSE.festa })
    // arara cruzando o céu
    const x = ((t * 88) % (W + 200)) - 80
    const y = 88 + Math.sin(t * 1.3) * 20
    const asa = Math.sin(t * 11)
    linha(c, [[x - 12, y], [x - 50, y + 8]], '#1f6fd6', 7)
    oval(c, x, y, 21, 9, '#1f8be0')
    oval(c, x + 2, y + 5, 15, 5, COR.sol)
    forma(c, [[x - 11, y - 2], [x + 11, y - 2], [x - 5, y - 36 * asa]], '#1764b8')
    oval(c, x + 21, y - 4, 8, 8, '#1f8be0')
    forma(c, [[x + 27, y - 7], [x + 36, y], [x + 26, y + 2]], '#222')
  },
})

/** Vôlei na água, tênis e beach tennis: muda o piso, a rede e o equipamento. */
export const rede = (tipo: 'biribol' | 'tenis' | 'areia'): Cena => ({
  pose: 0.7,
  draw(c, t) {
    ceu(c, t)
    mata(c, t, 262)
    chao(c, 258, tipo === 'tenis' ? '#d2703c' : tipo === 'areia' ? '#f6dfae' : '#e9d9bd')
    if (tipo === 'tenis') {
      linha(c, [[40, 372], [600, 372]], '#fff', 5)
      linha(c, [[92, 290], [548, 290]], '#fff', 4)
    }
    const noAlto = tipo === 'tenis' ? 270 : 176
    for (let y = noAlto + 8; y < (tipo === 'tenis' ? 356 : 236); y += 11) linha(c, [[311, y], [329, y + 5]], 'rgba(255,255,255,.9)', 2)
    caixa(c, 316, noAlto, 8, 366 - noAlto, '#e8eef2')
    caixa(c, 306, noAlto - 4, 28, 9, '#fff', 3)
    if (tipo === 'biribol') agua(c, 286, t, '#5fd4ee', 2)
    // a bola vai e volta; quem rebate se estica
    const VOO = tipo === 'tenis' ? 0.95 : 1.25
    const n = Math.floor(t / VOO)
    const p = (t % VOO) / VOO
    const ida = n % 2 === 0
    const bx = mix(ida ? 150 : 492, ida ? 492 : 150, p)
    const by = (tipo === 'tenis' ? 270 : 220) - Math.sin(p * Math.PI) * (tipo === 'tenis' ? 70 : 128)
    const lado = (x: number, q: number, esquerda: boolean) => {
      const chega = ida === esquerda ? 1 - fase(p, 0, 0.3) : fase(p, 0.72, 1)
      const y = (tipo === 'biribol' ? 312 : 322) - chega * 14
      const a = mix(2.2, tipo === 'tenis' ? 1.2 : 0.45, chega)
      pessoa(c, x, y, { quem: q, s: 1.25, vira: !esquerda, pose: { t: 0.1 * chega, b: [a, tipo === 'biribol' ? a - 0.35 : 3.5], p: [[2.8, 3.2], [3.5, 3.3]] } })
      if (tipo !== 'biribol') {
        const k = esquerda ? 1 : -1
        const ox = x + k * (3 + Math.sin(a) * 34)
        const oy = y - 29 - Math.cos(a) * 34
        c.lineCap = 'round'
        linha(c, [[ox, oy], [ox + k * Math.sin(a) * 15, oy - Math.cos(a) * 15]], '#33424e', 5)
        oval(c, ox + k * Math.sin(a) * 28, oy - Math.cos(a) * 28, 14, 17, tipo === 'tenis' ? 'rgba(255,255,255,.6)' : COR.rosa, a * k)
        c.strokeStyle = COR.marinho
        c.lineWidth = 3
        c.stroke()
      }
    }
    lado(120, 0, true)
    lado(522, 2, false)
    if (tipo === 'biribol') {
      lado(214, 4, true)
      lado(432, 3, false)
      agua(c, 316, t, 'rgba(42,189,239,.9)', 3)
      oval(c, bx, by, 13, 13, COR.sol)
      linha(c, [[bx - 9, by - 5], [bx + 9, by + 5]], COR.marinho, 2.5)
    } else {
      oval(c, bx, 368, 9 - Math.sin(p * Math.PI) * 4, 3, 'rgba(60,30,10,.25)')
      oval(c, bx, by, 7, 7, tipo === 'tenis' ? '#d8f03a' : '#ff8a2a')
    }
  },
})

export const natacao = (): Cena => ({
  pose: 1,
  draw(c, t) {
    c.fillStyle = COR.piscina
    c.fillRect(0, 0, W, H)
    for (let i = 0; i < 34; i++) {
      const x = (sorte(i) * W + t * 14) % W
      linha(c, [[x, sorte(i + 40) * H], [x + 34, sorte(i + 40) * H + 3]], 'rgba(255,255,255,.2)', 4)
    }
    for (let i = 0; i < 4; i++) {
      linha(c, [[30, 50 + i * 100], [610, 50 + i * 100]], '#1268b0', 11)
      for (let k = 0; k < 27; k++) if (i < 3) oval(c, 10 + k * 24 + Math.sin(t * 2 + k) * 1.5, 100 + i * 100, 9, 5, k % 2 ? COR.sol : COR.marinho)
    }
    ;[[0, 0, 92], [1, 2, 72], [2, 4, 104], [3, 3, 82]].forEach(([raia, q, v]) => {
      const volta = 1160
      const d = (t * v + raia * 210) % volta
      const indo = d < volta / 2
      const x = indo ? 30 + d : 30 + volta - d
      const y = 50 + raia * 100
      const s = indo ? 1 : -1
      const b = t * 5 + raia
      c.save()
      c.translate(x, y)
      c.scale(s, 1)
      for (let k = 0; k < 9; k++) oval(c, -44 - k * 8, Math.sin(t * 13 + k) * 6, 7 - k * 0.5, 5, 'rgba(255,255,255,.8)')
      c.lineCap = 'round'
      const pele = ['#8a5638', '', '#f0c4a0', '#e2ab80', '#5d3a28'][q]
      linha(c, [[6, -9], [6 + Math.cos(b) * 30, -9 - Math.abs(Math.sin(b)) * 13]], pele, 7)
      linha(c, [[6, 9], [6 - Math.cos(b) * 30, 9 + Math.abs(Math.sin(b)) * 13]], pele, 7)
      linha(c, [[-22, -4], [-44, -5 + Math.sin(t * 13) * 4]], pele, 7)
      linha(c, [[-22, 4], [-44, 5 - Math.sin(t * 13) * 4]], pele, 7)
      linha(c, [[-20, 0], [6, 0]], pele, 19)
      linha(c, [[-24, 0], [-18, 0]], COR.marinho, 18)
      oval(c, 22, 0, 11, 10, [COR.vermelho, COR.sol, '#fff', COR.laranja][raia])
      c.restore()
    })
  },
})

export const quadra = (): Cena => ({
  dur: 4.2,
  pose: 1.7,
  acao: 'Arremessar de novo',
  draw(c, t) {
    c.fillStyle = '#d9ebe4'
    c.fillRect(0, 0, W, H)
    forma(c, [[0, 0], [W, 0], [W, 46], [320, 16], [0, 46]], '#7d9c94')
    for (let i = 0; i < 9; i++) linha(c, [[i * 80, 6], [i * 80 + 40, 40]], '#5d7d74', 4)
    for (let i = 0; i < 3; i++) caixa(c, 0, 190 + i * 26, W, 18, i % 2 ? '#3d8f6a' : '#4ba67d')
    chao(c, 268, '#5a9fd6')
    forma(c, [[430, 268], [W, 268], [W, H], [370, H]], '#d9723f')
    linha(c, [[430, 268], [370, H]], '#fff', 5)
    caixa(c, 596, 90, 12, 264, '#33424e')
    caixa(c, 556, 74, 11, 90, '#fff', 3)
    linha(c, [[561, 119], [600, 119]], '#33424e', 8)
    const cesta = t > 2.35 && t < 2.8 ? Math.sin(t * 40) * 3 : 0
    for (let i = 0; i < 5; i++) linha(c, [[512 + i * 10, 146], [518 + i * 6.5 + cesta, 178]], '#fff', 2.5)
    linha(c, [[508, 146], [556, 146]], COR.vermelho, 6)
    // quica, arremessa e cai na cesta
    const quica = t < 1
    const LANCA = 1.35
    const voo = fase(t, LANCA, 2.35)
    const pulo = Math.sin(fase(t, 1.05, 1.75) * Math.PI) * 34
    pessoa(c, 226, 312 - pulo, { quem: 0, camisa: undefined, s: 1.3, pose: { t: 0.05, b: quica ? [2 + Math.sin(t * 12) * 0.2, 3.5] : [0.5, 0.2], p: pulo > 2 ? [[2.9, 3.5], [3.2, 3.7]] : POSE.pe.p } })
    pessoa(c, 90, 318, { quem: 4, s: 1.25, pose: t > 2.4 ? POSE.festa : POSE.pe })
    let [x, y] = [266, 300 + Math.abs(Math.sin(t * 9)) * 50]
    if (t >= 1 && t < LANCA) [x, y] = [mix(266, 246, fase(t, 1, 1.2)), mix(300, 226 - pulo, fase(t, 1, 1.2))]
    if (t >= LANCA) [x, y] = [mix(246, 532, voo), mix(196, 140, voo) - Math.sin(voo * Math.PI) * 96]
    if (voo >= 1) {
      const q = t - 2.35
      const cai = 140 + 420 * q * q
      ;[x, y] = [532 - Math.max(q - 0.7, 0) * 60, cai < 354 ? cai : 354 - Math.abs(Math.sin((q - 0.71) * 5)) * 54 * Math.exp(-(q - 0.71) * 1.6)]
    }
    oval(c, x, y, 14, 14, '#e8772e')
    c.strokeStyle = '#7a3510'
    c.lineWidth = 2
    c.stroke()
    linha(c, [[x - 14, y], [x + 14, y]], '#7a3510', 2)
  },
})

export const academia = (): Cena => ({
  pose: 0.8,
  draw(c, t) {
    c.fillStyle = '#e3f3ec'
    c.fillRect(0, 0, W, H)
    mata(c, t, 262)
    chao(c, 258, '#cdbfa9')
    for (const x of [40, 230, 420, 604]) caixa(c, x, 40, 13, 226, '#2fa36b')
    caixa(c, 0, 26, W, 22, '#2fa36b')
    for (let i = 0; i < 16; i++) linha(c, [[i * 42, 48], [i * 42 + 21, 74], [i * 42 + 42, 48]], '#2fa36b', 5)
    // barra
    const f = 0.5 - 0.5 * Math.cos(t * 2.2)
    const b = mix(1.05, 0.25, f)
    pessoa(c, 150, 304, { quem: 0, camisa: undefined, s: 1.3, pose: { t: 0, b: [b, -b], p: POSE.pe.p } })
    const y = 304 - 30 - Math.cos(b) * 35
    c.lineCap = 'round'
    linha(c, [[74, y], [226, y]], '#5b6b78', 6)
    for (const x of [82, 94, 206, 218]) caixa(c, x - 5, y - 28, 10, 56, '#26313b', 4)
    // bicicleta
    const p = t * 5
    oval(c, 346, 330, 32, 32, '#26313b')
    oval(c, 346, 330, 23, 23, '#8fa3b3')
    linha(c, [[346, 330], [318, 276], [300, 276]], '#c8202f', 8)
    linha(c, [[318, 300], [372, 262], [384, 236]], '#c8202f', 7)
    c.save()
    pessoa(c, 316, 262, { quem: 2, camisa: COR.rosa, s: 1.2, pose: { t: 0.5, b: [1.9, 1.75], p: [[2 + Math.sin(p) * 0.35, 3.1 + Math.cos(p) * 0.35], [2 - Math.sin(p) * 0.35, 3.1 - Math.cos(p) * 0.35]] } })
    c.restore()
    // esteira
    linha(c, [[450, 356], [584, 344]], '#26313b', 15)
    linha(c, [[570, 344], [584, 236], [560, 232]], '#5b6b78', 8)
    const r = t * 8
    pessoa(c, 510, 300 - Math.abs(Math.sin(r)) * 7, { quem: 3, camisa: '#1f7be0', s: 1.2, pose: { t: 0.15, b: [2.6 + Math.sin(r) * 0.9, 2.6 - Math.sin(r) * 0.9], p: [[3 + Math.sin(r) * 0.75, 3.5 + Math.sin(r) * 0.5], [3 - Math.sin(r) * 0.75, 3.5 - Math.sin(r) * 0.5]] } })
  },
})

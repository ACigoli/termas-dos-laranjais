/** Percursos ilustrativos do Gigante Nações, vistos de cima, em unidades de um mapa de 1400 x 3000. */
type Trecho = { d: string; nome?: string; texto?: string; largo?: boolean }
export type Descida = { nome: string; resumo: string; inicio: string; trechos: Trecho[]; piscina: [number, number]; tigela?: boolean }

export const DESCIDAS: Descida[] = [
  {
    nome: 'Brasil',
    resumo: 'A descida mais intensa, com três experiências.',
    inicio: 'M700 130',
    trechos: [
      {
        d: 'C700 330 1150 260 1150 520C1150 800 300 640 300 940C300 1180 560 1230 760 1230',
        nome: 'Master Blaster',
        texto: 'Jatos de água empurram a boia ladeira acima, como numa montanha-russa.',
      },
      {
        d: 'A230 230 0 0 1 760 1690A230 230 0 0 1 760 1230',
        nome: 'Orbiter',
        texto: 'Uma volta de 360 graus, com a boia inteira girando junto.',
      },
      { d: 'C1010 1230 1180 1400 1180 1640' },
      {
        d: 'C1180 1960 260 1860 260 2240',
        nome: 'Anaconda',
        texto: 'Inédita nas Américas. Para a fabricante, é o toboágua de maior diâmetro do mundo.',
        largo: true,
      },
      {
        d: 'C260 2520 700 2460 700 2780',
        nome: 'Chegada',
        texto: 'O percurso termina na piscina. Escolha a outra descida e volte ao topo para comparar.',
      },
    ],
    piscina: [700, 2800],
  },
  {
    nome: 'Itália',
    resumo: 'Um minuto e meio de percurso, com cinco experiências.',
    inicio: 'M700 130',
    trechos: [
      { d: 'C700 360 260 320 260 600C260 830 480 900 700 900' },
      {
        d: 'A260 260 0 0 1 700 1420A210 210 0 0 1 700 1000A160 160 0 0 1 700 1320',
        nome: 'Galaxy Bowl',
        texto: 'A boia entra numa tigela gigante e gira até encontrar a saída.',
      },
      {
        d: 'C420 1320 260 1420 260 1620C260 1880 1120 1760 1120 2020C1120 2240 520 2140 520 2360',
        nome: 'Dois Tailspins',
        texto: 'Duas sequências de curvas fechadas que jogam a boia de um lado para o outro.',
      },
      {
        d: 'L520 2780',
        nome: 'Duas Mega Drops',
        texto: 'Duas quedas em linha reta para terminar na piscina.',
      },
    ],
    piscina: [520, 2800],
    tigela: true,
  },
]

export const caminho = (descida: Descida) => descida.inicio + descida.trechos.map((t) => t.d).join('')

const medir = (d: string) => {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', d)
  return path
}

/** Início e fim de cada trecho, como fração do percurso, e o desenho isolado de cada um. */
export function analisar(descida: Descida) {
  const path = medir(caminho(descida))
  const total = path.getTotalLength()
  let d = descida.inicio
  let from = 0
  const trechos = descida.trechos.map((t) => {
    const start = path.getPointAtLength(from * total)
    d += t.d
    const to = medir(d).getTotalLength() / total
    const item = { ...t, from, to, sozinho: `M${start.x} ${start.y}${t.d}` }
    from = to
    return item
  })

  // palmeiras em volta do percurso, nunca em cima dele
  const pontos = Array.from({ length: 160 }, (_, i) => path.getPointAtLength((total * i) / 159))
  let seed = 11
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const palmeiras: { x: number; y: number; s: number; r: number }[] = []
  for (let i = 0; i < 900 && palmeiras.length < 70; i++) {
    const x = random() * 2600 - 600
    const y = random() * 3500 - 200
    const livre =
      pontos.every((p) => Math.hypot(p.x - x, p.y - y) > 190) &&
      palmeiras.every((p) => Math.hypot(p.x - x, p.y - y) > 150) &&
      Math.hypot(descida.piscina[0] - x, descida.piscina[1] + 90 - y) > 480
    if (livre) palmeiras.push({ x, y, s: 0.75 + random() * 0.6, r: random() * 360 })
  }
  return { path, total, trechos, palmeiras }
}

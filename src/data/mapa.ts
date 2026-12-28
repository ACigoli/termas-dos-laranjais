/**
 * Posições lidas do mapa em PDF publicado pelo parque (new-map-about-us.pdf), num quadro de 1560 x 430.
 * O PDF é anterior à abertura do Gigante Nações. As quadras de beach tennis não aparecem nele.
 */
export const POSICOES: Record<string, [number, number]> = {
  lendario: [194, 112],
  'espaco-baleia-azul': [110, 322],
  'play-kids': [218, 318],
  'expansao-play-kids': [262, 268],
  'zoologico-e-fazendinha': [345, 112],
  'toboagua-em-s': [468, 88],
  'toboagua-familia': [530, 62],
  kamikaze: [566, 88],
  everest: [600, 48],
  maluquinho: [638, 82],
  'montanha-russa-aquatica': [748, 62],
  'asa-delta': [700, 178],
  'xicara-maluca': [588, 200],
  'rio-selvagem': [610, 262],
  'gigante-nacoes': [500, 325],
  'mar-azul': [800, 288],
  'piscina-de-ondas': [1000, 295],
  'mar-de-israel': [874, 340],
  ressurgencia: [934, 334],
  'piscina-semiolimpica': [738, 340],
  academia: [672, 352],
  sonolencia: [856, 240],
  ofuros: [928, 236],
  'rio-lento': [980, 208],
  'pista-de-surf': [838, 172],
  vulcano: [796, 192],
  'surf-master': [920, 126],
  'toboagua-rio': [908, 180],
  'foguete-de-vapor': [984, 166],
  'bale-das-aguas': [1052, 188],
  'clube-das-criancas': [1118, 200],
  'bolha-infantil': [1254, 208],
  baldao: [1196, 250],
  tirolesa: [1136, 262],
  crazy: [1256, 262],
  caracol: [1230, 330],
  'piscina-de-pedras': [1338, 272],
  hidroterapia: [1326, 208],
  'toboagua-hula-hula': [1296, 158],
  'piscina-de-biribol': [1362, 142],
  'hidro-spa': [1440, 300],
  'piscina-maluca': [1396, 366],
  'escorregador-flutuante': [1112, 338],
  'hidro-balanco': [1070, 384],
  'quadras-de-tenis': [1096, 88],
  'quadra-poliesportiva': [972, 84],
}

export type Servico = 'armarios' | 'chave' | 'entrada' | 'medico' | 'achados' | 'comida'
export const SERVICOS: Record<Servico, { nome: string; cor: string; sinal: string; pontos: [number, number][] }> = {
  entrada: { nome: 'Entradas', cor: '#012a57', sinal: 'E', pontos: [[1353, 40], [1414, 106], [1500, 262], [674, 402]] },
  armarios: { nome: 'Armários e vestiários', cor: '#7a3fb0', sinal: 'A', pontos: [[840, 142], [1086, 140], [1172, 128], [1400, 178], [906, 398], [1530, 368]] },
  chave: { nome: 'Cartão e chave do armário', cor: '#ffc233', sinal: 'C', pontos: [[806, 146], [1330, 92], [1384, 86], [1494, 306], [1532, 288], [1024, 402]] },
  comida: { nome: 'Ther+Bar e Pizzaria Thermas', cor: '#f76707', sinal: 'P', pontos: [[1026, 128], [246, 342]] },
  medico: { nome: 'Atendimento médico', cor: '#d3202f', sinal: '+', pontos: [[957, 402]] },
  achados: { nome: 'Achados e perdidos', cor: '#0b7a55', sinal: '?', pontos: [[1546, 336]] },
}

export function vizinhas(id: string, quantas = 4) {
  const [x, y] = POSICOES[id]
  return Object.entries(POSICOES)
    .filter(([outro]) => outro !== id)
    .map(([outro, [ox, oy]]) => ({ id: outro, d: Math.hypot(ox - x, oy - y) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, quantas)
    .map((v) => v.id)
}

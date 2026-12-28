import { SITE } from './parque'

export type Categoria = 'radical' | 'kids' | 'relax' | 'familia' | 'esportes'
export type Atracao = {
  nome: string
  cat: Categoria
  texto: string
  /** caminho em termas.com.br/atracoes; sem slug, usa a página da categoria */
  slug?: string
  /** altura mínima, em centímetros */
  altura?: number
  idade?: string
  agua?: string
  horario?: string
  numeros?: string
  aviso?: string
  regras?: string
  palavras?: string
  href?: string
}

export const CATEGORIAS: Record<Categoria, { nome: string; cor: string }> = {
  radical: { nome: 'Radical', cor: '#f76707' },
  kids: { nome: 'Kids', cor: '#ffc233' },
  relax: { nome: 'Relax', cor: '#8fdef8' },
  familia: { nome: 'Família', cor: '#2abdef' },
  esportes: { nome: 'Esportes', cor: '#3cc07f' },
}

const RADICAL = 'Proibido para gestantes e pessoas com restrições físicas ou médicas. Tire óculos, relógio, joias e camiseta. Peso máximo de 136 kg por pessoa.'
const BOIA = 'Crianças até 6 anos precisam usar boia ou colete salva-vidas.'

export const ATRACOES: Atracao[] = [
  { nome: 'Gigante Nações', cat: 'radical', texto: 'Dois percursos, Brasil e Itália, com oito experiências em boias para até seis pessoas.', numeros: 'Torre de 33 metros', aviso: 'Novidade de dezembro de 2026. As regras de altura ainda não estão na lista de atrações do parque; confirme antes de ir.', href: `${SITE}/informacoes/noticias/termas-dos-laranjais-inaugura-gigante-nacoes-megacomplexo-de-toboaguas-de-r-61-milhoes-em-olimpia`, palavras: 'novo novidade brasil italia anaconda toboagua orbiter master blaster' },
  { nome: 'Lendário', cat: 'radical', slug: 'lendario', texto: 'Cinco pistas num só complexo: Boto e Iara são de boia; Boitatá, Cuca e Saci são de cápsula, em que o chão some.', altura: 120, horario: '9h30 às 16h', numeros: 'Até 28 metros de altura e 70 km/h', regras: RADICAL, palavras: 'boto iara boitata cuca saci capsula toboagua' },
  { nome: 'Everest', cat: 'radical', slug: 'everest', texto: 'Trinta metros de queda para quem gosta de altura.', altura: 120, agua: '28 a 38 ºC', horario: '9h15 às 16h30', numeros: '30 metros de altura', regras: RADICAL, palavras: 'toboagua' },
  { nome: 'Kamikaze', cat: 'radical', slug: 'kamikaze', texto: 'Uma descida de mais de 30 metros de altura.', altura: 120, idade: 'A partir de 6 anos', agua: '28 a 38 ºC', horario: '9h15 às 16h30', numeros: 'Mais de 30 metros de altura', regras: RADICAL, palavras: 'toboagua' },
  { nome: 'Montanha-russa aquática', cat: 'radical', slug: 'montanha-russa-aquatica', texto: 'Curvas, subidas, quedas e túneis em boias para duas pessoas, empurradas pela água.', altura: 120, idade: 'Menos de 12 anos, só com um adulto na boia', horario: '9h30 às 15h30, com uma parada para desinfecção', numeros: '370 metros de percurso, 20 metros de altura', regras: `${RADICAL} Em dupla, até 180 kg. Individual, a partir de 90 kg.` },
  { nome: 'Asa Delta', cat: 'radical', texto: 'Half pipe molhado que se desce em boia dupla e termina numa piscina quente.', altura: 120, horario: '9h às 11h e 13h às 16h45', numeros: '18 metros de altura e 60 km/h', regras: RADICAL, palavras: 'half pipe toboagua' },
  { nome: 'Crazy', cat: 'radical', slug: 'crazy', texto: 'O primeiro toboágua do Termas com mais de 20 metros.', altura: 120, horario: '9h às 13h e 14h às 16h50', numeros: '55 km/h', regras: RADICAL, palavras: 'toboagua' },
  { nome: 'Caracol', cat: 'radical', slug: 'caracol', texto: 'Toboágua em espiral, rápido do começo ao fim.', altura: 120, horario: '9h às 13h e 14h às 16h50', aviso: 'O Toboágua Caracol 2 está em manutenção, sem data de volta.', regras: RADICAL, palavras: 'toboagua' },
  { nome: 'Escorregador flutuante', cat: 'radical', slug: 'escorregador-flutuante', texto: 'Uma descida em cima de um tapete que desliza pela água.', altura: 120, horario: '9h às 13h e 14h às 16h50', numeros: '40 km/h', regras: RADICAL, palavras: 'tapete magico' },
  { nome: 'Xícara Maluca', cat: 'radical', slug: 'xicara-maluca', texto: 'Toboágua todo fechado que termina dentro de uma xícara gigante.', altura: 120, agua: '28 a 32 ºC', horario: '9h às 11h e 13h às 16h45', numeros: '30 km/h', regras: RADICAL, palavras: 'toboagua' },
  { nome: 'Maluquinho', cat: 'radical', slug: 'maluquinho', texto: 'Um percurso de 150 metros cheio de voltas.', altura: 120, agua: '23 a 28 ºC', horario: '9h às 13h e 14h30 às 16h30', numeros: '40 km/h', aviso: 'Em manutenção, sem data de volta.', regras: RADICAL, palavras: 'toboagua' },
  { nome: 'Toboágua Rio', cat: 'radical', slug: 'toboagua-rio', texto: 'Duzentos metros de descida.', altura: 120, agua: '25 a 30 ºC', horario: '9h15 às 13h e 14h30 às 16h30', regras: RADICAL },
  { nome: 'Rio Selvagem', cat: 'radical', slug: 'rio-selvagem', texto: 'Corredeiras com túneis, cachoeiras, som e luz, em boias para até nove pessoas.', altura: 100, horario: '9h às 12h e 14h às 16h45', numeros: '600 metros de percurso', regras: 'Proibido para gestantes e pessoas com restrições físicas ou médicas.' },
  { nome: 'Surf Master', cat: 'radical', slug: 'surf-master', texto: 'Pista de surfe em meia-lua, inflável, para até três pessoas ao mesmo tempo.', altura: 120, horario: '9h30 às 12h e 14h às 16h30', regras: RADICAL, palavras: 'surf onda prancha' },
  { nome: 'Pista de Surf', cat: 'radical', slug: 'pista-de-surf', texto: 'Surfe a 500 km do litoral, numa lâmina de água em alta velocidade.', altura: 120, horario: '9h15 às 11h e 12h30 às 16h30', numeros: '80 km/h', regras: RADICAL, palavras: 'surfe onda prancha' },
  { nome: 'Hidro Balanço', cat: 'radical', slug: 'hidro-balanco', texto: 'Cadeiras com jato de água que sobem quase 10 metros.', altura: 120, horario: '9h15 às 13h e 14h30 às 16h30', numeros: '30 km/h', regras: RADICAL },
  { nome: 'Tirolesa', cat: 'radical', slug: 'tirolesa', texto: 'Segure firme e atravesse por cima do parque.', altura: 120, horario: '9h15 às 14h e 15h30 às 16h30', regras: RADICAL },

  { nome: 'Clube das Crianças', cat: 'kids', slug: 'clube-das-criancas', texto: 'Versões pequenas das atrações radicais, com escorregadores, toboáguas e tirolesa.', idade: 'Até 6 anos', agua: '28 a 38 ºC', numeros: '3.100 m²', regras: BOIA, palavras: 'bebe infantil' },
  { nome: 'Play Kids', cat: 'kids', slug: 'play-kids', texto: 'Área de brincadeiras com água para a garotada.', agua: '25 a 30 ºC', regras: BOIA, palavras: 'infantil parquinho' },
  { nome: 'Expansão Play Kids', cat: 'kids', texto: 'Atrações em miniatura, ao lado do Play Kids.', agua: '25 a 30 ºC', regras: BOIA, palavras: 'infantil parquinho' },
  { nome: 'Espaço Baleia Azul', cat: 'kids', slug: 'espaco-baleia-azul', texto: 'Fica ao lado do Play Kids e do Lendário.', agua: '25 a 38 ºC', regras: BOIA, palavras: 'infantil' },
  { nome: 'Bolha Infantil', cat: 'kids', slug: 'bolha-infantil', texto: 'Bolha inflável e molhada, de 2 metros de altura, para subir e escorregar.', idade: 'A partir de 2 anos', agua: '25 a 30 ºC', regras: BOIA },
  { nome: 'Balé das Águas', cat: 'kids', slug: 'bale-das-aguas', texto: 'Jatos de água ao lado do parque infantil.' },

  { nome: 'Hidro Spa', cat: 'relax', texto: 'Cachoeiras, duchas para ombros e coluna, bancos de hidromassagem e um rio de seixos para os pés.', numeros: '1.000 m²', palavras: 'hidromassagem massagem spa' },
  { nome: 'Ofurôs', cat: 'relax', slug: 'ofuros', texto: 'Água termal tirada de mais de 1.500 metros de profundidade.', agua: '35 a 38 ºC', palavras: 'quente' },
  { nome: 'Hidroterapia', cat: 'relax', slug: 'hidroterapia', texto: 'Piscina quente, onde também acontece o Hidro Axé.', altura: 120, agua: '34 a 36 ºC', palavras: 'axe danca hidroginastica' },
  { nome: 'Piscina de Pedras', cat: 'relax', slug: 'piscina-de-pedras', texto: 'Toda revestida de pedras que massageiam.', agua: '34 a 36 ºC', regras: BOIA },
  { nome: 'Mar de Israel', cat: 'relax', slug: 'mar-de-israel', texto: 'Piscina à base de sal, em que você não afunda.', palavras: 'mar morto flutuar' },

  { nome: 'Rio Lento', cat: 'familia', slug: 'rio-lento', texto: 'Mais de 300 metros de rio para descer deitado numa boia.', idade: 'A partir de 6 anos', agua: '23 a 26 ºC', palavras: 'boia correnteza' },
  { nome: 'Piscina de ondas', cat: 'familia', slug: 'piscina-de-ondas', texto: 'Praia artificial com ondas suaves e areia.', idade: 'A partir de 6 anos', agua: '23 a 26 ºC', numeros: '3.100 m²', regras: BOIA, palavras: 'praia mar areia' },
  { nome: 'Mar Azul', cat: 'familia', slug: 'mar-azul-ondas', texto: 'A segunda piscina de ondas do parque, com ondas de até 1,5 metro.', idade: 'A partir de 6 anos', agua: '23 a 26 ºC', numeros: '1.800 m²', regras: BOIA, palavras: 'praia ondas' },
  { nome: 'Sonolência', cat: 'familia', slug: 'sonolencia', texto: 'Espreguiçadeiras dentro da água.', idade: 'A partir de 3 anos', agua: '34 a 36 ºC', regras: BOIA, palavras: 'relaxar descansar' },
  { nome: 'Ressurgência', cat: 'familia', slug: 'ressurgencia', texto: 'Piscina com base de areia em que você não afunda.', idade: 'A partir de 6 anos', agua: '28 a 38 ºC' },
  { nome: 'Piscina Maluca', cat: 'familia', slug: 'piscina-maluca', texto: 'Prova de obstáculos flutuantes.', idade: 'A partir de 6 anos', agua: '38 ºC', regras: BOIA },
  { nome: 'Toboágua em S', cat: 'familia', slug: 'toboagua-em-s', texto: 'Passeio de 350 metros com vista para o parque, em boias de dois ou três lugares.', altura: 120, horario: '9h15 às 12h e 13h30 às 16h30', numeros: '30 km/h', regras: 'Peso máximo de 136 kg por pessoa.' },
  { nome: 'Toboágua Família', cat: 'familia', slug: 'toboagua-familia', texto: 'Descida em boia para ir junto.', altura: 120, horario: '9h15 às 13h e 14h30 às 16h30', regras: 'Proibido para gestantes e pessoas com restrições físicas ou médicas. Peso máximo de 136 kg por pessoa.' },
  { nome: 'Toboágua Hula Hula', cat: 'familia', slug: 'toboagua-hula-hula', texto: 'A primeira atração do Termas, de 1987.', altura: 120, agua: '38 ºC', horario: '9h15 às 13h e 14h30 às 16h30', numeros: '35 km/h', regras: 'Peso máximo de 136 kg por pessoa.' },
  { nome: 'Baldão', cat: 'familia', texto: 'Um chuveiro gigante que despeja mais de mil litros a cada 3 minutos.', idade: 'A partir de 3 anos', palavras: 'balde' },
  { nome: 'Vulcano', cat: 'familia', slug: 'vulcano', texto: 'Jorra água em alta velocidade e empurra quem está no Rio Lento.' },
  { nome: 'Foguete de Vapor', cat: 'familia', slug: 'foguete-de-vapor', texto: 'Uma parada rápida entre uma atração e outra.' },
  { nome: 'Zoológico e Fazendinha', cat: 'familia', slug: 'zoologico-e-fazendinha', texto: 'Animais para conhecer entre um mergulho e outro.', horario: 'Zoológico das 9h às 16h, Fazendinha das 9h às 16h30', palavras: 'animais zoo bichos araras aves' },

  { nome: 'Piscina semiolímpica', cat: 'esportes', slug: 'piscina-semiolimpica', texto: 'Sete raias só para natação, com 2,10 metros de profundidade.', horario: '9h às 17h', palavras: 'nadar natacao oculos' },
  { nome: 'Piscina de Biribol', cat: 'esportes', slug: 'piscina-de-biribol', texto: 'Duas piscinas. A bola é emprestada no vestiário vermelho.', horario: '9h às 17h', palavras: 'volei' },
  { nome: 'Quadras de beach tennis', cat: 'esportes', slug: 'quadra-de-beach-tennis', texto: 'Duas quadras. Leve raquete e bolinha.', horario: '9h às 17h', palavras: 'areia' },
  { nome: 'Quadras de tênis', cat: 'esportes', slug: 'quadra-de-tenis', texto: 'Seis quadras de saibro. Leve raquete, bolinhas e tênis de sola lisa.', horario: '9h às 17h', palavras: 'tenis saibro' },
  { nome: 'Quadra poliesportiva', cat: 'esportes', slug: 'quadra-poliesportiva-1', texto: 'Vôlei, futsal, basquete e handebol. A bola é emprestada na academia.', horario: '9h às 17h', palavras: 'futebol' },
  { nome: 'Academia', cat: 'esportes', texto: 'Para treinar com roupa e calçado próprios.', horario: 'Segunda a sexta, 9h às 12h e 14h10 às 19h20. Fim de semana e feriado, 9h às 12h e 14h às 17h', palavras: 'musculacao treino' },
]

export const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
export const idDe = (a: Atracao) => semAcento(a.nome).replace(/[^a-z0-9]+/g, '-')
export const linkDe = (a: Atracao) => a.href ?? `${SITE}/atracoes/${a.cat}${a.slug ? `/${a.slug}` : ''}`
export const emMetros = (cm: number) => `${(cm / 100).toFixed(2).replace('.', ',')} m`

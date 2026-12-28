import { SITE } from './parque'

export type Noticia = { id: string; data: string; titulo: string; texto: string[]; lista?: string[]; href: string; link?: { nome: string; href: string } }
const N = `${SITE}/informacoes/noticias`

/** Resumos nossos, com link para o texto completo do parque. */
export const NOTICIAS: Noticia[] = [
  {
    id: 'gigante-nacoes', data: '2026-12-25', titulo: 'Gigante Nações: o complexo de toboáguas de R$ 61 milhões',
    texto: ['A inauguração foi marcada para 26 de dezembro de 2026, às 10h. A torre tem 33 metros, altura de um prédio de 11 andares, e ocupa uma área de 20 mil metros quadrados.', 'São dois percursos em boias para até seis pessoas. Os nomes, Brasil e Itália, homenageiam as origens de Benito Benatti, fundador do parque.'],
    lista: ['Brasil: Master Blaster, Orbiter e Anaconda, o de maior diâmetro do mundo segundo a fabricante', 'Itália: um Galaxy Bowl, dois Tailspins e duas Mega Drops, em cerca de um minuto e meio'],
    href: `${N}/termas-dos-laranjais-inaugura-gigante-nacoes-megacomplexo-de-toboaguas-de-r-61-milhoes-em-olimpia`, link: { nome: 'Descer o Gigante Nações aqui no site', href: '/sobre.html#nacoes' },
  },
  {
    id: 'natal-ano-novo', data: '2026-12-03', titulo: 'Horários especiais de Natal e Ano Novo',
    texto: ['Em 25 de dezembro de 2026 e em 1º de janeiro de 2027, o parque abre das 12h às 17h. Nos outros dias, vale o horário normal, das 9h às 17h.'],
    href: `${N}/atencao-para-horarios-de-natal-e-ano-novo`, link: { nome: 'Ver o que abre em cada horário', href: '/hoje.html' },
  },
  {
    id: 'terceiro-do-mundo', data: '2026-10-29', titulo: 'Termas é o terceiro parque aquático mais visitado do mundo',
    texto: ['Foram 1,95 milhão de visitantes em 2025, segundo o TEA Global Experience Index, levantamento da Themed Entertainment Association.', 'O parque também aparece como o mais visitado das Américas.'],
    href: `${N}/termas-dos-laranjais-conquista-o-terceiro-lugar-entre-os-parques-aquaticos-mais-visitados-do-mundo`, link: { nome: 'Ver a história do parque', href: '/historia.html' },
  },
  {
    id: 'semana-do-idoso', data: '2026-10-02', titulo: 'Uma tarde de moda de viola no Abrigo São José',
    texto: ['Na Semana do Idoso, a equipe do parque visitou os moradores do abrigo com lanche e música da dupla Gil e Adilson.'],
    href: `${N}/termas-na-semana-do-idoso-visita-o-abrigo-sao-jose`,
  },
  {
    id: 'avirrp', data: '2026-08-28', titulo: 'Olímpia vai unida à feira de turismo AVIRRP',
    texto: ['O parque dividiu o estande Destino Olímpia com o Thermas de Olímpia Resort e o Grupo Dreams, de 20 a 22 de agosto, em Ribeirão Preto.', 'A feira reuniu mais de 300 marcas. O grupo sorteou cinco fins de semana na cidade.'],
    href: `${N}/destino-olimpia-se-une-para-fortalecer-o-turismo-na-28a-avirrp-2026`, link: { nome: 'Ver onde ficar em Olímpia', href: '/hospedagem.html' },
  },
  {
    id: 'barraca-solidaria', data: '2026-07-30', titulo: 'Barraca solidária volta ao Festival do Folclore',
    texto: ['De 1º a 9 de agosto, funcionários voluntários do parque serviram comida e bebida no festival, com shows de artistas locais.', 'Toda a renda líquida vai para a Santa Casa, o único hospital da cidade. As três edições anteriores somaram mais de R$ 654 mil.'],
    href: `${N}/barraca-solidaria-do-termas-dos-laranjais-retorna-ao-fefol-em-apoio-a-santa-casa-de-olimpia`, link: { nome: 'Ver as ações sociais do parque', href: '/compromisso.html' },
  },
  {
    id: 'benito-benatti', data: '2026-06-19', titulo: 'Um ano sem Benito Benatti',
    texto: ['O parque lembrou o primeiro ano da morte do fundador, a quem credita a transformação de Olímpia em destino turístico.'],
    href: `${N}/termas-dos-laranjais-um-ano-sem-benito-benatti`, link: { nome: 'Ver a história do parque', href: '/historia.html' },
  },
  {
    id: 'encontro-sustentabilidade', data: '2026-06-12', titulo: 'Empresas da região trocam ideias sobre sustentabilidade',
    texto: ['O terceiro Encontro de Sustentabilidade Corporativa recebeu a Essere Group, a Supra Group e alunos da Etec Olímpia, na Semana do Meio Ambiente.', 'O parque tem certificação ISO 14001 de gestão ambiental.'],
    href: `${N}/termas-dos-laranjais-reune-empresas-em-3o-encontro-de-sustentabilidade-corporativa`, link: { nome: 'Ver os relatórios', href: '/compromisso.html' },
  },
]

export const emData = (iso: string) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })

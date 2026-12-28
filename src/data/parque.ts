/** Dados publicados em termas.com.br, conferidos em 28/12/2026. Atualize aqui. */
export const SITE = 'https://www.termas.com.br'
export const LOJA = 'https://loja.termas.com.br/'
export const WHATSAPP = 'https://api.whatsapp.com/send?phone=551732793500'
export const TELEFONE = '(17) 3279-3500'
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=Termas+dos+Laranjais+Olimpia+SP'

export const PRECOS = {
  tabela: 'dezembro de 2026',
  valeAte: '2026-12-31',
  online: { inteira: 189, meia: 94.5, crianca: 30 },
  bilheteria: { inteira: 199, meia: 99.5, crianca: 30 },
}

const HORARIO = { abre: 9, fecha: 17 }
/** Dias com horário diferente, no formato AAAA-MM-DD. */
const ESPECIAIS: Record<string, { nome: string; abre: number; fecha: number }> = {
  '2026-12-25': { nome: 'Natal', abre: 12, fecha: 17 },
  '2027-01-01': { nome: 'Ano Novo', abre: 12, fecha: 17 },
}

/** Data e hora em Olímpia, qualquer que seja o fuso de quem visita o site. */
function emOlimpia(date: Date) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      hourCycle: 'h23',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    })
      .formatToParts(date)
      .map((p) => [p.type, p.value]),
  )
  return { dia: `${parts.year}-${parts.month}-${parts.day}`, hora: Number(parts.hour) + Number(parts.minute) / 60 }
}

export function situacao(date = new Date()) {
  const { dia, hora } = emOlimpia(date)
  const hoje = ESPECIAIS[dia] ?? HORARIO
  if (hora >= hoje.abre && hora < hoje.fecha) return { aberto: true, texto: `Aberto agora, até ${hoje.fecha}h` }
  if (hora < hoje.abre) return { aberto: false, texto: `Fechado agora, abre hoje às ${hoje.abre}h` }
  const amanha = ESPECIAIS[emOlimpia(new Date(date.getTime() + 864e5)).dia] ?? HORARIO
  return { aberto: false, texto: `Fechado agora, abre amanhã às ${amanha.abre}h` }
}

/** Próximo dia com horário especial, se houver algum nos próximos 30 dias. */
export function avisoDeHorario(date = new Date()) {
  const { dia } = emOlimpia(date)
  const limite = emOlimpia(new Date(date.getTime() + 30 * 864e5)).dia
  const proximo = Object.keys(ESPECIAIS)
    .sort()
    .find((d) => d >= dia && d <= limite)
  if (!proximo) return null
  const { nome, abre, fecha } = ESPECIAIS[proximo]
  const [, mes, d] = proximo.split('-')
  return `${nome}, ${d}/${mes}: o parque abre das ${abre}h às ${fecha}h.`
}

export const tabelaVencida = (date = new Date()) => emOlimpia(date).dia > PRECOS.valeAte

/** Horário do parque no dia, já com os dias especiais. `semana`: 0 é domingo. */
export function diaNoParque(date = new Date()) {
  const { dia, hora } = emOlimpia(date)
  const especial = ESPECIAIS[dia]
  return { dia, hora, semana: new Date(`${dia}T12:00:00Z`).getUTCDay(), abre: (especial ?? HORARIO).abre, fecha: (especial ?? HORARIO).fecha, nome: especial?.nome }
}

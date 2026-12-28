import { diaNoParque, horarioDe, LOJA } from './parque'

/** Conferido na loja oficial em 28/12/2026. Atualize aqui quando o parque abrir um mês novo. */
export const VENDA_ATE = '2027-01-31'

type Tabela = { inteira: number; meia: number; crianca: number }
/** O preço muda por mês; dentro do mês é igual todos os dias. `bilheteria` fica vazia até o parque publicar. */
const PRECOS: Record<string, { online: Tabela; bilheteria?: Tabela }> = {
  '2026-12': { online: { inteira: 189, meia: 94.5, crianca: 30 }, bilheteria: { inteira: 199, meia: 99.5, crianca: 30 } },
  '2027-01': { online: { inteira: 209, meia: 104.5, crianca: 30 } },
}
export const ARMARIO = 30
const ULTIMO_MES = Object.keys(PRECOS).sort().at(-1)!

export const mesDe = (dia: string) => dia.slice(0, 7)
export const precosDe = (dia: string | null) => PRECOS[dia ? mesDe(dia) : ULTIMO_MES] ?? PRECOS[ULTIMO_MES]

const data = (dia: string) => new Date(`${dia}T12:00:00Z`)
const formatar = (dia: string, opcoes: Intl.DateTimeFormatOptions) => data(dia).toLocaleDateString('pt-BR', { ...opcoes, timeZone: 'UTC' })
export const somarDias = (dia: string, n: number) => new Date(data(dia).getTime() + n * 864e5).toISOString().slice(0, 10)
export const somarMeses = (mes: string, n: number) => {
  const [a, m] = mes.split('-').map(Number)
  return new Date(Date.UTC(a, m - 1 + n, 1)).toISOString().slice(0, 7)
}
export const nomeDoMes = (mes: string) => formatar(`${mes}-01`, { month: 'long' })
export const semanaDe = (dia: string) => data(dia).getUTCDay()
/** "sexta-feira, 1º de janeiro" */
export const porExtenso = (dia: string) =>
  `${formatar(dia, { weekday: 'long' })}, ${Number(dia.slice(8))}${dia.endsWith('-01') ? 'º' : ''} de ${nomeDoMes(mesDe(dia))}`

/** Primeiro dia que ainda dá para visitar: hoje, ou amanhã se o parque já fechou. */
export function primeiroDia(agora = new Date()) {
  const { dia, hora, fecha } = diaNoParque(agora)
  return hora < fecha ? dia : somarDias(dia, 1)
}

/** Arquivo que os calendários do iPhone, do Android e do computador entendem. Olímpia fica em UTC-3 o ano todo. */
export function eventoDaVisita(dia: string) {
  const { abre, fecha } = horarioDe(dia)
  const hora = (h: number) => `${dia.replace(/-/g, '')}T${String(h + 3).padStart(2, '0')}0000Z`
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Estudo Termas//PT-BR',
    'BEGIN:VEVENT',
    `UID:termas-${dia}@estudo`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`,
    `DTSTART:${hora(abre)}`,
    `DTEND:${hora(fecha)}`,
    'SUMMARY:Dia no Termas dos Laranjais',
    'LOCATION:Av. do Folclore\\, 1543\\, Olímpia - SP',
    `DESCRIPTION:Este lembrete não é um ingresso. Compre em ${LOJA}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n')
}

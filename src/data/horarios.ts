import type { Atracao } from './atracoes'
import { diaNoParque } from './parque'

export type Faixa = [inicio: number, fim: number]

/** Lê as faixas do texto publicado pelo parque: "9h às 11h e 13h às 16h45". */
export function faixasDe(a: Atracao, date = new Date()): Faixa[] {
  const todas = [...(a.horario ?? '').matchAll(/(\d+)h(\d*) às (\d+)h(\d*)/g)].map(
    ([, h1, m1, h2, m2]): Faixa => [Number(h1) + Number(m1) / 60, Number(h2) + Number(m2) / 60],
  )
  const { abre, fecha, semana } = diaNoParque(date)
  let faixas = todas
  // a academia publica um horário para dias úteis e outro para fim de semana
  if (a.nome === 'Academia') faixas = semana === 0 || semana === 6 ? todas.slice(2) : todas.slice(0, 2)
  // zoológico e fazendinha dividem a ficha; vale o do zoológico
  if (a.nome.startsWith('Zoológico')) faixas = todas.slice(0, 1)
  // em dia especial, nada abre antes do parque
  return faixas.map(([i, f]): Faixa => [Math.max(i, abre), Math.min(f, fecha)]).filter(([i, f]) => f > i)
}

export const parada = (a: Atracao) => Boolean(a.aviso?.startsWith('Em manutenção'))
export const funcionaAs = (a: Atracao, hora: number, date = new Date()) =>
  !parada(a) && faixasDe(a, date).some(([i, f]) => hora >= i && hora < f)

export const emHoras = (hora: number) => {
  const minutos = Math.round(hora * 60)
  const m = minutos % 60
  return `${Math.floor(minutos / 60)}h${m ? String(m).padStart(2, '0') : ''}`
}

/** Frase curta sobre a atração neste momento. */
export function momento(a: Atracao, date = new Date()) {
  if (parada(a)) return 'Em manutenção'
  const { hora, abre, fecha } = diaNoParque(date)
  if (hora < abre || hora >= fecha) return a.horario ? `Horário: ${a.horario}` : 'O parque está fechado agora'
  const faixas = faixasDe(a, date)
  if (!faixas.length) return 'Sem horário próprio publicado'
  const atual = faixas.find(([i, f]) => hora >= i && hora < f)
  if (atual) return `Funcionando agora, até ${emHoras(atual[1])}`
  const proxima = faixas.find(([i]) => i > hora)
  return proxima ? `Parada agora, volta às ${emHoras(proxima[0])}` : 'Já encerrou por hoje'
}

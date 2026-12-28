import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { mesDe, nomeDoMes, porExtenso, semanaDe, somarDias, somarMeses, VENDA_ATE } from '../data/calendario'
import { horarioDe } from '../data/parque'

const SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado']
const SETAS: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }

type Props = { primeiro: string; dia: string | null; onEscolher: (dia: string) => void }

/** Mês a mês, com os dias que a loja oficial está vendendo. O dia escolhido ganha uma boia. */
export default function Calendario({ primeiro, dia, onEscolher }: Props) {
  const [mes, setMes] = useState(mesDe(dia ?? primeiro))
  const grade = useRef<HTMLTableElement>(null)
  const focar = useRef(false)
  // um mês depois do último à venda, para explicar por que não há datas
  const fim = [mesDe(primeiro), somarMeses(mesDe(VENDA_ATE), 1)].sort()[1]
  const aberto = (d: string) => d >= primeiro && d <= VENDA_ATE

  const dias: (string | null)[] = Array(semanaDe(`${mes}-01`)).fill(null)
  for (let d = `${mes}-01`; mesDe(d) === mes; d = somarDias(d, 1)) dias.push(d)
  const semanas = Array.from({ length: Math.ceil(dias.length / 7) }, (_, i) => Array.from({ length: 7 }, (_, j) => dias[i * 7 + j] ?? null))
  const temVenda = dias.some((d) => d && aberto(d))
  const especiais = dias.filter((d): d is string => Boolean(d && aberto(d) && horarioDe(d).nome))
  // só um dia do mês entra na ordem do Tab; as setas andam entre os outros
  const noTab = dia && mesDe(dia) === mes ? dia : dias.find((d) => d && aberto(d))

  useEffect(() => {
    if (!focar.current) return
    focar.current = false
    grade.current?.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus()
  }, [dia, mes])

  const teclar = (event: KeyboardEvent) => {
    const passo = SETAS[event.key]
    const atual = (event.target as HTMLElement).dataset.dia
    if (!passo || !atual) return
    event.preventDefault()
    const novo = somarDias(atual, passo)
    if (!aberto(novo)) return
    focar.current = true
    setMes(mesDe(novo))
    onEscolher(novo)
  }

  return (
    <div className="calendar">
      <div className="calendar__head">
        <button type="button" aria-label="Mês anterior" disabled={mes <= mesDe(primeiro)} onClick={() => setMes(somarMeses(mes, -1))}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <h3 aria-live="polite">
          {nomeDoMes(mes)} {mes.slice(0, 4)}
        </h3>
        <button type="button" aria-label="Próximo mês" disabled={mes >= fim} onClick={() => setMes(somarMeses(mes, 1))}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
      <table ref={grade} onKeyDown={teclar}>
        <thead>
          <tr>
            {SEMANA.map((s) => (
              <th key={s} scope="col">
                <abbr title={s}>{s.slice(0, 3)}</abbr>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {semanas.map((semana, i) => (
            <tr key={i}>
              {semana.map((d, j) => (
                <td key={j}>
                  {d && (
                    <button
                      type="button"
                      data-dia={d}
                      data-especial={Boolean(aberto(d) && horarioDe(d).nome)}
                      aria-label={porExtenso(d)}
                      aria-pressed={d === dia}
                      disabled={!aberto(d)}
                      tabIndex={d === noTab ? 0 : -1}
                      onClick={() => onEscolher(d)}
                    >
                      <span>{Number(d.slice(8))}</span>
                    </button>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="calendar__note">
        {!temVenda
          ? `A loja ainda não vendia ${nomeDoMes(mes)} quando conferimos, em 28/12/2026.`
          : especiais.length
            ? especiais.map((d) => `${horarioDe(d).nome}, dia ${Number(d.slice(8))}: das ${horarioDe(d).abre}h às ${horarioDe(d).fecha}h.`).join(' ')
            : 'O parque abre todos os dias, das 9h às 17h.'}
      </p>
    </div>
  )
}

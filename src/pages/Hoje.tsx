import { useEffect, useState, type CSSProperties } from 'react'
import Shell from '../components/Shell'
import Onda from '../components/Onda'
import FichaAtracao from '../components/FichaAtracao'
import { ATRACOES, CATEGORIAS, idDe } from '../data/atracoes'
import { emHoras, faixasDe, funcionaAs, parada } from '../data/horarios'
import { avisoDeHorario, diaNoParque, situacao } from '../data/parque'
import { useFicha } from '../lib/endereco'

const MANUTENCAO = [
  { nome: 'Maluquinho', id: 'maluquinho', desde: 'outubro de 2025', texto: 'O toboágua está fechado, sem data de volta.' },
  { nome: 'Toboágua Caracol 2', id: 'caracol', desde: 'março de 2026', texto: 'Uma das pistas do Caracol está fechada, sem data de volta.' },
]

export default function Hoje() {
  const [agora, setAgora] = useState(() => new Date())
  const [aberta, abrir] = useFicha('atracao')
  const { hora, abre, fecha } = diaNoParque(agora)
  const noHorario = hora >= abre && hora < fecha
  // null acompanha o relógio; com o parque fechado, começa numa hora útil
  const [escolhida, setEscolhida] = useState<number | null>(() => (noHorario ? null : abre + 1))
  const [soAbertas, setSoAbertas] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setAgora(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])

  const h = escolhida ?? Math.min(Math.max(hora, abre), fecha - 0.01)
  const comHorario = ATRACOES.filter((a) => a.horario)
  const semHorario = ATRACOES.filter((a) => !a.horario)
  const abertas = comHorario.filter((a) => funcionaAs(a, h, agora))
  const lista = soAbertas ? abertas : comHorario
  const aviso = avisoDeHorario(agora)
  const posicao = (x: number) => `${((x - abre) / (fecha - abre)) * 100}%`
  const horas = Array.from({ length: Math.floor((fecha - abre) / 2) + 1 }, (_, i) => abre + i * 2)

  return (
    <Shell
      topo={{
        titulo: 'Hoje no parque',
        cor: 'var(--sun)',
        cena: 'baldao',
        children: (
          <>
            <p className="top__lead">{situacao(agora).texto}.</p>
            <p>Os brinquedos param em horários diferentes. Escolha a hora e veja quais estão funcionando.</p>
            {aviso && <p className="top__note">{aviso}</p>}
          </>
        ),
      }}
    >
      <section className="day">
        <Onda color="#ffffff" />
        <div className="day__pick">
          <div>
            <h2>
              Às <span>{emHoras(h)}</span>
            </h2>
            <p role="status">
              {abertas.length} de {comHorario.length} atrações com horário próprio estão funcionando.
            </p>
          </div>
          <label>
            <span className="sr-only">Hora da visita</span>
            <input
              className="slider"
              type="range"
              min={abre}
              max={fecha - 0.25}
              step={0.25}
              value={h}
              aria-valuetext={emHoras(h)}
              style={{ '--cheio': `${((h - abre) / (fecha - 0.25 - abre)) * 100}%` } as CSSProperties}
              onChange={(e) => setEscolhida(Number(e.target.value))}
            />
          </label>
          <div className="day__actions">
            {noHorario && (
              <button type="button" className="button" disabled={escolhida === null} onClick={() => setEscolhida(null)}>
                Voltar para agora
              </button>
            )}
            <label className="check">
              <input type="checkbox" checked={soAbertas} onChange={(e) => setSoAbertas(e.target.checked)} /> Só as que funcionam nessa hora
            </label>
          </div>
        </div>
        <div className="day__scale" aria-hidden="true">
          <div>
            {horas.map((x) => (
              <span key={x} style={{ left: posicao(x) }}>
                {x}h
              </span>
            ))}
          </div>
        </div>
        <ul className="day__list">
          {lista.map((a) => {
            const funciona = funcionaAs(a, h, agora)
            return (
              <li key={a.nome} data-on={funciona}>
                <button type="button" aria-haspopup="dialog" onClick={() => abrir(idDe(a))}>
                  <span className="day__name">
                    <strong>{a.nome}</strong>
                    <small>{parada(a) ? 'Em manutenção' : funciona ? 'Funcionando' : 'Parada nessa hora'}</small>
                  </span>
                  <span className="day__track">
                    {!parada(a) &&
                      faixasDe(a, agora).map(([i, f]) => (
                        <span
                          key={i}
                          style={{ left: posicao(i), width: `${((f - i) / (fecha - abre)) * 100}%`, background: CATEGORIAS[a.cat].cor }}
                        >
                          <span className="sr-only">
                            das {emHoras(i)} às {emHoras(f)}
                          </span>
                        </span>
                      ))}
                    <i style={{ left: posicao(h) }} />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <h3>Sem horário próprio no site do parque</h3>
        <p className="day__rest">
          {semHorario.map((a) => (
            <button key={a.nome} type="button" className="tag" aria-haspopup="dialog" onClick={() => abrir(idDe(a))}>
              {a.nome}
            </button>
          ))}
        </p>
      </section>
      <section className="repairs">
        <Onda color="#f76707" />
        <h2>Em manutenção</h2>
        <ul>
          {MANUTENCAO.map((m) => (
            <li key={m.id}>
              <h3>{m.nome}</h3>
              <p>{m.texto}</p>
              <p>Desde {m.desde}.</p>
              <button type="button" className="button" aria-haspopup="dialog" onClick={() => abrir(m.id)}>
                Ver como é o brinquedo
              </button>
            </li>
          ))}
        </ul>
        <p>Clima, desinfecção e lotação também podem parar uma atração. No parque, vale o que o monitor informar.</p>
      </section>
      <FichaAtracao id={aberta} onFechar={() => abrir(null)} />
    </Shell>
  )
}

import { useState } from 'react'
import { ARMARIO, eventoDaVisita, mesDe, nomeDoMes, porExtenso, precosDe, primeiroDia, VENDA_ATE } from '../data/calendario'
import { horarioDe, LOJA } from '../data/parque'
import Calendario from './Calendario'

const TIPOS = [
  { id: 'inteira', nome: 'Inteira', quem: 'A partir de 13 anos' },
  { id: 'meia', nome: 'Meia-entrada', quem: '7 a 12 anos, mais de 60, estudantes e outros' },
  { id: 'crianca', nome: 'Criança', quem: '1 a 6 anos' },
] as const
const ITENS = [...TIPOS, { id: 'armario', nome: 'Armário digital', quem: 'Opcional, para o dia todo' }] as const

type Item = (typeof ITENS)[number]['id']
const reais = (valor: number) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

/** Baixa o lembrete; no iPhone, o Safari abre direto a tela de adicionar ao Calendário. */
function salvarNoCalendario(dia: string) {
  const url = URL.createObjectURL(new Blob([eventoDaVisita(dia)], { type: 'text/calendar;charset=utf-8' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: `termas-${dia}.ics` })
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

export default function Ingressos() {
  const [primeiro] = useState(primeiroDia)
  // depois do último dia à venda, a página segue útil, mas sem data para escolher
  const [dia, setDia] = useState<string | null>(primeiro <= VENDA_ATE ? primeiro : null)
  const [qtd, setQtd] = useState<Record<Item, number>>({ inteira: 2, meia: 0, crianca: 1, armario: 0 })
  const { online, bilheteria } = precosDe(dia)
  const preco = (id: Item) => (id === 'armario' ? ARMARIO : online[id])
  const ingressos = TIPOS.reduce((t, { id }) => t + qtd[id] * online[id], 0)
  const total = ingressos + qtd.armario * ARMARIO
  const naBilheteria = bilheteria && TIPOS.reduce((t, { id }) => t + qtd[id] * bilheteria[id], 0)
  const mudar = (id: Item, passo: number) => setQtd((q) => ({ ...q, [id]: Math.min(Math.max(q[id] + passo, 0), 20) }))
  const horario = dia && horarioDe(dia)

  let comparacao = 'Escolha quem vai para ver o total.'
  if (ingressos && naBilheteria === undefined) comparacao = `O preço de bilheteria de ${nomeDoMes(mesDe(dia ?? VENDA_ATE))} ainda não foi publicado.`
  else if (ingressos && naBilheteria! > ingressos)
    comparacao = `Na bilheteria os ingressos saem por ${reais(naBilheteria!)}. Comprando antes, você economiza ${reais(naBilheteria! - ingressos)}.`
  else if (ingressos) comparacao = 'Na bilheteria os ingressos custam o mesmo.'

  return (
    <section className="tickets" id="ingressos">
      <div className="tickets__form">
        <h2>Escolha o dia</h2>
        <p>O preço muda de um mês para o outro, mas é igual em todos os dias do mês. O ingresso vale por um dia.</p>
        <Calendario primeiro={primeiro} dia={dia} onEscolher={setDia} />
        <h3>Quem vai?</h3>
        <ul>
          {ITENS.map((t) => (
            <li key={t.id}>
              <div>
                <strong>{t.nome}</strong>
                <span>{t.quem}</span>
                <span>{reais(preco(t.id))} online</span>
              </div>
              <div className="stepper" role="group" aria-label={t.nome}>
                <button type="button" aria-label={`Tirar: ${t.nome}`} disabled={!qtd[t.id]} onClick={() => mudar(t.id, -1)}>
                  −
                </button>
                <output>{qtd[t.id]}</output>
                <button type="button" aria-label={`Somar: ${t.nome}`} onClick={() => mudar(t.id, 1)}>
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
        <a href="#duvida-meia-criancas">Ver quem paga meia e qual documento levar</a>
      </div>

      <div className="ticket">
        <div>
          <div aria-live="polite">
            {dia && horario ? (
              <>
                <p className="ticket__day">{porExtenso(dia)}</p>
                <p>
                  {horario.nome ? `${horario.nome}, horário especial: ` : 'Parque aberto '}das {horario.abre}h às {horario.fecha}h
                </p>
              </>
            ) : (
              <p className="ticket__day">Veja as datas na loja oficial</p>
            )}
            <p className="ticket__total">{reais(total)}</p>
            <p>{comparacao}</p>
          </div>
          {dia && (
            <button type="button" className="ticket__save" onClick={() => salvarNoCalendario(dia)}>
              Salvar o dia no meu calendário
            </button>
          )}
        </div>
        <div className="ticket__stub">
          <a className="button" href={LOJA}>
            Comprar na loja oficial
          </a>
          <p>
            {dia && `Na loja, escolha de novo o dia ${dia.slice(8)}/${dia.slice(5, 7)}. `}
            Ela anuncia 5% de desconto no Pix. Preços conferidos em 28/12/2026.
          </p>
          <p>
            <a href="#duvida-mudar-data">Posso mudar a data ou cancelar?</a>
          </p>
        </div>
      </div>
    </section>
  )
}

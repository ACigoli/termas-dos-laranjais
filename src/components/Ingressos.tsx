import { useState } from 'react'
import { LOJA, PRECOS, tabelaVencida } from '../data/parque'

const TIPOS = [
  { id: 'inteira', nome: 'Inteira', quem: 'A partir de 13 anos' },
  { id: 'meia', nome: 'Meia-entrada', quem: '7 a 12 anos, mais de 60, estudantes e outros' },
  { id: 'crianca', nome: 'Criança', quem: '1 a 6 anos' },
] as const

type Tipo = (typeof TIPOS)[number]['id']
const reais = (valor: number) => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export default function Ingressos() {
  const [qtd, setQtd] = useState<Record<Tipo, number>>({ inteira: 2, meia: 0, crianca: 1 })
  const somar = (canal: 'online' | 'bilheteria') => TIPOS.reduce((t, { id }) => t + qtd[id] * PRECOS[canal][id], 0)
  const online = somar('online')
  const bilheteria = somar('bilheteria')
  const mudar = (id: Tipo, passo: number) => setQtd((q) => ({ ...q, [id]: Math.min(Math.max(q[id] + passo, 0), 20) }))

  return (
    <section className="tickets" id="ingressos">
      <div className="tickets__form">
        <h2>Quanto custa o dia</h2>
        <p>O preço é o mesmo de segunda a domingo e vale por um dia. Quem vai?</p>
        <ul>
          {TIPOS.map((t) => (
            <li key={t.id}>
              <div>
                <strong>{t.nome}</strong>
                <span>{t.quem}</span>
                <span>{reais(PRECOS.online[t.id])} online</span>
              </div>
              <div className="stepper" role="group" aria-label={t.nome}>
                <button type="button" aria-label={`Tirar um ingresso: ${t.nome}`} disabled={!qtd[t.id]} onClick={() => mudar(t.id, -1)}>
                  −
                </button>
                <output>{qtd[t.id]}</output>
                <button type="button" aria-label={`Somar um ingresso: ${t.nome}`} onClick={() => mudar(t.id, 1)}>
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
        <a href="#duvida-meia-criancas">Ver quem paga meia e qual documento levar</a>
      </div>

      <div className="ticket">
        <div aria-live="polite">
          <p>Total na loja online</p>
          <p className="ticket__total">{reais(online)}</p>
          <p>
            {bilheteria > online
              ? `Na bilheteria sai por ${reais(bilheteria)}. Comprando antes, você economiza ${reais(bilheteria - online)}.`
              : online
                ? 'Na bilheteria o valor é o mesmo.'
                : 'Escolha quem vai para ver o total.'}
          </p>
        </div>
        <div className="ticket__stub">
          <a className="button" href={LOJA}>
            Comprar na loja oficial
          </a>
          <p>
            Tabela de {PRECOS.tabela}.{tabelaVencida() && ' Ela pode ter mudado: confira o valor na loja.'}
          </p>
        </div>
      </div>
    </section>
  )
}

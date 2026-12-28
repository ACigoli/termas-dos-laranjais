import { useEffect, useState } from 'react'
import Shell from '../components/Shell'
import Onda from '../components/Onda'
import IconeComida from '../components/IconeComida'
import { idLugar, LOJAS, LUGARES, VONTADES, type Vontade } from '../data/comida'
import { useFicha } from '../lib/endereco'
import { rolarAte, ScrollTrigger } from '../lib/motion'

const TODAS = Object.keys(VONTADES) as Vontade[]
const quantos = (v: Vontade) => LUGARES.filter((l) => l.tem.includes(v)).length

export default function Alimentacao() {
  const [vontades, setVontades] = useState<Vontade[]>([])
  const [alvo, , vez] = useFicha('lugar')
  const achados = LUGARES.filter((l) => vontades.every((v) => l.tem.includes(v)))
  const trocar = (v: Vontade) => setVontades((atual) => (atual.includes(v) ? atual.filter((x) => x !== v) : [...atual, v]))

  // chegou pela busca: mostra tudo e rola até o lugar
  useEffect(() => {
    if (!alvo) return
    setVontades([])
    const id = setTimeout(() => {
      const el = document.querySelector<HTMLElement>(`[data-lugar="${CSS.escape(alvo)}"]`)
      if (el) rolarAte(el, -160)
    }, 60)
    return () => clearTimeout(id)
  }, [alvo, vez])

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => clearTimeout(id)
  }, [achados.length])

  return (
    <Shell
      topo={{
        titulo: 'Deu fome?',
        cor: 'var(--orange)',
        ilustracao: (
          <div className="food-pile" aria-hidden="true">
            {(['pizza', 'sorvete', 'lanche', 'bebida', 'porcao'] as const).map((t) => (
              <IconeComida key={t} tipo={t} />
            ))}
          </div>
        ),
        children: (
          <>
            <p className="top__lead">São {LUGARES.length} lugares para comer e beber dentro do parque.</p>
            <p>Também dá para sair, comer fora e voltar no mesmo dia. Aceitam Pix, cartão e o cartão de consumo.</p>
          </>
        ),
      }}
    >
      <section className="craving">
        <Onda color="#fff3d6" />
        <h2>O que deu vontade?</h2>
        <ul className="craving__options">
          {TODAS.map((v) => (
            <li key={v}>
              <button type="button" aria-pressed={vontades.includes(v)} onClick={() => trocar(v)}>
                <IconeComida tipo={v} />
                <strong>{VONTADES[v]}</strong>
                <small>{quantos(v)} {quantos(v) === 1 ? 'lugar' : 'lugares'}</small>
              </button>
            </li>
          ))}
        </ul>
        <p className="finder__count" role="status">
          {vontades.length === 0
            ? 'Escolha uma ou mais vontades, ou veja todos os lugares.'
            : achados.length === 0
              ? 'Nenhum lugar tem tudo isso junto. Tire uma das opções.'
              : `${achados.length === 1 ? '1 lugar tem' : `${achados.length} lugares têm`} ${vontades.map((v) => VONTADES[v].toLowerCase()).join(' e ')}.`}
          {vontades.length > 0 && (
            <button type="button" className="link" onClick={() => setVontades([])}>
              Limpar
            </button>
          )}
        </p>
        <ul className="places">
          {achados.map((l) => (
            <li key={l.nome} data-lugar={idLugar(l.nome)} data-alvo={alvo === idLugar(l.nome)}>
              <h3>{l.nome}</h3>
              <p>{l.texto}</p>
              {l.onde && <p className="places__where">{l.onde}</p>}
            </li>
          ))}
        </ul>
        <div className="craving__shops">
          <h3>Esqueceu alguma coisa?</h3>
          {LOJAS.map((l) => (
            <p key={l.nome}>
              <strong>{l.nome}.</strong> {l.texto}
            </p>
          ))}
        </div>
      </section>
    </Shell>
  )
}

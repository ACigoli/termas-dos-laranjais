import { useEffect, useState } from 'react'
import Shell from '../components/Shell'
import Chips from '../components/Chips'
import Onda from '../components/Onda'
import { semAcento } from '../data/atracoes'
import { AGENCIAS, discar, HOSPEDAGENS, telAntigo, TIPOS, type Tipo } from '../data/hospedagem'
import { SITE } from '../data/parque'
import { useFicha } from '../lib/endereco'
import { rolarAte, ScrollTrigger } from '../lib/motion'

const PRIMEIRAS = 12
const PERTO: Record<string, string> = { próximo: 'Fica perto do parque', 'em frente': 'Fica em frente ao parque', 'ao lado': 'Fica ao lado do parque' }
const CHAVE = 'termas-hospedagens'
const lerSalvas = (): string[] => {
  try {
    const lista = JSON.parse(localStorage.getItem(CHAVE) ?? '[]')
    return Array.isArray(lista) ? lista : []
  } catch {
    return []
  }
}

export default function Hospedagem() {
  const [tipo, setTipo] = useState<Tipo | 'todos'>('todos')
  const [texto, setTexto] = useState('')
  const [perto, setPerto] = useState(false)
  const [soSalvas, setSoSalvas] = useState(false)
  const [tudo, setTudo] = useState(false)
  const [salvas, setSalvas] = useState(lerSalvas)
  const [alvo, , vez] = useFicha('lugar')

  useEffect(() => {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(salvas))
    } catch {
      // sem armazenamento, a lista vale só para esta visita
    }
  }, [salvas])

  useEffect(() => {
    if (!alvo) return
    setTipo('todos')
    setTexto('')
    setPerto(false)
    setSoSalvas(false)
    setTudo(true)
    const id = setTimeout(() => {
      const el = document.querySelector<HTMLElement>(`[data-lugar="${CSS.escape(alvo)}"]`)
      if (el) rolarAte(el, -160)
    }, 80)
    return () => clearTimeout(id)
  }, [alvo, vez])

  const termo = semAcento(texto.trim())
  const achadas = HOSPEDAGENS.filter(
    (h) =>
      (tipo === 'todos' || h.tipo === tipo) &&
      (!perto || h.perto) &&
      (!soSalvas || salvas.includes(h.id)) &&
      semAcento(`${h.nome} ${h.endereco}`).includes(termo),
  )
  const filtrando = tipo !== 'todos' || perto || soSalvas || termo !== ''
  const visiveis = tudo || filtrando ? achadas : achadas.slice(0, PRIMEIRAS)

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => clearTimeout(id)
  }, [visiveis.length])

  const salvar = (id: string) => setSalvas((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  const limpar = () => {
    setTipo('todos')
    setTexto('')
    setPerto(false)
    setSoSalvas(false)
  }

  return (
    <Shell
      topo={{
        titulo: 'Onde ficar',
        cor: 'var(--pool)',
        cena: 'sonolencia',
        children: (
          <>
            <p className="top__lead">{HOSPEDAGENS.length} hotéis, pousadas e casas em Olímpia.</p>
            <p>Salve os preferidos, ligue direto e combine com o lugar. O parque não faz reservas.</p>
          </>
        ),
      }}
    >
      <section className="stay">
        <Onda color="#ffffff" />
        <h2>Escolha onde descansar</h2>
        <div className="stay__filters">
          <Chips
            rotulo="Tipo de hospedagem"
            opcoes={[['todos', 'Todos'], ...(Object.entries(TIPOS) as [Tipo, string][])]}
            valor={tipo}
            onMudar={setTipo}
          />
          <label className="field">
            <span>Nome, rua ou bairro</span>
            <input type="search" value={texto} placeholder="Ex.: Centro, Vila Hípica" onChange={(e) => setTexto(e.target.value)} />
          </label>
          <div className="stay__checks">
            <label className="check">
              <input type="checkbox" checked={perto} onChange={(e) => setPerto(e.target.checked)} /> Informa a distância do parque
            </label>
            <label className="check">
              <input type="checkbox" checked={soSalvas} onChange={(e) => setSoSalvas(e.target.checked)} /> Só as salvas ({salvas.length})
            </label>
          </div>
        </div>
        <p className="finder__count" role="status">
          {achadas.length === 1 ? '1 lugar' : `${achadas.length} lugares`}
          {filtrando && (
            <button type="button" className="link" onClick={limpar}>
              Limpar filtros
            </button>
          )}
        </p>
        {achadas.length === 0 && (
          <p>{soSalvas && !salvas.length ? 'Você ainda não salvou nenhum lugar. Use o botão Salvar na lista.' : 'Nada encontrado. Tente outro nome ou bairro.'}</p>
        )}
        <ul className="stay__list">
          {visiveis.map((h) => {
            const salva = salvas.includes(h.id)
            return (
              <li key={h.id} data-lugar={h.id} data-alvo={alvo === h.id}>
                <h3>{h.nome}</h3>
                <p>{h.endereco || 'Endereço não informado. Confirme por telefone.'}</p>
                {h.perto && <p className="stay__near">{PERTO[h.perto] ? PERTO[h.perto] : `A ${h.perto} do parque`}, segundo o próprio lugar</p>}
                {telAntigo(h.tel) && <p className="stay__old">Número antigo: se não completar, tente com um 9 na frente.</p>}
                <div className="stay__actions">
                  <a href={discar(h.tel)} aria-label={`Ligar para ${h.nome}: ${h.tel}`}>
                    {h.tel}
                  </a>
                  <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${h.nome}, Olímpia SP`)}`} aria-label={`Ver ${h.nome} no Google Maps`}>
                    Ver no mapa
                  </a>
                  <button type="button" aria-pressed={salva} aria-label={`Salvar ${h.nome}`} onClick={() => salvar(h.id)}>
                    {salva ? 'Salva' : 'Salvar'}
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
        {visiveis.length < achadas.length && (
          <button type="button" className="button" onClick={() => setTudo(true)}>
            Mostrar os {achadas.length} lugares
          </button>
        )}
        <p className="stay__source">
          Lista publicada pelo parque para ajudar visitantes. São empresas de terceiros: confirme preço, endereço e condições antes de pagar.
        </p>
      </section>
      <section className="agencies" id="agencias">
        <Onda color="#ffc233" />
        <div>
          <h2>Prefere viagem pronta?</h2>
          <p>
            Estas {AGENCIAS.length} agências estão no guia do parque, que não informa os contatos delas. Procure pelo nome e confira se a empresa é confiável antes de
            pagar.
          </p>
          <a className="button" href={`${SITE}/agencias-de-turismo`}>
            Ver o guia oficial
          </a>
        </div>
        <ul>
          {AGENCIAS.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </section>
    </Shell>
  )
}

import { useEffect, useState } from 'react'
import { ATRACOES, CATEGORIAS, emMetros, idDe, semAcento, type Atracao, type Categoria } from '../data/atracoes'
import { ScrollTrigger } from '../lib/motion'
import FichaAtracao from './FichaAtracao'
import Onda from './Onda'

const PRIMEIRAS = 12
const TODAS_ALTURAS = 180

type Props = { escolhida: string | null; onEscolher: (id: string | null) => void }

export default function ListaAtracoes({ escolhida, onEscolher }: Props) {
  const [cat, setCat] = useState<Categoria | 'todas'>('todas')
  const [altura, setAltura] = useState(TODAS_ALTURAS)
  const [texto, setTexto] = useState('')
  const [tudo, setTudo] = useState(false)

  const termo = semAcento(texto.trim())
  const achadas = ATRACOES.filter(
    (a) =>
      (cat === 'todas' || a.cat === cat) &&
      (altura === TODAS_ALTURAS || !a.altura || a.altura <= altura) &&
      semAcento(`${a.nome} ${a.texto} ${a.palavras ?? ''}`).includes(termo),
  )
  const filtrando = cat !== 'todas' || altura !== TODAS_ALTURAS || termo !== ''
  const visiveis = tudo || filtrando ? achadas : achadas.slice(0, PRIMEIRAS)

  // a altura da página mudou: as animações de scroll precisam medir de novo
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 200)
    return () => clearTimeout(id)
  }, [visiveis.length])

  const limpar = () => {
    setCat('todas')
    setAltura(TODAS_ALTURAS)
    setTexto('')
  }

  return (
    <section className="finder" id="atracoes">
      <Onda color="#ffffff" />
      <h2>Encontre a sua atração</h2>
      <div className="finder__filters">
        <div className="chips" role="group" aria-label="Categoria">
          {(['todas', ...Object.keys(CATEGORIAS)] as const).map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c as Categoria | 'todas')}>
              {c === 'todas' ? 'Todas' : CATEGORIAS[c as Categoria].nome}
            </button>
          ))}
        </div>
        <label className="finder__height">
          <span>
            Altura de quem vai: <strong>{altura === TODAS_ALTURAS ? 'qualquer' : emMetros(altura)}</strong>
          </span>
          <input
            type="range"
            min={80}
            max={TODAS_ALTURAS}
            step={5}
            value={altura}
            aria-valuetext={altura === TODAS_ALTURAS ? 'qualquer altura' : emMetros(altura)}
            style={{ '--cheio': `${((altura - 80) / (TODAS_ALTURAS - 80)) * 100}%` } as React.CSSProperties}
            onChange={(e) => setAltura(Number(e.target.value))}
          />
        </label>
        <label className="finder__text">
          <span>Nome</span>
          <input type="search" value={texto} placeholder="Ex.: ondas, tirolesa" onChange={(e) => setTexto(e.target.value)} />
        </label>
      </div>
      <p className="finder__count" role="status">
        {achadas.length === 1 ? '1 atração' : `${achadas.length} atrações`}
        {altura !== TODAS_ALTURAS && ` para quem tem ${emMetros(altura)}. Algumas têm idade mínima; confira ao abrir.`}
        {filtrando && (
          <button type="button" className="link" onClick={limpar}>
            Limpar filtros
          </button>
        )}
      </p>
      {achadas.length === 0 && <p>Nenhuma atração combina com esses filtros. Tente outra altura ou outro nome.</p>}
      <ul className="finder__list">
        {visiveis.map((a) => (
          <li key={a.nome}>
            <button type="button" aria-haspopup="dialog" onClick={() => onEscolher(idDe(a))}>
              <span className="ring" style={{ borderColor: CATEGORIAS[a.cat].cor }} />
              <span>
                <strong>{a.nome}</strong>
                <small>{resumo(a)}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {visiveis.length < achadas.length && (
        <button type="button" className="button" onClick={() => setTudo(true)}>
          Mostrar as {achadas.length} atrações
        </button>
      )}

      <FichaAtracao id={escolhida} onFechar={() => onEscolher(null)} />
    </section>
  )
}

function resumo(a: Atracao) {
  if (a.aviso?.startsWith('Em manutenção')) return 'Em manutenção'
  const partes = [a.altura && `A partir de ${emMetros(a.altura)}`, !a.altura && a.idade, a.agua && `água de ${a.agua}`]
  return partes.filter(Boolean).join(', ') || a.numeros || a.texto
}

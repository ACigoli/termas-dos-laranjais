import { useMemo, useState } from 'react'
import Shell from '../components/Shell'
import Bicho from '../components/Bicho'
import Chips from '../components/Chips'
import Folha, { Dados } from '../components/Folha'
import Onda from '../components/Onda'
import { semAcento } from '../data/atracoes'
import { BICHOS, GRUPOS_BICHO, type Bicho as TipoBicho, type Grupo } from '../data/bichos'
import { SITE } from '../data/parque'
import { useFicha } from '../lib/endereco'

const embaralhar = <T,>(lista: T[]) => {
  const copia = [...lista]
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copia[i], copia[j]] = [copia[j], copia[i]]
  }
  return copia
}
const COM_PISTA = BICHOS.filter((b) => b.pista)
/** As opções erradas são de outro tipo de bicho, para a pista ter uma resposta só. */
const sortear = (menos?: string) => {
  const certo = embaralhar(COM_PISTA.filter((b) => b.id !== menos))[0]
  const erradas = embaralhar(BICHOS.filter((b) => b.desenho.tipo !== certo.desenho.tipo)).slice(0, 3)
  return { certo, opcoes: embaralhar([certo, ...erradas]) }
}

function Jogo({ onVer }: { onVer: (id: string) => void }) {
  const [rodada, setRodada] = useState(() => sortear())
  const [palpite, setPalpite] = useState<TipoBicho | null>(null)
  const [placar, setPlacar] = useState({ certos: 0, total: 0 })
  const acertou = palpite?.id === rodada.certo.id

  const palpitar = (b: TipoBicho) => {
    if (palpite) return
    setPalpite(b)
    setPlacar((p) => ({ certos: p.certos + Number(b.id === rodada.certo.id), total: p.total + 1 }))
  }

  return (
    <section className="guess">
      <Onda color="#ffc233" />
      <h2>Que bicho sou eu?</h2>
      <p className="guess__clue">“{rodada.certo.pista}”</p>
      <ul>
        {rodada.opcoes.map((b) => (
          <li key={b.id}>
            <button
              type="button"
              aria-disabled={Boolean(palpite)}
              data-result={palpite ? (b.id === rodada.certo.id ? 'certo' : b.id === palpite.id ? 'errado' : 'fora') : undefined}
              onClick={() => palpitar(b)}
            >
              <Bicho desenho={b.desenho} />
              {b.nome}
            </button>
          </li>
        ))}
      </ul>
      <div className="guess__foot">
        <p role="status">
          {palpite && (acertou ? 'Acertou! ' : `Quase! Era ${rodada.certo.nome}. `)}
          {placar.total > 0 && `${placar.certos} de ${placar.total} ${placar.total === 1 ? 'rodada' : 'rodadas'}.`}
        </p>
        {palpite && (
          <>
            <button
              type="button"
              className="button"
              onClick={() => {
                setPalpite(null)
                setRodada(sortear(rodada.certo.id))
              }}
            >
              Próximo bicho
            </button>
            <button type="button" className="link" onClick={() => onVer(rodada.certo.id)}>
              Conhecer: {rodada.certo.nome}
            </button>
          </>
        )}
      </div>
    </section>
  )
}

export default function Zoologico() {
  const [grupo, setGrupo] = useState<Grupo | 'todos'>('todos')
  const [texto, setTexto] = useState('')
  const [aberto, abrir] = useFicha('bicho')
  const bicho = BICHOS.find((b) => b.id === aberto)
  const termo = semAcento(texto.trim())
  const visiveis = useMemo(
    () => BICHOS.filter((b) => (grupo === 'todos' || b.grupo === grupo) && semAcento(`${b.nome} ${b.origem} ${b.come}`).includes(termo)),
    [grupo, termo],
  )

  return (
    <Shell
      topo={{
        titulo: 'Zoológico',
        cor: 'var(--leaf)',
        claro: true,
        cena: 'zoologico-e-fazendinha',
        children: (
          <>
            <p className="top__lead">{BICHOS.length} espécies para conhecer entre um mergulho e outro.</p>
            <p>Zoológico das 9h às 16h e Fazendinha das 9h às 16h30, todos os dias.</p>
            <p>Araras e aves aquáticas: das 9h30 às 10h30 e das 13h30 às 14h30.</p>
          </>
        ),
      }}
    >
      <section className="zoo">
        <Onda color="#effbff" />
        <h2>Quem mora aqui</h2>
        <div className="zoo__filters">
          <Chips
            rotulo="Grupo de bichos"
            opcoes={[['todos', 'Todos'], ...(Object.entries(GRUPOS_BICHO) as [Grupo, { nome: string }][]).map(([id, g]) => [id, g.nome] as const)]}
            valor={grupo}
            onMudar={setGrupo}
          />
          <label className="field">
            <span>Nome, país ou comida</span>
            <input type="search" value={texto} placeholder="Ex.: Austrália, frutas" onChange={(e) => setTexto(e.target.value)} />
          </label>
        </div>
        <p className="finder__count" role="status">
          {visiveis.length === 1 ? '1 espécie' : `${visiveis.length} espécies`}
        </p>
        {visiveis.length === 0 && <p>Nenhum bicho encontrado. Tente outro nome ou lugar.</p>}
        <ul className="zoo__list">
          {visiveis.map((b) => (
            <li key={b.id}>
              <button type="button" aria-haspopup="dialog" style={{ background: GRUPOS_BICHO[b.grupo].cor }} onClick={() => abrir(b.id)}>
                <Bicho desenho={b.desenho} />
                <strong>{b.nome}</strong>
              </button>
            </li>
          ))}
        </ul>
        <p>
          Fichas resumidas do <a href={`${SITE}/zoologico`}>zoológico no site do parque</a>. Os desenhos são nossos e simplificados.
        </p>
      </section>
      <Jogo onVer={abrir} />
      <Folha
        aberta={bicho ? bicho.id : null}
        titulo={bicho?.nome ?? ''}
        assunto={bicho ? GRUPOS_BICHO[bicho.grupo].nome : ''}
        cor={bicho ? GRUPOS_BICHO[bicho.grupo].cor : ''}
        onFechar={() => abrir(null)}
        ilustracao={
          bicho && (
            <div className="zoo__portrait">
              <Bicho desenho={bicho.desenho} />
            </div>
          )
        }
        acoes={<a href="/mapa.html#lugar-zoologico-e-fazendinha">Ver o zoológico no mapa</a>}
      >
        {bicho && (
          <>
            <p className="zoo__fact">{bicho.curiosidade}</p>
            <div className="life">
              <p>
                Vive cerca de <strong>{bicho.vida[0] === bicho.vida[1] ? bicho.vida[0] : `${bicho.vida[0]} a ${bicho.vida[1]}`} anos</strong> em cativeiro
              </p>
              <span aria-hidden="true">
                <i style={{ width: `${bicho.vida[1]}%` }} />
              </span>
              <small aria-hidden="true">
                <span>0</span>
                <span>100 anos</span>
              </small>
            </div>
            <Dados
              linhas={[
                ['Nome científico', bicho.cientifico && <em>{bicho.cientifico}</em>],
                ['De onde vem', bicho.origem],
                ['O que come', bicho.come],
                ['Filhotes', bicho.familia],
              ]}
            />
          </>
        )}
      </Folha>
    </Shell>
  )
}

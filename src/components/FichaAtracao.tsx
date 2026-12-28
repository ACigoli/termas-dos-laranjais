import { ATRACOES, CATEGORIAS, emMetros, idDe, linkDe } from '../data/atracoes'
import { POSICOES } from '../data/mapa'
import Amostra from './Amostra'
import Folha, { Dados } from './Folha'

/** Ficha de uma atração, com a animação. A mesma na lista, no mapa e em Hoje no parque. */
export default function FichaAtracao({ id, onFechar, noMapa }: { id: string | null; onFechar: () => void; noMapa?: boolean }) {
  const a = ATRACOES.find((x) => idDe(x) === id)
  return (
    <Folha
      aberta={a && id ? id : null}
      titulo={a?.nome ?? ''}
      assunto={a ? CATEGORIAS[a.cat].nome : ''}
      cor={a ? CATEGORIAS[a.cat].cor : ''}
      onFechar={onFechar}
      ilustracao={a && <Amostra id={idDe(a)} nome={a.nome} />}
      acoes={
        a && (
          <>
            {!noMapa && POSICOES[idDe(a)] && <a href={`/mapa.html#lugar-${idDe(a)}`}>Ver no mapa</a>}
            <a href={linkDe(a)}>Site do parque</a>
          </>
        )
      }
    >
      {a && (
        <>
          {a.aviso && <p className="notice">{a.aviso}</p>}
          <p>{a.texto}</p>
          <Dados
            linhas={[
              ['Altura mínima', a.altura ? emMetros(a.altura) : 'Não informada'],
              ['Idade', a.idade],
              ['Horário', a.horario],
              ['Água', a.agua],
              ['Tamanho e velocidade', a.numeros],
            ]}
          />
          {a.regras && <p>{a.regras}</p>}
          {a.nome.startsWith('Zoológico') && (
            <p>
              <a href="/zoologico.html">Conheça os 40 bichos</a>
            </p>
          )}
          <p className="sheet__note">A animação é um desenho para lembrar o brinquedo, sem escala nem percurso exato.</p>
        </>
      )}
    </Folha>
  )
}

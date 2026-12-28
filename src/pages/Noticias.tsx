import Shell from '../components/Shell'
import Folha from '../components/Folha'
import Onda from '../components/Onda'
import { emData, NOTICIAS } from '../data/noticias'
import { SITE } from '../data/parque'
import { useFicha } from '../lib/endereco'

export default function Noticias() {
  const [aberta, abrir] = useFicha('noticia')
  const noticia = NOTICIAS.find((n) => n.id === aberta)
  const [destaque, ...outras] = NOTICIAS

  return (
    <Shell
      topo={{
        titulo: 'Notícias',
        cor: 'var(--leaf)',
        claro: true,
        cena: 'gigante-nacoes',
        children: (
          <>
            <p className="top__lead">{destaque.titulo}</p>
            <p>{destaque.texto[0]}</p>
            <button type="button" className="button button--light" aria-haspopup="dialog" onClick={() => abrir(destaque.id)}>
              Ler o resumo
            </button>
          </>
        ),
      }}
    >
      <section className="press">
        <Onda color="#ffffff" />
        <h2>O que mais aconteceu</h2>
        <ul>
          {outras.map((n) => (
            <li key={n.id}>
              <button type="button" aria-haspopup="dialog" onClick={() => abrir(n.id)}>
                <time dateTime={n.data}>{emData(n.data)}</time>
                <strong>{n.titulo}</strong>
              </button>
            </li>
          ))}
        </ul>
        <a href={`${SITE}/informacoes/noticias`}>Ver o arquivo completo no site do parque</a>
      </section>
      <section className="extras">
        <Onda color="#ffc233" />
        <div>
          <h2>Rádio Termas</h2>
          <p>A trilha do parque toca na internet, para matar a saudade em casa.</p>
          <a className="button" href="https://termasdoslaranjais.minharadio.fm/">
            Ouvir a rádio
          </a>
        </div>
        <div>
          <h2>Promoções</h2>
          <p>Nenhuma promoção aberta em 28/12/2026. A última foi a Termas Black, em 27 de novembro, pelo Instagram do parque.</p>
          <a className="button" href={`${SITE}/informacoes/promocoes`}>
            Conferir no site do parque
          </a>
        </div>
      </section>
      <Folha
        aberta={noticia ? noticia.id : null}
        titulo={noticia?.titulo ?? ''}
        assunto={noticia ? emData(noticia.data) : ''}
        cor="var(--pool)"
        onFechar={() => abrir(null)}
        acoes={noticia && <a href={noticia.href}>Ler completa no site do parque</a>}
      >
        {noticia && (
          <>
            {noticia.texto.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {noticia.lista && (
              <ul className="sheet__list">
                {noticia.lista.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            )}
            {noticia.link && (
              <p>
                <a href={noticia.link.href}>{noticia.link.nome}</a>
              </p>
            )}
          </>
        )}
      </Folha>
    </Shell>
  )
}

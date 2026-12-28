import { GRUPOS } from '../data/menu'
import { emData, NOTICIAS } from '../data/noticias'
import { MAPS, TELEFONE, WHATSAPP } from '../data/parque'
import Onda from './Onda'
import Sol from './Sol'

const PAGINAS = GRUPOS.flatMap((g) => g.paginas)
const GUIA = ['/hospedagem.html', '/alimentacao.html', '/mapa.html', '/zoologico.html'].map((href) => PAGINAS.find((p) => p.href === href)!)

/** Guia da cidade, notícias e como chegar. */
export default function Viagem() {
  return (
    <>
      <section className="guide" id="guia">
        <Onda color="#ffffff" />
        <h2>Monte a viagem</h2>
        <ul className="guide__links">
          {GUIA.map((g) => (
            <li key={g.nome}>
              <a href={g.href}>
                <strong>{g.nome}</strong>
                <span>{g.texto}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="guide__news">
          <h3>Notícias do parque</h3>
          <ul>
            {NOTICIAS.slice(0, 3).map((n) => (
              <li key={n.id}>
                <time dateTime={n.data}>{emData(n.data)}</time>
                <a href={`/noticias.html#noticia-${n.id}`}>{n.titulo}</a>
              </li>
            ))}
          </ul>
          <a href="/noticias.html">Ver todas as notícias</a>
        </div>
      </section>
      <section className="arrive" id="chegar">
        <Onda color="#ffc233" />
        <div>
          <h2>Como chegar</h2>
          <address>
            Av. do Folclore, 1543
            <br />
            Olímpia, São Paulo
          </address>
          <p>A 438 km da capital. O estacionamento é gratuito.</p>
          <div className="arrive__actions">
            <a className="button" href={MAPS}>
              Abrir no Google Maps
            </a>
            <a className="button button--light" href={WHATSAPP}>
              Chamar no WhatsApp
            </a>
            <a href="tel:+551732793500">{TELEFONE}</a>
          </div>
        </div>
        <svg viewBox="-100 -100 200 200" aria-hidden="true">
          <Sol />
        </svg>
      </section>
    </>
  )
}

import { useEffect, useRef, useState } from 'react'
import { CONTATO, GRUPOS } from '../data/menu'
import { LOJA } from '../data/parque'
import Busca from './Busca'

const caminho = (href: string) => new URL(href, location.href).pathname.replace(/index\.html$/, '')
const atual = (href: string) => !href.includes('#') && caminho(href) === location.pathname

export default function Header() {
  const dialog = useRef<HTMLDialogElement>(null)
  const nav = useRef<HTMLElement>(null)
  // a busca é recriada a cada abertura, para começar vazia e com foco
  const [aberto, setAberto] = useState(false)
  const [grupo, setGrupo] = useState<string | null>(null)

  useEffect(() => {
    if (aberto) dialog.current?.showModal()
    else dialog.current?.close()
  }, [aberto])

  // o submenu fecha com Esc ou com um clique fora
  useEffect(() => {
    if (!grupo) return
    const fora = (e: PointerEvent) => !nav.current?.contains(e.target as Node) && setGrupo(null)
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      nav.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus()
      setGrupo(null)
    }
    document.addEventListener('pointerdown', fora)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', fora)
      document.removeEventListener('keydown', esc)
    }
  }, [grupo])

  const fechar = () => setAberto(false)

  return (
    <header className="header">
      <nav ref={nav} aria-label="Principal" onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setGrupo(null)}>
        <a href="/" aria-current={location.pathname === '/' ? 'page' : undefined}>
          Início
        </a>
        {GRUPOS.map((g) => (
          <div key={g.nome} className="submenu">
            <button
              type="button"
              aria-expanded={grupo === g.nome}
              data-current={g.paginas.some((p) => atual(p.href))}
              onClick={() => setGrupo(grupo === g.nome ? null : g.nome)}
            >
              {g.nome}
            </button>
            {grupo === g.nome && (
              <ul>
                {g.paginas.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} aria-current={atual(p.href) ? 'page' : undefined} onClick={() => setGrupo(null)}>
                      <strong>{p.nome}</strong>
                      <span>{p.texto}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
        <a href={CONTATO.href} aria-current={atual(CONTATO.href) ? 'page' : undefined}>
          {CONTATO.nome}
        </a>
      </nav>
      <div className="header__actions">
        <button type="button" className="button button--light" aria-haspopup="dialog" onClick={() => setAberto(true)}>
          <span className="only-wide">Buscar</span>
          <span className="only-small">Menu e busca</span>
        </button>
        <a className="button" href={LOJA}>
          Comprar<span className="only-wide">&nbsp;ingressos</span>
        </a>
      </div>
      <dialog
        ref={dialog}
        className="menu"
        aria-label="Menu e busca"
        data-lenis-prevent
        onClose={fechar}
        onClick={(e) => e.target === e.currentTarget && fechar()}
      >
        {aberto && (
          <div className="menu__inner">
            <Busca autoFocus onPick={fechar} />
            <nav aria-label="Páginas">
              {[...GRUPOS, { nome: 'Fale com o parque', paginas: [CONTATO] }].map((g) => (
                <div key={g.nome}>
                  <h2>{g.nome}</h2>
                  {g.paginas.map((p) => (
                    <a key={p.href} href={p.href} aria-current={atual(p.href) ? 'page' : undefined} onClick={fechar}>
                      {p.nome}
                    </a>
                  ))}
                </div>
              ))}
            </nav>
            <button type="button" className="button button--light" onClick={fechar}>
              Fechar
            </button>
          </div>
        )}
      </dialog>
    </header>
  )
}

import { useId, useState, type KeyboardEvent } from 'react'
import { buscar } from '../data/busca'
import { WHATSAPP } from '../data/parque'

type Props = { autoFocus?: boolean; onPick?: () => void }

/** Busca em atrações, dúvidas, ingressos e guia. Setas navegam, Enter abre, Esc limpa. */
export default function Busca({ autoFocus, onPick }: Props) {
  const id = useId()
  const [texto, setTexto] = useState('')
  const [ativo, setAtivo] = useState(0)
  const [aberta, setAberta] = useState(false)
  const itens = buscar(texto)
  const mostrar = aberta && texto.trim().length > 1

  const ir = (href: string) => {
    setAberta(false)
    onPick?.()
    const mesmaPagina = new URL(href, location.href).href === location.href
    // escolher de novo o mesmo resultado não muda a URL, então avisamos a página
    if (mesmaPagina) window.dispatchEvent(new HashChangeEvent('hashchange'))
    else location.href = href
  }

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Escape' && texto) {
      event.preventDefault()
      setTexto('')
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      if (itens[ativo]) ir(itens[ativo].href)
    }
    if (!itens.length || (event.key !== 'ArrowDown' && event.key !== 'ArrowUp')) return
    event.preventDefault()
    const proximo = (ativo + (event.key === 'ArrowDown' ? 1 : -1) + itens.length) % itens.length
    setAtivo(proximo)
    document.getElementById(`${id}-${proximo}`)?.scrollIntoView({ block: 'nearest' })
  }

  return (
    <div className="search" role="search" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setAberta(false)}>
      <label className="sr-only" htmlFor={`${id}-campo`}>
        O que você procura?
      </label>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <circle cx="10.500" cy="10.500" r="6.500" />
        <path d="m15.500 15.500 5 5" />
      </svg>
      <input
        id={`${id}-campo`}
        type="search"
        autoComplete="off"
        autoFocus={autoFocus}
        placeholder="O que você procura?"
        role="combobox"
        aria-expanded={mostrar && itens.length > 0}
        aria-controls={`${id}-lista`}
        aria-activedescendant={mostrar && itens[ativo] ? `${id}-${ativo}` : undefined}
        value={texto}
        onFocus={() => setAberta(true)}
        onChange={(e) => {
          setTexto(e.target.value)
          setAtivo(0)
          setAberta(true)
        }}
        onKeyDown={onKeyDown}
      />
      {mostrar && (
        <div className="search__results" data-lenis-prevent onMouseDown={(e) => e.preventDefault()}>
          <ul id={`${id}-lista`} role="listbox" aria-label="Resultados">
            {itens.map((item, i) => (
              <li
                key={item.href + item.titulo}
                id={`${id}-${i}`}
                role="option"
                aria-selected={i === ativo}
                onMouseMove={() => setAtivo(i)}
                onClick={() => ir(item.href)}
              >
                <strong>{item.titulo}</strong>
                <span>{item.tipo}</span>
                <p>{item.texto}</p>
              </li>
            ))}
          </ul>
          {!itens.length && (
            <p className="search__empty" role="status">
              Nada encontrado para “{texto}”. Tente outra palavra ou <a href={WHATSAPP}>pergunte no WhatsApp</a>.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

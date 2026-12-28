import { useEffect, useRef, useState } from 'react'
import { DUVIDAS, TEMAS, type Tema } from '../data/duvidas'
import { WHATSAPP } from '../data/parque'
import { rolarAte, ScrollTrigger } from '../lib/motion'
import Onda from './Onda'

/** `alvo` vem da busca ou de um link: abre a resposta certa e rola até ela. */
export default function Duvidas({ alvo }: { alvo: { id: string; vez: number } | null }) {
  const [tema, setTema] = useState<Tema>('No parque')
  const [aberta, setAberta] = useState<string | null>(null)
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const duvida = DUVIDAS.find((d) => d.id === alvo?.id)
    if (!duvida) return
    setTema(duvida.tema)
    setAberta(duvida.id)
    const id = setTimeout(() => {
      const el = root.current?.querySelector<HTMLElement>(`[data-duvida="${duvida.id}"]`)
      if (!el) return
      rolarAte(el, -140)
      el.querySelector('button')?.focus({ preventScroll: true })
    }, 60)
    return () => clearTimeout(id)
  }, [alvo])

  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 350)
    return () => clearTimeout(id)
  }, [tema, aberta])

  return (
    <section className="help" id="duvidas" ref={root}>
      <Onda color="#cdf1fc" />
      <div className="help__side">
        <h2>Antes de sair de casa</h2>
        <div className="chips" role="group" aria-label="Tema das dúvidas">
          {TEMAS.map((t) => (
            <button key={t} type="button" aria-pressed={t === tema} onClick={() => setTema(t)}>
              {t}
            </button>
          ))}
        </div>
        <p>
          Não achou? <a href={WHATSAPP}>Pergunte no WhatsApp do parque</a>.
        </p>
      </div>
      <ul className="help__list">
        {DUVIDAS.filter((d) => d.tema === tema).map((d) => {
          const open = aberta === d.id
          return (
            <li key={d.id} data-duvida={d.id} data-open={open}>
              <h3>
                <button type="button" aria-expanded={open} aria-controls={`resposta-${d.id}`} onClick={() => setAberta(open ? null : d.id)}>
                  {d.pergunta}
                  <span aria-hidden="true" />
                </button>
              </h3>
              <div className="help__answer" id={`resposta-${d.id}`} inert={!open}>
                <div>
                  {d.resposta.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {d.lista && (
                    <ul>
                      {d.lista.map((l) => (
                        <li key={l}>{l}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

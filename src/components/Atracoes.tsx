import { useEffect, useState } from 'react'
import { ScrollTrigger } from '../lib/motion'
import Agua, { type Jeito } from './Agua'
import Onda from './Onda'

type Categoria = {
  id: string
  nome: string
  jeito: Jeito
  fundo: string
  tinta: string
  itens: { nome: string; texto: string }[]
  link: string
}

const CATEGORIAS: Categoria[] = [
  {
    id: 'radical',
    nome: 'Radical',
    jeito: 'corredeira',
    fundo: '#f76707',
    tinta: '#ff8a3a',
    itens: [
      { nome: 'Lendário', texto: 'Nas cápsulas, o chão some a 28 metros de altura e a descida pode passar de 70 km/h.' },
      { nome: 'Asa Delta', texto: 'Half pipe molhado de 18 metros, em boia dupla. Só para quem tem mais de 1,20 m.' },
    ],
    link: 'Ver atrações radicais',
  },
  {
    id: 'kids',
    nome: 'Kids',
    jeito: 'respingo',
    fundo: '#ffc233',
    tinta: '#ffd877',
    itens: [
      { nome: 'Expansão Play Kids', texto: 'Diversão em miniatura, com água entre 25 ºC e 30 ºC. Até 6 anos, use boia ou colete.' },
    ],
    link: 'Ver atrações para crianças',
  },
  {
    id: 'relax',
    nome: 'Relax',
    jeito: 'calma',
    fundo: '#bdeefc',
    tinta: '#8fdef8',
    itens: [
      { nome: 'Hidro Spa', texto: 'Mil metros quadrados inspirados nos banhos gregos: cachoeiras, duchas para os ombros e um rio de seixos para os pés.' },
    ],
    link: 'Ver atrações para relaxar',
  },
  {
    id: 'familia',
    nome: 'Família',
    jeito: 'ondas',
    fundo: '#2abdef',
    tinta: '#58cef4',
    itens: [
      { nome: 'Baldão', texto: 'Um chuveiro gigante que despeja mais de mil litros a cada 3 minutos. A partir de 3 anos.' },
    ],
    link: 'Ver atrações para a família',
  },
]

export default function Atracoes() {
  const [aberta, setAberta] = useState('radical')

  // no celular, abrir uma categoria muda a altura da página
  useEffect(() => {
    const id = setTimeout(() => ScrollTrigger.refresh(), 600)
    return () => clearTimeout(id)
  }, [aberta])

  return (
    <section className="pools" id="atracoes">
      <Onda color="#ffffff" />
      <h2>Escolha a sua água</h2>
      <div className="pools__row">
        {CATEGORIAS.map((c) => {
          const open = c.id === aberta
          return (
            <article key={c.id} className="pool" data-open={open} style={{ background: c.fundo }}>
              <Agua jeito={c.jeito} cor={c.tinta} />
              <h3>
                <button type="button" aria-expanded={open} aria-controls={`agua-${c.id}`} onClick={() => setAberta(c.id)}>
                  {c.nome}
                </button>
              </h3>
              <div className="pool__body" id={`agua-${c.id}`} inert={!open}>
                <div>
                  {c.itens.map((item) => (
                    <p key={item.nome}>
                      <strong>{item.nome}</strong>
                      {item.texto}
                    </p>
                  ))}
                  <a href={`https://www.termas.com.br/atracoes/${c.id}`}>{c.link}</a>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

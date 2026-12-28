import { useEffect, useRef, type ReactNode } from 'react'
import Rolagem from './Rolagem'

type Props = {
  /** chave da ficha aberta; null fecha */
  aberta: string | null
  titulo: string
  assunto: string
  cor: string
  ilustracao?: ReactNode
  acoes?: ReactNode
  children: ReactNode
  onFechar: () => void
}

/** Ficha em popup, com scroll próprio e rodapé fixo. Usada por atrações, bichos e notícias. */
export default function Folha({ aberta, titulo, assunto, cor, ilustracao, acoes, children, onFechar }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (aberta) {
      if (!dialog.current?.open) dialog.current?.showModal()
    } else dialog.current?.close()
  }, [aberta])

  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="sheet-titulo"
      data-lenis-prevent
      onClose={onFechar}
      onClick={(e) => e.target === e.currentTarget && onFechar()}
    >
      {aberta && (
        <div className="sheet__inner" key={aberta}>
          <Rolagem rotulo={`Ficha: ${titulo}`}>
            {ilustracao}
            <div className="sheet__top" style={{ background: cor }}>
              <p>{assunto}</p>
              <h3 id="sheet-titulo">{titulo}</h3>
            </div>
            <div className="sheet__body">{children}</div>
          </Rolagem>
          <div className="sheet__actions">
            <button type="button" className="button" onClick={onFechar}>
              Fechar
            </button>
            {acoes}
          </div>
        </div>
      )}
    </dialog>
  )
}

/** Lista de dados da ficha; linhas sem valor somem. */
export function Dados({ linhas }: { linhas: (readonly [string, ReactNode])[] }) {
  return (
    <dl>
      {linhas.map(
        ([nome, valor]) =>
          valor && (
            <div key={nome}>
              <dt>{nome}</dt>
              <dd>{valor}</dd>
            </div>
          ),
      )}
    </dl>
  )
}

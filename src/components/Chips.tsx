type Props<T extends string> = { rotulo: string; opcoes: (readonly [T, string])[]; valor: T; onMudar: (v: T) => void }

/** Botões de filtro, um ativo por vez. */
export default function Chips<T extends string>({ rotulo, opcoes, valor, onMudar }: Props<T>) {
  return (
    <div className="chips" role="group" aria-label={rotulo}>
      {opcoes.map(([id, nome]) => (
        <button key={id} type="button" aria-pressed={id === valor} onClick={() => onMudar(id)}>
          {nome}
        </button>
      ))}
    </div>
  )
}

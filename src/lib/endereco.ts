import { useCallback, useEffect, useState } from 'react'

/**
 * Liga uma ficha aberta ao endereço da página: /mapa.html#atracao-everest.
 * `vez` aumenta a cada pedido vindo do endereço, mesmo que o id se repita.
 * Assim a busca, os links e o compartilhamento abrem direto no lugar certo.
 */
export function useFicha(prefixo: string) {
  const [{ id, vez }, setAlvo] = useState<{ id: string | null; vez: number }>({ id: null, vez: 0 })

  useEffect(() => {
    const ler = () => {
      const hash = decodeURIComponent(location.hash.slice(1))
      if (hash.startsWith(`${prefixo}-`)) setAlvo((a) => ({ id: hash.slice(prefixo.length + 1), vez: a.vez + 1 }))
    }
    // clicar de novo no mesmo link não dispara hashchange
    const repetir = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a')
      if (link?.hash && link.href === location.href) ler()
    }
    window.addEventListener('hashchange', ler)
    document.addEventListener('click', repetir)
    return () => {
      window.removeEventListener('hashchange', ler)
      document.removeEventListener('click', repetir)
    }
  }, [prefixo])

  const escolher = useCallback(
    (novo: string | null) => {
      setAlvo((a) => ({ ...a, id: novo }))
      if (novo) history.replaceState(null, '', `#${prefixo}-${novo}`)
      else if (location.hash.startsWith(`#${prefixo}-`)) history.replaceState(null, '', location.pathname)
    },
    [prefixo],
  )
  return [id, escolher, vez] as const
}

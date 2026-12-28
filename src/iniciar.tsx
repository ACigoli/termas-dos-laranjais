import './compat'
import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/bagel-fat-one/latin-400.css'
import '@fontsource-variable/onest/wght.css'
import './styles.css'
import './paginas.css'
import Protecao from './components/Protecao'

export function iniciar(pagina: ReactNode) {
  createRoot(document.getElementById('root')!).render(<StrictMode>
      <Protecao>{pagina}</Protecao>
    </StrictMode>,
  )
}

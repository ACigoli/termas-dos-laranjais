import { Component, type ReactNode } from 'react'
import { SITE } from '../data/parque'

/** Se algo falhar, a pessoa vê uma saída em vez de uma tela vazia. */
export default class Protecao extends Component<{ children: ReactNode }, { falhou: boolean }> {
  state = { falhou: false }

  static getDerivedStateFromError() {
    return { falhou: true }
  }

  componentDidCatch() {
    document.documentElement.classList.remove('is-loading')
  }

  render() {
    if (!this.state.falhou) return this.props.children
    return (
      <main className="falha">
        <h1>A página não abriu</h1>
        <p>Recarregue para tentar de novo. Se continuar assim, atualize o sistema do aparelho.</p>
        <p>
          <a href={location.pathname}>Recarregar</a> <a href={SITE}>Ir ao site oficial do parque</a>
        </p>
      </main>
    )
  }
}

import Shell from '../components/Shell'
import Temperatura from '../components/Temperatura'
import Nacoes from '../components/Nacoes'
import Atracoes from '../components/Atracoes'
import PorDoSol from '../components/PorDoSol'

export default function Sobre() {
  return (
    <Shell
      hero={{
        linhas: ['Sobre o', 'Termas'],
        conteudo: <p className="hero__lead">Mais de 60 atrações de água quente em Olímpia, no interior de São Paulo.</p>,
      }}
    >
      <Temperatura />
      <Nacoes />
      <Atracoes />
      <PorDoSol />
    </Shell>
  )
}

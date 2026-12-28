import { useEffect, useMemo, useState } from 'react'
import Shell from '../components/Shell'
import Busca from '../components/Busca'
import Ingressos from '../components/Ingressos'
import Novidade from '../components/Novidade'
import ListaAtracoes from '../components/ListaAtracoes'
import Duvidas from '../components/Duvidas'
import Viagem from '../components/Viagem'
import { useFicha } from '../lib/endereco'
import { avisoDeHorario, situacao } from '../data/parque'

const ATALHOS = [
  ['#ingressos', 'Preços'],
  ['/hoje.html', 'Hoje no parque'],
  ['/mapa.html', 'Mapa'],
  ['#duvida-meia-criancas', 'Meia-entrada'],
  ['#duvida-armario', 'Armários'],
  ['#chegar', 'Como chegar'],
]

function Abertura() {
  const [agora, setAgora] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setAgora(new Date()), 30_000)
    return () => clearInterval(id)
  }, [])
  const { aberto, texto } = situacao(agora)
  const aviso = avisoDeHorario(agora)

  return (
    <div className="welcome">
      <p className="welcome__status">
        <span data-open={aberto} /> {texto}
      </p>
      <Busca />
      <ul className="welcome__shortcuts" aria-label="Mais procurados">
        {ATALHOS.map(([href, nome]) => (
          <li key={href}>
            <a href={href}>{nome}</a>
          </li>
        ))}
      </ul>
      {aviso && <p className="welcome__notice">{aviso}</p>}
    </div>
  )
}

export default function Home() {
  const [atracao, escolher] = useFicha('atracao')
  const [idDuvida, , vez] = useFicha('duvida')
  const duvida = useMemo(() => (idDuvida ? { id: idDuvida, vez } : null), [idDuvida, vez])

  return (
    <Shell hero={{ linhas: ['Termas dos', 'Laranjais'], conteudo: <Abertura /> }}>
      <Ingressos />
      <Novidade />
      <ListaAtracoes escolhida={atracao} onEscolher={escolher} />
      <Duvidas alvo={duvida} />
      <Viagem />
    </Shell>
  )
}

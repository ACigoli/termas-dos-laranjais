import { CONTATO, GRUPOS } from '../data/menu'
import { LOJA, TELEFONE, WHATSAPP } from '../data/parque'
import Onda from './Onda'

const COLUNAS: [string, [string, string][]][] = [
  ...GRUPOS.map((g): [string, [string, string][]] => [g.nome, g.paginas.map((p) => [p.nome, p.href])]),
  ['Contato', [
    ['Fale com o parque', CONTATO.href],
    ['WhatsApp', WHATSAPP],
    [TELEFONE, 'tel:+551732793500'],
    ['Comprar ingressos', LOJA],
    ['Associados', 'https://socios.termas.com.br/'],
    ['Convenções', 'https://convencoes.termas.com.br/'],
    ['Instagram', 'https://www.instagram.com/thermasdoslaranjaisoficial/'],
  ]],
]

export default function Rodape() {
  return (
    <footer className="footer">
      <Onda color="#013e7f" />
      <div className="footer__columns">
        {COLUNAS.map(([titulo, links]) => (
          <div key={titulo}>
            <h2>{titulo}</h2>
            <ul>
              {links.map(([nome, href]) => (
                <li key={nome}>
                  <a href={href}>{nome}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p>
        Projeto de estudo, sem vínculo com o Termas dos Laranjais. Informações consultadas em termas.com.br em 28/12/2026.
        Confirme preços, horários e regras com o parque antes de viajar.
      </p>
    </footer>
  )
}

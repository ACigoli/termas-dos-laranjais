import { useState } from 'react'
import Shell from '../components/Shell'
import Chips from '../components/Chips'
import Onda from '../components/Onda'
import { SITE } from '../data/parque'

const PDF = `${SITE}/pdf`
const ANOS = ['2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'] as const
type Ano = (typeof ANOS)[number]
const AUDITORIA: Record<Ano, string> = {
  2025: 'relatorio-de-auditoria-ernst-e-young-2025-site.pdf',
  2024: 'relatorio-de-auditoria-ernst-e-young-2024-site.pdf',
  2023: 'relatorio-de-auditoria-ernst-e-young-2023-site.pdf',
  2022: 'demonstrativo-financeiro-e-relat%C3%B3rio-auditoria-price-2022-site.pdf',
  2021: 'demonstrativo-financeiro-e-relatorio-de-auditoria-independente-pwc-clube-2021.pdf',
  2020: 'demonstrativo-financeiro-e-relatorio-de-auditoria-independente-pwc-clube-2020.pdf',
  2019: 'demonstrativo-financeiro-e-relatorio-de-auditoria-independente-pwc-clube-2019.pdf',
  2018: 'demonstrativo-financeiro-e-relatorio-de-auditoria-independente-pwc-clube-2018.pdf',
}
const POLITICAS = [
  ['Código de conduta', 'codigo-de-conduta.pdf'],
  ['Política ambiental', 'politica-de-gestao-ambiental.pdf'],
  ['Sustentabilidade', 'politica-sustentabilidade.pdf'],
  ['Integridade e compliance', 'politica-de-integridade-complience.pdf'],
  ['Anticorrupção', 'politica-anticorrupcao.pdf'],
  ['Transparência e prestação de contas', 'politica-de-tranparencia-e-prestacao-de-contas.pdf'],
  ['Recursos humanos', 'politica-de-recursos-humanos.pdf'],
  ['Parcerias e fornecedores', 'politica-de-parceria-e-relacao-com-fornecedores.pdf'],
  ['Prevenção ao assédio e à discriminação', 'politica-de-prevencao-e-enfrentamento-ao-assedio-e-a-discriminacao.pdf'],
]

export default function Compromisso() {
  const [ano, setAno] = useState<Ano>('2025')
  return (
    <Shell
      topo={{
        titulo: 'Cuidar da água e da cidade',
        cor: 'var(--leaf)',
        claro: true,
        cena: 'hidro-spa',
        children: (
          <>
            <p className="top__lead">O primeiro parque aquático do Brasil no Pacto Global da ONU.</p>
            <p>Também tem a certificação ISO 14001, de gestão ambiental.</p>
          </>
        ),
      }}
    >
      <section className="solidary">
        <Onda color="#ffc233" />
        <h2>
          <span>R$ 654 mil</span> para a Santa Casa
        </h2>
        <div>
          <p>
            É o que a barraca solidária do parque arrecadou em três edições do Festival do Folclore, de 2023 a 2025. O dinheiro vai para o único hospital de Olímpia, e quem
            atende são funcionários voluntários.
          </p>
          <p>O Thermas Social, programa do parque, também promove eventos beneficentes e repassa a renda para entidades da cidade.</p>
          <a href={`${SITE}/informacoes/thermas-social`}>Ver as ações do Thermas Social</a>
        </div>
      </section>
      <section className="reports">
        <Onda color="#effbff" />
        <h2>Prestação de contas</h2>
        <Chips rotulo="Ano dos relatórios" opcoes={ANOS.map((a) => [a, a] as const)} valor={ano} onMudar={setAno} />
        <div className="reports__year" aria-live="polite">
          {Number(ano) >= 2021 ? (
            <a href={`${PDF}/relatorio-de-sustentabilidade-${ano}.pdf`}>
              <strong>Sustentabilidade {ano}</strong>
              <span>As ações socioambientais do ano, em PDF</span>
            </a>
          ) : (
            <p>O parque publica o relatório de sustentabilidade a partir de 2021.</p>
          )}
          <a href={`${PDF}/${AUDITORIA[ano]}`}>
            <strong>Auditoria {ano}</strong>
            <span>Feita por {Number(ano) >= 2023 ? 'Ernst & Young' : 'PwC'}, em PDF</span>
          </a>
        </div>
        <h3>Regras da casa</h3>
        <ul>
          {POLITICAS.map(([nome, arquivo]) => (
            <li key={arquivo}>
              <a href={`${PDF}/${arquivo}`}>{nome}</a>
            </li>
          ))}
        </ul>
        <p>
          Viu algo errado? O <a href={`${SITE}/integridade-e-compliance/fale-conosco`}>canal de integridade do parque</a> recebe relatos e preserva a identidade de quem
          pedir.
        </p>
      </section>
    </Shell>
  )
}

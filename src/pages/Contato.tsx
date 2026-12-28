import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import Shell from '../components/Shell'
import Chips from '../components/Chips'
import Onda from '../components/Onda'
import { MAPS, SITE, TELEFONE, WHATSAPP } from '../data/parque'
import { useFicha } from '../lib/endereco'

type Assunto = { nome: string; texto: string; extra?: { nome: string; exemplo: string }; canais?: ReactNode; semMensagem?: boolean }
const ASSUNTOS = {
  visita: { nome: 'Tirar uma dúvida', texto: 'Muita coisa já está respondida nas dúvidas. Se preferir, monte a mensagem.', extra: { nome: 'Quando você vai?', exemplo: 'Ex.: 15 de janeiro' }, canais: <a href="/#duvidas">Ver as dúvidas</a> },
  grupo: { nome: 'Excursão ou grupo', texto: 'O desconto vale a partir de 15 pagantes em van, micro-ônibus ou ônibus, com 3 dias de antecedência.', extra: { nome: 'Quantas pessoas e em que dia?', exemplo: 'Ex.: 30 pessoas, 20 de março' }, canais: <a href="/#duvida-grupos">Ver as condições</a> },
  perdido: { nome: 'Perdi um objeto', texto: 'O caminho mais rápido é ligar para (17) 3279-3500, ramal 565. No parque, vá à sala de achados e perdidos, na entrada.', extra: { nome: 'Quando e onde perdeu?', exemplo: 'Ex.: ontem, perto do Rio Lento' }, canais: <a href="tel:+551732793500">Ligar agora</a> },
  opiniao: { nome: 'Elogio ou reclamação', texto: 'Conte o que aconteceu. Para um registro formal, use o formulário do parque.', extra: { nome: 'Dia da visita', exemplo: 'Ex.: 27 de dezembro' }, canais: <a href={`${SITE}/fale-conosco`}>Abrir o formulário oficial</a> },
  imprensa: { nome: 'Imprensa', texto: 'Fale com a Comunic, assessoria do parque, ou com o marketing pelo (17) 3279-3500, ramal 533.', semMensagem: true, canais: <><a href="mailto:thermas@comunic.com.br">thermas@comunic.com.br</a><a href="tel:+5517997452797">(17) 99745-2797</a><a href="tel:+5517997346801">(17) 99734-6801</a></> },
  influenciador: { nome: 'Influenciadores', texto: 'O pedido precisa de 15 dias de antecedência, não vale para feriados e aceita até 4 acompanhantes. Tenha em mãos os links dos perfis, o nicho, os números de engajamento e quantos posts pretende fazer.', semMensagem: true, canais: <a href={`${SITE}/influenciador-digital`}>Preencher o pedido no site do parque</a> },
  trabalho: { nome: 'Trabalhar no parque', texto: 'O parque recebe currículos o ano todo e tem vagas para pessoas com deficiência. Deixe o currículo pronto em PDF.', semMensagem: true, canais: <><a href="https://forms.cloud.microsoft/r/SVBetXQxka">Enviar o currículo</a><a href={`${SITE}/trabalhe-conosco`}>Página de vagas</a></> },
  dados: { nome: 'Meus dados pessoais', texto: 'O departamento jurídico cuida dos pedidos ligados à LGPD.', semMensagem: true, canais: <><a href="mailto:deptojuridico@termas.com.br">deptojuridico@termas.com.br</a><a href={`${SITE}/informacoes/protecao-de-dados-pessoais`}>Política de privacidade</a></> },
} satisfies Record<string, Assunto>
type Id = keyof typeof ASSUNTOS
const IDS = Object.keys(ASSUNTOS) as Id[]

export default function Contato() {
  const [assunto, setAssunto] = useState<Id>('visita')
  const [pedido, , vez] = useFicha('assunto')
  const [nome, setNome] = useState('')
  const [extra, setExtra] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState(false)
  const a: Assunto = ASSUNTOS[assunto]

  useEffect(() => {
    if (pedido && IDS.includes(pedido as Id)) setAssunto(pedido as Id)
  }, [pedido, vez])

  const texto = [
    `Olá!${nome.trim() ? ` Meu nome é ${nome.trim()}.` : ''}`,
    `Assunto: ${a.nome}.`,
    extra.trim() && a.extra ? `${a.extra.nome} ${extra.trim()}` : '',
    mensagem.trim(),
  ]
    .filter(Boolean)
    .join('\n')

  const enviar = (e: FormEvent) => {
    e.preventDefault()
    if (!mensagem.trim()) {
      setErro(true)
      document.getElementById('mensagem')?.focus()
      return
    }
    window.open(`${WHATSAPP}&text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
  }

  return (
    <Shell
      topo={{
        titulo: 'Fale com o parque',
        cor: 'var(--sun)',
        cena: 'hidroterapia',
        children: (
          <>
            <p className="top__lead">Escolha o assunto e vá direto ao canal certo.</p>
            <div className="top__actions">
              <a className="button" href={WHATSAPP}>
                Abrir o WhatsApp
              </a>
              <a className="button button--light" href="tel:+551732793500">
                {TELEFONE}
              </a>
            </div>
          </>
        ),
      }}
    >
      <section className="talk">
        <Onda color="#ffffff" />
        <h2>Sobre o que é?</h2>
        <Chips
          rotulo="Assunto"
          opcoes={IDS.map((id) => [id, ASSUNTOS[id].nome] as const)}
          valor={assunto}
          onMudar={(id) => {
            setAssunto(id)
            setExtra('')
            setErro(false)
          }}
        />
        <div className="talk__answer" aria-live="polite">
          <p>{a.texto}</p>
          <p className="talk__links">{a.canais}</p>
        </div>
        {!a.semMensagem && (
          <div className="talk__write">
            <form onSubmit={enviar} noValidate>
              <label className="field">
                <span>Seu nome (opcional)</span>
                <input type="text" autoComplete="given-name" value={nome} onChange={(e) => setNome(e.target.value)} />
              </label>
              {a.extra && (
                <label className="field">
                  <span>{a.extra.nome} (opcional)</span>
                  <input type="text" value={extra} placeholder={a.extra.exemplo} onChange={(e) => setExtra(e.target.value)} />
                </label>
              )}
              <label className="field">
                <span>Mensagem</span>
                <textarea
                  id="mensagem"
                  rows={4}
                  value={mensagem}
                  aria-invalid={erro}
                  aria-describedby={erro ? 'mensagem-erro' : undefined}
                  onChange={(e) => {
                    setMensagem(e.target.value)
                    setErro(false)
                  }}
                />
              </label>
              {erro && (
                <p className="field__error" id="mensagem-erro">
                  Escreva a mensagem antes de continuar.
                </p>
              )}
              <button type="submit" className="button">
                Continuar no WhatsApp
              </button>
              <p className="talk__note">Nada é enviado nem guardado por este site. A mensagem abre no WhatsApp oficial do parque, e é você quem envia.</p>
            </form>
            <div className="bubble">
              <p>{texto}</p>
              <span>Prévia da mensagem</span>
            </div>
          </div>
        )}
      </section>
      <section className="visit-us">
        <Onda color="#2abdef" />
        <h2>Av. do Folclore, 1543</h2>
        <p>Olímpia, São Paulo. O parque abre todos os dias.</p>
        <div className="arrive__actions">
          <a className="button" href={MAPS}>
            Abrir no Google Maps
          </a>
          <a href="https://socios.termas.com.br/">Área do associado</a>
          <a href="https://convencoes.termas.com.br/">Centro de convenções</a>
          <a href="https://www.instagram.com/thermasdoslaranjaisoficial/">Instagram</a>
        </div>
      </section>
    </Shell>
  )
}

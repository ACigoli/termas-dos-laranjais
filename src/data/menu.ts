export type Pagina = { nome: string; href: string; texto: string; palavras?: string }

/** Fonte única do menu, do rodapé e da busca. */
export const GRUPOS: { nome: string; paginas: Pagina[] }[] = [
  {
    nome: 'Visita',
    paginas: [
      { nome: 'Ingressos', href: '/#ingressos', texto: 'Escolha o dia e veja quanto custa', palavras: 'calendario data dia agendar pix preco valor quanto custa tarifa tarifario comprar ingresso entrada bilheteria loja crianca meia inteira' },
      { nome: 'Hoje no parque', href: '/hoje.html', texto: 'O que abre em cada horário e o que está em manutenção', palavras: 'horario agora aberto fechado manutencao funcionando parado funcionamento' },
      { nome: 'Mapa', href: '/mapa.html', texto: 'Onde fica cada atração e o que tem por perto', palavras: 'mapa localizacao onde fica vestiario portaria' },
      { nome: 'Dúvidas', href: '/#duvidas', texto: 'Documentos, roupas, armários e regras', palavras: 'pergunta ajuda regra' },
      { nome: 'Como chegar', href: '/#chegar', texto: 'Av. do Folclore, 1543, Olímpia', palavras: 'endereco localizacao rota carro distancia sao paulo gps estacionamento' },
    ],
  },
  {
    nome: 'Atrações',
    paginas: [
      { nome: 'Todas as atrações', href: '/#atracoes', texto: 'Filtre por altura, estilo e nome', palavras: 'brinquedo toboagua piscina lista' },
      { nome: 'Gigante Nações', href: '/sobre.html#nacoes', texto: 'Desça o novo toboágua com o scroll', palavras: 'novidade brasil italia' },
      { nome: 'Zoológico', href: '/zoologico.html', texto: 'Os 40 bichos e o jogo de adivinhar', palavras: 'animais bichos fazendinha aves quiz jogo' },
    ],
  },
  {
    nome: 'Guia',
    paginas: [
      { nome: 'Onde ficar', href: '/hospedagem.html', texto: '88 hotéis, pousadas e casas em Olímpia', palavras: 'hotel hoteis hospedagem pousada resort dormir airbnb temporada chacara' },
      { nome: 'Onde comer', href: '/alimentacao.html', texto: '28 lugares para comer e beber no parque', palavras: 'comida restaurante lanchonete almoco lanchar bar alimentacao fome' },
      { nome: 'Agências de turismo', href: '/hospedagem.html#agencias', texto: '35 agências para viajar com tudo combinado', palavras: 'agencia pacote viagem excursao onibus' },
    ],
  },
  {
    nome: 'O parque',
    paginas: [
      { nome: 'Sobre', href: '/sobre.html', texto: 'A água quente e os números', palavras: 'aquifero guarani temperatura agua quente ranking institucional' },
      { nome: 'História', href: '/historia.html', texto: 'De 1984 ao Gigante Nações', palavras: 'historico fundacao benito benatti ano linha do tempo antigo' },
      { nome: 'Notícias', href: '/noticias.html', texto: 'Novidades, avisos e rádio', palavras: 'noticia novidade aviso promocao radio' },
      { nome: 'Sustentabilidade', href: '/compromisso.html', texto: 'Água, comunidade e prestação de contas', palavras: 'esg meio ambiente pacto global onu social compliance integridade relatorio auditoria santa casa' },
    ],
  },
]

export const CONTATO: Pagina = {
  nome: 'Contato',
  href: '/contato.html',
  texto: 'WhatsApp, telefone e o canal certo para cada assunto',
  palavras: 'falar atendimento ligar numero fone telefone zap whatsapp reclamacao elogio imprensa influenciador trabalhe trabalhar trabalho emprego vaga curriculo',
}

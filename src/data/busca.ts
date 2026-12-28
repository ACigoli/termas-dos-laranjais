import { ATRACOES, CATEGORIAS, emMetros, idDe, semAcento } from './atracoes'
import { DUVIDAS } from './duvidas'
import { BICHOS, GRUPOS_BICHO } from './bichos'
import { idLugar, LUGARES, VONTADES } from './comida'
import { HOSPEDAGENS } from './hospedagem'
import { CONTATO, GRUPOS } from './menu'
import { NOTICIAS } from './noticias'

export type Item = { tipo: string; titulo: string; texto: string; href: string; busca: string }

const paginas = [...GRUPOS, { nome: 'Contato', paginas: [CONTATO] }].flatMap((g) =>
  g.paginas.map((p) => ({ tipo: g.nome, titulo: p.nome, texto: p.texto, href: p.href, busca: p.palavras ?? '' })),
)

const INDICE: Item[] = [
  ...paginas,
  ...DUVIDAS.map((d) => ({
    tipo: d.tema,
    titulo: d.pergunta,
    texto: d.resposta[0],
    href: `/#duvida-${d.id}`,
    busca: `${d.tema} ${d.palavras ?? ''} ${d.resposta.join(' ')} ${d.lista?.join(' ') ?? ''}`,
  })),
  ...ATRACOES.map((a) => ({
    tipo: CATEGORIAS[a.cat].nome,
    titulo: a.nome,
    texto: a.altura ? `A partir de ${emMetros(a.altura)}. ${a.texto}` : a.texto,
    href: `/#atracao-${idDe(a)}`,
    busca: `atracao ${CATEGORIAS[a.cat].nome} ${a.texto} ${a.palavras ?? ''}`,
  })),
  ...LUGARES.map((l) => ({
    tipo: 'Comida',
    titulo: l.nome,
    texto: l.texto,
    href: `/alimentacao.html#lugar-${idLugar(l.nome)}`,
    busca: `${l.texto} ${l.tem.map((v) => VONTADES[v]).join(' ')}`,
  })),
  ...BICHOS.map((b) => ({ tipo: 'Zoológico', titulo: b.nome, texto: b.curiosidade, href: `/zoologico.html#bicho-${b.id}`, busca: `${GRUPOS_BICHO[b.grupo].nome} ${b.cientifico ?? ''}` })),
  ...NOTICIAS.map((n) => ({ tipo: 'Notícia', titulo: n.titulo, texto: n.texto[0], href: `/noticias.html#noticia-${n.id}`, busca: n.texto.join(' ') })),
  ...HOSPEDAGENS.map((h) => ({ tipo: 'Hospedagem', titulo: h.nome, texto: h.endereco, href: `/hospedagem.html#lugar-${h.id}`, busca: '' })),
].map((item) => ({ ...item, busca: semAcento(item.busca) }))

const DO_MENU = new Set(paginas.map((p) => p.href))
const VAZIAS = new Set('a o as os um uma de da do das dos e em no na nos nas para pra por com que qual quais quanto quando onde como posso pode tem ter ser eu meu minha se ao'.split(' '))

export function buscar(texto: string): Item[] {
  const todas = semAcento(texto).split(/[^a-z0-9]+/).filter(Boolean)
  const uteis = todas.filter((t) => !VAZIAS.has(t))
  const termos = (uteis.length ? uteis : todas).map((t) => (t.length > 4 ? t.replace(/(oes|ns|s)$/, '') : t))
  if (!termos.length) return []
  return INDICE.map((item) => {
    const titulo = semAcento(item.titulo)
    let pontos = 0
    let achados = 0
    for (const termo of termos) {
      // só casa com o início das palavras: "bar" não pode achar "Gibraltar"
      const inicio = new RegExp(`(^|[^a-z0-9])${termo}`)
      const antes = pontos
      if (titulo.startsWith(termo)) pontos += 12
      else if (inicio.test(titulo)) pontos += 8
      else if (inicio.test(item.busca)) pontos += item.href === '/#ingressos' || DO_MENU.has(item.href) ? 13 : 3
      if (pontos > antes) achados++
    }
    return { item, pontos, achados }
  })
    // fica quem casou com mais palavras; "onde deixo a mochila" vale por "mochila"
    .filter((r, _, todos) => r.achados > 0 && r.achados === Math.max(...todos.map((t) => t.achados)))
    .sort((a, b) => b.pontos - a.pontos)
    .slice(0, 8)
    .map((r) => r.item)
}

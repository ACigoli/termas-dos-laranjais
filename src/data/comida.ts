import { semAcento } from './atracoes'

export const VONTADES = {
  refeicao: 'Prato de comida', lanche: 'Lanche', pizza: 'Pizza', pastel: 'Pastel e salgado', churrasco: 'Espeto', porcao: 'Porções',
  baiana: 'Comida baiana', sorvete: 'Sorvete', acai: 'Açaí e fruta', doce: 'Doces', cafe: 'Café', bebida: 'Cerveja e drinks',
} as const
export type Vontade = keyof typeof VONTADES
export type Lugar = { nome: string; texto: string; tem: Vontade[]; onde?: string }

export const LUGARES: Lugar[] = [
  { nome: 'André Lanches', texto: 'X-salada, x-bacon, x-tudo, hot dog e bebidas.', tem: ['lanche'] },
  { nome: 'Aquários', texto: 'Porções, salgados, sorvetes, cerveja e caipirinha.', tem: ['porcao', 'pastel', 'sorvete', 'bebida'] },
  { nome: 'Baguetes & cia', texto: 'Baguete, bauru de kafta, salgados, açaí, sorvete de máquina, cappuccino e café com leite.', tem: ['lanche', 'pastel', 'acai', 'sorvete', 'cafe'] },
  { nome: 'Bar Asa Delta', texto: 'Lanches artesanais, porções, açaí, salada de frutas, doces, coquetel e cerveja.', tem: ['lanche', 'porcao', 'acai', 'doce', 'bebida'] },
  { nome: 'Bar Chega', texto: 'Chopp, cerveja, sorvetes, salgados, café, chocolate e energético.', tem: ['bebida', 'sorvete', 'pastel', 'cafe', 'doce'] },
  { nome: 'Bar Curva do Rio', texto: 'Churrasco no pão, espeto no prato, milho cozido, salgados e sorvete.', tem: ['churrasco', 'pastel', 'sorvete'] },
  { nome: 'Bar da Praia', texto: 'Lanches, porções quentes e frias, sorvetes, batidas e cervejas.', tem: ['lanche', 'porcao', 'sorvete', 'bebida'] },
  { nome: 'Bar Molhado', texto: 'Porções quentes e frias, salgados e bebidas.', tem: ['porcao', 'pastel', 'bebida'] },
  { nome: 'Borbulhas Bar', texto: 'Espaguete à bolonhesa, salgados, porções, lanche natural e drinks.', tem: ['refeicao', 'lanche', 'pastel', 'porcao', 'bebida'] },
  { nome: 'Brazillian Restaurante', texto: 'Comida típica brasileira, pratos feitos, sucos e sorvetes.', tem: ['refeicao', 'sorvete'] },
  { nome: 'Café Thermas', texto: 'Café expresso, cappuccino, bolos, doces, salgados, lanches e açaí.', tem: ['cafe', 'doce', 'lanche', 'pastel', 'acai'] },
  { nome: 'Cantinho do Pastel', texto: 'Pastel, salgados, sorvete, suco e cerveja.', tem: ['pastel', 'sorvete', 'bebida'] },
  { nome: 'Canto das Baianas', texto: 'Comida baiana, tapioca, porções, milho cozido, água de coco e batidas.', tem: ['baiana', 'porcao', 'bebida'] },
  { nome: 'Crepe Mania', texto: 'Crepe suíço doce e salgado, churros, sorvetes e porções.', tem: ['doce', 'lanche', 'sorvete', 'porcao'] },
  { nome: 'Delícias na Praia', texto: 'Espeto, batata recheada, chopp na torre, caipirinha e cerveja.', tem: ['churrasco', 'porcao', 'bebida'] },
  { nome: 'Hawaii Lanches', texto: 'Lanches, salgados, sorvetes, paleta mexicana, amendoim e chá.', tem: ['lanche', 'pastel', 'sorvete'] },
  { nome: 'Hobbys Lanches', texto: 'Lanches, porções, doces, sucos, água de coco e caipirinha.', tem: ['lanche', 'porcao', 'doce', 'bebida'] },
  { nome: 'Lanchonete Beira Rio', texto: 'Porções, salgados no copo, suco e cerveja.', tem: ['porcao', 'pastel', 'bebida'] },
  { nome: 'Mini Orbe', texto: 'Sorvete “de outro mundo”.', tem: ['sorvete'], onde: 'Ao lado do Lendário' },
  { nome: 'Mult Pizza', texto: 'Fatias e minipizzas, doces e salgadas.', tem: ['pizza', 'doce'] },
  { nome: 'Oasis', texto: 'Pratos executivos, porções, lanches, salgados, espetos e sorvetes.', tem: ['refeicao', 'porcao', 'lanche', 'pastel', 'churrasco', 'sorvete'] },
  { nome: 'Pastelaria Pastelino', texto: 'Pastel, sucos, refrigerantes e cerveja.', tem: ['pastel', 'bebida'] },
  { nome: 'Pizzaria Thermas', texto: 'Pizzas individuais, doces e salgadas, servidas rápido.', tem: ['pizza', 'doce'], onde: 'Ao lado do Surf Master' },
  { nome: 'Sorveteria Bambi', texto: 'Sorvetes, doces, salgadinhos e refrigerantes.', tem: ['sorvete', 'doce'] },
  { nome: 'Sr. Pipoca', texto: 'Pipoca doce, algodão doce, salgado e suco.', tem: ['doce', 'pastel'] },
  { nome: 'Ther+Bar', texto: 'Porções e drinks.', tem: ['porcao', 'bebida'], onde: 'Perto do Lendário, em frente ao Play Kids' },
  { nome: 'Thermas Bar', texto: 'Salgados, porções quentes e frias, doces, sorvetes, batidas e caipirinhas.', tem: ['pastel', 'porcao', 'doce', 'sorvete', 'bebida'] },
  { nome: 'Thermas Burger', texto: 'Hambúrgueres a poucos passos da piscina.', tem: ['lanche'], onde: 'Perto da Sonolência' },
]
export const LOJAS = [
  { nome: 'Loja de Conveniência', texto: 'Moda praia, higiene pessoal, acessórios e lembranças.' },
  { nome: 'Splash Fotografia', texto: 'Fotos e capa à prova d’água para celular e câmera.' },
]
export const idLugar = (nome: string) => semAcento(nome).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

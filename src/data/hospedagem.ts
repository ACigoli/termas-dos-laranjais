import { idLugar } from './comida'

export type Tipo = 'hotel' | 'pousada' | 'resort' | 'casa'
export const TIPOS: Record<Tipo, string> = { hotel: 'Hotéis', pousada: 'Pousadas', resort: 'Resorts', casa: 'Casas, flats e chácaras' }
export type Hospedagem = { id: string; nome: string; tipo: Tipo; tel: string; endereco: string; perto?: string }

// nome | telefone | endereço | distância do parque, quando o próprio lugar informa
const LISTA = `
Ackee Pousada|(17) 3279-4109|Vicinal Natal Breda, km 1|7 minutos
Aconchego Casa da Fonte para temporada|(17) 98152-0132|Praça Altino Arantes, 122, Centro
Ângelo Hotel|(17) 3279-7171|Av. Cinquentenário do Folclore Olimpiense, 553, Viva Olímpia
Cantinho Del Mar|(17) 3281-9016|Rua Durval Brito, 480, Jardim Glória
Carpe Diem Park Hotel|(17) 3279-7118|Rod. Natal Breda, km 26,5
Casa para temporada da Vânia|(17) 98172-7174|Rua Isaura Putini Pardo, 221, Jardim Luíza
Casagrande Olímpia Hotel|(17) 3279-7173|Av. Dr. Andrade e Silva, 232, Centro
Chácara Cantinho do Céu|(17) 3279-4153|Vicinal João Custódio Sobrinho, km 5
Chácara do José Lauro|(17) 98125-1087|Vicinal Álvaro Marreta Cassiano Ayusso, Tamanduá
Chácara Dois Corações|(17) 3281-7705|Vicinal João Custódio Sobrinho|5 minutos
Chácara Recanto Vó Cida|(17) 3281-4380|Vicinal Natal Breda, km 7
Enjoy Olímpia Park Resort|(11) 3030-3300|Av. Aurora Forti Neves, 1030|em frente
Enjoy Solar das Águas Park Resort|(11) 3030-3300|Rua Projetada A|próximo
Estância Stela|(17) 3281-9262|Rua Bruno Riscali, 545, Vila Hípica
Flat FlorQueRi|(17) 3281-2503|Av. do Folclore, 111, Santa Efigênia
Hotel Água Viva|(17) 3281-7005|Av. Aurora Forti Neves, 350, Centro|500 metros
Hotel Brilho do Sol|(17) 3279-1313|Av. Menina Moça, 1390, Vila Hípica
Hotel Fazenda Pousada Tropical Vereda|(17) 3281-7091|Prolongamento da Benjamin Constant, 2744, Jardim Tropical 2|3 minutos
Hotel Fazenda dos Ipês|(17) 99635-2904|Rod. Assis Chateaubriand, km 143
Hotel Fazenda Estância Imperial|(17) 8179-3991|Rod. Assis Chateaubriand, km 134
Hotel Fênix|(17) 3281-8090|Rua David Oliveira, 1240, Centro
Hotel Flamboyant|(17) 3279-8550|Rua Aldo Puttini, 380, Vila Hípica
Hotel Glória|(17) 3281-1344|Av. Dr. Antônio A. Reis Neves, 777, Santa Efigênia
Hotel Huana|(17) 99778-4657|Av. Aurora Forti Neves, 777, Centro
Hotel Municipal|(17) 3281-6145|Rua Cel. Francisco Nogueira, 279, Centro
Hotel Olímpia|(17) 3281-5078|Av. Aurora Forti Neves, 919, Centro
Hotel Portela II|(17) 3281-6466|Av. Aurora Forti Neves, 447
Hotel Portela III|(17) 3281-4643|Av. Constitucionalista, 275
Hotel Pousada Parque das Águas|(17) 3280-5693|Av. Alberto Oberg, 480 A, fundo, Jardim Cizoto
Hotel Pousada Villa dos Anjos|(17) 3257-8286|Vicinal Natal Breda, km 26, Condomínio Primavera|7 minutos
Hotel Pousada Villa Itália Olímpia|(17) 3279-9088|Alameda Tiago Felício Santana, 14, Jardim Universitário
Hotel Savana|(17) 3281-6120|Rua David de Oliveira, 337, Centro
Hotel Villa Rebellato|(17) 3281-9989|Praça da Matriz, 250, Centro
Infinito Absoluto|(17) 99713-0606|Vicinal Natal Breda, km 26, Condomínio Primavera
JS Thermas Hotel|(17) 3281-9492|Rua Ilda Carrara Canevarollo, 521, Cohab IV
Lírio D’Água Hotel|(17) 3279-4652|Rua Diógenes Breda, 533, Jardim Glória
Pousada 3 Reis|(17) 9624-7160|Rod. Diógenes Breda Filho, Sítio Bela Vista|10 minutos
Pousada AABB Olímpia|(17) 3281-7751|Vicinal João Custódio Sobrinho, km 12
Pousada Água Eterna|(17) 98205-6313|Rua Coronel Francisco Nogueira, 279, Centro
Pousada Akonxego|(17) 3281-2160|Vicinal Natal Breda, km 2,5
Pousada Aldeia das Flores|(17) 9727-6196|Rod. Natal Breda, km 1, perto do Condomínio Primavera
Pousada Beco da Lua|(17) 3280-4186|Av. Alberto Oberg, 600, Jardim Paulista|poucos minutos
Pousada Cabana Dilina|(17) 3281-4733|Rua Diógenes Breda, 893, Jardim Álvaro Brito
Pousada das Paineiras|(17) 3279-8933|Rua Paulo do Sim, 154 A, Santa Fé
Pousada Divino Canto|(17) 3280-6396|Rod. Natal Breda, km 26, lote 6, Condomínio Primavera
Pousada do Mineiro|(17) 3280-4704|Av. Constitucionalista, 205|1 minuto
Pousada Dois Corações|(17) 3281-7705|Vicinal João Custódio Sobrinho, km 1
Pousada Esmeralda|(17) 3280-7171|Rua Conselheiro Antônio Prado, 87, Jardim Álvaro Brito
Pousada Estância São Francisco|(17) 3281-5485|Rod. Assis Chateaubriand, km 135,5
Pousada Faruk|(17) 3281-1417|Rua Bruno Riscali, 165, Vila Hípica
Pousada Flat Di Antonini|(17) 3279-7871|Rua Benjamin Constant, 2590, Jardim Tropical II
Pousada Flor de Lis|(17) 3279-9393|Rua Andréa Degasperi, 177, Santa Efigênia
Pousada Fonte da Vida|(17) 3281-8888|Av. Constitucionalista, 194
Pousada Haras|(17) 3281-6727|Vicinal João Sobrinho, km 1|3 minutos
Pousada Kaluanã|(17) 3279-8503|Rua David de Oliveira, 4, Centro
Pousada Kekanto|(17) 9726-8905|Vicinal Natal Breda, km 1, lote 25, Condomínio Primavera
Pousada Ma-Juli|(17) 3281-3322|Rua Bernardino de Campos, 1231, Centro
Pousada Manna|(17) 9665-1797|Vicinal Natal Breda, km 2
Pousada Monte Carlo|(17) 3281-6981|Via de Acesso Álvaro M. Cassyano Ayusso, km 2|menos de 3 minutos
Pousada Oasis|(17) 98124-2120|Av. Manoel Cunha, 479, Jardim Santa Fé
Pousada Pôr do Sol|(17) 8124-9258|Condomínio Primavera, a 1 km da cidade
Pousada Primavera Olímpia|(17) 3279-9282|Estrada Olhos D’Água, 235, Bairro do Baixão
Pousada Quinta das Aroeiras|(17) 3279-7568|Rua São Joaquim, 254, Quinta das Aroeiras
Pousada Recanto 4 S|(17) 3279-4102||10 minutos
Pousada Recanto Café Com Leite|(17) 3281-8428|Rua Marechal Deodoro, 1020, Centro
Pousada Recanto da Morada|(17) 3281-7644|Av. Abraão Nej Aidar, 8, Village Morada Verde
Pousada Recanto do Sol|(17) 3279-4427|Rua Síria, 677, Centro
Pousada Recanto do Sussego|(17) 99727-3008|Rua Salomão Galib Tanuri, s/n, Olhos D’Água
Pousada Recanto Jambor|(17) 3281-9002|Av. Desembargador Manoel Arruda, 136
Pousada Recanto Lara|(17) 8806-7366|Rod. Natal Breda, chácara 25, Condomínio Primavera
Pousada Resplendor|(17) 3281-6338|Vicinal Natal Breda, km 1, lote 25, Condomínio Primavera
Pousada Rozam|(17) 3279-9601|Rua Conselheiro Antônio Prado, 148, Centro
Pousada São Caetano|(17) 8146-2797|Rua Attala Tomé, 356, Vivenda Cote Gil
Pousada Shekinah|(17) 3281-7189|Rod. Natal Breda, km 26, quadra 5, Bela Vista
Pousada Tia Nena|(17) 3279-9072|Rua Benjamin Constant, 448, Centro
Pousada Toca das Águas|(17) 3280-5666|Av. Aurora Forti Neves, 373, Centro
Pousada Villa das Flores|(17) 99652-2961|Rua Bruno Riscali, 569, Vila Hípica
Pousada Villa dos Pássaros|(17) 3279-4387|Rua Paulo Olmedo, 252, Morada Verde
Pousada Villa Olympia|(17) 3281-6414|Rua Bruno Riscali, 755, Vila Hípica
Pousada Villa Real|(17) 3279-9568|Rua Francisco Sartori, 37, Distrito Industrial
Pousada Vitalis|(17) 3279-8242|Rua Bruno Riscali, 155, Vila Hípica|3 minutos
Pousada Vovó Brunholi|(17) 3281-8799|Rua Bela Vista, 1541, Recanto Bela Vista
Recanto Solar dos Pássaros|(17) 3281-6363|Vicinal Natal Breda, km 1, lote 12
Recanto Terra Nova|(17) 3281-4380|Vicinal Natal Breda, km 7
RG Prime Suítes|(11) 96362-6044|
Thermas de Olímpia Resorts by Mercure|(17) 99666-3150|Alameda das Maracas, 7, Residencial Thermas Park
Tiffany Hotel|(17) 3281-8977|Av. do Folclore, 1232, Santa Efigênia|ao lado
Wyndham Olímpia Royal Hotels|(17) 3280-8101|Rua Guarani, 1, Parque das Águas`

const tipoDe = (nome: string): Tipo =>
  /resort/i.test(nome) ? 'resort' : /pousada/i.test(nome) ? 'pousada' : /hot[eé]/i.test(nome) ? 'hotel' : 'casa'

export const HOSPEDAGENS: Hospedagem[] = LISTA.trim()
  .split('\n')
  .map((linha) => {
    const [nome, tel, endereco, perto] = linha.split('|')
    return { id: idLugar(nome), nome, tipo: tipoDe(nome), tel, endereco, perto }
  })

/** Celulares publicados sem o nono dígito: a ligação pode não completar. */
export const telAntigo = (tel: string) => /\) [89]\d{3}-\d{4}$/.test(tel)
export const discar = (tel: string) => `tel:+55${tel.replace(/\D/g, '')}`

export const AGENCIAS = `Acqua Thermas|Agência Ingressos Parques de Olímpia|Agência Parque Aquático Olímpia|Agência Toca Tur|Água Viva Viagens|Águas Quentes|Alugue Temporada Olímpia|Casa para Temporada|Central Thermas|Club Tour Operadora de Turismo|Espaço Tur|Fran Turismo|Ingressos Olímpia|Magic Thermas|Maia Operadora|Mariana Tur (São José do Rio Preto)|Mundo Thermas|Nova Jornada Operadora de Turismo|Olímpia Parks|Olímpia Thermas Parque Operadora|Park Thermas Turismo|Plenitus Viagens e Turismo|Royal Thermas Olímpia|Sablewski Turismo|Thermas & Cia|Thermas Brasil|Thermas Club|Thermas Master|Thermas Olímpia Operadora|Thermas Olímpia Turismo|Thermas Tour|Thermas Viagens Olímpia|Thermas Vip|Turis Thermas|Turismo Olímpia`.split('|')

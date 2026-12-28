# Estudo: landing page do Termas dos Laranjais

Projeto de aprendizado, sem vínculo oficial com o parque. Levantamento de 28/12/2026.

## 1. O parque

- Nome atual: **Termas dos Laranjais**, sem "h". As redes sociais ainda usam "thermas".
- Av. do Folclore, 1543, Olímpia-SP. Telefone: 17 3279 3500.
- 300 mil m², águas quentes do Aquífero Guarani entre 26 ºC e 38 ºC.
- Aberto 365 dias por ano, até 20 mil pessoas por dia, 33 lanchonetes e restaurantes.
- 1,95 milhão de visitantes em 2025.
- **Gigante Nações**: inauguração anunciada para 26/12/2026. R$ 61 milhões, torre de 33 m, 20 mil m², boias para até 6 pessoas, descidas Brasil e Itália.
- **Lendário**: 5 pistas, até 28 m de altura, mais de 70 km/h.
- **Asa Delta**: half pipe de 18 m, 60 km/h, altura mínima 1,20 m.
- **Hidro Spa**: 1.000 m², inspirado nos banhos gregos.
- **Baldão**: despeja mais de 1.000 litros a cada 3 minutos.

### Dados divergentes no próprio site

| Dado | Versões | Usar |
|---|---|---|
| Ranking mundial | "Sobre nós" diz 2º; notícia de 29/10/2026 diz 3º (TEA 2025) | 3º do mundo, 1º das Américas |
| Atrações | Home diz "mais de 50"; "Sobre nós" diz "mais de 60" | "Mais de 60" |

## 2. O site atual

- Cores: azul-claro `#2abdef`, azul-escuro `#013e7f`, laranja `#f76707`.
- Fontes: Fredoka One (títulos) e Montserrat (texto).
- Logo: ave branca sobre sol laranja e ondas azuis.
- Já existe uma onda SVG animada (`gentle-wave`) na home.
- Categorias na home: Radical, Kids, Relax e Família. A página de atrações também tem Esportes.
- Ingressos são vendidos em https://loja.termas.com.br/

**Manter:** paleta, sol e onda do logo, as quatro categorias.
**Melhorar:** a home fala pouco dos números e das atrações mais fortes; as atrações aparecem uma por página, em 51 páginas.

## 3. Bibliotecas

| Uso | Biblioteca | Versão | Licença |
|---|---|---|---|
| Base | [React](https://github.com/facebook/react) + [Vite](https://github.com/vitejs/vite) (decisão de 28/12/2026, no lugar do Next.js) | 19.3.1 / 8.4.6 | MIT |
| Animação e scroll | [GSAP](https://github.com/greensock/GSAP) + `@gsap/react` | 3.15.1 | Própria, gratuita com todos os plugins |
| Scroll suave | [Lenis](https://github.com/darkroomengineering/lenis) | 1.3.32 | MIT |
| 3D | [Three.js](https://github.com/mrdoob/three.js) | 0.188.0 | MIT |

Reserva:

- [Motion](https://github.com/motiondivision/motion) e [anime.js](https://github.com/juliangarnier/anime): sobrepõem o GSAP; usar um só.
- [React Bits](https://github.com/DavidHDev/react-bits): MIT + Commons Clause; pode ser usado no site, não revendido como componente.
- [Magic UI](https://github.com/magicuidesign/magicui) e [shadcn/ui](https://github.com/shadcn-ui/ui): MIT.
- Barba.js: npm sem alteração desde 2024.

## 4. Água e ondas

- [evanw/webgl-water](https://github.com/evanw/webgl-water): referência clássica de simulação de água.
- [jeantimex/threejs-water](https://github.com/jeantimex/threejs-water): versão em Three.js com reflexo, refração e cáusticas. MIT, atualizada em 09/2026.
- [Codrops: Dissecting a Wavy Shader](https://tympanus.net/codrops/2025/10/25/dissecting-a-wavy-shader-sine-refraction-and-serendipity/): distorção por seno e ondulação no clique.
- [Codrops: Water Shader Lab](https://tympanus.net/codrops/discover/water-shader-lab/): lago interativo em Three.js.
- [Wavy Background](https://21st.dev/@manuarora700/components/wavy-background) e [Waves · Ride the wave](https://21st.dev/@paper-design/components/waves-ride-the-wave): componentes prontos.

## 5. Referências visuais

- [Convex Seascape Survey](https://www.awwwards.com/inspiration/underwater-convex-seascape-survey): mergulho guiado pelo scroll.
- [The Sea We Breathe](https://awwwards.com/inspiration/the-sea-we-breathe-dive-into-3-immersive-underwater-journeys): jornada submersa em Three.js.
- [Cargo](https://www.awwwards.com/cargo-the-film-a-case-study.html): ondas em imagem com WebGL; precisou de versão simplificada no celular.
- [Ocean Scroll Shader](https://www.framer.com/marketplace/components/ocean-scroll-shader/): mar que muda do amanhecer à noite com o scroll.

## 6. Proposta de experiência

1. **Loading:** a água sobe com o carregamento real, o sol do logo nasce no horizonte e a onda varre a tela revelando a página.
2. **Hero:** superfície de água que reage ao mouse e ao toque.
3. **Números:** 3º do mundo, 300 mil m², 26 ºC a 38 ºC.
4. **Gigante Nações:** descida pelo toboágua controlada pelo scroll.
5. **Categorias:** Radical, Kids, Relax e Família, cada uma com um comportamento de água.
6. **Final:** pôr do sol, localização e link para ingressos.

Cuidados: versão leve no celular, respeito a `prefers-reduced-motion`, loading curto, texto fora do canvas e aviso de projeto não oficial. Fotos e logo pertencem ao parque: pedir autorização antes de publicar.

## 7. O que foi construído

CSS puro no lugar do Tailwind e Three.js direto no lugar do React Three Fiber, porque a única cena 3D é um plano com shader próprio (`src/lib/water.ts`). Sem servidor Node.js: `npm run dev` para desenvolver, `npm run build` para gerar a pasta `dist`.

### Páginas

Cada `.html` da raiz é uma página, com entrada em `src/entradas` e tela em `src/pages`. Para criar outra, copie um `.html`, uma entrada e inclua a página em `src/data/menu.ts`, que alimenta o menu, o rodapé e a busca.

| Nossa página | O que resolve | Páginas do site deles |
|---|---|---|
| `/` | Busca, preços, atrações, dúvidas, como chegar | Home, atrações, tarifário, meia-entrada, dúvidas |
| `/hoje.html` | O que funciona em cada hora e o que está parado | Horário de funcionamento, manutenções |
| `/mapa.html` | Onde fica cada atração e o que tem por perto | Mapa |
| `/hospedagem.html` | Filtrar, salvar e ligar | Hospedagem, agências |
| `/alimentacao.html` | Escolher pela vontade de comer | Alimentação |
| `/zoologico.html` | Fichas e jogo de adivinhar | Zoológico (40 páginas) |
| `/noticias.html` | Resumos, rádio e promoções | Notícias, promoções, rádio |
| `/historia.html` | Linha do tempo com os brinquedos de cada ano | Histórico |
| `/compromisso.html` | Ações sociais e relatórios por ano | ESG, sustentabilidade, integridade, pacto global, Thermas Social |
| `/contato.html` | O canal certo por assunto | Fale conosco, imprensa, influenciador, trabalhe conosco, proteção de dados |
| `/sobre.html` | A experiência com scroll | Sobre nós |

Continuam no site oficial: compra, cadastro de influenciador, currículo, área do associado, convenções, PDFs e o texto completo das notícias.

### Onde atualizar o conteúdo

- `src/data/calendario.ts`: preços de cada mês, preço do armário e último dia à venda na loja (`VENDA_ATE`). A loja oficial não aceita consulta de outro site nem data no link, por isso o calendário é uma cópia conferida à mão.
- `src/data/parque.ts`: horários especiais.
- `src/data/atracoes.ts`: atrações, alturas, horários e manutenção. As duas manutenções também aparecem em `src/pages/Hoje.tsx`.
- `src/data/duvidas.ts`, `noticias.ts`, `hospedagem.ts`, `comida.ts`, `bichos.ts` e `historia.ts`: o conteúdo de cada página.
- `src/data/mapa.ts`: posições lidas do mapa em PDF do parque, anterior ao Gigante Nações.

### Divergência a confirmar

As dúvidas do parque dizem que o Centro de Atendimento à Criança (CAC) fica em frente à montanha-russa aquática; o mapa em PDF marca outro ponto. Por isso o CAC não está no nosso mapa.

As pistas do Lendário (Boto, Iara, Boitatá, Cuca e Saci) aparecem numa ficha só, e o Gigante Nações foi incluído a partir da notícia. Por isso a lista tem 47 itens, contra 51 no site do parque.

### Animações das atrações

Cada ficha abre com uma cena desenhada em canvas (`src/cenas`), feita a partir das fotos públicas do parque, sem usar as fotos no site.

- `kit.ts`: peças comuns (pessoas, monitor, boias, água, percursos e física da descida).
- `descidas.ts`: toboáguas, Asa Delta, Lendário e Xícara Maluca.
- `aguas.ts`: rios, ondas, surfe, área infantil, relaxamento, animais e esportes.
- `index.ts`: liga cada atração à sua cena. Atração nova sem cena abre a ficha só com os dados.

### iPhone, iPad e Mac

Testado no WebKit 14.2, 15.4, 16.4 e 27.2, com tela de iPhone, em 28/12/2026. Faltou um aparelho real.

- `src/compat.ts`: peças que faltam em Safaris antigos (`<dialog>`, `roundRect`, `at`).
- `src/components/Protecao.tsx`: tela de reserva se o React falhar.
- `vite.config.ts`: aviso dentro do HTML para quando o JavaScript não baixa, e sintaxe compatível com iOS 14.
- Todo acesso a `sessionStorage` e `localStorage` precisa de `try`: com cookies bloqueados, o Safari dá erro.
- Não usar cache longo em `public/_headers`: a Cloudflare aplica a regra também aos erros 404.

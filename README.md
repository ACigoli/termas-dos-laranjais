# Termas dos Laranjais: estudo de site interativo

Projeto de aprendizado, **sem vínculo com o Termas dos Laranjais**. O site oficial do parque é [termas.com.br](https://www.termas.com.br/).

No ar em https://termas.cigoli.workers.dev

São 11 páginas com busca, mapa interativo, hospedagens, alimentação, zoológico, linha do tempo e uma cena animada para cada atração. As ilustrações foram desenhadas para este projeto; não há fotos nem logo do parque.

Preços, horários e notícias foram consultados em 28/12/2026 e não se atualizam sozinhos. Confirme com o parque antes de viajar.

## Rodar

```sh
npm install
npm run dev
```

## Publicar na Cloudflare

```sh
npm run build
npx wrangler deploy
```

## Feito com

React, TypeScript, Vite, GSAP, Lenis e Three.js. A pesquisa, as decisões e onde atualizar cada conteúdo estão em [ESTUDO.md](ESTUDO.md).

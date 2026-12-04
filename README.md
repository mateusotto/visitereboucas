# Visite Rebouças

Plataforma de turismo de Rebouças, Paraná, desenvolvida em React, TypeScript e Vite.

Site: https://mateusotto.github.io/visitereboucas/

## Desenvolvimento

Com Node.js compatível com Vite 8 (20.19+ ou 22.12+):

```sh
npm ci
npm run dev
```

`npm run typecheck` verifica os tipos e `npm run build` gera o site em `dist`.

## Publicação

O código-fonte está em `main`; a versão estática publicada está em `gh-pages`. Não há publicação automática de alterações locais. Consulte [o procedimento do GitHub Pages](docs/GITHUB-PAGES.md).

Rotas públicas: página inicial, `/presentation/` e `/sale/`. Imagens, vídeos, fontes e o widget Sienna são hospedados junto com o site. O mapa usa MapLibre e dados OpenStreetMap/OpenFreeMap.

O site contém demonstrações identificadas de perfis, pontos no mapa e ofertas; esses dados não devem ser tratados como cadastros operacionais confirmados. O guia turístico e as fotografias fornecidas ficam em `public`.

Os recursos de acessibilidade são complementares, sem certificação de conformidade integral. Consulte [a documentação técnica](docs/ACCESSIBILITY.md). O acionador do widget e o banner flutuante do Natal Luz estão temporariamente ocultos por decisão de produto.

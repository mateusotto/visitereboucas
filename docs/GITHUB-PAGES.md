# Publicação no GitHub Pages

Repositório: https://github.com/mateusotto/visitereboucas

URL prevista da hospedagem: https://mateusotto.github.io/visitereboucas/

O código-fonte fica em `main`; os arquivos estáticos publicados ficam em `gh-pages`. Atualizações locais não publicam automaticamente: é necessário executar um novo build e enviar a branch de publicação.

## Build

No PowerShell, com as dependências do projeto instaladas:

```powershell
$env:DEPLOY_BASE_PATH = '/visitereboucas/'
$env:DEPLOY_SITE_URL = 'https://mateusotto.github.io/visitereboucas/'
node node_modules/typescript/bin/tsc --noEmit
node node_modules/vite/bin/vite.js build --configLoader native
node scripts/prepare-github-pages.mjs
```

O build ajusta caminhos dos recursos públicos e metadados. O pós-build prepara manifesto, recursos locais do Sienna, `.nojekyll`, fallback e páginas de entrada para `/presentation/` e `/sale/`.

O desenvolvimento local continua com base `/` quando as variáveis acima não estão definidas. Não é necessário criar ou modificar arquivos `.env`.

Publicar somente o conteúdo de `dist` na raiz da branch `gh-pages`, preservando o histórico. Configurar Settings → Pages → Deploy from a branch → `gh-pages` → `/ (root)`.

Não enviar `node_modules`, `.tools`, `.env`, pastas de QA, capturas e arquivos de orquestração para o repositório. Nenhuma credencial é necessária no código do site.

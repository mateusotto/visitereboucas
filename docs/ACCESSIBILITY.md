# Acessibilidade — Visite Rebouças

Implementação local em 4 de dezembro de 2026. Sem publicação.

## Integração e licença

Sienna Accessibility **2.2.333**, última versão indicada pelo registro npm na consulta de implementação, licença MIT. O banner interno do arquivo distribuído identifica 2.2.332; o pacote consultado e fixado é 2.2.333. Não usar URLs sem versão para atualizações.

- Registro: https://registry.npmjs.org/sienna-accessibility/2.2.333
- Documentação: https://accessibility-widget.pages.dev/accessibility/
- Código/licença: https://github.com/bennyluk/Sienna-Accessibility-Widget
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- eMAG 3.1, referência complementar: https://emag.governoeletronico.gov.br/

O pacote npm é distribuído como código que se inicializa automaticamente e busca traduções/fontes na CDN. Foi mantida uma **adaptação local MIT**, preservando o painel, controles, efeitos e armazenamento do Sienna, com crédito e arquivo LICENSE. Não é uma API de customização oficial. As alterações são reproduzíveis pelo script `scripts/a11y/vendor-sienna.cjs`, que interrompe com erro se os trechos esperados do upstream mudarem.

Adaptações: recursos na mesma origem; acionador nativo convertido em button; idioma pt fixado; ampliação de texto reversível, com medição antes da aplicação e atualização após renderizações/resizes; limite de efeito visual ao conteúdo; correção do primeiro fechamento do painel; altura de linha 1,8. O adaptador TypeScript acrescenta semântica, teclado, foco, tradução dos nomes acessíveis, alinhamento de texto, régua touch, integração com redução de movimento/vídeo e prevenção de colisão com banner/toolbars. Nenhuma alteração na CSP, assinatura, serviço pago ou dependência de produção adicional.

O tarball npm foi obtido com `npm pack sienna-accessibility@2.2.333`: SHA-1 `f6232164af9ba5fa4e42d875e9674b128528e7ac`; integridade `sha512-sppBWvCSXyBzenSPSnWulJ8cfzh2sLrSvU+8/PE4gq/1YNiOUkuebdrxXhIE36LaDSM7OJMQRqLUdQNecrwueg==`.

## Arquivos e reutilização

- `src/accessibility/config.ts`: idioma, cor, família tipográfica, posição, dimensões, margens, versão/URL e ferramentas.
- `src/accessibility/AccessibilityWidget.tsx`: montagem única, fora do suspense das rotas; suporta StrictMode sem duplicação.
- `src/accessibility/integration.ts`: adaptação do painel nativo e complementos.
- `src/accessibility/useAccessibleReducedMotion.ts`: integra a preferência ao Motion da home.
- `src/styles/accessibility.css`: tema isolado e adaptações condicionais de texto ampliado.
- `src/main.tsx`: montagem global para home, `/presentation`, `/sale`.
- `public/vendor/sienna-2.2.333/`: distribuição local, licença, português e fonte de leitura.
- `scripts/a11y/`: reprodução da adaptação e verificações em Chromium via CDP.

Correções nativas: `Header.tsx` preserva o texto visível no nome acessível; `QuickPlaces.tsx` usa o conteúdo completo como nome; `OpenCityMap.tsx` distingue regiões e disponibiliza os 42 pontos em lista textual com os mesmos filtros; `presentation/presentation.css` melhora contraste dos cinco números de investimento. `App.tsx` respeita também a redução de movimento selecionada no widget. Indicadores de foco e prefers-reduced-motion são atendidos pelo CSS, mesmo com as ferramentas desativadas.

## Ferramentas disponíveis

Texto de 10% a 200%, destaque de títulos e links, fonte de leitura facilitada, espaçamento de letras e linhas, alinhamento original/esquerda/centro/direita, escala de cinza, saturação baixa/alta, contraste alto/claro/escuro, guia de leitura, cursor ampliado e interrupção de animações/vídeos. O cursor ampliado só é exibido para dispositivos com ponteiro preciso. No touch, o guia usa régua fixa central; no desktop acompanha o ponteiro e aceita Alt + ↑/↓ com o painel fechado.

As preferências Sienna usam `asw-user-settings`; o alinhamento usa `visite-accessibility-v1`. Persistem em localStorage entre atualizações e páginas. Com armazenamento bloqueado, não há garantia de persistência; o alinhamento continua em memória e o Sienna tem seu fallback de cookie. Restaurar remove os efeitos e recupera os estilos de tamanho originais, sem deixar tamanhos inline fixados pelo widget. Ferramentas não solicitadas, links externos de ferramentas e perfis do pacote não são apresentados.

O botão tem 52 × 52 px, margem de 24 px no desktop e 12 px no mobile. Sobe quando necessário para liberar o banner do Natal Luz e as barras das apresentações. O painel tem foco inicial no fechamento, ciclo de Tab/Shift+Tab, Escape, fundo inerte e retorno do foco ao acionador.

## Validação e auditoria

Evidências em `docs/qa/accessibility-057/`. Execuções no build de produção servido em `http://127.0.0.1:4173`, Chromium headless. TypeScript e build Vite aprovados.

| Verificação | Resultado |
| --- | --- |
| axe-core 4.14.1, home completa após revelar seções | 0 violações detectadas |
| axe, `/presentation` e `/sale` | 0 violações detectadas |
| axe, painel aberto | 0 violações detectadas |
| axe, modal de destino e quadro de locais | 0 violações detectadas |
| axe, menu mobile aberto | 0 violações detectadas |
| 1440, 768 e 390 px | Painel dentro da tela, sem overflow horizontal |
| Enter/Space, Tab, Escape | Abertura, controles, ciclo de foco, fechamento e retorno aprovados |
| 14 efeitos Sienna + alinhamento | Estado e efeito renderizado verificados; reset aprovado |
| Texto 200% | Tamanho efetivamente duplicado; hero flui sem corte no topo em 1440/390 |
| Persistência | Reload e navegação home → presentation → sale → home preservam tamanho/preferência |
| Mapa | 42 pontos disponíveis sem exigir interação com o canvas |
| Touch | Régua de leitura funcional; cursor não oferecido |
| Banner mobile | 12 px entre acionador e banner; margem original volta após fechamento |
| Recursos do widget | JavaScript, tradução e fonte locais; sem CDN necessária |

Antes: axe identificou quatro nomes que não continham todo o texto visível na home e cinco casos de contraste na apresentação. Na verificação que revela todo o conteúdo foi corrigida também a duplicidade de nome de região do mapa. Não foram necessárias alterações adicionais em textos alternativos ou hierarquia da home nos cenários automatizados executados.

Lighthouse 13.7.0, emulação mobile, amostras locais antes/depois:

| Métrica | Antes | Depois |
| --- | ---: | ---: |
| Acessibilidade | 100 | 100 |
| Desempenho | 76 | 75 |
| FCP | 906 ms | 904 ms |
| LCP | 7.881 ms | 8.029 ms |
| TBT | 59,5 ms | 57 ms |
| CLS | 0,000015 | 0,000015 |

São amostras de laboratório local, sujeitas à variação de CPU/rede; a diferença de um ponto não permite concluir estabilidade de produção nem regressão estatisticamente demonstrada. O score de acessibilidade 100 da linha de base já coexistia com o achado de nome acessível, que não penalizava a nota. Por isso também são fornecidos os relatórios axe e os testes funcionais.

O JS principal passou de 408,45 para aproximadamente 418,79 kB (gzip de 129,38 para 132,64 kB). Sienna separado: 66,64 kB, aproximadamente 21,46 kB gzip quando a hospedagem oferecer compressão. A fonte WOFF, 86,26 kB, é solicitada apenas ao ativar a fonte facilitada. O widget não bloqueia o parser; nenhuma biblioteca de auditoria integra o bundle do produto. O LCP próximo de 8 s já existia antes e merece uma avaliação de mídia separada.

### Reprodução

Ferramentas de auditoria temporárias, fora do package.json do produto: axe-core 4.14.1 e Lighthouse 13.7.0 em `%TEMP%/visite-a11y-tools`. Os scripts pressupõem Chromium já disponível em `%LOCALAPPDATA%/ms-playwright/chromium_headless_shell-1243/`.

1. `node node_modules/typescript/bin/tsc --noEmit`
2. `node node_modules/vite/bin/vite.js build --configLoader native`
3. `node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4173`
4. `node scripts/a11y/functional.cjs`
5. `node scripts/a11y/interactions.cjs`
6. `node scripts/a11y/audit.cjs after`

Relatórios de máquina e capturas preservados em `docs/qa/accessibility-057`; não são prova de conformidade integral WCAG/eMAG. Leitura humana de toda a ordem/qualidade semântica, testes reais com NVDA/VoiceOver, navegadores/dispositivos físicos, documentos PDF, conteúdos audiovisuais e acessibilidade editorial de novos cadastros continuam exigindo revisão própria. Nenhum teste com leitor de tela real foi realizado nesta entrega.

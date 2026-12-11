# Refinamentos da home — 083

Codex implementa/integra; Pilar (Claude Code oficial) revisa; Prisma (Antigravity oficial) valida UX/browser. Usuario reautorizou expressamente a validacao.

Atalhos agora sao acoes de navegacao sem estado category, classe active ou aria-pressed. Eventos permanece disabled. Destaques usam titulo solicitado com Flame e mes de America/Sao_Paulo via Intl; timer limitado a um minuto, atualiza em focus/visibilitychange. Cards continuam a selecao editorial existente; nenhuma contagem/ranking/integracao de analytics inventada.

CityIntroduction recebe entrada curta de h2/paragraphs(.42s/.075stagger) com easing existente e reducedmotion do SO/widget; slideshow tambem respeita widget. Folhas mantem tres pontos da composicao aprovada: caule SVG estendido ate x0 e origem na borda (espelhado na direita); so o ramo interno inclina.

Setas das benzedeiras abaixo de copy/subtitulo. Removidos os textos visiveis Mapa ilustrativo e Perfis ficticios/imagensIA/mapageral conforme pedido expresso; mantidos alts Retrato ilustrativo e aria-label do track, link geral identificado como Abrir mapa de Reboucas. Nomes/fotos/dados nao alterados.

Historia e Cultura: Casa Amarela como destaque horizontal, Cristo e Tradicoes em dois blocos equivalentes com fotos e CTAs alinhados; mobile empilha. Copy/fatos existentes preservados. Exploracao inline mantida.

TravelDistance: seletor nativo de6cidades; contagem0->km ao entrarviewport ou trocar cidade; Motion .65s com cleanup .stop, texto imperativo emref, valorfinal sr-only polite, reducedmotion instantaneo. LinkGoogleMaps reflete origem selecionada.

Distancias aproximadas entre sedes municipais, verificadas em2026-12-09. Curitiba173km preserva guia aprovado /guia/descubra-reboucas.pdf (fontesrodoviarias variam172-174km). PontaGrossa111,Guarapuava128,Prudentopolis76,UniaodaVitoria106: https://www.transvias.com.br/distancias/reboucas-pr . Maringa392: https://br.distanciaskm.com/maring%C3%A1-rebou%C3%A7as/ . Metadados em src/data/travelOrigins.ts; nao sao dados de trafego ao vivo.

Validacao pendente. Sem dependencias novas ou deploy.

Revisao Pilar final aprovada; rotuloacessivel ajustado para incluir Como chegar (texto visivel). Titulo Destinos mais procurados e copy expressamente solicitada pelo usuario, sem nova fonteanalitica ou alteracao dos cards editoriais.

Polimento visual Codex apos captura390: unidadekm aproximada dos digitos; largura minima reservada no grupo todo em vez de reservar espaco vazio aposnumero. Seletor com min-height44px. Contagem e dados inalterados.


## Entrega e evidencias

TypeScript e build de producao aprovados. TesteNode do hook real transpilado passou12meses, viradaSaoPaulo, focus/visibility, timerlimitado ecleanup; prova MOT2027/qa/home-refine-083/month-check.txt. Pilar aprovou revisao tecnica e delta de nomeacessivel. Prisma retomou validacao expressamente autorizada, com evidencias1440/768/390 em D:/AI/Maestri/MOT2027/qa/home-refine-083/QA-REPORT.md e screenshots/. Codex inspecionou capturas desktop/tablet/mobile. Limitacoes e detalhes de navegador registrados no relatorio, sem equiparar fonte/build a render/publicacao.

Titulo mensal segue copy fornecida pelo usuario; os cards continuam selecao editorial e nao foi criada medicao de ranking. Distancias sao aproximadas, variam por rota, com fontes em travelOrigins.ts. Sem deploy.

Fechamento083-D1: espaco numero/km reduzido a8px, select com alvo44px e sem overflow em390/768. Enquadramento Cristo22% herdado foi preservado por decisao visual: figura inteira e bem enquadrada; a regra32% local nao prevalece. Nao houve alteracao de dados ou nova rodada de testes globais por esse polimento.

083-D2: correcao expressa do usuario, somente desktop>=1024. TravelDistance em grid2colunas: km naesquerda, seletor alinhadoesquerda na coluna direita diretamente acima de ateReboucas. Tablet/mobile mantem composicao aprovada.

083-D2 concluido: build/typecheck e QAdesktop1440 passaram. Leftdo seletor e descricao iguais989px; select44px; gapkm8px; zerooverflow. TrocaMaringa392/Curitiba173 eURLs corretas. Captura final1440-visit-planning-d2.png inspecionada porPrisma eCodex. Date e alteracoes stop-animations doQA restauradas ao estado anterior, sem zerar preferencias existentes. Sem publicacao.

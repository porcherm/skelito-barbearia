# Verificação técnica — skelito-barbearia

Data: 21/12/2026. Dependências do projeto de referência instaladas por npm ci --ignore-scripts; a mesma resolução de dependências foi reutilizada para testar o código independente dos projetos. O ZIP não inclui node_modules.

| Verificação | Resultado |
|---|---|
| npm run format | Executado |
| npm run lint | Aprovado |
| npm run typecheck | Aprovado (TypeScript strict) |
| npm run build | Aprovado |
| HTML estático gerado | Aprovado |
| Endpoints HTTP em servidor Next.js local | 10 respostas 200 |
| Páginas inspecionadas | 7 |
| Destinos internos válidos | 7 |
| Alvos externos auditados (sem iniciar contato) | 7 |
| Playwright / responsividade (site publicado no GitHub Pages) | Aprovado: 7 páginas, 7 links internos, 5 larguras, menu, filtros, contato cancelado e FAQ |
| Lighthouse | Não executado |

A inspeção do HTML compilado verificou H1 único, idioma pt-BR, existência das páginas destino dos links internos, alt em imagens, caminhos dos ativos, ausência de links externos diretos no modo demonstração, noindex/nofollow, robots com bloqueio geral e sitemap sem entradas. Esses checks não substituem inspeção visual, testes de teclado e navegador, auditoria WCAG ou verificação de performance.

## Playwright no GitHub Pages — 21/12/2026

A suíte tests.mjs foi executada em Chromium (Playwright) contra https://porcherm.github.io/skelito-barbearia/, versão publicada pelo workflow de Pages. Resultado: **aprovado** — 7 páginas, 7 links internos válidos, ausência de overflow horizontal em 320, 375, 768, 1024 e 1440 px, menu mobile, pesquisa, filtro, estado vazio, detalhes, FAQ, noindex/nofollow, robots com bloqueio geral, sitemap sem entradas e nenhum erro de JavaScript. A confirmação de contato foi cancelada; nenhuma mensagem foi enviada nem ligação iniciada.

Execução: BASE_URL=https://porcherm.github.io BASE_PATH=/skelito-barbearia npm test (com o tests.mjs do próprio repositório). BASE_PATH informa o subcaminho em que o Pages hospeda o site; sem a variável, o teste continua usando a raiz (localhost:3000), o que foi reconferido no agropet-ritter com build e npm start locais.

Correção: o teste comparava o texto da mensagem de WhatsApp com h1.innerText, que reflete o text-transform: uppercase do CSS ("CORTE MASCULINO" x "Corte masculino"). Passou a usar textContent. Falha era do teste, não do site.

## Limitações

- Lighthouse, auditoria WCAG, testes de teclado e revisão visual de screenshots não foram executados; nenhuma nota é reivindicada.
- npm run lint, typecheck e build seguem os resultados da tabela acima; o build de exportação estática (GITHUB_PAGES=true) também foi concluído pelo workflow de Pages.
- Alvos externos (WhatsApp/telefone) foram auditados sem iniciar contato.

### Como repetir no Windows

1. Localmente: npm ci e npm run build; em outro terminal, npm start; depois npx playwright install chromium e npm test (BASE_URL padrão http://localhost:3000).
2. Contra o GitHub Pages (PowerShell): $env:BASE_URL="https://porcherm.github.io"; $env:BASE_PATH="/skelito-barbearia"; npm test

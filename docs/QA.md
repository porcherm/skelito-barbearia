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
| Playwright / responsividade | Bloqueado pelo ambiente |
| Lighthouse | Não executado |

A inspeção do HTML compilado verificou H1 único, idioma pt-BR, existência das páginas destino dos links internos, alt em imagens, caminhos dos ativos, ausência de links externos diretos no modo demonstração, noindex/nofollow, robots com bloqueio geral e sitemap sem entradas. Esses checks não substituem inspeção visual, testes de teclado e navegador, auditoria WCAG ou verificação de performance.

## Limitação observada

O ambiente possui um wrapper /usr/bin/chromium, mas seu binário de destino está ausente. A prévia gerenciada também não iniciou porque adiciona parâmetros incompatíveis com o comando Next dev. Portanto, não foi possível concluir a execução do Playwright, gerar screenshots de QA ou confirmar visualmente o layout nas cinco larguras. O arquivo tests.mjs está incluído para executar em um ambiente local com Chromium disponível.

### Como concluir os testes no Windows

1. Execute npm ci e npm run build.
2. Em um terminal, execute npm start.
3. Em outro terminal, execute npx playwright install chromium e npm test.

A suíte cobre cinco larguras (320, 375, 768, 1024 e 1440 px), menu, pesquisa, filtro, estado vazio, detalhes, confirmação de contato e FAQ. Ela não deve enviar mensagens nem ligar para o estabelecimento. Caso aconteça um problema com o navegador, defina CHROME_PATH com o executável de uma instalação Chromium compatível.

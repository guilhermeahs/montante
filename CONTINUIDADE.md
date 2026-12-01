# Estado atual do Montante

10/11/2026 · branch `main`. O Montante está organizado em Início, Simular, Investir e Aprender. Configurações abre Dados e demonstração.

`npm start` executa o servidor estático local em Node.js, no endereço `http://127.0.0.1:4178`. A aplicação roda no navegador.

# Reorganização da experiência

1. **Auditoria e checkpoint.** Base `d3dc3c5` conferida na `main` e no GitHub. As páginas dos dois PDFs foram revistas. `npm run lint`, 24 testes unitários e os três smoke tests no Edge passaram. As nove URLs diretas e o botão Voltar abriram as telas esperadas. A interface de origem descartava entradas ainda não calculadas ao sair do Simulador.
2. **Navegação principal.** Início, Simular, Investir e Aprender agrupam as telas existentes. Configurações abre `#dados` fora do menu principal. Os nove hashes anteriores continuam válidos, com aliases `#simular` e `#investir`. Os quatro smoke tests passaram no Edge, com foco, estados ativos, Voltar/Avançar e seis larguras cobertos no teste de navegação.
3. **Início.** Duas jornadas com CTAs para juros compostos e Mercado simulado, gráfico calculado pelo motor existente e três passos de apoio. Navegação, Simular e Investir passaram no Edge. As capturas de 360 e 1440 px confirmaram o contraste e os dois CTAs na área inicial após o ajuste de espaçamento mobile.
4. **Simular e Investir.** O Simulador conserva os campos editados ao voltar de Metas e pode enviar os valores calculados ao Comparador. Investir abre uma visão geral com patrimônio, saldo, resultado e uma primeira ação para carteira vazia. A cotação de um ativo abre em diálogo na lista ou na carteira e devolve o foco à origem. No Edge passaram os fluxos de rascunho, valor de referência, compra, recarga, venda parcial, filtros, relógio e extrato.
5. **Aprender e Configurações.** `#aprender` concentra conceitos e busca, e `#quiz` tem navegação própria e respostas persistidas. Configurações mantém `#dados`, com backup, demonstração, tema e restauração confirmada. Navegação, Aprender e dados passaram no Edge, incluindo retorno ao glossário, persistência do quiz e importação/exportação.
6. **Regressão final.** Passaram a checagem de sintaxe, os 24 testes unitários e os quatro smoke tests no Edge. Foram abertas dez telas em seis larguras, com teclado, hashes anteriores, aliases, Voltar/Avançar, contraste dos CTAs nos dois temas, movimento reduzido e um estado v3 existente intacto. README, AGENTS e documentação técnica foram atualizados.
7. **Gráficos e celular.** Gráficos receberam escala em reais, marcadores por série e valores do período selecionado. A interação funciona por toque, arraste, botões e teclado. Em telas estreitas, Simular leva ao resultado e as tabelas de Mercado e posições mantêm o código do ativo visível durante a rolagem horizontal. Lint, 24 testes unitários, quatro smoke tests e o smoke de toque em 360 e 390 px passaram no Edge.
8. **Textos de negociação.** O detalhe do ativo usa “Comprar” e as confirmações de compra e venda explicam que a operação movimenta saldo virtual. Foram validados a compra, a venda parcial, o saldo e o extrato no Edge, além do lint e dos 24 testes unitários.

# Atualização 2

1. **Categorias do Mercado.** Ações abre por padrão. FIIs, ETFs e Criptomoedas têm controles nativos, contagens do catálogo e explicações próprias. Busca, ordenação e favoritos continuam na troca de categoria. Lint, 34 testes do Node e os smoke tests de Investir, navegação e toque passaram. Próximo marco: simplificar Metas.
2. **Metas por aporte.** Valor e prazo bastam para calcular. A opção Salvar esta meta aceita nome opcional. O motor e o backup v5 foram preservados. Lint, 35 testes do Node e os smoke tests de Educação e Projeções passaram. A meta de R$ 300 mil em 36 meses a 0% retornou R$ 8.333,34 por mês. O teste no Edge abriu e editou uma meta do estado v4. Próximo marco: explicações de risco.
3. **Linguagem de risco.** O detalhe do ativo explica a classe e mostra a maior oscilação diária observada nos últimos 30 dias simulados. A Visão geral prioriza o patrimônio e o glossário contextual explica os números. O quiz inclui o saldo a receber. Lint, 35 testes do Node e os smoke tests de Investir, Educação, toque e Desafios passaram. Próximo marco: relógio e datas de crédito.
4. **Relógio e carteiras.** A ordem suspende somente o avanço automático. Fechar a ordem libera o relógio e respeita a preferência de pausa da outra aba. O crédito da venda tem data no diálogo, na Carteira principal e no Mercado. A rodada usa o próprio saldo. Lint, 35 testes do Node e os smoke tests de relógio, Investir, risco e Desafios passaram. Próximo marco: polir categorias e conferir a regressão final.
5. **Polimento mobile.** A seleção de categoria usa uma grade 2×2 com alvos de pelo menos 48 px, contagens separadas e foco de teclado. Metas leva o foco e a rolagem ao resultado, com opção de salvar ao lado do aporte calculado. Lint (48 arquivos), 35 testes do Node e oito smoke tests locais no Edge passaram. Foram abertas 11 telas em seis larguras e conferidas capturas de Mercado, Metas e Visão geral. Próximo passo: validar a revisão em uma prévia do Pages.

# Módulos concluídos

**Controles com a identidade Montante.** Categorias, ordenação, cenário, velocidade, período de gráfico, tema e exposição usam opções visíveis com rádios nativos e estilo compartilhado. Favoritos e as opções de gráfico usam caixas estilizadas. O estado e as regras financeiras foram preservados. O teste no Edge cobriu toque em 360 e 390 px, teclado, temas, ordenação e filtros.

- Mercado com risco (`#mercado`, `#carteira`, `#painel`). O cenário padrão combina oscilações gerais, por categoria e por ativo, com períodos de turbulência sorteados pela semente. Novas ordens cobram 0,10% de taxa simulada. O valor líquido da venda fica a receber até o dia seguinte. A Visão geral explica concentração, maior queda recente e taxas pagas.
- O modo Desafios históricos saiu de Investir. Links para `#desafios-historicos` abrem o Mercado simulado. O estado anterior continua compatível com backups, com a rodada separada do extrato.

- Início (`js/pages/inicio.js`) com CTAs e gráfico do protótipo.
- Simulador (`js/pages/simulador.js`) com juros compostos, comparação de juros simples, tabela, gráfico interativo, cenários salvos e CSV.
- Comparador (`js/pages/comparador.js`) com taxas editáveis, três modalidades e inclusão opcional da taxa de uma simulação salva.
- Motor (`js/core/financial-engine.js`) com aporte ao fim do mês e conversão efetiva anual/mensal. Persistência local versionada em `js/services/storage.js`.
- Mercado (`js/pages/mercado.js`, `market-engine.js`, `market-provider.js`) com 18 ativos, filtro, favoritos, histórico e relógio reproduzível.
- Minha carteira e Visão geral (`js/pages/carteira.js`, `painel.js`) com ordens fictícias, valor a mercado, resultados, distribuição, extrato e CSV.
- Dados e demonstração (`js/pages/dados.js`, `js/services/demo.js`) com exemplos, importação/exportação JSON e restauração.
- Metas e cenários (`js/pages/metas.js`, `js/core/planning.js`) com metas editáveis, aporte necessário, inflação e análise de sensibilidade.
- Aprender (`js/pages/aprender.js`, `js/data/educacao.js`) com glossário e quiz persistido. Tema claro padrão e escuro opcional em Dados e demonstração.

# Módulos em andamento

Os seis marcos da reorganização foram implementados e validados localmente. A próxima etapa é o ensaio de uso com o público da apresentação.

# Próximas tarefas por prioridade

1. Abrir **Investir → Mercado simulado** em um celular físico. Tocar nas quatro categorias, comprar, vender e observar a data do crédito. Em **Simular → Metas e cenários**, informar R$ 300 mil e 36 meses para conferir R$ 8.333,34 por mês sem rendimentos.
2. Fazer a verificação manual com leitor de tela, incluindo navegação secundária, gráfico e diálogos.
3. Conferir no aparelho físico a rolagem dos gráficos, a interação por toque e os controles das tabelas.

# Contratos e arquitetura

Leia `docs/ARQUITETURA.md`, `docs/REGRAS_FINANCEIRAS.md`, `docs/REFERENCIAS.md` e `docs/DADOS_HISTORICOS.md`. Projeções usam taxa mensal percentual. A carteira é derivada do extrato em centavos, com preços congelados. O estado v5 preserva a chave `montante.state` e os hashes existentes. Backups v1 a v4 migram sem recalcular operações antigas. O crédito das vendas novas é derivado do dia simulado e do extrato.

# Bugs e limitações conhecidos

Os dados salvos ficam vinculados ao navegador e à origem HTTP. O relógio automático depende de uma aba visível. O histórico de cotações conserva até 366 pontos diários. Renda fixa é explorada no Comparador. Testes com leitor de tela, usuários e celulares físicos seguem pendentes.

# Testes executados

**Taxas da apresentação de 10/11/2026.** O Comparador usa referências datadas e mostra taxas mensais e anuais equivalentes. Poupança de 0,5936% no aniversário de 10/11, CDB de 100% do CDI com 13,65% a.a. no dado de 09/11 e meta Selic de 13,75% a.a. O simulador mantém o exemplo acadêmico de 0,8% a.m. As fontes estão nos cartões do Comparador.

**Investir simplificado e detalhes de ativos.** Investir fica com Visão geral, Mercado simulado e Minha carteira. O detalhe mantém o X visível ao rolar e fecha por clique ou toque fora e por Escape, com foco de volta ao ativo. A Carteira mostra a quantidade abaixo do código e também no topo do detalhe. Lint, 35 testes do Node e os smokes locais de navegação, Investir, relógio, risco e mobile passaram. A rodada legada foi preservada ao abrir o endereço antigo. Toque e rolagem foram verificados a 360 e 390 px.

**Replay do dólar sem revelar o episódio.** O resultado abre um novo sorteio entre os dois recortes históricos versionados. Durante o replay, o título é neutro e o gráfico e as ordens usam dias numerados. O evento e as datas reais aparecem na conclusão. O smoke local validou os dois recortes, incluindo cotações e conversões, ausência do título e das datas antes do resultado e a revelação ao terminar. Lint e 35 testes do Node passaram.

**Posição visível nos Desafios históricos.** O resumo no topo mostra as unidades da cesta ou os dólares na posição. Nos replays, o caixa continua em reais e tem uma conversão informativa pela PTAX do dia, separada dos lotes comprados. Lint, 35 testes do Node e os smokes de navegação e Desafios passaram localmente. O smoke validou atualização após compra, venda parcial e total, conversão após avanço de dia e restauração por backup em 360 e 390 px.

**Venda total nos Desafios históricos.** A página identifica a rodada em andamento ou a última rodada concluída. O atalho Nova rodada surpresa leva ao sorteio, e a confirmação inicia do Dia 0 com uma carteira própria. Vender tudo usa o mesmo motor da venda parcial e confirma o total antes de negociar. Quando a rodada termina ou a posição zera, a tela explica a indisponibilidade. Lint, 35 testes do Node e o smoke dos Desafios em 360 e 390 px passaram localmente, incluindo retorno à rodada salva, compra, venda parcial e total, cancelamento, replay e backup.

Mercado com risco passou no lint (47 arquivos), nos 34 testes do Node e em sete smoke tests locais no Edge. O fluxo novo cobriu duas vendas no mesmo dia, taxa, recarga, outra aba, compra bloqueada até a liberação do saldo e reinvestimento com toque em 360 e 390 px. A navegação cobriu 11 telas em seis larguras.

Desafios históricos passou no `npm run lint` (46 arquivos), `npm test` (29 testes) e nos smoke tests locais no Edge. O fluxo novo cobriu toque em 360 e 390 px, gráfico restrito aos dias revelados, compra, venda, pausa, recarga, resultado, replay PTAX e backup. Navegação passou em 11 telas e seis larguras. Mercado simulado preservou as operações da carteira. As 44 cotações versionadas foram comparadas com a série do Banco Central.

24 testes unitários passaram e a checagem de sintaxe cobriu 40 arquivos JavaScript. Os quatro smoke tests passaram no Edge em 360, 390, 601, 768, 1024 e 1440 px, sem erros no console ou recursos ausentes. A referência de R$ 1.000 mais R$ 500 por mês, a 0,8% por 60 meses, continuou dando R$ 39.924,92 de montante, R$ 31.000,00 investidos e R$ 8.924,92 de juros. Os testes cobriram compra, venda parcial, extrato, recarga e backup. As capturas confirmaram as duas jornadas do Início e a leitura dos principais fluxos em desktop e mobile. Comandos em `docs/TESTES.md`.

# GitHub

Os marcos da reorganização foram enviados à `main`, incluindo Aprender e Configurações em `ecda377`. O checkout usa Git Credential Manager. Use `git status -sb`, `git log --oneline -6` e `git ls-remote origin refs/heads/main` para confirmar o commit de validação final.

# Publicação

Em 10/11/2026, o Comparador com taxas de referência mensais e anuais do commit `b20a6cb4f5275f9093f71b69a23a1a3b9e03432c` foi publicado. Lint, 35 testes do Node e o smoke de Projeções passaram localmente, na prévia e em produção. Os 35 arquivos públicos correspondem ao pacote validado. [Comparador](https://montante-educacao.pages.dev/#comparador) · [Prévia](https://347126e5.montante-educacao.pages.dev/#comparador) · [Deploy](https://308c25d8.montante-educacao.pages.dev/#comparador).

Em 10/11/2026, a revisão `aecfe31a1192b14c8f17ef910c8f37ec750d7ba1` foi publicada com Investir simplificado, quantidade em destaque e fechamento do detalhe do ativo pelo X, Escape ou toque fora. Navegação, Investir e mobile passaram no Edge em prévia e produção. Os 35 arquivos do domínio público correspondem ao pacote validado. [Prévia](https://a37febfd.montante-educacao.pages.dev/) · [Produção](https://fad0e4ff.montante-educacao.pages.dev/#carteira).

Em 10/11/2026, a revisão `9e764873ced2088fdf9a334325663c631ef7f652` publicou o resumo de quantidade, caixa e posição nos Desafios e o sorteio do replay do dólar com identificação do episódio só no resultado. O smoke passou em prévia e no domínio público, com toque emulado em 360 e 390 px. Os 36 arquivos públicos correspondem ao pacote validado. [Prévia](https://ea377f06.montante-educacao.pages.dev/) · [Produção](https://c5baa5b8.montante-educacao.pages.dev/#desafios-historicos).

Em 10/11/2026, a revisão `43d7815d663ffedcf9a6412805576b4e8d09bc78` adicionou Vender tudo e distinguiu a rodada salva de um novo sorteio. O smoke dos Desafios passou em prévia e no domínio público por HTTPS com toque emulado em 360 e 390 px. Os 36 arquivos de produção correspondem ao pacote validado. [Prévia](https://14c3966d.montante-educacao.pages.dev/) · [Produção](https://3a0cac23.montante-educacao.pages.dev/#desafios-historicos).

Em 10/11/2026, a Atualização 2 e os controles redesenhados do commit `478b3e7cd8e444378115a45f257810534da5517b` foram publicados em produção após a validação no Edge da prévia. Os 36 arquivos do domínio público correspondem ao pacote validado. Seis smoke tests passaram no domínio público, incluindo categorias, ordenação, favoritos, crédito, projeções, tema e Desafios. O toque foi testado em 360 e 390 px emulados. [Prévia dos controles](https://4ab451a1.montante-educacao.pages.dev/) · [Deploy de produção](https://9fbe93ad.montante-educacao.pages.dev/) · [Mercado simulado](https://montante-educacao.pages.dev/#mercado).

Em 10/11/2026, a primeira revisão da Atualização 2 (`06fcaa9b689e3dd1ea0b54d188ceedc84c3b58be`) passou em prévia. Investir, Metas e Educação, relógio, toque, crédito de vendas e Desafios passaram no Edge por HTTPS. [Prévia da primeira revisão](https://63f695d2.montante-educacao.pages.dev/).

Em 10/11/2026, o Mercado com risco do commit `f29213cebe1861770cfb8e02ca0223642504265a` foi enviado à `main` e publicado no Cloudflare Pages. O teste de risco, a regressão de Investir e os Desafios históricos passaram na prévia e em produção no Edge. Duas regressões públicas iniciadas logo após o deploy expiraram e passaram em sessões novas. Os 36 arquivos no endereço público conferem com o pacote validado. [Prévia](https://c935055f.montante-educacao.pages.dev/) · [Deploy de produção](https://52aed73b.montante-educacao.pages.dev/) · [Mercado simulado](https://montante-educacao.pages.dev/#mercado).

Em 10/11/2026, as rodadas surpresa do commit `eb5894c80bebda96164f7bef3be15f3357500e43` foram enviadas à `main` e publicadas no Cloudflare Pages. O fluxo de Desafios históricos, com toque emulado em 360 e 390 px, e a regressão de Mercado, Carteira, Visão geral e Dados passaram no Edge por HTTPS na prévia e em produção, sem erros de console ou respostas HTTP de erro. O HTML, o CSS, a página do desafio e as cotações no endereço público conferem com o pacote publicado. [Prévia](https://14a2a6dd.montante-educacao.pages.dev/) · [Deploy de produção](https://a91d6cb5.montante-educacao.pages.dev/) · [Desafios históricos](https://montante-educacao.pages.dev/#desafios-historicos).

Em 10/11/2026, os rótulos de negociação do commit `74916e4ac0a5dfb49e1f6ed0c3fdf549f377ddc7` foram publicados na produção do Cloudflare Pages. O fluxo de compra, venda parcial, saldo e extrato passou por HTTPS no Edge, sem erros no console. [Deploy dos rótulos de negociação](https://7a3c849b.montante-educacao.pages.dev/).

Em 10/11/2026, a reorganização e os ajustes de gráficos e celular do commit `86b548e949d9a7ada7c214509322e4fd3a3f9821` foram publicados na branch de produção `main` do projeto `montante-educacao` no Cloudflare Pages. O [endereço público](https://montante-educacao.pages.dev/) respondeu com os arquivos da revisão, e os cinco smoke tests passaram por HTTPS no Edge, incluindo toque emulado, sem erros no console. A [URL específica do deploy](https://dec647d5.montante-educacao.pages.dev/) identifica esta publicação.

O projeto usa upload direto. Para publicar uma nova revisão, gere o pacote a partir da raiz do repositório e envie o ZIP pelo painel do projeto, em **Create a new deployment → Production**.

```sh
git archive --format=zip --output=../Montante-publicacao.zip HEAD index.html css js assets LICENSE
```

# Como continuar com a próxima conta

Abra este checkout, leia README e AGENTS, rode `git status -sb` e `git fetch origin` para conferir a revisão remota. Se a árvore estiver limpa e houver avanço remoto linear, rode `git pull --ff-only`. Em seguida, execute `npm test` e `npm start`. Abra `http://127.0.0.1:4178/#dados` para o roteiro de demonstração e siga a primeira tarefa pendente.

# 01/12/2026 — Planejamento pessoal
Novas rotas #saude-financeira e #liberdade-financeira na jornada Planejar. O índice didático pondera poupança (40%), reserva (35%) e dívidas (25%). O plano estima patrimônio-alvo por retirada anual e acumulação em termos reais, até 600 meses, com comparação de aportes. A sobra do diagnóstico pode ser transferida ao plano. Dados pessoais ficam somente em memória da aba, sem alterar o estado v5 ou backups. Sem PDF, backend ou alterações no mercado virtual. Publicado em 01/12/2026 no Cloudflare Pages. Prévia: https://2987125e.montante-educacao.pages.dev/; produção: https://7bee8e52.montante-educacao.pages.dev/. Smoke de Planejamento passou localmente, na prévia e no domínio público (1440, 390 e 360 px); lint de 50 arquivos e 40 testes passaram.
---
id: relatorio-do-assistente-pelo-muse
titulo: "ver o relatório do Assistente de IA e ligar ou desligar o Assistente pelo Muse"
publico:
  - admin
modulo: assistente
categoria: admin
aba: nao-se-aplica
tipo_problema:
  - operacao
  - o que perguntaram ao assistente
  - pedir ao muse o relatório do assistente
  - desligar o robô do site pelo whatsapp
tags:
  - assistente
  - ia
  - whatsapp
  - ver
  - ligar
  - desligar
  - numeros
status: rascunho-documental
revisado_em: 2026-12-18
validacao: docs-e-codigo
videos: []
---

## objetivo
Saber pelo WhatsApp, conversando com o Muse, o que os visitantes perguntam ao Assistente de IA do site, e ligar ou desligar o Assistente sem abrir o painel.

## pré-requisitos
- Ser administrador do portal e ter o Muse conectado em `Aplicativos conectados` (menu, parte `Sistema`). [guia=menu:/painel/aplicativos-conectados]
- Não é preciso reconectar: o Muse já tem a permissão.

## passos

1. Mande ao Muse: "Como foi o Assistente de IA do site esta semana?" (ou "no último mês", ou "nos últimos 90 dias").
2. Ele responde quantas perguntas houve, quantas tiveram resposta e quantas não, as seções, categorias, cidades e palavras mais buscadas.
3. Para ler as perguntas, peça: "Mostra as perguntas que ficaram sem resposta". Vêm as 5 últimas sem resposta e as 5 mais recentes, cortadas se forem longas.
4. Para tirar o Assistente do site: "Desliga o Assistente de IA do site". Para voltar: "Liga o Assistente de IA do site". O Muse mostra o resumo e pede o "sim".

## resultado esperado
O relatório traz os mesmos números da tela `Assistente de IA` do painel. Depois do "sim", o círculo de atendimento some do site (ou volta) em poucos minutos.

## desvios
- As perguntas não vêm no relatório se você não pedir: são escritas por qualquer visitante, e o Muse só as mostra a pedido, poucas e cortadas. Para ver todas, use a tela `Assistente de IA` do painel: veja [Assistente de IA](assistente-de-ia-do-portal.md).
- Das perguntas impróprias o Muse mostra só a quantidade. O texto delas não é guardado.
- Na versão Padrão o Assistente não liga, nem pelo Muse nem pelo painel. Desligar é sempre possível.
- Ao ligar, se a conta do ChatGPT estiver desconectada, o Muse avisa: o Assistente só responde depois de conectar a conta em `Configurações`.

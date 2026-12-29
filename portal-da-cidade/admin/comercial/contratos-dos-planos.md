---
id: contratos-dos-planos
titulo: "contratos dos planos: pedir o aceite, ajustar o texto e ver quem aceitou"
publico:
  - admin
modulo: financeiro
categoria: comercial
aba: Contratos
tipo_problema:
  - configuracao
  - ligar o contrato na contratação
  - mudar o texto do contrato
  - ver quem aceitou o contrato
  - baixar o contrato do cliente
  - criar contrato para um cliente
tags:
  - contratar
  - plano
  - cliente
  - ligar
  - desligar
  - editar
  - ver
  - empresa
  - cancelamento
  - restaurar
status: rascunho-documental
revisado_em: 2026-12-18
validacao: docs-e-codigo
videos: []
videos:
  - 1tBYdXTnjoQ
---

## objetivo
Fazer o cliente aceitar um contrato quando contrata um plano pago pela Área do Cliente, ajustar o texto desse contrato e ver quem aceitou. Há um contrato por categoria (Guia Comercial, Vagas, Classificados...): o nome do cliente, o plano, os benefícios e o valor entram sozinhos no texto. Não existe contrato montado para um cliente só.

## pré-requisitos
- Ter acesso de administrador ao painel do portal.
- Ter pelo menos um plano pago em `Meus Planos`. Plano grátis não tem contrato.
- Ter o CNPJ, a razão social e a cidade da sua empresa.

## passos

1. Na parte `Comercial` do menu, clique em `Contratos`. [guia=menu:/painel/contratos]
2. Em `Sua empresa no contrato`, clique em `Alterar`, preencha `Razão social`, `CNPJ` e a cidade (escolha na lista) e clique em `Salvar dados da empresa`. Isso é feito uma vez só.
3. Ligue a chave `Pedir aceite do contrato na contratação`.
4. Para ler ou mudar o contrato de uma categoria, clique em `Ver e editar` ao lado dela.
5. Mude o texto. Os `Campos automáticos` (nome do cliente, plano, valor...) entram onde o cursor estiver com um clique, ou arrastando o bloco até o ponto do texto.
6. Clique em `Salvar contrato`.
7. Para ver quem aceitou, clique no número de aceites ao lado da categoria. Em cada linha, o botão `PDF` baixa o contrato aceito.

## resultado esperado
Com a chave ligada, quem contrata um plano pago lê o contrato e marca "Li e aceito" antes de pagar, e recebe o PDF por e-mail. O aceite aparece na lista da categoria com a data e o plano.

## desvios
- O texto mudado vale só para quem contratar depois. Os contratos já aceitos não mudam.
- Para desfazer as suas mudanças, clique em `Voltar ao texto padrão`. O texto ajustado é apagado e não volta.
- Sem os dados da empresa, a chave não liga: preencha `Sua empresa no contrato` primeiro.
- `CNPJ inválido`: confira os números.
- O contrato é só documento: não muda preço, cobrança nem fatura do plano.
- Para pôr um plano para um cliente, use `Meus Clientes`. O contrato é aceito pelo cliente quando ele mesmo contrata pela Área do Cliente.
- Também dá para fazer tudo isso conversando com o Muse no WhatsApp: veja [mudar os contratos pelo Muse](contratos-pelo-muse.md).

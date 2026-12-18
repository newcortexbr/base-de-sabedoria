---
id: contratos-pelo-muse
titulo: "mudar os contratos dos planos pelo Muse, no WhatsApp"
publico:
  - admin
modulo: financeiro
categoria: comercial
aba: Contratos
tipo_problema:
  - configuracao
  - pedir ao muse para mudar o contrato
  - pedir ao muse o pdf do contrato
  - muse não mexe no contrato
  - muse recusou a mudança do contrato
tags:
  - whatsapp
  - assistente
  - ia
  - contratar
  - editar
  - ligar
  - desligar
  - restaurar
  - ver
  - conectar
status: rascunho-documental
revisado_em: 2026-12-18
validacao: docs-e-codigo
videos: []
---

## objetivo
Cuidar dos contratos dos planos conversando com o Muse no WhatsApp: ver como estão, ler e mudar o texto de uma categoria, voltar ao texto padrão, ligar ou desligar o pedido de aceite, mudar os dados da sua empresa, ver quem aceitou e pegar o PDF de um contrato aceito.

## pré-requisitos
- Ser administrador do portal e ter o Muse conectado em `Aplicativos conectados` (menu, parte `Sistema`). [guia=menu:/painel/aplicativos-conectados]
- Quem conectou o Muse antes de 18/12/2026 escolhendo só algumas permissões precisa desconectar e conectar de novo, deixando marcada a permissão de contratos. Quem conectou com todas as permissões não precisa fazer nada.

## passos

1. Para ver como estão, mande ao Muse: "Como estão os contratos do portal?". Ele diz se o aceite está ligado, os dados da empresa e, para cada categoria, se o texto é o padrão ou o seu e quantos clientes aceitaram.
2. Para ler um contrato: "Me mostra o contrato do Guia Comercial".
3. Para mudar: "Muda a cláusula de cancelamento do contrato do Guia: o cliente avisa com 30 dias". O Muse mostra as linhas que saem e as que entram e pede o "sim".
4. Para desfazer as mudanças: "Volta o contrato do Guia ao texto padrão". Ele avisa que o texto ajustado não volta mais e pede o "sim".
5. Para ligar ou desligar: "Liga o pedido de aceite do contrato na contratação". Ele mostra a empresa que entra no contrato e pede o "sim".
6. Para os dados da empresa: "Muda a razão social da empresa do contrato para Fulano Ltda" (ou o CNPJ, ou a cidade). Ele pede o "sim".
7. Para ver quem aceitou: "Quem aceitou o contrato?" ou "O cliente Padaria Central aceitou o contrato?". Depois: "Me manda o PDF do contrato dele".
8. Confira cada resumo antes de responder "sim". Sem o "sim", nada muda.

## resultado esperado
O Muse confirma cada mudança, e ela aparece também na tela `Contratos` do painel. Texto, texto padrão e dados da empresa valem para quem contratar depois; os contratos já aceitos não mudam.

## desvios
- "A mudança é grande demais para conferir": o Muse só aceita mudanças que dá para mostrar inteiras (até 40 linhas). Peça uma parte de cada vez, ou mude pela tela: veja [contratos dos planos](contratos-dos-planos.md).
- Ligar o pedido de aceite sem os dados da empresa é recusado: peça antes para mudar a razão social, o CNPJ e a cidade.
- O link do PDF é o mesmo que o cliente recebeu por e-mail e abre o contrato sem senha: não o encaminhe a outras pessoas.
- Não existe contrato montado para um cliente só. Para pôr um plano para um cliente, peça ao Muse "registra o plano X para o cliente Y".
- O Muse diz que não tem permissão para contratos: desconecte e conecte de novo em `Aplicativos conectados`.

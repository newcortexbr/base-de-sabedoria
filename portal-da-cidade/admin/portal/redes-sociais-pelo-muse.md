---
id: redes-sociais-pelo-muse
titulo: "ver e usar as redes sociais do portal pelo Muse, no WhatsApp"
publico:
  - admin
modulo: notícias
categoria: conteúdo
aba: Redes sociais
tipo_problema:
  - operacao
  - pedir ao muse para postar
  - pedir ao muse para ligar a postagem automática
  - colocar grupo do whatsapp pelo muse
  - post falhou e quero tentar de novo
  - muse não conecta instagram
tags:
  - rede social
  - whatsapp
  - grupo
  - publicar
  - automatico
  - ligar
  - desligar
  - assistente
  - noticia
status: rascunho-documental
revisado_em: 2026-12-19
validacao: docs-e-codigo
videos: []
---

## objetivo
Cuidar das redes sociais do portal conversando com o Muse (o assistente conectado ao ChatGPT): ver como estão, postar, tentar de novo o que falhou, ligar a postagem automática e escolher os grupos de WhatsApp. É o que se faz na tela `Redes Sociais` de `Notícias` do painel.

## pré-requisitos
- Ser administrador do portal e ter o Muse conectado em `Aplicativos conectados` (menu, parte `Sistema`). [guia=menu:/painel/aplicativos-conectados]
- Se o Muse disser que não tem a permissão de redes sociais, desconecte e conecte o Muse de novo no ChatGPT, deixando a permissão nova marcada.
- As contas (Instagram, Facebook, WhatsApp) já precisam estar conectadas no painel: o Muse não conecta.

## o que o Muse faz
- Ver quais redes estão conectadas (Instagram, Facebook, WhatsApp) e se alguma tem problema.
- Ver o que já foi postado e o que falhou.
- Postar agora uma notícia, um artigo ou uma vaga. Vaga só sai no WhatsApp. A postagem vai para o público e não tem como desfazer.
- Agendar para amanhã às 8h uma postagem que falhou.
- Ligar ou desligar a postagem automática. Exige a IA do portal conectada, e só sai o que for publicado depois de ligar. Também escolhe os canais e o estilo do card: Rota, Caixa alta, Colunista, Destaque ou Moldura.
- Pôr um grupo do WhatsApp para receber notícias, artigos ou vagas, com filtro (assuntos, especialistas, só vagas pagas), mudar o filtro de um grupo ou tirar o grupo da lista. Tirar da lista não apaga nada no WhatsApp.

Limites: até 5 grupos por tipo e 15 envios por grupo por dia.

## o que fica só no painel
- Conectar ou desconectar contas (login da Meta, QR Code do WhatsApp).
- Escolher a página do Facebook ou a conta do Instagram.
- Baixar ou recortar o card.

Veja [postar notícias e artigos sozinho no grupo do WhatsApp](../editorial/postar-nas-redes-sociais.md).

## passos

1. Diga ao Muse o que quer. Exemplos:
   - "Como estão as redes sociais do portal?"
   - "Posta a notícia Obra na praça no Facebook"
   - "Quais grupos de WhatsApp o número do portal tem?"
   - "Põe o grupo Esportes da Cidade para receber só as notícias de Esportes"
   - "Liga a postagem automática no WhatsApp"
2. Para ações que mudam algo, o Muse mostra uma prévia curta, só com números, e pede o "sim". Exemplo: "Prévia: noticia id 12; canais: Facebook - Post; quando: agora."
3. Para conferir os nomes (da notícia, do grupo), peça para ver antes: os nomes aparecem quando você pede para ver, não na prévia.
4. Responda "sim". Sem o "sim", nada é feito.

## resultado esperado
O Muse confirma. A postagem aparece na lista da tela `Redes Sociais` do painel, e a postagem automática, os grupos e os filtros ficam como você pediu.

## desvios
- Postar agora sai para o público na hora e não tem como desfazer: confira o número na prévia antes do "sim".
- Postagem com ícone vermelho (falhou): peça "Agenda para amanhã a postagem que falhou". Ela é tentada de novo às 8h.
- Não liga a postagem automática: a IA do portal precisa estar conectada em `Configurações`. Notícias já publicadas antes de ligar não saem sozinhas.
- Grupo que não cabe: o limite é 5 grupos por tipo e 15 envios por grupo por dia.
- Instagram sem conexão, conta errada ou card cortado: resolva pelo painel, o Muse não faz isso.

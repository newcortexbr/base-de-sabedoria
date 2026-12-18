---
id: radio-e-tv-pelo-muse
titulo: "mudar a rádio e a TV ao vivo pelo Muse, no WhatsApp"
publico:
  - admin
modulo: configurações
categoria: conteúdo
aba: Rádio e TV
tipo_problema:
  - configuracao
  - pedir ao muse para mudar a rádio
  - pedir ao muse para colocar a tv
  - muse não mexe na rádio e tv
  - muse recusou o link da tv
tags:
  - ao vivo
  - whatsapp
  - assistente
  - ia
  - ligar
  - desligar
  - link
  - logo
  - foto
  - conectar
status: rascunho-documental
revisado_em: 2026-12-18
validacao: docs-e-codigo
videos: []
---

## objetivo
Mudar a rádio e a TV ao vivo da página inicial conversando com o Muse no WhatsApp, sem abrir o painel: ver como estão, ligar, desligar, trocar nome, frequência, descrição, programa no ar, link do player, logo da rádio e foto da TV.

## pré-requisitos
- Ser administrador do portal e ter o Muse conectado em `Aplicativos conectados` (menu, parte `Sistema`). [guia=menu:/painel/aplicativos-conectados]
- Quem conectou o Muse antes de 17/12/2026 escolhendo só algumas permissões precisa desconectar e conectar de novo, deixando marcada a permissão de Rádio e TV. Quem conectou com todas as permissões não precisa fazer nada.
- O recurso Rádio e TV precisa estar liberado para o portal pela New Cortex.

## passos

1. Para ver como estão, mande ao Muse: "Como está o Rádio e TV do meu site?". Ele responde o que está no ar, os nomes e os links.
2. Para mudar, diga o que quer numa frase só. Exemplos: "Coloca a rádio Cidade FM, 98,5, com este link: https://..." ou "Muda o programa no ar da TV para Jornal da Manhã".
3. Para ligar ou desligar, diga: "Liga a rádio no site" ou "Desliga a TV do site".
4. Para trocar o logo da rádio ou a foto da TV, mande a imagem na conversa e diga: "Usa esta foto como logo da rádio". A imagem precisa ter no mínimo 200 × 200 px.
5. O Muse mostra um resumo de tudo o que vai mudar, com o valor de antes e o de depois, e pede o "sim". Confira e responda "sim". Sem o "sim", nada muda.

## resultado esperado
O Muse confirma a mudança e a página inicial do portal passa a mostrar a rádio e a TV como você pediu, em poucos minutos. A mudança aparece também na tela `Rádio e TV` do painel.

## desvios
- Ao ligar, o resumo mostra o que vai ao ar: na rádio, o servidor do áudio; na TV, o link da live. Se não for o que você esperava, não responda "sim".
- Link de TV de site que não é YouTube, Facebook, Twitch, Vimeo ou VoxTV é recusado pelo Muse. Cole esse link pela tela `Rádio e TV` do painel: veja [colocar a rádio e a TV ao vivo na página inicial do portal](radio-e-tv-ao-vivo.md).
- Tirar o logo ou a foto sem colocar outra no lugar só pelo painel, no botão `Remover`.
- O Muse diz que o recurso não está liberado: a liberação é feita pela New Cortex. Fale com o suporte.
- Alguém mudou a rádio ou a TV no painel entre o resumo e o seu "sim": o Muse não grava e pede para começar de novo, para não apagar a mudança da outra pessoa.
- O Muse diz que não tem permissão para Rádio e TV: desconecte e conecte de novo em `Aplicativos conectados`, deixando a permissão marcada.

---
id: radio-e-tv-ao-vivo
titulo: "colocar a rádio e a TV ao vivo na página inicial do portal"
publico:
  - admin
modulo: configurações
categoria: conteúdo
aba: Rádio e TV
tipo_problema:
  - configuracao
  - colocar a rádio no site
  - colocar a tv ao vivo no site
  - trocar o link do player
  - player da rádio não aparece
  - menu rádio e tv não aparece
tags:
  - ao vivo
  - link
  - ligar
  - desligar
  - foto
  - logo
  - home
  - video
status: rascunho-documental
revisado_em: 2026-12-18
validacao: docs-e-codigo
videos: []
videos:
  - sq4GeEZ08so
---

## objetivo
Mostrar a rádio e a TV do portal ao vivo na página inicial, logo abaixo do banner: nome, foto, frequência, descrição e o player com a transmissão. A rádio e a TV são independentes: dá para ligar só uma delas.

## pré-requisitos
- Ter acesso de administrador ao painel do portal.
- O recurso precisa estar liberado para o portal pela New Cortex. Sem a liberação, o item `Rádio e TV` não aparece no menu, e a tela avisa "Este recurso ainda não está liberado para o seu portal".
- Ter o link do player: o endereço do áudio (stream) da rádio, começando com `https://`, e o link da live da TV.

## passos

1. Na parte `Conteúdo` do menu, clique em `Rádio e TV`. [guia=menu:/painel/ao-vivo]
2. No alto da tela, escolha o que vai editar: `Rádio` ou `TV`.
3. Em `Identidade`, clique em `Enviar foto` (ou `Trocar foto`) e escolha a imagem. Use JPG, PNG ou WebP, quadrada, de no mínimo 200 × 200 px e até 2 MB (o ideal é 400 × 400 px).
4. Na rádio, preencha `Nome da rádio`, `Frequência (opcional)` (ex.: 98,3 FM) e `Descrição`. Na TV, preencha `Nome da TV`, `No ar agora (opcional)` (o programa de agora; vazio, o quadro some) e `Descrição`.
5. Em `Transmissão`, cole o link. Na rádio, em `Link do player`: o endereço do áudio ou o link do player, sempre `https://`. Na TV, em `Link do player da TV`: o link da live do YouTube, Facebook, Twitch ou Vimeo, um link `.m3u8` ou o código do player.
6. Ligue a chave `Mostrar a Rádio na página inicial` (ou `Mostrar a TV na página inicial`). O selo do alto muda para `NO AR`.
7. Confira em `Prévia no portal` como vai ficar e clique em `Salvar e publicar`.

## resultado esperado
Aparece o aviso "Rádio e TV salvas e publicadas", o rodapé da tela mostra `Tudo salvo` e a página inicial do portal passa a mostrar a rádio e/ou a TV com o player.

## desvios
- Para tirar do site sem perder nada, desligue a chave e clique em `Salvar e publicar`. O selo vira `DESLIGADA`, e o nome, a foto e o link ficam guardados para quando ligar de novo.
- Para tirar a foto, clique em `Remover` ao lado dela e salve.
- O link precisa começar com `https://`. Endereço sem `https`, de rede interna ou de site que não abre recusa a gravação e mostra o erro embaixo do campo.
- A foto passa de 2 MB ou não é JPG, PNG ou WebP: escolha outra imagem.
- Salvou e o site ainda mostra o antigo: veja [salvei no painel, mas o site ainda mostra o antigo](salvei-e-ainda-aparece-o-antigo.md).
- Também dá para fazer tudo isso conversando com o Muse no WhatsApp: veja [mudar a rádio e a TV ao vivo pelo Muse](radio-e-tv-pelo-muse.md).

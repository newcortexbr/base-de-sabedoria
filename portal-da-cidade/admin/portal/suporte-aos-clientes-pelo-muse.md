---
id: suporte-aos-clientes-pelo-muse
titulo: "mudar o botão de ajuda da Minha conta dos clientes pelo Muse, no WhatsApp"
publico:
  - admin
modulo: configurações
categoria: admin
aba: nao-se-aplica
tipo_problema:
  - configuracao
  - pedir ao muse para mudar o suporte dos clientes
  - trocar assistente de ia por whatsapp no botão de ajuda
  - muse avisou que não tem whatsapp cadastrado
tags:
  - assistente
  - ia
  - whatsapp
  - cliente
  - botao
  - editar
  - conectar
status: rascunho-documental
revisado_em: 2026-12-19
validacao: docs-e-codigo
videos: []
---

## objetivo
Escolher, conversando com o Muse (o assistente conectado ao ChatGPT), o que aparece no botão de ajuda da área `Minha conta` dos clientes do portal: o Assistente de IA ou o WhatsApp do portal.

## pré-requisitos
- Ser administrador do portal e ter o Muse conectado em `Aplicativos conectados` (menu, parte `Sistema`). [guia=menu:/painel/aplicativos-conectados]
- Se o Muse disser que não tem a permissão, desconecte e conecte o Muse de novo no ChatGPT, deixando a permissão nova marcada.
- Na versão Padrão só existe o WhatsApp: o Assistente de IA não está disponível.

## passos

1. Diga ao Muse, por exemplo: "Muda o suporte dos clientes para o WhatsApp" ou "Coloca o Assistente de IA no suporte dos clientes".
2. O Muse mostra uma prévia curta e pede o "sim". Exemplo: "Prévia: suporte: de IA para WHATSAPP."
3. Responda "sim". Sem o "sim", nada muda.

## resultado esperado
O botão de ajuda da `Minha conta` dos clientes passa a abrir o que você escolheu.

## desvios
- O Muse avisa que o portal não tem WhatsApp cadastrado: cadastre o número do portal antes (veja [configurar as redes sociais do portal](../comercial/configurar-redes-sociais-do-portal.md)) e peça de novo.
- O Muse avisa que a IA está desconectada: conecte a conta do ChatGPT em `Configurações` e peça de novo. Veja [Assistente de IA](assistente-de-ia-do-portal.md).
- Versão Padrão: só o WhatsApp.

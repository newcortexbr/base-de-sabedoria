---
id: categorias-pelo-muse
titulo: "ver e mudar as categorias do portal pelo Muse, no WhatsApp"
publico:
  - admin
modulo: configurações
categoria: conteúdo
aba: nao-se-aplica
tipo_problema:
  - configuracao
  - pedir ao muse para criar categoria
  - pedir ao muse para esconder categoria
  - muse não apaga categoria
  - nome longo demais
  - o endereço da página fica com até letras
tags:
  - categoria
  - criar
  - editar
  - renomear
  - cor
  - ordenar
  - despublicar
  - assistente
  - whatsapp
status: rascunho-documental
revisado_em: 2026-12-19
validacao: docs-e-codigo
videos: []
---

## objetivo
Ver, criar e arrumar as categorias do portal conversando com o Muse (o assistente conectado ao ChatGPT), sem abrir o painel.

## pré-requisitos
- Ser administrador do portal e ter o Muse conectado em `Aplicativos conectados` (menu, parte `Sistema`). [guia=menu:/painel/aplicativos-conectados]
- Se o Muse disser que não tem a permissão de categorias, desconecte e conecte o Muse de novo no ChatGPT, deixando a permissão nova marcada.

## onde funciona
O Muse mexe nas categorias destes 10 módulos:
- Notícias (categoria e subcategoria)
- Guia Comercial (categoria e subcategoria, com as opções: aceita orçamento, cardápio, delivery e quartos)
- Classificados (categoria e subcategoria)
- Especialistas
- Cursos Gratuitos
- Turismo
- Eventos
- Radar de Preços: só edita, não cria, porque as categorias são fixas
- Grupos da Cidade
- Vagas (as áreas)

## o que o Muse faz
- Ver as categorias do módulo.
- Criar uma categoria nova.
- Renomear.
- Mudar a cor, no formato `#RRGGBB` (nos Grupos da Cidade, a cor vem de uma paleta pronta).
- Mudar o ícone, pelo nome do ícone (biblioteca Lucide).
- Mudar a ordem, com um número de 0 a 1000.
- Mostrar ou esconder no site.

O Muse não apaga categoria. Para tirar uma categoria do site, peça para esconder.

## passos

1. Diga ao Muse o que quer, numa frase. Exemplos:
   - "Quais são as categorias de notícias?"
   - "Cria uma categoria de notícias chamada Cultura, cor #7C3AED"
   - "Esconde a categoria Política do site"
   - "No Guia, cria a subcategoria Pizzaria dentro de Alimentação, aceitando orçamento"
2. O Muse mostra um resumo do que vai mudar e pede o "sim".
3. Confira o resumo e responda "sim". Sem o "sim", nada é gravado.

## resultado esperado
O Muse confirma e a mudança aparece na tela de categorias do módulo no painel e, se a categoria está visível, no site.

## desvios
- Renomear uma categoria não muda o endereço (link) da página dela. O link antigo continua funcionando.
- Mensagem "Nome longo demais: o endereço da página fica com até N letras. Encurte o nome.": o nome é comprido demais para virar o endereço da página. Acontece ao criar, no painel e no Muse. No Guia, em Turismo e em Eventos o endereço cabe 50 letras. Peça de novo com um nome mais curto.
- Querer apagar de vez uma categoria: o Muse não faz. Esconda pelo Muse, ou exclua pelo painel, como em [editar, pausar ou excluir categorias de notícias](../editorial/editar-categorias-de-noticias.md).
- Radar de Preços: só dá para editar as categorias que já existem. Veja [mudar as categorias do Radar de Preços](radar-categorias.md).
- O Muse diz que não tem permissão: desconecte e conecte de novo em `Aplicativos conectados`.

---
title: "Como encontrar um arquivo que ficou fora do ZIP"
card_title: "Como encontrar um arquivo que ficou fora do ZIP"
description: "Compare os caminhos dentro do ZIP com a lista de arquivos que você queria enviar. O teste só consegue verificar o que entrou no pacote."
short_answer: "Compare os caminhos dentro do ZIP com a lista de arquivos que você queria enviar. O teste só consegue verificar o que entrou no pacote."
language: "pt-BR"
slug: "find-missing-files-in-a-zip"
category: "productivity"
primary_keyword: "fora do ZIP"
secondary_keywords: "lista de arquivos|caminho relativo"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "fora do ZIP"
canonical_url: "https://onnellab.com/blog/pt-br/find-missing-files-in-a-zip/"
topic_id: "TOPIC-0203"
image_specs: "fora do ZIP"
related_articles: "Como criar um padrão consistente para nomes de arquivos => https://onnellab.com/blog/pt-br/design-consistent-file-naming-system/|Como trocar os nomes de dois arquivos com segurança => https://onnellab.com/blog/pt-br/check-destination-ownership-before-swapping-filenames/|Como transformar textos repetidos em trechos reutilizáveis => https://onnellab.com/blog/pt-br/turn-repeated-text-into-reusable-snippets/|Como organizar músicas no Android para ouvir offline => https://onnellab.com/blog/pt-br/organize-local-music-library-offline-android/|Como conferir o sumário e a ordem dos capítulos de um EPUB => https://onnellab.com/blog/pt-br/check-epub-table-of-contents-and-reading-order/|Como testar um arquivo de mídia convertido antes de substituir o original => https://onnellab.com/blog/pt-br/test-converted-media-before-replacing-original/"
published_at: "2026-12-30T12:23:47+09:00"
updated_at: "2026-12-30T12:23:47+09:00"
---

# Como encontrar um arquivo que ficou fora do ZIP

## Pergunta

Por que o ZIP passou no teste se a imagem da capa ficou de fora?

## Resposta curta

Compare os caminhos dentro do ZIP com a lista de arquivos que você queria enviar. O teste só consegue verificar o que entrou no pacote.

O caminho relativo é o trajeto até um arquivo a partir de uma pasta de referência. Para enviar um projeto, comece dentro da pasta do projeto. Mantenha os nomes das subpastas mesmo quando cada arquivo tiver um nome diferente.

## Fluxo de trabalho recomendado

1. Antes de compactar, liste os arquivos que pretende compartilhar. Deixe de fora os rascunhos pessoais e salve a lista fora da pasta do projeto.
2. Abra o ZIP no modo de lista. Se aparecer apenas uma pasta com o nome do projeto, entre nela. Ao contar os arquivos, ignore as linhas que representam pastas.
3. Confira a lista nos dois sentidos. Marque os caminhos que faltam no ZIP e, separadamente, os que entraram por engano.

| Envio previsto | Conteúdo do ZIP |
| --- | --- |
| `A/notes.txt` | `A/notes.txt` |
| `B/cover.png` | `B/notes.txt` |

Criamos um pequeno ZIP em memória com Python. Foi possível ler os dois arquivos. O método `ZipFile.testzip()`, que verifica os cabeçalhos e os códigos CRC, retornou `None`. Nenhum erro foi detectado. Mesmo assim, o destinatário receberia uma segunda anotação no lugar da capa. Contar dois arquivos de cada lado esconderia os dois enganos.

![Faltou B/cover.png · Sobrou B/notes.txt](/blog-assets/pt-BR/find-missing-files-in-a-zip/workflow-diagram.svg)

## Referências

- [Python — zipfile · ZipFile.testzip()](https://docs.python.org/3/library/zipfile.html#zipfile.ZipFile.testzip)

## Perguntas frequentes

### E se o nome estiver certo, mas a capa for antiga?

Abra a imagem do ZIP e confira um detalhe alterado na última revisão. Várias versões podem ter o mesmo caminho. Se precisar de uma cópia exata, compare o conteúdo com o original escolhido.

## Conclusão

Corrija a seleção e crie outro ZIP. Antes de enviar, abra o próprio anexo e confirme que a capa está lá e que a anotação extra ficou de fora.

[Como criar um padrão consistente para nomes de arquivos](https://onnellab.com/blog/pt-br/design-consistent-file-naming-system/)

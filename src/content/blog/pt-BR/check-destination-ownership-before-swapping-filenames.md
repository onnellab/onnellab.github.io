---
title: "Como trocar os nomes de dois arquivos com segurança"
card_title: "Como trocar os nomes de dois arquivos com segurança"
description: "A prévia mostra dois nomes diferentes, mas ambos já estão em uso. Veja quando interromper a operação e quando usar um nome temporário."
short_answer: "Se o nome já pertence a um arquivo fora da seleção, pare. Para trocar os nomes de dois arquivos, dê a um deles um nome temporário livre."
language: "pt-BR"
slug: "check-destination-ownership-before-swapping-filenames"
category: "productivity"
primary_keyword: "troca de nomes de arquivos"
secondary_keywords: "nome temporário|conflito de nomes"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "troca de nomes de arquivos"
canonical_url: "https://onnellab.com/blog/pt-br/check-destination-ownership-before-swapping-filenames/"
topic_id: "TOPIC-0194"
image_specs: "troca de nomes de arquivos"
related_articles: "Como transformar textos repetidos em trechos reutilizáveis => https://onnellab.com/blog/pt-br/turn-repeated-text-into-reusable-snippets/|Como criar um padrão consistente para nomes de arquivos => https://onnellab.com/blog/pt-br/design-consistent-file-naming-system/|Como organizar músicas no Android para ouvir offline => https://onnellab.com/blog/pt-br/organize-local-music-library-offline-android/|Como conferir o sumário e a ordem dos capítulos de um EPUB => https://onnellab.com/blog/pt-br/check-epub-table-of-contents-and-reading-order/|Como testar um arquivo de mídia convertido antes de substituir o original => https://onnellab.com/blog/pt-br/test-converted-media-before-replacing-original/|Tags de álbum e artista consistentes: preserve os créditos => https://onnellab.com/blog/pt-br/consistent-album-artist-names/"
published_at: "2026-12-18T09:00:00+09:00"
updated_at: "2026-12-18T09:00:00+09:00"
---

# Como trocar os nomes de dois arquivos com segurança

## Pergunta

Por que um arquivo sumiu se os nomes finais eram diferentes?

## Resposta curta

Se o nome já pertence a um arquivo fora da seleção, pare. Para trocar os nomes de dois arquivos, dê a um deles um nome temporário livre.

A troca de nomes de arquivos é a operação de inverter os nomes de dois arquivos sem alterar o conteúdo de cada um.

## Fluxo de trabalho recomendado

Imagine que você exportou dois arquivos de um editor e trocou os nomes por engano. A prévia da correção mostra `A.txt` passando a se chamar `B.txt` e vice-versa. Nenhum nome se repete na coluna de destino. Na pasta, porém, os dois nomes já estão em uso.

Antes de confirmar, compare cada nome de destino com o conteúdo atual da pasta. Qual arquivo já usa esse nome? Ele faz parte da seleção?

### O que muda se o arquivo estiver na seleção?

Se você selecionou só `A.txt` e já existe um `B.txt` na pasta, pare. Escolha outro nome ou decida separadamente o que fazer com o `B.txt` que já existe. Não apague esse arquivo só para eliminar o conflito na prévia.

Se você selecionou os dois para trocar os nomes, é preciso liberar um dos nomes primeiro. Para que `A.txt` passe a se chamar `B.txt`, o segundo arquivo precisa mudar de nome. Mas o nome que você quer dar a ele, `A.txt`, também está ocupado. Inverter a ordem das duas operações não resolve o problema.

| Nome de destino | Próximo passo |
| --- | --- |
| Já usado por um arquivo fora da seleção | Pare e escolha outro nome |
| Já usado pelo outro arquivo da troca | Passe por um nome temporário livre |

### O que aconteceu no teste com cópias descartáveis

Em uma pasta isolada no Linux, usamos o método `Path.rename` do Python 3.12.16. O arquivo `A.txt` continha `first` e o `B.txt`, `second`. Ao renomear `A.txt` para `B.txt`, sobrescrevemos o segundo arquivo. Quando renomeamos `B.txt` para `A.txt`, só restou `A.txt`, com o conteúdo `first`. A perda ocorreu já no primeiro passo.

No Unix, se o usuário tiver permissão, esse método pode substituir um arquivo de destino sem aviso. Ferramentas com interface gráfica, programas para Windows e serviços de sincronização podem tratar o conflito de outra forma.

Repetimos o teste com cópias novas, desta vez em três etapas:

1. Demos a `A.txt` um nome temporário que ainda estava livre na pasta.
2. Renomeamos `B.txt` para `A.txt`.
3. Renomeamos o arquivo com o nome temporário para `B.txt`.

Os dois arquivos mantiveram o conteúdo original, byte por byte, agora com os nomes trocados. Faça o teste com cópias e registre cada mudança. Se a ferramenta não explicar como resolve conflitos e trocas de nomes, não conte com o uso automático de um nome temporário.

![Teste em cópias: troca de nomes de arquivos](/blog-assets/pt-BR/check-destination-ownership-before-swapping-filenames/workflow-diagram.svg)

## Referências

- [Documentação do Python 3.12 sobre Path.rename](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.rename)

## Perguntas frequentes

### Posso presumir que o programa faz isso automaticamente?

Não. Verifique como ele reage a um nome de destino que já existe e teste a troca em cópias descartáveis.

## Conclusão

### Confira o conteúdo antes de apagar o backup

Abra os dois arquivos. Neste exemplo, `A.txt` deve conter `second` e `B.txt`, `first`. Só contar os arquivos não confirma que a troca deu certo.

Se você automatizar a tarefa ou trabalhar com muitos arquivos, registre a soma de verificação de cada original antes de começar. Depois, compare a de cada arquivo final com a do original que deveria ter recebido aquele nome. Se alguma etapa falhar, pare. Consulte o registro para identificar qual arquivo está com cada nome antes de tentar recuperar os dados.

[Como renomear arquivos em lote com segurança usando pré-visualização](https://onnellab.com/blog/pt-br/rename-files-safely-preview-workflow/)

---
title: "Confira os caminhos da playlist depois de mover a pasta de músicas"
description: "Antes de apagar a pasta original, confirme se a playlist copiada usa os arquivos do novo local."
language: "pt-BR"
slug: "compare-playlist-reference-paths-before-moving-files"
category: "music"
short_answer: "Primeiro, faça uma cópia da pasta. Abra a playlist dessa cópia e confira de onde o reprodutor lê as faixas antes de mexer na original. Ouvir a primeira música não basta: o arquivo pode continuar sendo lido da pasta antiga."
primary_keyword: "caminhos da playlist"
secondary_keywords: ""
card_title: "Confira os caminhos da playlist depois de mover a pasta de músicas"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "caminhos da playlist"
canonical_url: "https://onnellab.com/blog/pt-br/compare-playlist-reference-paths-before-moving-files/"
topic_id: "TOPIC-0170"
image_specs: "Confira de onde a playlist lê cada faixa"
related_articles: "Data de gravação e de lançamento nos metadados musicais => https://onnellab.com/blog/pt-br/distinguish-recording-date-from-release-date/"
published_at: "2026-12-02T09:00:00+09:00"
updated_at: "2026-12-02T09:00:00+09:00"
---

# Confira os caminhos da playlist depois de mover a pasta de músicas

Primeiro, faça uma cópia da pasta. Abra a playlist dessa cópia e confira de onde o reprodutor lê as faixas antes de mexer na original. Ouvir a primeira música não basta: o arquivo pode continuar sendo lido da pasta antiga.

## Pergunta

Quais arquivos a playlist copiada realmente abre?

## Resposta curta

Primeiro, faça uma cópia da pasta. Abra a playlist dessa cópia e confira de onde o reprodutor lê as faixas antes de mexer na original. Ouvir a primeira música não basta: o arquivo pode continuar sendo lido da pasta antiga.

Neste exemplo, um caminho relativo é uma localização interpretada a partir da pasta em que está o M3U. Um caminho absoluto parte da raiz do sistema de arquivos e não é reescrito só porque você moveu a lista.

## Fluxo de trabalho recomendado

1. Faça uma cópia de segurança separada. Copie a pasta inteira, incluindo o M3U e a subpasta Tracks, mantendo a estrutura no destino.
2. Abra o M3U copiado diretamente e confira o caminho real de pelo menos duas faixas nos detalhes do reprodutor ou no registro local. Para arquivos com o mesmo nome, confira também a gravação.
3. Verifique todas as entradas que devem usar o novo local. O reprodutor pode pular uma faixa ausente sem interromper a reprodução. Preserve a pasta antiga até concluir a verificação.

### Confira duas faixas diferentes
Abra a playlist copiada diretamente, sem usar a lista de itens recentes. Se o reprodutor exibir a localização nos detalhes da faixa, confira pelo menos duas. Em um M3U simples, Tracks/Opening.wav é um caminho relativo. Um caminho absoluto pode continuar apontando para a pasta original. Dois arquivos chamados Opening.wav podem ter gravações diferentes, uma de cinco segundos e outra de dois. Compare o caminho e o áudio, não só o nome.
### Verifique se falta alguma faixa
Teste uma cópia à parte que tenha só a playlist, ou que esteja sem a segunda faixa. Confira a segunda entrada mesmo quando a primeira tocar. Se não der para verificar o caminho real, mantenha a pasta original.

![Confira de onde a playlist lê cada faixa](/blog-assets/pt-BR/compare-playlist-reference-paths-before-moving-files/workflow-diagram.svg)

### O que o mpv abriu no teste

Usamos o mpv 0.40.0 com WAVs de teste e saída de áudio desativada. As duas listas completas funcionaram, mesmo quando uma ainda usava o arquivo antigo. O registro mostrou o caminho, não apenas a duração ou o status da execução.

| Teste | Arquivos que o reprodutor abriu |
| --- | --- |
| Cópia com caminhos relativos | Opening novo (2 s) e Closing novo (3 s) |
| Referências mistas | Opening antigo (5 s) e Closing novo (3 s); ambos tocam |
| Segunda faixa ausente | Só Opening novo (2 s); Closing não encontrado |
| Só a playlist | Nenhum dos dois arquivos abre |

## Referências

- [mpv 0.40.0](https://github.com/mpv-player/mpv/blob/v0.40.0/DOCS/man/options.rst)

## Perguntas frequentes

### O M3U guarda as músicas?

Não necessariamente. Ele pode conter só referências. Faça uma cópia de segurança dos arquivos de áudio à parte.

### E se o reprodutor não mostrar o caminho?

Mantenha as duas pastas e não considere a transferência verificada apenas pelo nome da faixa.

## Conclusão

Comece conferindo duas faixas. Antes de se desfazer da pasta antiga, verifique todas as entradas que devem usar o novo local e mantenha uma cópia de segurança separada dos arquivos de áudio.

[Data de gravação e de lançamento nos metadados musicais](https://onnellab.com/blog/pt-br/distinguish-recording-date-from-release-date/)

---
title: "Por que o MP3 mostra a duração errada e como corrigir"
card_title: "Por que o MP3 mostra a duração errada e como corrigir"
description: "Talvez o arquivo não informe a própria duração, e o programa faça uma estimativa pela taxa de bits. Primeiro, ouça uma cópia até o fim. Se o som estiver completo, copie o áudio para um novo MP3 sem comprimi-lo outra vez."
short_answer: "Talvez o arquivo não informe a própria duração, e o programa faça uma estimativa pela taxa de bits. Primeiro, ouça uma cópia até o fim. Se o som estiver completo, copie o áudio para um novo MP3 sem comprimi-lo outra vez."
language: "pt-BR"
slug: "fix-wrong-mp3-length"
category: "music"
primary_keyword: "duração errada"
secondary_keywords: "taxa de bits variável|duração do MP3"
status: "published"
related_apps: ""
search_intent: "troubleshoot"
tags: "duração errada"
canonical_url: "https://onnellab.com/blog/pt-br/fix-wrong-mp3-length/"
topic_id: "TOPIC-0212"
image_specs: "duração errada"
related_articles: "Diferencie arquivos de música duplicados de gravações distintas => https://onnellab.com/blog/pt-br/distinguish-duplicate-music-files-from-different-recordings/|Como organizar músicas no Android para ouvir offline => https://onnellab.com/blog/pt-br/organize-local-music-library-offline-android/|Tags de álbum e artista consistentes: preserve os créditos => https://onnellab.com/blog/pt-br/consistent-album-artist-names/|Data de gravação e de lançamento nos metadados musicais => https://onnellab.com/blog/pt-br/distinguish-recording-date-from-release-date/|Confira os caminhos da playlist depois de mover a pasta de músicas => https://onnellab.com/blog/pt-br/compare-playlist-reference-paths-before-moving-files/|Como transformar textos repetidos em trechos reutilizáveis => https://onnellab.com/blog/pt-br/turn-repeated-text-into-reusable-snippets/"
published_at: "2027-01-02T22:00:21+09:00"
updated_at: "2027-01-02T22:00:21+09:00"
---

# Por que o MP3 mostra a duração errada e como corrigir

## Pergunta

Por que um MP3 de dois minutos aparece com mais de quatro?

## Resposta curta

Talvez o arquivo não informe a própria duração, e o programa faça uma estimativa pela taxa de bits. Primeiro, ouça uma cópia até o fim. Se o som estiver completo, copie o áudio para um novo MP3 sem comprimi-lo outra vez.

Taxa de bits é a quantidade de dados usada em cada segundo de áudio. Um MP3 com taxa variável gasta menos no silêncio e mais nos trechos de som denso. Muitos desses arquivos começam com um quadro Xing, um pequeno bloco que pode guardar a duração. Sem ele, o programa pode pegar a taxa do início e dividir o tamanho do arquivo por ela. Por isso, uma faixa que começa em silêncio pode parecer bem mais longa do que é.

## Fluxo de trabalho recomendado

1. Faça uma cópia do MP3 e ouça essa cópia desde o começo até o som acabar. Anote o tempo. Pular para perto do fim é menos confiável, porque a posição também pode ser uma estimativa.
2. Compare o tempo anotado com a duração na tela. Se o som está completo e só o número está errado, siga para o passo 3. Se a música para no meio, procure o original ou baixe o arquivo de novo.
3. Execute `ffmpeg -i input.mp3 -c copy output.mp3` com os nomes dos seus arquivos. O comando copia o áudio comprimido como está e grava um novo quadro Xing. Se você não usa linha de comando e ainda tem a gravação que deu origem ao MP3, exporte outro a partir dela. Se só tem o MP3 e o som está completo, pode ficar com ele. Só a duração exibida está errada.
4. Abra o novo arquivo no seu player de costume. Confira a duração, os últimos segundos, o título e a capa.

| Arquivo de teste | Duração exibida | Fim do som |
| --- | --- | --- |
| Sem quadro Xing | 4:18 | 2:00 |
| Mesmo áudio depois da cópia | 2:00 | 2:00 |
| Final cortado, quadro Xing mantido | 2:00 | 1:27 |

Criamos o primeiro arquivo com o FFmpeg 9.1. Ele tem um minuto de silêncio, depois um minuto de ruído, e nenhum quadro Xing. O `ffprobe` e o `afinfo`, do macOS, informaram cerca de 4:18. Depois da cópia, os dois informaram 2:00, e os dados do áudio comprimido eram idênticos. Repetimos a cópia em um arquivo com tags: título, artista, número da faixa e capa continuaram lá. Para o mesmo arquivo, seu player pode exibir outro número errado.

![Exibido 4:18 · Real 2:00 · Após a cópia 2:00](/blog-assets/pt-BR/fix-wrong-mp3-length/workflow-diagram.svg)

## Referências

- [FFmpeg — Saída em MP3 e quadro Xing/LAME](https://ffmpeg.org/ffmpeg-formats.html#mp3)
- [FFmpeg — Cópia de fluxo](https://ffmpeg.org/ffmpeg.html#Streamcopy)
- [Android Developers — Por que a busca é imprecisa em alguns arquivos MP3?](https://developer.android.com/media/media3/exoplayer/troubleshooting#why-is-seeking-inaccurate-in-some-mp3-files)

## Perguntas frequentes

### A duração pode parecer certa mesmo quando falta parte da música?

Pode. Cortamos o final de um MP3 normal de dois minutos. As duas ferramentas continuaram mostrando 2:00, porque o quadro Xing do início não mudou, mas o som acabou em 1:27. Depois que executamos o mesmo comando nesse arquivo, as duas mostraram 1:27. O áudio que faltava não voltou.

## Conclusão

Ouça o arquivo até o fim antes de corrigir o número. Guarde o MP3 antigo até confirmar que o novo mostra a duração certa, toca inteiro e mantém o título e a capa.

[Como testar um arquivo de mídia convertido antes de substituir o original](https://onnellab.com/blog/pt-br/test-converted-media-before-replacing-original/)

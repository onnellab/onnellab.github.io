---
title: "O que conferir nas configurações de exportação de áudio"
description: "Descubra o que o destinatário aceita, exporte um trecho curto e confira as propriedades e a reprodução do arquivo gerado. Conseguir ouvi-lo no seu computador não garante que ele atenda às especificações de entrega."
language: "pt-BR"
slug: "check-audio-export-settings-before-sharing"
category: "media"
short_answer: "Descubra o que o destinatário aceita, exporte um trecho curto e confira as propriedades e a reprodução do arquivo gerado. Conseguir ouvi-lo no seu computador não garante que ele atenda às especificações de entrega."
primary_keyword: "configurações de exportação de áudio"
secondary_keywords: ""
card_title: "O que conferir nas configurações de exportação de áudio"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "configurações de exportação de áudio"
canonical_url: "https://onnellab.com/blog/pt-br/check-audio-export-settings-before-sharing/"
topic_id: "TOPIC-0178"
image_specs: "configurações de exportação de áudio"
related_articles: "Como testar um arquivo de mídia convertido antes de substituir o original => https://onnellab.com/blog/pt-br/test-converted-media-before-replacing-original/|Prepare uma cópia de trabalho antes de editar áudio => https://onnellab.com/blog/pt-br/choose-safe-audio-working-copy/|Como organizar músicas no Android para ouvir offline => https://onnellab.com/blog/pt-br/organize-local-music-library-offline-android/|Como conferir o sumário e a ordem dos capítulos de um EPUB => https://onnellab.com/blog/pt-br/check-epub-table-of-contents-and-reading-order/|Como criar um padrão consistente para nomes de arquivos => https://onnellab.com/blog/pt-br/design-consistent-file-naming-system/|Como transformar textos repetidos em trechos reutilizáveis => https://onnellab.com/blog/pt-br/turn-repeated-text-into-reusable-snippets/"
published_at: "2026-12-12T18:09:42+09:00"
updated_at: "2026-12-12T18:09:42+09:00"
---

# O que conferir nas configurações de exportação de áudio

Descubra o que o destinatário aceita, exporte um trecho curto e confira as propriedades e a reprodução do arquivo gerado. Conseguir ouvi-lo no seu computador não garante que ele atenda às especificações de entrega.

## Pergunta

Quais configurações de exportação de áudio devo conferir antes de enviar um arquivo?

## Resposta curta

Descubra o que o destinatário aceita, exporte um trecho curto e confira as propriedades e a reprodução do arquivo gerado. Conseguir ouvi-lo no seu computador não garante que ele atenda às especificações de entrega.

A taxa de amostragem é o número de amostras por segundo em cada canal. A profundidade de bits indica a resolução com que cada amostra PCM pode ser representada. Ela não é a taxa de bits de um arquivo comprimido. Confira o número de canais à parte: a extensão WAV não informa se o áudio é mono ou estéreo.

## Fluxo de trabalho recomendado

1. Anote o contêiner, o codec, a taxa de amostragem, o número de canais e, se houver exigência, a profundidade de bits. Confirme quais especificações são obrigatórias antes de mexer no material original.
2. Use a configuração final para exportar um trecho de teste. Se a entrega for estéreo, escolha um trecho em que os lados possam ser distinguidos; se houver fade ou reverberação, inclua a cauda. Preserve o projeto e o áudio original.
3. Abra o arquivo exportado, não a prévia do projeto. Confira as propriedades e ouça os dois canais, o começo e o fim. Se possível, teste também no programa ou no validador de envio do destinatário.
4. Exporte o arquivo inteiro com as opções confirmadas e abra o arquivo final novamente. Escolha um nome que não permita confundi-lo com a amostra de teste.

### O que mostrou o teste de dois segundos?

A entrega do exemplo pedia WAV estéreo, PCM de 24 bits e 48 kHz. Os dois WAV foram decodificados e tinham dois segundos, mas só o primeiro atendia à especificação de exemplo. Exportamos o segundo de propósito com outros parâmetros e lemos os campos com o ffprobe 7.1.6. O teste verificou metadados e decodificação, sem avaliar a qualidade sonora nem a compatibilidade geral.

| Amostra WAV | Codec | Taxa de amostragem | Canais | Profundidade PCM | Atende ao exemplo |
| --- | --- | --- | --- | --- | --- |
| Exportação solicitada | pcm_s24le | 48 000 Hz | 2 | 24 | Sim |
| Opções diferentes | pcm_s16le | 44 100 Hz | 1 | 16 | Não |

```sh
ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels,bits_per_sample:format=duration,format_name -of json export.wav
```

![configurações de exportação de áudio](/blog-assets/pt-BR/check-audio-export-settings-before-sharing/workflow-diagram.svg)

## Referências

- [ffprobe](https://ffmpeg.org/ffprobe.html)

## Perguntas frequentes

### Uma taxa de amostragem mais alta é sempre melhor?

Não. Siga a especificação do destinatário. Reamostrar não recupera detalhes que não existem na fonte.

### E se o reprodutor não mostrar a profundidade de bits?

Use um programa que exiba as propriedades do arquivo. Em áudio com compressão com perdas, a taxa de bits não indica a profundidade PCM.

## Conclusão

Valide primeiro uma amostra curta. Depois confira as propriedades e ouça o arquivo completo que será entregue.

[Prepare uma cópia de trabalho antes de editar áudio](https://onnellab.com/blog/pt-br/choose-safe-audio-working-copy/)

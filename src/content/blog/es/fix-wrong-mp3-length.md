---
title: "Por qué un MP3 muestra una duración incorrecta y cómo corregirla"
card_title: "Por qué un MP3 muestra una duración incorrecta y cómo corregirla"
description: "Puede que el archivo no indique su duración y el programa la estime a partir de la tasa de bits. Primero escucha una copia hasta el final. Si el sonido está completo, copia el audio a un MP3 nuevo sin volver a comprimirlo."
short_answer: "Puede que el archivo no indique su duración y el programa la estime a partir de la tasa de bits. Primero escucha una copia hasta el final. Si el sonido está completo, copia el audio a un MP3 nuevo sin volver a comprimirlo."
language: "es"
slug: "fix-wrong-mp3-length"
category: "music"
primary_keyword: "duración incorrecta"
secondary_keywords: "tasa de bits variable|duración del MP3"
status: "published"
related_apps: ""
search_intent: "troubleshoot"
tags: "duración incorrecta"
canonical_url: "https://onnellab.com/blog/es/fix-wrong-mp3-length/"
topic_id: "TOPIC-0215"
image_specs: "duración incorrecta"
related_articles: "Distingue archivos de música duplicados de grabaciones diferentes => https://onnellab.com/blog/es/distinguish-duplicate-music-files-from-different-recordings/|Cómo organizar música en Android para escucharla sin conexión => https://onnellab.com/blog/es/organize-local-music-library-offline-android/|Etiquetas de álbum y artista coherentes sin perder créditos => https://onnellab.com/blog/es/consistent-album-artist-names/|Fechas de grabación y lanzamiento en los metadatos musicales => https://onnellab.com/blog/es/distinguish-recording-date-from-release-date/|Comprueba las rutas de la lista después de mover la carpeta de música => https://onnellab.com/blog/es/compare-playlist-reference-paths-before-moving-files/|Cómo comprobar el índice y el orden de los capítulos de un EPUB => https://onnellab.com/blog/es/check-epub-table-of-contents-and-reading-order/"
published_at: "2027-01-02T22:00:21+09:00"
updated_at: "2027-01-02T22:00:21+09:00"
---

# Por qué un MP3 muestra una duración incorrecta y cómo corregirla

## Pregunta

¿Por qué un MP3 de dos minutos aparece con más de cuatro?

## Respuesta breve

Puede que el archivo no indique su duración y el programa la estime a partir de la tasa de bits. Primero escucha una copia hasta el final. Si el sonido está completo, copia el audio a un MP3 nuevo sin volver a comprimirlo.

La tasa de bits es la cantidad de datos que se usa en cada segundo de audio. Un MP3 de tasa variable gasta menos en el silencio y más en los pasajes densos. Muchos de estos archivos empiezan con una trama Xing, un pequeño bloque que puede guardar la duración. Si falta, algunos programas dividen el tamaño del archivo entre la tasa de bits del principio. Por eso, una pista que empieza en silencio puede parecer mucho más larga de lo que es.

## Flujo de trabajo recomendado

1. Haz una copia del MP3 y escúchala desde el principio hasta que termine el sonido. Apunta ese tiempo. Saltar cerca del final es menos fiable, porque la posición también puede ser una estimación.
2. Compara ese tiempo con la duración que aparece en pantalla. Si el sonido está completo y solo falla el número, pasa al paso 3. Si la canción se corta a la mitad, busca el original o vuelve a descargarla.
3. Ejecuta `ffmpeg -i input.mp3 -c copy output.mp3` con los nombres de tus archivos. El comando copia el audio comprimido tal como está y escribe una trama Xing nueva. Si no usas la línea de comandos y conservas la grabación con la que se hizo el MP3, exporta otro a partir de ella. Si solo tienes el MP3 y el sonido está completo, puedes quedarte con él. Solo es incorrecta la duración que se muestra.
4. Abre el archivo nuevo en tu reproductor habitual. Revisa la duración, los últimos segundos, el título y la carátula.

| Archivo de prueba | Duración mostrada | Fin del sonido |
| --- | --- | --- |
| Sin trama Xing | 4:18 | 2:00 |
| El mismo audio tras la copia | 2:00 | 2:00 |
| Final cortado, trama Xing intacta | 2:00 | 1:27 |

Creamos el primer archivo con FFmpeg 9.1. Tiene un minuto de silencio, después un minuto de ruido y ninguna trama Xing. Tanto `ffprobe` como `afinfo`, de macOS, indicaron unos 4:18. Tras la copia, ambos indicaron 2:00 y los datos del audio comprimido eran idénticos. Repetimos la copia con un archivo etiquetado y conservó el título, el artista, el número de pista y la carátula. Con el mismo archivo, tu reproductor puede mostrar otro número equivocado.

![Mostrado 4:18 · Real 2:00 · Tras la copia 2:00](/blog-assets/es/fix-wrong-mp3-length/workflow-diagram.svg)

## Referencias

- [FFmpeg — Salida MP3 y trama Xing/LAME](https://ffmpeg.org/ffmpeg-formats.html#mp3)
- [FFmpeg — Copia de flujo](https://ffmpeg.org/ffmpeg.html#Streamcopy)
- [Android Developers — Por qué la búsqueda es imprecisa en algunos archivos MP3](https://developer.android.com/media/media3/exoplayer/troubleshooting#why-is-seeking-inaccurate-in-some-mp3-files)

## Preguntas frecuentes

### ¿Puede parecer correcta la duración aunque falte parte de la canción?

Sí. Cortamos el final de un MP3 normal de dos minutos. Las dos herramientas seguían mostrando 2:00 porque la trama Xing del principio no había cambiado, pero el sonido terminaba en 1:27. Después de ejecutar el mismo comando con ese archivo, las dos mostraron 1:27. El audio que faltaba no volvió.

## Conclusión

Escucha el archivo hasta el final antes de corregir el número. Guarda el MP3 anterior hasta comprobar que el nuevo muestra la duración correcta, se reproduce entero y conserva el título y la carátula.

[Cómo probar un archivo multimedia convertido antes de sustituir el original](https://onnellab.com/blog/es/test-converted-media-before-replacing-original/)

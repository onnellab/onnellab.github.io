---
title: "Comprueba las rutas de la lista después de mover la carpeta de música"
description: "Antes de retirar la carpeta original, comprueba si la lista copiada reproduce archivos de la nueva ubicación."
language: "es"
slug: "compare-playlist-reference-paths-before-moving-files"
category: "music"
short_answer: "Primero copia la carpeta. Abre la lista de reproducción desde la copia y comprueba de dónde lee las pistas el reproductor antes de tocar el original. Que suene la primera pista no basta: podría seguir apuntando al archivo antiguo."
primary_keyword: "rutas de la lista"
secondary_keywords: ""
card_title: "Comprueba las rutas de la lista después de mover la carpeta de música"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "rutas de la lista"
canonical_url: "https://onnellab.com/blog/es/compare-playlist-reference-paths-before-moving-files/"
topic_id: "TOPIC-0173"
image_specs: "Comprueba los archivos que abre la copia"
related_articles: "Fechas de grabación y lanzamiento en los metadatos musicales => https://onnellab.com/blog/es/distinguish-recording-date-from-release-date/"
published_at: "2026-12-02T09:00:00+09:00"
updated_at: "2026-12-02T09:00:00+09:00"
---

# Comprueba las rutas de la lista después de mover la carpeta de música

Primero copia la carpeta. Abre la lista de reproducción desde la copia y comprueba de dónde lee las pistas el reproductor antes de tocar el original. Que suene la primera pista no basta: podría seguir apuntando al archivo antiguo.

## Pregunta

¿Qué archivos abre de verdad la lista copiada?

## Respuesta breve

Primero copia la carpeta. Abre la lista de reproducción desde la copia y comprueba de dónde lee las pistas el reproductor antes de tocar el original. Que suene la primera pista no basta: podría seguir apuntando al archivo antiguo.

En este ejemplo, una ruta relativa es una ubicación que se interpreta desde la carpeta del M3U. Una ruta absoluta empieza en la raíz del sistema de archivos. Mover la lista no la reescribe automáticamente.

## Flujo de trabajo recomendado

1. Haz una copia de seguridad aparte. Copia la carpeta completa, incluido el M3U y la subcarpeta Tracks, y conserva la estructura dentro del nuevo destino.
2. Abre directamente el M3U copiado. Consulta la ruta efectiva de al menos dos pistas en los detalles del reproductor o en su registro local. Si los nombres coinciden, compara también la grabación.
3. Revisa todas las entradas que deban usar la nueva carpeta. Algunos reproductores saltan los archivos que faltan. Conserva la carpeta original hasta verificar todas las entradas previstas.

### Comprueba la ubicación de dos pistas
Abre directamente la lista copiada, no la de elementos recientes. Si el reproductor muestra la ubicación del archivo, revisa al menos dos pistas. En un M3U sencillo, Tracks/Opening.wav es una ruta relativa. Una ruta absoluta puede seguir apuntando a la carpeta antigua. Dos archivos llamados Opening.wav podrían contener grabaciones distintas, una de cinco segundos y otra de dos. Compara la ruta y el audio, no solo el nombre.
### Revisa las pistas que faltan
Prueba con otra copia que solo contenga la lista o a la que le falte la segunda pista. Comprueba la segunda entrada aunque suene la primera. Si no puedes verificar la ruta real, conserva la carpeta original.

![Comprueba los archivos que abre la copia](/blog-assets/es/compare-playlist-reference-paths-before-moving-files/workflow-diagram.svg)

### Qué abrió mpv en la prueba

Usamos mpv 0.40.0 y WAV de prueba con la salida de audio desactivada. Las dos listas completas funcionaron, aunque una abrió un archivo antiguo. El registro mostró la ruta real; la duración y el código de salida por sí solos no lo demostraban.

| Prueba | Archivos que abrió el reproductor |
| --- | --- |
| Copia con rutas relativas | Opening nuevo (2 s) y Closing nuevo (3 s) |
| Referencias mixtas | Opening antiguo (5 s) y Closing nuevo (3 s); ambos se reproducen |
| Falta la segunda pista | Solo abre Opening nuevo (2 s); no encuentra Closing |
| Solo la lista | No abre ninguno de los dos archivos |

## Referencias

- [mpv 0.40.0](https://github.com/mpv-player/mpv/blob/v0.40.0/DOCS/man/options.rst)

## Preguntas frecuentes

### ¿El M3U contiene las canciones?

Puede contener solo referencias. Haz una copia de seguridad separada de los archivos de audio.

### ¿Y si el reproductor no muestra las rutas?

Conserva ambas carpetas. No des por verificado el traslado solo por el nombre de la pista.

## Conclusión

Empieza por comprobar dos pistas. Antes de retirar la carpeta antigua, revisa todas las entradas que deban usar la nueva ubicación y conserva una copia de seguridad aparte de los archivos de audio.

[Fechas de grabación y lanzamiento en los metadatos musicales](https://onnellab.com/blog/es/distinguish-recording-date-from-release-date/)

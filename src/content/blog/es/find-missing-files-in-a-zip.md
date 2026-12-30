---
title: "Cómo detectar un archivo que falta en un ZIP"
card_title: "Cómo detectar un archivo que falta en un ZIP"
description: "Compara las rutas completas del ZIP con la lista de archivos que querías enviar. La prueba solo examina lo que se guardó en el archivo comprimido."
short_answer: "Compara las rutas completas del ZIP con la lista de archivos que querías enviar. La prueba solo examina lo que se guardó en el archivo comprimido."
language: "es"
slug: "find-missing-files-in-a-zip"
category: "productivity"
primary_keyword: "archivo que falta"
secondary_keywords: "lista de archivos|ruta relativa"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "archivo que falta"
canonical_url: "https://onnellab.com/blog/es/find-missing-files-in-a-zip/"
topic_id: "TOPIC-0206"
image_specs: "archivo que falta"
related_articles: "Cómo convertir textos repetidos en fragmentos reutilizables => https://onnellab.com/blog/es/turn-repeated-text-into-reusable-snippets/|Cómo crear un sistema coherente para nombrar archivos => https://onnellab.com/blog/es/design-consistent-file-naming-system/|Cómo intercambiar los nombres de dos archivos sin sobrescribir ninguno => https://onnellab.com/blog/es/check-destination-ownership-before-swapping-filenames/|Cómo organizar música en Android para escucharla sin conexión => https://onnellab.com/blog/es/organize-local-music-library-offline-android/|Cómo comprobar el índice y el orden de los capítulos de un EPUB => https://onnellab.com/blog/es/check-epub-table-of-contents-and-reading-order/|Cómo probar un archivo multimedia convertido antes de sustituir el original => https://onnellab.com/blog/es/test-converted-media-before-replacing-original/"
published_at: "2026-12-30T12:23:47+09:00"
updated_at: "2026-12-30T12:23:47+09:00"
---

# Cómo detectar un archivo que falta en un ZIP

## Pregunta

¿Por qué el ZIP pasa la prueba si falta la imagen de portada?

## Respuesta breve

Compara las rutas completas del ZIP con la lista de archivos que querías enviar. La prueba solo examina lo que se guardó en el archivo comprimido.

Una ruta relativa es el recorrido desde una carpeta de referencia hasta un archivo. Si vas a enviar un proyecto, empieza dentro de su carpeta. Conserva los nombres de las subcarpetas aunque los archivos parezcan tener nombres únicos.

## Flujo de trabajo recomendado

1. Antes de comprimir, haz una lista de los archivos que quieres compartir. Excluye los borradores personales y guarda la lista fuera de la carpeta del proyecto.
2. Abre el ZIP en la vista de lista. Si solo ves una carpeta con el nombre del proyecto, entra en ella. Al contar los archivos, omite las carpetas.
3. Compara las listas en ambos sentidos. Marca las rutas que faltan en el ZIP y, por separado, las que se incluyeron por error.

| Envío previsto | Contenido del ZIP |
| --- | --- |
| `A/notes.txt` | `A/notes.txt` |
| `B/cover.png` | `B/notes.txt` |

Creamos un pequeño ZIP en memoria con Python. Los dos archivos se pudieron leer. El método `ZipFile.testzip()` comprobó las cabeceras y los valores CRC y devolvió `None`, lo que indica que no encontró entradas dañadas. Sin embargo, el destinatario recibiría otra nota en lugar de la portada. Como hay dos archivos en cada lista, contar los elementos oculta ambos errores.

![Falta B/cover.png · Sobra B/notes.txt](/blog-assets/es/find-missing-files-in-a-zip/workflow-diagram.svg)

## Referencias

- [Python — zipfile · ZipFile.testzip()](https://docs.python.org/3/library/zipfile.html#zipfile.ZipFile.testzip)

## Preguntas frecuentes

### ¿Y si el nombre coincide pero la portada es antigua?

Abre la imagen del ZIP y revisa un detalle que haya cambiado en la última versión. La ruta puede mantenerse durante varias revisiones. Si necesitas una copia exacta, compara el contenido con el original que querías enviar.

## Conclusión

Corrige la selección y crea otro ZIP. Antes de enviarlo, abre el archivo adjunto y comprueba que esté la portada y que ya no aparezca la nota adicional.

[Cómo crear un sistema coherente para nombrar archivos](https://onnellab.com/blog/es/design-consistent-file-naming-system/)

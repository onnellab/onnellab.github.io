---
title: "Cómo intercambiar los nombres de dos archivos sin sobrescribir ninguno"
card_title: "Cómo intercambiar los nombres de dos archivos sin sobrescribir ninguno"
description: "Si los nombres propuestos ya están en uso, comprueba qué archivos los tienen. Así sabrás cuándo parar y cuándo usar un nombre temporal."
short_answer: "Si otro archivo fuera de la selección ya usa el nombre, detente. Para intercambiar dos nombres, usa primero un nombre temporal libre."
language: "es"
slug: "check-destination-ownership-before-swapping-filenames"
category: "productivity"
primary_keyword: "intercambiar los nombres de dos archivos"
secondary_keywords: "nombre temporal|conflicto de nombres"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "intercambiar los nombres de dos archivos"
canonical_url: "https://onnellab.com/blog/es/check-destination-ownership-before-swapping-filenames/"
topic_id: "TOPIC-0197"
image_specs: "intercambiar los nombres de dos archivos"
related_articles: "Cómo crear un sistema coherente para nombrar archivos => https://onnellab.com/blog/es/design-consistent-file-naming-system/|Cómo convertir textos repetidos en fragmentos reutilizables => https://onnellab.com/blog/es/turn-repeated-text-into-reusable-snippets/|Cómo organizar música en Android para escucharla sin conexión => https://onnellab.com/blog/es/organize-local-music-library-offline-android/|Cómo comprobar el índice y el orden de los capítulos de un EPUB => https://onnellab.com/blog/es/check-epub-table-of-contents-and-reading-order/|Cómo probar un archivo multimedia convertido antes de sustituir el original => https://onnellab.com/blog/es/test-converted-media-before-replacing-original/|Etiquetas de álbum y artista coherentes sin perder créditos => https://onnellab.com/blog/es/consistent-album-artist-names/"
published_at: "2026-12-18T09:00:00+09:00"
updated_at: "2026-12-18T09:00:00+09:00"
---

# Cómo intercambiar los nombres de dos archivos sin sobrescribir ninguno

## Pregunta

¿Por qué desapareció un archivo si los nombres finales eran distintos?

## Respuesta breve

Si otro archivo fuera de la selección ya usa el nombre, detente. Para intercambiar dos nombres, usa primero un nombre temporal libre.

Un intercambio de nombres es una operación que permite intercambiar los nombres de dos archivos sin modificar su contenido.

## Flujo de trabajo recomendado

Imagina que al exportar dos archivos desde un editor les pusiste los nombres al revés. Para corregirlo, quieres que `A.txt` pase a llamarse `B.txt` y que `B.txt` pase a llamarse `A.txt`. En la vista previa, ningún nombre se repite en la columna de destino. Sin embargo, en la carpeta ya se usan los dos.

Antes de confirmar, compara los nombres propuestos con los que hay ahora en la carpeta. Para cada nombre ocupado, averigua qué archivo lo tiene y si forma parte de la selección.

### Qué hacer según los archivos seleccionados

Si solo seleccionaste `A.txt` y en la carpeta ya existe `B.txt`, detén la operación. Elige otro nombre o decide por separado qué hacer con el archivo `B.txt` que ya tienes. No lo borres solo para que desaparezca el aviso de conflicto en la vista previa.

Si seleccionaste ambos para intercambiar sus nombres, primero debes dejar uno de los nombres libre. Para que `A.txt` pueda llamarse `B.txt`, tendrías que cambiar antes el nombre de `B.txt`. Pero el nombre que le quieres dar, `A.txt`, también está ocupado. Invertir el orden de los dos cambios no resuelve el problema.

| Nombre de destino | Siguiente paso |
| --- | --- |
| Lo usa un archivo ajeno a la selección | Detente y elige otro nombre |
| Lo usa el otro archivo del intercambio | Pasa por un nombre temporal libre |

### Qué pasó en la prueba con copias de los archivos

Probamos el método `Path.rename` de Python 3.12.16 en una carpeta aislada en Linux. El archivo `A.txt` contenía `first` y `B.txt` contenía `second`. Al cambiar el nombre de `A.txt` a `B.txt`, sobrescribimos el segundo archivo. Cuando cambiamos el nombre de `B.txt` a `A.txt`, solo quedó `A.txt` con el texto `first`. La pérdida se produjo en el primer paso.

En Unix, si el usuario tiene los permisos necesarios, este método puede reemplazar un archivo de destino sin avisar. Una herramienta con interfaz gráfica, un programa de Windows o un servicio de sincronización pueden resolver el conflicto de otra manera.

Repetimos la prueba con copias nuevas en tres pasos:

1. Le dimos a `A.txt` un nombre temporal que estaba libre en la carpeta.
2. Cambiamos el nombre de `B.txt` a `A.txt`.
3. Le dimos el nombre `B.txt` al archivo que tenía el nombre temporal.

Los dos archivos conservaron su contenido original, byte por byte, con los nombres ya intercambiados. Haz la prueba con copias y anota cada cambio de nombre. Si tu herramienta no explica cómo gestiona los conflictos y los intercambios, no des por hecho que va a usar un nombre temporal por ti.

![Prueba con copias: intercambiar los nombres de dos archivos](/blog-assets/es/check-destination-ownership-before-swapping-filenames/workflow-diagram.svg)

## Referencias

- [Documentación de Python 3.12 sobre Path.rename](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.rename)

## Preguntas frecuentes

### ¿Puedo dar por hecho que mi herramienta lo hace automáticamente?

No. Comprueba cómo trata un nombre de destino que ya existe y prueba el intercambio con copias que puedas desechar.

## Conclusión

### Comprueba el contenido antes de borrar la copia de seguridad

Abre los dos archivos. En este ejemplo, `A.txt` debe contener ahora `second` y `B.txt`, `first`. Contar los archivos no basta para saber si cada uno recibió el nombre correcto.

Si automatizas el proceso o trabajas con lotes grandes, registra de antemano la suma de verificación de cada original. Después, compara la de cada archivo final con la del original que debía recibir ese nombre. Si falla algún paso, detén el proceso. Consulta el registro para identificar qué archivo tiene cada nombre antes de intentar recuperar los datos.

[Cómo renombrar archivos por lotes usando una vista previa](https://onnellab.com/blog/es/rename-files-safely-preview-workflow/)

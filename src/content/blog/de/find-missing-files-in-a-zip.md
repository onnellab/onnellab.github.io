---
title: "So finden Sie fehlende Dateien im ZIP-Archiv"
card_title: "So finden Sie fehlende Dateien im ZIP-Archiv"
description: "Vergleichen Sie die vollständigen Pfade im Archiv mit Ihrer Versandliste. Die Prüfung erfasst nur Dateien, die tatsächlich im ZIP-Archiv liegen."
short_answer: "Vergleichen Sie die vollständigen Pfade im Archiv mit Ihrer Versandliste. Die Prüfung erfasst nur Dateien, die tatsächlich im ZIP-Archiv liegen."
language: "de"
slug: "find-missing-files-in-a-zip"
category: "productivity"
primary_keyword: "fehlende Dateien"
secondary_keywords: "Dateiliste|relativer Pfad"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "fehlende Dateien"
canonical_url: "https://onnellab.com/blog/de/find-missing-files-in-a-zip/"
topic_id: "TOPIC-0204"
image_specs: "fehlende Dateien"
related_articles: "Zwei Dateinamen tauschen, ohne eine Datei zu überschreiben => https://onnellab.com/blog/de/check-destination-ownership-before-swapping-filenames/|Einheitliche Dateinamen: eine einfache Konvention entwickeln => https://onnellab.com/blog/de/design-consistent-file-naming-system/|Wiederkehrende Texte in wiederverwendbare Textbausteine umwandeln => https://onnellab.com/blog/de/turn-repeated-text-into-reusable-snippets/|Musikdateien auf Android für die Offline-Wiedergabe ordnen => https://onnellab.com/blog/de/organize-local-music-library-offline-android/|Konvertierte Mediendateien prüfen, bevor Sie das Original ersetzen => https://onnellab.com/blog/de/test-converted-media-before-replacing-original/|Lange Textdokumente leichter navigieren => https://onnellab.com/blog/de/make-long-plain-text-easier-to-navigate/"
published_at: "2026-12-30T12:23:47+09:00"
updated_at: "2026-12-30T12:23:47+09:00"
---

# So finden Sie fehlende Dateien im ZIP-Archiv

## Frage

Warum fehlt das Titelbild, obwohl die ZIP-Prüfung keinen Fehler meldet?

## Kurzantwort

Vergleichen Sie die vollständigen Pfade im Archiv mit Ihrer Versandliste. Die Prüfung erfasst nur Dateien, die tatsächlich im ZIP-Archiv liegen.

Ein relativer Pfad ist der Weg von einem festgelegten Ordner zu einer Datei. Wenn Sie ein Projekt verschicken, beginnen Sie direkt im Projektordner. Schreiben Sie auch die Unterordner auf, selbst wenn die Dateinamen eindeutig wirken.

## Empfohlener Arbeitsablauf

1. Erstellen Sie vor dem Packen eine Liste der vorgesehenen Dateien. Lassen Sie private Entwürfe weg und speichern Sie die Liste außerhalb des Projektordners.
2. Öffnen Sie das Archiv in der Listenansicht. Sehen Sie nur einen Ordner mit dem Projektnamen, öffnen Sie ihn. Zählen Sie nur Dateien mit.
3. Gehen Sie beide Listen durch. Markieren Sie zuerst die fehlenden Pfade und dann die Einträge, die Sie gar nicht verschicken wollten.

| Vorgesehen | Im Archiv |
| --- | --- |
| `A/notes.txt` | `A/notes.txt` |
| `B/cover.png` | `B/notes.txt` |

Wir haben mit Python ein kleines ZIP-Archiv im Arbeitsspeicher erstellt. Beide Dateien ließen sich lesen. Die Methode `ZipFile.testzip()` prüfte die Dateiköpfe und CRC-Werte und gab `None` zurück. Sie fand also keinen beschädigten Eintrag. Trotzdem würde der Empfänger statt des Titelbilds eine zweite Notiz bekommen. Wer nur zählt, sieht auf beiden Seiten zwei Dateien und übersieht beide Fehler.

![Fehlt B/cover.png · Zu viel B/notes.txt](/blog-assets/de/find-missing-files-in-a-zip/workflow-diagram.svg)

## Quellen

- [Python — zipfile · ZipFile.testzip()](https://docs.python.org/3/library/zipfile.html#zipfile.ZipFile.testzip)

## Häufige Fragen

### Was tun, wenn der Name stimmt, das Bild aber veraltet ist?

Öffnen Sie das Bild im Archiv und prüfen Sie eine Stelle, die Sie zuletzt geändert haben. Der Pfad kann über mehrere Fassungen gleich bleiben. Für eine exakte Kopie vergleichen Sie den Dateiinhalt mit dem gewünschten Original.

## Fazit

Erstellen Sie mit der korrigierten Auswahl ein neues Archiv. Öffnen Sie vor dem Versand den tatsächlichen Anhang und prüfen Sie, ob das Titelbild enthalten und die zusätzliche Notiz verschwunden ist.

[Einheitliche Dateinamen: eine einfache Konvention entwickeln](https://onnellab.com/blog/de/design-consistent-file-naming-system/)

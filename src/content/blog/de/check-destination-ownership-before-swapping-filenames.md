---
title: "Zwei Dateinamen tauschen, ohne eine Datei zu überschreiben"
card_title: "Zwei Dateinamen tauschen, ohne eine Datei zu überschreiben"
description: "In der Vorschau kommt jeder Zielname nur einmal vor. Im Ordner sind aber beide schon belegt. Wann hilft ein Zwischenname und wann sollten Sie abbrechen?"
short_answer: "Ein Zielname kann im Ordner schon belegt sein. Gehört er zu einer nicht ausgewählten Datei, brechen Sie ab. Beim Tausch zweier Namen hilft ein freier Zwischenname."
language: "de"
slug: "check-destination-ownership-before-swapping-filenames"
category: "productivity"
primary_keyword: "Dateinamen tauschen"
secondary_keywords: "Zwischenname|Namenskonflikt"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "Dateinamen tauschen"
canonical_url: "https://onnellab.com/blog/de/check-destination-ownership-before-swapping-filenames/"
topic_id: "TOPIC-0195"
image_specs: "Dateinamen tauschen"
related_articles: "Wiederkehrende Texte in wiederverwendbare Textbausteine umwandeln => https://onnellab.com/blog/de/turn-repeated-text-into-reusable-snippets/|Einheitliche Dateinamen: eine einfache Konvention entwickeln => https://onnellab.com/blog/de/design-consistent-file-naming-system/|Vor dem Überarbeiten der Notizen die Quellenversion festhalten => https://onnellab.com/blog/de/record-source-version-before-revising-notes/|Einheitliche Album- und Künstler-Tags: Künstlerangaben erhalten => https://onnellab.com/blog/de/consistent-album-artist-names/|Lange Textdokumente leichter navigieren => https://onnellab.com/blog/de/make-long-plain-text-easier-to-navigate/|Doppelte Musikdateien von unterschiedlichen Aufnahmen unterscheiden => https://onnellab.com/blog/de/distinguish-duplicate-music-files-from-different-recordings/"
published_at: "2026-12-18T09:00:00+09:00"
updated_at: "2026-12-18T09:00:00+09:00"
---

# Zwei Dateinamen tauschen, ohne eine Datei zu überschreiben

## Frage

Warum fehlt eine Datei, obwohl die Zielnamen verschieden sind?

## Kurzantwort

Ein Zielname kann im Ordner schon belegt sein. Gehört er zu einer nicht ausgewählten Datei, brechen Sie ab. Beim Tausch zweier Namen hilft ein freier Zwischenname.

Ein Namenstausch bedeutet, dass zwei Dateien ihre Namen wechseln und dabei ihren jeweiligen Inhalt behalten.

## Empfohlener Arbeitsablauf

Sie haben zwei Dateien aus einem Editor exportiert und dabei die Namen vertauscht. In der Vorschau steht neben `A.txt` der Zielname `B.txt` und neben `B.txt` der Zielname `A.txt`. Jeder Zielname kommt nur einmal vor. Im Ordner sind jedoch beide Namen bereits vergeben.

Vergleichen Sie vor dem Umbenennen jeden Zielnamen mit den aktuellen Dateinamen im Ordner. Welche Datei trägt den Namen schon? Gehört sie zur Auswahl?

### Wann Sie abbrechen und wann Sie einen Zwischenschritt brauchen

Wenn Sie nur `A.txt` ausgewählt haben und im Ordner bereits eine `B.txt` liegt, brechen Sie den Vorgang ab. Wählen Sie einen anderen Zielnamen oder entscheiden Sie gesondert, was mit der vorhandenen `B.txt` geschehen soll. Löschen Sie die Datei nicht bloß, damit die Vorschau keinen Konflikt mehr anzeigt.

Haben Sie beide Dateien ausgewählt, um die Namen zu tauschen? Dann müsste `B.txt` ihren Namen freigeben, bevor `A.txt` ihn übernehmen kann. Umgekehrt gilt dasselbe. Bei zwei direkten Umbenennungen gibt es also keine sichere Reihenfolge.

| Zielname | Nächster Schritt |
| --- | --- |
| Von einer Datei außerhalb der Auswahl belegt | Anhalten und einen anderen Namen wählen |
| Von der anderen Datei des Tauschs belegt | Einen freien Zwischennamen verwenden |

### Was beim Test mit zwei Dateikopien geschah

Für den Test verwendeten wir `Path.rename` mit Python 3.12.16 in einem isolierten Ordner unter Linux. In `A.txt` stand `first`, in `B.txt` stand `second`. Als wir `A.txt` in `B.txt` umbenannten, überschrieben wir die zweite Datei. Nach dem Umbenennen von `B.txt` in `A.txt` blieb nur `A.txt` mit dem Inhalt `first` übrig. Der Inhalt der zweiten Datei ging schon beim ersten Schritt verloren.

Unter Unix kann die Methode bei ausreichenden Berechtigungen eine vorhandene Zieldatei ohne Warnung ersetzen. Grafische Dateimanager, Windows-Programme und Synchronisierungsdienste können mit solchen Konflikten anders umgehen.

Mit frischen Kopien gingen wir in drei Schritten vor:

1. Wir gaben `A.txt` einen vorläufigen Namen, der im Ordner noch frei war.
2. Wir benannten `B.txt` in `A.txt` um.
3. Die Datei mit dem vorläufigen Namen erhielt den Namen `B.txt`.

Beide Inhalte blieben beim Tausch bytegenau erhalten. Testen Sie den Ablauf mit Kopien und protokollieren Sie jede Umbenennung. Wenn Ihr Werkzeug nicht erklärt, wie es Konflikte oder einen Namenstausch behandelt, verlassen Sie sich nicht darauf, dass es automatisch einen Zwischennamen vergibt.

![An Kopien testen: Dateinamen tauschen](/blog-assets/de/check-destination-ownership-before-swapping-filenames/workflow-diagram.svg)

## Quellen

- [Python 3.12: Dokumentation zu Path.rename](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.rename)

## Häufige Fragen

### Regelt mein Programm den Tausch automatisch?

Das sollten Sie nicht voraussetzen. Prüfen Sie zuerst, wie es mit einem belegten Zielnamen umgeht, und testen Sie den Tausch an entbehrlichen Kopien.

## Fazit

### Prüfen Sie die Inhalte, bevor Sie die Sicherung löschen

Öffnen Sie beide Dateien. In diesem Beispiel muss jetzt in `A.txt` der Text `second` stehen und in `B.txt` der Text `first`. Die Anzahl der Dateien allein sagt nichts über diese Zuordnung aus.

Bei größeren Mengen oder automatisierten Abläufen notieren Sie vorab die Prüfsumme jeder Originaldatei. Vergleichen Sie anschließend die Prüfsumme jeder umbenannten Datei mit der des jeweils vorgesehenen Originals. Schlägt ein Schritt fehl, halten Sie an und klären Sie anhand des Protokolls, welche Datei gerade welchen Namen trägt. Beginnen Sie erst dann mit der Wiederherstellung.

[Dateien sicher mit einer Vorschau umbenennen](https://onnellab.com/blog/de/rename-files-safely-preview-workflow/)

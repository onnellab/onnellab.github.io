---
title: "MP3 zeigt die falsche Länge an: Ursache und Lösung"
card_title: "MP3 zeigt die falsche Länge an: Ursache und Lösung"
description: "Möglicherweise steht die Länge nicht in der Datei und das Programm schätzt sie anhand der Bitrate. Hören Sie zuerst eine Kopie bis zum Ende an. Ist der Ton vollständig, kopieren Sie ihn ohne erneute Komprimierung in eine neue MP3-Datei."
short_answer: "Möglicherweise steht die Länge nicht in der Datei und das Programm schätzt sie anhand der Bitrate. Hören Sie zuerst eine Kopie bis zum Ende an. Ist der Ton vollständig, kopieren Sie ihn ohne erneute Komprimierung in eine neue MP3-Datei."
language: "de"
slug: "fix-wrong-mp3-length"
category: "music"
primary_keyword: "falsche Länge"
secondary_keywords: "variable Bitrate|MP3-Dauer"
status: "published"
related_apps: ""
search_intent: "troubleshoot"
tags: "falsche Länge"
canonical_url: "https://onnellab.com/blog/de/fix-wrong-mp3-length/"
topic_id: "TOPIC-0213"
image_specs: "falsche Länge"
related_articles: "Musikdateien auf Android für die Offline-Wiedergabe ordnen => https://onnellab.com/blog/de/organize-local-music-library-offline-android/|Doppelte Musikdateien von unterschiedlichen Aufnahmen unterscheiden => https://onnellab.com/blog/de/distinguish-duplicate-music-files-from-different-recordings/|Einheitliche Album- und Künstler-Tags: Künstlerangaben erhalten => https://onnellab.com/blog/de/consistent-album-artist-names/|Aufnahme- und Veröffentlichungsdatum in Musik-Metadaten => https://onnellab.com/blog/de/distinguish-recording-date-from-release-date/|Dateipfade einer Playlist nach dem Verschieben des Musikordners prüfen => https://onnellab.com/blog/de/compare-playlist-reference-paths-before-moving-files/|Zwei Dateinamen tauschen, ohne eine Datei zu überschreiben => https://onnellab.com/blog/de/check-destination-ownership-before-swapping-filenames/"
published_at: "2027-01-02T22:00:21+09:00"
updated_at: "2027-01-02T22:00:21+09:00"
---

# MP3 zeigt die falsche Länge an: Ursache und Lösung

## Frage

Warum wird eine zwei Minuten lange MP3-Datei mit mehr als vier Minuten angezeigt?

## Kurzantwort

Möglicherweise steht die Länge nicht in der Datei und das Programm schätzt sie anhand der Bitrate. Hören Sie zuerst eine Kopie bis zum Ende an. Ist der Ton vollständig, kopieren Sie ihn ohne erneute Komprimierung in eine neue MP3-Datei.

Die Bitrate ist die Datenmenge, die für eine Sekunde Ton verwendet wird. MP3-Dateien mit variabler Bitrate brauchen für Stille weniger Daten und für dichte Klänge mehr. Viele davon beginnen mit einem Xing-Frame, einem kleinen Block, der die Dauer enthalten kann. Fehlt er, teilen manche Programme die Dateigröße durch die Bitrate am Anfang. Ein Titel mit leisem Beginn kann dann viel länger erscheinen, als er ist.

## Empfohlener Arbeitsablauf

1. Kopieren Sie die MP3-Datei und spielen Sie die Kopie von Anfang an ab, bis der Ton endet. Notieren Sie diese Zeit. Ein Sprung kurz vor das Ende ist weniger zuverlässig, weil das Programm womöglich auch die Position nur schätzt.
2. Vergleichen Sie Ihre Zeit mit der angezeigten Länge. Ist der Ton vollständig und nur die Zahl falsch, folgt Schritt 3. Bricht das Lied mittendrin ab, suchen Sie das Original oder laden Sie die Datei erneut herunter.
3. Führen Sie `ffmpeg -i input.mp3 -c copy output.mp3` mit Ihren eigenen Dateinamen aus. Der Befehl kopiert die komprimierten Audiodaten unverändert und schreibt einen neuen Xing-Frame. Wenn Sie die Kommandozeile nicht nutzen und die Aufnahme noch haben, aus der die MP3-Datei entstanden ist, exportieren Sie daraus eine neue. Haben Sie nur die MP3-Datei und ist der Ton vollständig, können Sie sie behalten. Falsch ist nur die angezeigte Länge.
4. Öffnen Sie die neue Datei in Ihrem gewohnten Player. Prüfen Sie Länge, letzte Sekunden, Titel und Cover.

| Testdatei | Angezeigte Länge | Ton endet bei |
| --- | --- | --- |
| Ohne Xing-Frame | 4:18 | 2:00 |
| Derselbe Ton nach dem Kopieren | 2:00 | 2:00 |
| Ende abgeschnitten, Xing-Frame erhalten | 2:00 | 1:27 |

Die erste Datei haben wir mit FFmpeg 9.1 erstellt: eine Minute Stille, dann eine Minute Rauschen, kein Xing-Frame. `ffprobe` und das macOS-Werkzeug `afinfo` meldeten beide rund 4:18. Nach dem Kopieren meldeten beide 2:00, und die komprimierten Audiodaten waren identisch. Auch beim Kopieren einer Datei mit Tags blieben Titel, Interpret, Titelnummer und Cover erhalten. Ihr Player kann für dieselbe Datei eine andere falsche Zahl anzeigen.

![Angezeigt 4:18 · Hörbar 2:00 · Nach dem Kopieren 2:00](/blog-assets/de/fix-wrong-mp3-length/workflow-diagram.svg)

## Quellen

- [FFmpeg — MP3-Ausgabe und Xing/LAME-Frame](https://ffmpeg.org/ffmpeg-formats.html#mp3)
- [FFmpeg — Streamcopy](https://ffmpeg.org/ffmpeg.html#Streamcopy)
- [Android Developers — Warum ist das Springen in manchen MP3-Dateien ungenau?](https://developer.android.com/media/media3/exoplayer/troubleshooting#why-is-seeking-inaccurate-in-some-mp3-files)

## Häufige Fragen

### Kann die Länge richtig aussehen, obwohl ein Teil des Liedes fehlt?

Ja. Wir haben bei einer normalen MP3-Datei von zwei Minuten das Ende abgeschnitten. Beide Werkzeuge zeigten weiterhin 2:00, weil der Xing-Frame am Anfang unverändert war, doch der Ton endete bei 1:27. Nachdem wir denselben Befehl auf diese Datei angewendet hatten, zeigten beide 1:27. Der fehlende Ton kam nicht zurück.

## Fazit

Hören Sie die Datei bis zum Ende an, bevor Sie die Anzeige korrigieren. Behalten Sie die alte MP3-Datei, bis die neue die richtige Länge zeigt, vollständig abgespielt wird und Titel und Cover noch hat.

[Konvertierte Mediendateien prüfen, bevor Sie das Original ersetzen](https://onnellab.com/blog/de/test-converted-media-before-replacing-original/)

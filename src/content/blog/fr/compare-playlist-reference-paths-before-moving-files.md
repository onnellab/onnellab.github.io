---
title: "Vérifier les chemins d’une playlist après avoir déplacé un dossier de musique"
description: "avant de ranger le dossier d’origine, vérifiez que la playlist copiée lit les fichiers du nouvel emplacement."
language: "fr"
slug: "compare-playlist-reference-paths-before-moving-files"
category: "music"
short_answer: "Commencez par copier le dossier. Ouvrez la playlist depuis cette copie et repérez les fichiers que le lecteur utilise avant de toucher au dossier d’origine. Si le premier morceau se lance, le lecteur peut encore utiliser le fichier d’origine."
primary_keyword: "chemins d’une playlist"
secondary_keywords: ""
card_title: "Vérifier les chemins d’une playlist après avoir déplacé un dossier de musique"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "chemins d’une playlist"
canonical_url: "https://onnellab.com/blog/fr/compare-playlist-reference-paths-before-moving-files/"
topic_id: "TOPIC-0172"
image_specs: "Vérifiez les fichiers ouverts par la copie"
related_articles: "Dates d’enregistrement et de sortie dans les métadonnées musicales => https://onnellab.com/blog/fr/distinguish-recording-date-from-release-date/"
published_at: "2026-12-02T09:00:00+09:00"
updated_at: "2026-12-02T09:00:00+09:00"
---

# Vérifier les chemins d’une playlist après avoir déplacé un dossier de musique

Commencez par copier le dossier. Ouvrez la playlist depuis cette copie et repérez les fichiers que le lecteur utilise avant de toucher au dossier d’origine. Si le premier morceau se lance, le lecteur peut encore utiliser le fichier d’origine.

## Question

Quels fichiers la playlist copiée ouvre-t-elle réellement ?

## Réponse courte

Commencez par copier le dossier. Ouvrez la playlist depuis cette copie et repérez les fichiers que le lecteur utilise avant de toucher au dossier d’origine. Si le premier morceau se lance, le lecteur peut encore utiliser le fichier d’origine.

Dans cet exemple, un chemin relatif est un emplacement calculé depuis le dossier du fichier M3U. Un chemin absolu part de la racine du système de fichiers. Déplacer la liste ne le réécrit pas automatiquement.

## Méthode recommandée

1. Faites une sauvegarde séparée. Copiez tout le dossier, y compris le M3U et le sous-dossier Tracks, en conservant la même structure dans la copie.
2. Ouvrez directement le M3U copié. Vérifiez la provenance d’au moins deux morceaux dans les informations du lecteur ou son journal local. Si les fichiers portent le même nom, comparez aussi l’enregistrement.
3. Vérifiez chaque entrée qui doit utiliser le nouveau dossier. Certains lecteurs passent au titre suivant si un fichier manque. Gardez l’ancien dossier tant que toutes les entrées prévues ne sont pas vérifiées.

### Vérifier l’emplacement de deux morceaux
Ouvrez la copie de la playlist directement, sans passer par les éléments récents. Si le lecteur affiche l’emplacement du fichier, vérifiez au moins deux titres. Dans un M3U simple, Tracks/Opening.wav est un chemin relatif. Un chemin absolu peut rester lié à l’ancien dossier. Deux fichiers nommés Opening.wav peuvent contenir des enregistrements différents, l’un de cinq secondes, l’autre de deux. Comparez le chemin et l’enregistrement, pas seulement le nom.
### Vérifier qu’aucun morceau ne manque
Essayez une copie séparée qui contient uniquement la playlist ou à laquelle il manque le deuxième morceau. Vérifiez la deuxième entrée, même si la première se lit. Si vous ne pouvez pas vérifier le chemin réel, conservez le dossier d’origine.

![Vérifiez les fichiers ouverts par la copie](/blog-assets/fr/compare-playlist-reference-paths-before-moving-files/workflow-diagram.svg)

### Ce que mpv a ouvert pendant le test

Nous avons utilisé mpv 0.40.0 et des WAV de test, sans sortie audio. Les deux listes complètes ont fonctionné, même si l’une a encore ouvert un ancien fichier. Le journal indiquait le chemin réellement lu. La durée et le statut de sortie seuls ne suffisaient pas.

| Test | Fichiers réellement ouverts |
| --- | --- |
| Copie à chemins relatifs | Nouveaux fichiers Opening (2 s) et Closing (3 s) |
| Références mixtes | Ancien Opening (5 s) et nouveau Closing (3 s) ; les deux se lisent |
| Deuxième morceau absent | Seul le nouveau Opening (2 s) s’ouvre ; Closing est introuvable |
| Playlist seule | Aucun des deux fichiers ne s’ouvre |

## Références

- [mpv 0.40.0](https://github.com/mpv-player/mpv/blob/v0.40.0/DOCS/man/options.rst)

## Questions fréquentes

### Le M3U contient-il les morceaux ?

Il peut ne contenir que des références. Sauvegardez séparément les fichiers audio.

### Et si le lecteur n’affiche pas les chemins ?

Gardez les deux dossiers. Le nom du morceau ne suffit pas pour confirmer la migration.

## Conclusion

Commencez par vérifier deux morceaux. Avant de supprimer l’ancien dossier, vérifiez toutes les entrées censées utiliser le nouvel emplacement et gardez une sauvegarde séparée des fichiers audio.

[Dates d’enregistrement et de sortie dans les métadonnées musicales](https://onnellab.com/blog/fr/distinguish-recording-date-from-release-date/)

---
title: "Comment repérer un fichier oublié dans un ZIP"
card_title: "Comment repérer un fichier oublié dans un ZIP"
description: "Comparez les chemins complets dans le ZIP à la liste des fichiers à envoyer. Le test ne vérifie que les éléments présents dans l’archive."
short_answer: "Comparez les chemins complets dans le ZIP à la liste des fichiers à envoyer. Le test ne vérifie que les éléments présents dans l’archive."
language: "fr"
slug: "find-missing-files-in-a-zip"
category: "productivity"
primary_keyword: "fichier oublié"
secondary_keywords: "liste des fichiers|chemin relatif"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "fichier oublié"
canonical_url: "https://onnellab.com/blog/fr/find-missing-files-in-a-zip/"
topic_id: "TOPIC-0205"
image_specs: "fichier oublié"
related_articles: "Comment intervertir les noms de deux fichiers sans en écraser aucun => https://onnellab.com/blog/fr/check-destination-ownership-before-swapping-filenames/|Transformer les textes répétitifs en extraits réutilisables => https://onnellab.com/blog/fr/turn-repeated-text-into-reusable-snippets/|Créer une convention cohérente pour nommer ses fichiers => https://onnellab.com/blog/fr/design-consistent-file-naming-system/|Vérifier la table des matières et l’ordre des chapitres d’un EPUB => https://onnellab.com/blog/fr/check-epub-table-of-contents-and-reading-order/|Se repérer plus facilement dans un long document texte => https://onnellab.com/blog/fr/make-long-plain-text-easier-to-navigate/|Dans un texte, faut-il choisir la recherche littérale ou la recherche par motif ? => https://onnellab.com/blog/fr/choose-literal-or-pattern-search-for-text/"
published_at: "2026-12-30T12:23:47+09:00"
updated_at: "2026-12-30T12:23:47+09:00"
---

# Comment repérer un fichier oublié dans un ZIP

## Question

Pourquoi le test du ZIP réussit-il alors que la couverture manque ?

## Réponse courte

Comparez les chemins complets dans le ZIP à la liste des fichiers à envoyer. Le test ne vérifie que les éléments présents dans l’archive.

Un chemin relatif est le trajet à suivre depuis un dossier de départ pour atteindre un fichier. Pour envoyer un projet, partez de l’intérieur de son dossier. Gardez les noms des sous-dossiers même si chaque fichier semble avoir un nom distinct.

## Méthode recommandée

1. Avant la compression, dressez la liste des fichiers à partager. Écartez les brouillons personnels et enregistrez la liste en dehors du dossier du projet.
2. Ouvrez le ZIP en mode liste. Si vous ne voyez qu’un dossier portant le nom du projet, ouvrez-le. Comptez les fichiers sans inclure les dossiers.
3. Faites la comparaison dans les deux sens. Relevez les chemins absents du ZIP, puis les chemins que vous n’aviez pas prévu d’envoyer.

| Envoi prévu | Contenu du ZIP |
| --- | --- |
| `A/notes.txt` | `A/notes.txt` |
| `B/cover.png` | `B/notes.txt` |

Nous avons créé un petit ZIP en mémoire avec Python. Les deux fichiers étaient lisibles. La méthode `ZipFile.testzip()` a vérifié les en-têtes et les codes CRC, puis a renvoyé `None`. Elle n’a détecté aucun élément endommagé. Pourtant, le destinataire recevrait une deuxième note à la place de la couverture. Avec deux fichiers de chaque côté, un simple décompte masque les deux erreurs.

![Absent B/cover.png · En trop B/notes.txt](/blog-assets/fr/find-missing-files-in-a-zip/workflow-diagram.svg)

## Références

- [Python — zipfile · ZipFile.testzip()](https://docs.python.org/3/library/zipfile.html#zipfile.ZipFile.testzip)

## Questions fréquentes

### Et si le nom est correct mais que la couverture date d’une ancienne version ?

Ouvrez l’image de l’archive et vérifiez un détail modifié lors de la dernière révision. Plusieurs versions peuvent partager le même chemin. Pour une copie exacte, comparez le contenu du fichier à celui de l’original choisi.

## Conclusion

Corrigez la sélection et créez un nouveau ZIP. Avant l’envoi, ouvrez la pièce jointe elle-même pour vérifier que la couverture est bien là et que la note en trop a disparu.

[Créer une convention cohérente pour nommer ses fichiers](https://onnellab.com/blog/fr/design-consistent-file-naming-system/)

---
title: "Comment intervertir les noms de deux fichiers sans en écraser aucun"
card_title: "Comment intervertir les noms de deux fichiers sans en écraser aucun"
description: "Les deux noms proposés sont déjà pris. Vérifiez quels fichiers les portent pour savoir quand vous arrêter et quand utiliser un nom temporaire."
short_answer: "Si un fichier hors de la sélection porte déjà le nom voulu, arrêtez-vous. Pour échanger deux noms, donnez d’abord à l’un des fichiers un nom temporaire libre."
language: "fr"
slug: "check-destination-ownership-before-swapping-filenames"
category: "productivity"
primary_keyword: "intervertir les noms de deux fichiers"
secondary_keywords: "nom provisoire|conflit de noms"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "intervertir les noms de deux fichiers"
canonical_url: "https://onnellab.com/blog/fr/check-destination-ownership-before-swapping-filenames/"
topic_id: "TOPIC-0196"
image_specs: "intervertir les noms de deux fichiers"
related_articles: "Transformer les textes répétitifs en extraits réutilisables => https://onnellab.com/blog/fr/turn-repeated-text-into-reusable-snippets/|Créer une convention cohérente pour nommer ses fichiers => https://onnellab.com/blog/fr/design-consistent-file-naming-system/|Vérifier la table des matières et l’ordre des chapitres d’un EPUB => https://onnellab.com/blog/fr/check-epub-table-of-contents-and-reading-order/|Tester un fichier multimédia converti avant de remplacer l’original => https://onnellab.com/blog/fr/test-converted-media-before-replacing-original/|Comment séparer les notes de source de vos conclusions => https://onnellab.com/blog/fr/separate-source-notes-from-conclusions/|Des tags d’album et d’artiste cohérents, des crédits préservés => https://onnellab.com/blog/fr/consistent-album-artist-names/"
published_at: "2026-12-18T09:00:00+09:00"
updated_at: "2026-12-18T09:00:00+09:00"
---

# Comment intervertir les noms de deux fichiers sans en écraser aucun

## Question

Pourquoi un fichier a-t-il disparu alors que les noms prévus étaient différents ?

## Réponse courte

Si un fichier hors de la sélection porte déjà le nom voulu, arrêtez-vous. Pour échanger deux noms, donnez d’abord à l’un des fichiers un nom temporaire libre.

Une permutation est une opération qui permet d’intervertir les noms de deux fichiers sans modifier leur contenu.

## Méthode recommandée

Vous avez inversé les noms de deux fichiers en les exportant depuis un éditeur. Pour corriger l’erreur, vous prévoyez de renommer `A.txt` en `B.txt` et `B.txt` en `A.txt`. Dans l’aperçu, chaque nom n’apparaît qu’une fois dans la colonne de destination. Dans le dossier, pourtant, les deux noms sont déjà pris.

Avant de valider, comparez les noms proposés à ceux qui figurent dans le dossier. Pour chaque nom déjà pris, identifiez le fichier qui le porte. Fait-il partie de votre sélection ?

### Deux cas à distinguer selon la sélection

Si vous avez sélectionné uniquement `A.txt` et que `B.txt` existe déjà, arrêtez-vous. Choisissez un autre nom ou décidez séparément du sort de `B.txt`. Ne supprimez pas ce fichier simplement pour faire disparaître l’alerte dans l’aperçu.

Si vous avez sélectionné les deux fichiers pour intervertir leurs noms, il faut d’abord libérer un nom. Pour renommer `A.txt` en `B.txt`, il faudrait commencer par renommer `B.txt`. Or le nom prévu pour ce dernier, `A.txt`, est lui aussi pris. Inverser l’ordre des deux opérations ne résout donc rien.

| Nom de destination | Étape suivante |
| --- | --- |
| Utilisé par un fichier hors sélection | Arrêter et choisir un autre nom |
| Utilisé par l’autre fichier à renommer | Passer par un nom temporaire libre |

### Ce qui s’est passé lors du test sur des copies

Nous avons testé la méthode `Path.rename` de Python 3.12.16 dans un dossier isolé sous Linux. Le fichier `A.txt` contenait `first` et `B.txt` contenait `second`. En renommant `A.txt` en `B.txt`, nous avons écrasé le second fichier. Après avoir renommé `B.txt` en `A.txt`, il ne restait que `A.txt`, avec le texte `first`. La perte a eu lieu dès la première étape.

Sous Unix, si les droits de l’utilisateur le permettent, cette méthode peut remplacer un fichier existant sans avertissement. Un outil graphique, un programme Windows ou un service de synchronisation peut gérer ce conflit autrement.

Nous avons repris le test sur de nouvelles copies, en trois étapes :

1. Nous avons donné à `A.txt` un nom temporaire encore disponible dans le dossier.
2. Nous avons renommé `B.txt` en `A.txt`.
3. Nous avons donné le nom `B.txt` au fichier qui portait le nom temporaire.

Les deux fichiers ont ainsi échangé leurs noms sans perdre un seul octet de leur contenu. Faites l’essai sur des copies et consignez chaque changement de nom. Si votre outil n’explique pas comment il gère les conflits et les échanges de noms, ne partez pas du principe qu’il attribuera lui-même un nom temporaire.

![Test sur des copies: intervertir les noms de deux fichiers](/blog-assets/fr/check-destination-ownership-before-swapping-filenames/workflow-diagram.svg)

## Références

- [Documentation de Python 3.12 sur Path.rename](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.rename)

## Questions fréquentes

### Puis-je supposer que mon outil gère automatiquement la permutation ?

Non. Vérifiez son comportement si le nom de destination est déjà pris, puis testez la permutation avec des copies sans valeur.

## Conclusion

### Vérifiez les contenus avant de supprimer la sauvegarde

Ouvrez les deux fichiers. Dans cet exemple, vous devez désormais lire `second` dans `A.txt` et `first` dans `B.txt`. Compter les fichiers ne suffit pas pour vérifier cette correspondance.

Pour un lot important ou une opération automatisée, relevez au préalable la somme de contrôle de chaque original. Comparez ensuite celle de chaque fichier renommé à celle de l’original qui devait recevoir ce nom. Si une étape échoue, interrompez l’opération. Consultez votre relevé pour déterminer quel fichier porte quel nom avant de tenter une restauration.

[Renommer des fichiers en lot en vérifiant d’abord l’aperçu](https://onnellab.com/blog/fr/rename-files-safely-preview-workflow/)

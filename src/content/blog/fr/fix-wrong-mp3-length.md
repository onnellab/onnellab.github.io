---
title: "MP3 : pourquoi la durée affichée est fausse et comment la corriger"
card_title: "MP3 : pourquoi la durée affichée est fausse et comment la corriger"
description: "Le fichier n’indique peut-être pas sa durée, et le logiciel l’estime d’après le débit. Écoutez d’abord une copie jusqu’au bout. Si le son est complet, copiez l’audio dans un nouveau MP3 sans le recompresser."
short_answer: "Le fichier n’indique peut-être pas sa durée, et le logiciel l’estime d’après le débit. Écoutez d’abord une copie jusqu’au bout. Si le son est complet, copiez l’audio dans un nouveau MP3 sans le recompresser."
language: "fr"
slug: "fix-wrong-mp3-length"
category: "music"
primary_keyword: "durée affichée"
secondary_keywords: "débit variable|durée d’un MP3"
status: "published"
related_apps: ""
search_intent: "troubleshoot"
tags: "durée affichée"
canonical_url: "https://onnellab.com/blog/fr/fix-wrong-mp3-length/"
topic_id: "TOPIC-0214"
image_specs: "durée affichée"
related_articles: "Dates d’enregistrement et de sortie dans les métadonnées musicales => https://onnellab.com/blog/fr/distinguish-recording-date-from-release-date/|Des tags d’album et d’artiste cohérents, des crédits préservés => https://onnellab.com/blog/fr/consistent-album-artist-names/|Distinguer les fichiers musicaux en double des enregistrements différents => https://onnellab.com/blog/fr/distinguish-duplicate-music-files-from-different-recordings/|Vérifier les chemins d’une playlist après avoir déplacé un dossier de musique => https://onnellab.com/blog/fr/compare-playlist-reference-paths-before-moving-files/|Organiser sa musique sur Android pour une écoute hors ligne => https://onnellab.com/blog/fr/organize-local-music-library-offline-android/|Vérifier la table des matières et l’ordre des chapitres d’un EPUB => https://onnellab.com/blog/fr/check-epub-table-of-contents-and-reading-order/"
published_at: "2027-01-02T22:00:21+09:00"
updated_at: "2027-01-02T22:00:21+09:00"
---

# MP3 : pourquoi la durée affichée est fausse et comment la corriger

## Question

Pourquoi un MP3 de deux minutes est-il annoncé à plus de quatre ?

## Réponse courte

Le fichier n’indique peut-être pas sa durée, et le logiciel l’estime d’après le débit. Écoutez d’abord une copie jusqu’au bout. Si le son est complet, copiez l’audio dans un nouveau MP3 sans le recompresser.

Le débit est la quantité de données utilisée pour chaque seconde de son. Un MP3 à débit variable en consomme moins pour le silence et davantage pour les passages denses. Beaucoup de ces fichiers commencent par une trame Xing, un petit bloc qui peut contenir la durée. Si elle manque, certains logiciels divisent la taille du fichier par le débit relevé au début. Un morceau qui commence en silence peut alors paraître bien plus long qu’il ne l’est.

## Méthode recommandée

1. Faites une copie du MP3 et écoutez-la depuis le début jusqu’à la fin du son. Notez ce temps. Sauter vers la fin est moins fiable, car le logiciel peut aussi estimer la position.
2. Comparez ce temps avec la durée affichée. Si le son est complet et que seule la durée affichée soit fausse, passez à l’étape 3. Si le morceau s’arrête en cours de route, retrouvez l’original ou téléchargez-le à nouveau.
3. Exécutez `ffmpeg -i input.mp3 -c copy output.mp3` avec vos propres noms de fichiers. La commande recopie l’audio compressé tel quel et écrit une nouvelle trame Xing. Si vous n’utilisez pas la ligne de commande et que vous ayez encore l’enregistrement qui a servi à créer le MP3, exportez un nouveau MP3 à partir de cet enregistrement. Si vous n’avez que le MP3 et que le son soit complet, vous pouvez le garder. Seule la durée affichée est fausse.
4. Ouvrez le nouveau fichier dans votre lecteur habituel. Vérifiez la durée, les dernières secondes, le titre et la pochette.

| Fichier testé | Durée affichée | Fin du son |
| --- | --- | --- |
| Sans trame Xing | 4:18 | 2:00 |
| Même audio après la copie | 2:00 | 2:00 |
| Fin coupée, trame Xing conservée | 2:00 | 1:27 |

Nous avons créé le premier fichier avec FFmpeg 9.1 : une minute de silence, puis une minute de bruit, sans trame Xing. `ffprobe` et l’outil `afinfo` de macOS ont tous deux annoncé environ 4:18. Après la copie, les deux ont indiqué 2:00, et les données audio compressées étaient identiques. Avec un fichier contenant des tags, le titre, l’artiste, le numéro de piste et la pochette ont aussi été conservés. Pour un même fichier, votre lecteur peut afficher une autre durée erronée.

![Affiché 4:18 · Écouté 2:00 · Après la copie 2:00](/blog-assets/fr/fix-wrong-mp3-length/workflow-diagram.svg)

## Références

- [FFmpeg — Sortie MP3 et trame Xing/LAME](https://ffmpeg.org/ffmpeg-formats.html#mp3)
- [FFmpeg — Copie de flux](https://ffmpeg.org/ffmpeg.html#Streamcopy)
- [Android Developers — Pourquoi le déplacement est imprécis dans certains fichiers MP3](https://developer.android.com/media/media3/exoplayer/troubleshooting#why-is-seeking-inaccurate-in-some-mp3-files)

## Questions fréquentes

### La durée peut-elle sembler juste alors qu’il manque une partie du morceau ?

Oui. Nous avons coupé la fin d’un MP3 normal de deux minutes. Les deux outils affichaient toujours 2:00, car la trame Xing du début n’avait pas changé, mais le son s’arrêtait à 1:27. Après avoir exécuté la même commande sur ce fichier, nous avons obtenu 1:27 avec les deux outils. Le son manquant n’est pas revenu.

## Conclusion

Écoutez le fichier jusqu’au bout avant de corriger la durée affichée. Gardez l’ancien MP3 tant que vous n’avez pas vérifié que le nouveau indique la bonne durée, se lit en entier et conserve son titre et sa pochette.

[Tester un fichier multimédia converti avant de remplacer l’original](https://onnellab.com/blog/fr/test-converted-media-before-replacing-original/)

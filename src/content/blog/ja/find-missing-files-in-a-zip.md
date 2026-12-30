---
title: "ZIPを開けるのにファイルが足りないときの確認方法"
card_title: "ZIPを開けるのにファイルが足りないときの確認方法"
description: "送る予定のファイルの一覧と、ZIPの中のパスを照合します。テストで確認できるのは、すでに入っているファイルです。最初から選び忘れた画像は検出できません。"
short_answer: "送る予定のファイルの一覧と、ZIPの中のパスを照合します。テストで確認できるのは、すでに入っているファイルです。最初から選び忘れた画像は検出できません。"
language: "ja"
slug: "find-missing-files-in-a-zip"
category: "productivity"
primary_keyword: "ZIPを開ける"
secondary_keywords: "ファイル一覧|相対パス"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "ZIPを開ける"
canonical_url: "https://onnellab.com/blog/ja/find-missing-files-in-a-zip/"
topic_id: "TOPIC-0200"
image_specs: "ZIPを開ける"
related_articles: "繰り返し使う文章を再利用できる定型文に整理する方法 => https://onnellab.com/blog/ja/turn-repeated-text-into-reusable-snippets/|探しやすいファイル命名ルールの作り方 => https://onnellab.com/blog/ja/design-consistent-file-naming-system/|ファイル名を入れ替える前に、変更先の名前が使用中か確認する => https://onnellab.com/blog/ja/check-destination-ownership-before-swapping-filenames/|Androidの音楽ファイルをオフライン再生用に整理する方法 => https://onnellab.com/blog/ja/organize-local-music-library-offline-android/|EPUBの目次リンクと章の順序を確認する方法 => https://onnellab.com/blog/ja/check-epub-table-of-contents-and-reading-order/|元ファイルを置き換える前に変換後のメディアを確認する方法 => https://onnellab.com/blog/ja/test-converted-media-before-replacing-original/"
published_at: "2026-12-30T12:23:47+09:00"
updated_at: "2026-12-30T12:23:47+09:00"
---

# ZIPを開けるのにファイルが足りないときの確認方法

## 質問

ZIPのテストに合格したのに、なぜ表紙の画像が入っていないのでしょうか？

## 短い回答

送る予定のファイルの一覧と、ZIPの中のパスを照合します。テストで確認できるのは、すでに入っているファイルです。最初から選び忘れた画像は検出できません。

相対パスとは、基準にしたフォルダからファイルまでの道順を表すものです。プロジェクトを送るなら、そのフォルダの中を起点にします。ファイル名が重複していなくても、サブフォルダ名を残してください。

## 推奨ワークフロー

1. 圧縮する前に、送るファイルの一覧を作ります。個人用の下書きは除き、一覧自体が紛れ込まないようにプロジェクトの外に保存します。
2. ZIPを一覧表示で開きます。プロジェクト名のフォルダが一つだけ見える場合は、その中に入ります。件数を数えるときはフォルダを除きます。
3. 両方の一覧を行き来して、入れ忘れたパスと、予定になかったパスに別々の印を付けます。

| 送る予定 | ZIPの中身 |
| --- | --- |
| `A/notes.txt` | `A/notes.txt` |
| `B/cover.png` | `B/notes.txt` |

Pythonでメモリ上に小さなZIPを作りました。どちらのファイルも読み取れました。ヘッダーとCRCを調べる `ZipFile.testzip()` の戻り値は `None` で、破損は検出されませんでした。それでも、受け取る人の手元には表紙の代わりに別のメモが届きます。どちらも合計は二件なので、数だけでは両方の間違いを見逃します。

![不足 B/cover.png · 余分 B/notes.txt](/blog-assets/ja/find-missing-files-in-a-zip/workflow-diagram.svg)

## 参考資料

- [Python — zipfile · ZipFile.testzip()](https://docs.python.org/3/library/zipfile.html#zipfile.ZipFile.testzip)

## よくある質問

### 名前は合っていても表紙が古い場合は？

圧縮した画像を開いて、最後に直した箇所を見てください。版が変わってもパスは同じことがあります。完全な一致が必要なら、送りたかった原本と内容を比較します。

## 結論

選択をやり直して、新しいZIPを作ります。送信直前に実際の添付ファイルを開き、表紙があり、余分なメモがないことを確認します。

[探しやすいファイル命名ルールの作り方](https://onnellab.com/blog/ja/design-consistent-file-naming-system/)

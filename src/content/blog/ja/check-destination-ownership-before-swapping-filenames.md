---
title: "ファイル名を入れ替える前に、変更先の名前が使用中か確認する"
card_title: "ファイル名を入れ替える前に、変更先の名前が使用中か確認する"
description: "プレビューで変更後の名前が重複していなくても、最初の操作で片方のファイルを上書きすることがあります。二つの名前を入れ替える場合は、仮の名前を一つ用意します。"
short_answer: "プレビューで変更後の名前が重複していなくても、最初の操作で片方のファイルを上書きすることがあります。二つの名前を入れ替える場合は、仮の名前を一つ用意します。"
language: "ja"
slug: "check-destination-ownership-before-swapping-filenames"
category: "productivity"
primary_keyword: "ファイル名の入れ替え"
secondary_keywords: "仮のファイル名|名前の競合"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "ファイル名の入れ替え"
canonical_url: "https://onnellab.com/blog/ja/check-destination-ownership-before-swapping-filenames/"
topic_id: "TOPIC-0191"
image_specs: "ファイル名の入れ替え"
related_articles: "繰り返し使う文章を再利用できる定型文に整理する方法 => https://onnellab.com/blog/ja/turn-repeated-text-into-reusable-snippets/|探しやすいファイル命名ルールの作り方 => https://onnellab.com/blog/ja/design-consistent-file-naming-system/|Androidの音楽ファイルをオフライン再生用に整理する方法 => https://onnellab.com/blog/ja/organize-local-music-library-offline-android/|EPUBの目次リンクと章の順序を確認する方法 => https://onnellab.com/blog/ja/check-epub-table-of-contents-and-reading-order/|元ファイルを置き換える前に変換後のメディアを確認する方法 => https://onnellab.com/blog/ja/test-converted-media-before-replacing-original/|出典メモと自分の結論を分ける方法 => https://onnellab.com/blog/ja/separate-source-notes-from-conclusions/"
published_at: "2026-12-18T09:00:00+09:00"
updated_at: "2026-12-18T09:00:00+09:00"
---

# ファイル名を入れ替える前に、変更先の名前が使用中か確認する

## 質問

変更後の名前は別々なのに、なぜファイルが一つ消えたのか？

## 短い回答

プレビューで変更後の名前が重複していなくても、最初の操作で片方のファイルを上書きすることがあります。二つの名前を入れ替える場合は、仮の名前を一つ用意します。

ファイル名の入れ替えとは、内容を変更せずに二つのファイルの名前を交換することです。

## 推奨ワークフロー

エディターから書き出した `A.txt` と `B.txt` の名前が逆になっていたとします。プレビューの「変更後」の欄には、`B.txt` と `A.txt` が一度ずつ並びます。ところが、今のフォルダーを見ると、どちらの名前もすでに別のファイルが使っています。

実行する前に、変更後の名前を一つずつ現在のファイル一覧と照らし合わせてください。同じ名前のファイルがあれば、そのファイルも今回の変更対象に含めたかどうかを確認します。

### その名前を使っているファイルも変更の対象ですか？

`A.txt` だけを選び、既存の `B.txt` には手を加えないつもりなら、ここで作業を止めます。`A.txt` に別の名前を付けるか、今ある `B.txt` をどう扱うかを別途決めてください。プレビューの警告を消すために既存のファイルを削除するのは避けましょう。

両方を選んだ場合は、変更の順番を考えます。`A.txt` を `B.txt` にするには、先に `B.txt` の名前を変える必要があります。では `B.txt` から始めようとすると、今度は `A.txt` が先に空いていなければなりません。二つの名前だけでは、どちらから始めても安全に入れ替えられません。

| 変更先の名前 | 次にすること |
| --- | --- |
| 選択していないファイルが使用中 | 操作を止めて別の名前を選ぶ |
| 入れ替え相手が使用中 | 未使用の仮の名前を経由する |

### テスト用のコピーで二通りの手順を試す

実際の利用者のファイルには触れず、Linux にテスト専用のフォルダーを用意しました。`A.txt` の中身は `first`、`B.txt` の中身は `second` です。名前の変更には Python 3.12.16 の `Path.rename` を使いました。

まず `A.txt` を `B.txt` に変更すると、その時点で元の `B.txt` が上書きされました。続けて `B.txt` を `A.txt` に戻したところ、残ったのは `first` と書かれた `A.txt` だけでした。名前を戻しても、上書きされた `second` は戻りません。

これは Python のドキュメントに記載されている Unix での動作です。画面上で操作するツールや Windows のソフト、同期サービスでは、同名のファイルがある場合の処理が異なることがあります。Windows とモバイル端末では試していません。

次に、新しいコピーを用意し、フォルダー内にも変更予定の一覧にもない名前を一つ選びました。今度は次の順番で操作します。

1. `A.txt` に仮の名前を付け、`A.txt` という名前を空けます。
2. 元の `B.txt` を `A.txt` に変更します。
3. 仮の名前を付けたファイルを `B.txt` に変更します。

この手順では、入れ替え後の両ファイルの内容が、それぞれ対応する元のファイルとバイト単位で一致しました。ツールの説明に、名前が重複したときの処理や入れ替えの手順が書かれていなければ、自動で仮の名前に退避してくれるとは限りません。コピーで試し、各段階で変更前と変更後の名前を記録しておきましょう。

![コピーで試す: ファイル名の入れ替え](/blog-assets/ja/check-destination-ownership-before-swapping-filenames/workflow-diagram.svg)

## 参考資料

- [Python 3.12 ドキュメント「Path.rename」](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.rename)

## よくある質問

### 使っているツールが自動で処理すると考えてよいですか？

いいえ。変更先の名前が使用中の場合の動作を確認し、破棄できるコピーで先に試してください。

## 結論

### バックアップを削除する前に、両方の中身を確かめる

今回の例なら、`A.txt` を開くと `second`、`B.txt` を開くと `first` になっていれば成功です。ファイル数を確認するだけでは、名前と中身の組み合わせまでは分かりません。

大量のファイルを扱う場合や自動化する場合は、作業前にファイルごとのチェックサムを記録します。変更後の `A.txt` は元の `B.txt` と、変更後の `B.txt` は元の `A.txt` と照合してください。途中で操作に失敗したら、そこで作業を止めます。記録をたどり、各ファイルが今どの名前で残っているかを確認してから復旧に取りかかりましょう。

[プレビューを使って安全にファイル名を変更する方法](https://onnellab.com/blog/ja/rename-files-safely-preview-workflow/)

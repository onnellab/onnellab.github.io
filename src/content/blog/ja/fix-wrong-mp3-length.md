---
title: "MP3の再生時間が実際と違うときの原因と直し方"
card_title: "MP3の再生時間が実際と違うときの原因と直し方"
description: "ファイルに長さの情報がなく、ソフトがビットレートから推定している可能性があります。まずコピーを最後まで再生してください。音が欠けていなければ、再圧縮せずに音声を新しいMP3へコピーします。"
short_answer: "ファイルに長さの情報がなく、ソフトがビットレートから推定している可能性があります。まずコピーを最後まで再生してください。音が欠けていなければ、再圧縮せずに音声を新しいMP3へコピーします。"
language: "ja"
slug: "fix-wrong-mp3-length"
category: "music"
primary_keyword: "再生時間"
secondary_keywords: "可変ビットレート|MP3の長さ"
status: "published"
related_apps: ""
search_intent: "troubleshoot"
tags: "再生時間"
canonical_url: "https://onnellab.com/blog/ja/fix-wrong-mp3-length/"
topic_id: "TOPIC-0209"
image_specs: "再生時間"
related_articles: "Androidの音楽ファイルをオフライン再生用に整理する方法 => https://onnellab.com/blog/ja/organize-local-music-library-offline-android/|アルバム名とアーティスト名のタグを整える：曲ごとのクレジットを守る => https://onnellab.com/blog/ja/consistent-album-artist-names/|重複した音楽ファイルと異なる録音を見分ける => https://onnellab.com/blog/ja/distinguish-duplicate-music-files-from-different-recordings/|音楽メタデータの録音日と発売日を区別する => https://onnellab.com/blog/ja/distinguish-recording-date-from-release-date/|音楽フォルダーを移した後にプレイリストの参照先を確認する => https://onnellab.com/blog/ja/compare-playlist-reference-paths-before-moving-files/|EPUBの目次リンクと章の順序を確認する方法 => https://onnellab.com/blog/ja/check-epub-table-of-contents-and-reading-order/"
published_at: "2027-01-02T22:00:21+09:00"
updated_at: "2027-01-02T22:00:21+09:00"
---

# MP3の再生時間が実際と違うときの原因と直し方

## 質問

2分のMP3が、なぜ4分以上と表示されるのですか？

## 短い回答

ファイルに長さの情報がなく、ソフトがビットレートから推定している可能性があります。まずコピーを最後まで再生してください。音が欠けていなければ、再圧縮せずに音声を新しいMP3へコピーします。

ビットレートとは、1秒分の音声に使うデータ量のことです。可変ビットレートのMP3は、静かな部分では少なく、音が複雑な部分では多くのデータを使います。こうしたファイルの多くは、先頭のXingフレームという小さな領域に全体の長さを記録しています。これがないと、先頭付近のビットレートでファイルサイズを割って長さを求めるソフトもあります。そのため、静かに始まる曲は実際よりかなり長く表示されることがあります。

## 推奨ワークフロー

1. MP3をコピーし、コピーのほうを最初から音が終わるまで再生して、音が終わった時点の再生時間を書き留めます。終わり近くへ飛ぶと、その位置も推定値のことがあるので、正確さは落ちます。
2. 書き留めた時間と画面の再生時間を比べます。音が最後まであり、数字だけが違うなら手順3へ進みます。曲が途中で切れるなら、元のファイルを探すか、ダウンロードし直してください。
3. `ffmpeg -i input.mp3 -c copy output.mp3` の `input.mp3` と `output.mp3` を実際のファイル名に置き換えて実行します。圧縮済みの音声をそのままコピーし、Xingフレームを新しく書き込みます。コマンドを使わず、MP3の作成に使った録音が手元にある場合は、そこから書き出し直します。MP3しかなくても、音が欠けていなければそのまま使えます。違っているのは表示だけです。
4. 新しいファイルを普段のプレーヤーで開き、再生時間、最後の数秒、曲名、ジャケット画像を確認します。

| 試したファイル | 表示された時間 | 音が終わる位置 |
| --- | --- | --- |
| Xingフレームなし | 4:18 | 2:00 |
| 同じ音声をコピーした後 | 2:00 | 2:00 |
| 後ろが欠け、Xingフレームは残存 | 2:00 | 1:27 |

最初のファイルはFFmpeg 9.1で作りました。無音1分のあとにノイズ1分が続き、Xingフレームはありません。`ffprobe` とmacOSの `afinfo` は、どちらも約4分18秒と報告しました。コピー後はどちらも2分になり、圧縮された音声データは元と同一でした。タグ付きのファイルでも試したところ、曲名、アーティスト、トラック番号、ジャケット画像は残っていました。同じファイルでも、プレーヤーによって違う数字が出ることがあります。

![表示 4:18 · 実際の再生 2:00 · コピー後 2:00](/blog-assets/ja/fix-wrong-mp3-length/workflow-diagram.svg)

## 参考資料

- [FFmpeg — MP3の出力とXing/LAMEフレーム](https://ffmpeg.org/ffmpeg-formats.html#mp3)
- [FFmpeg — ストリームコピー](https://ffmpeg.org/ffmpeg.html#Streamcopy)
- [Android Developers — 一部のMP3ファイルでシークが不正確になる理由](https://developer.android.com/media/media3/exoplayer/troubleshooting#why-is-seeking-inaccurate-in-some-mp3-files)

## よくある質問

### 再生時間が正しく見えても、曲の一部が欠けていることはありますか？

あります。正常な2分のMP3の後ろを切り落としてみました。先頭のXingフレームは元のままなので、どちらのツールも2分と表示しましたが、音は1分27秒で終わりました。このファイルに同じコマンドを実行すると、どちらの表示も1分27秒に変わりましたが、欠けた音は戻りませんでした。

## 結論

数字を直す前に、ファイルを最後まで聴いてください。新しいMP3の長さが正しく、曲名とジャケット画像がそろい、最後まで再生できると確かめるまで、修正前のMP3は残しておきましょう。

[元ファイルを置き換える前に変換後のメディアを確認する方法](https://onnellab.com/blog/ja/test-converted-media-before-replacing-original/)

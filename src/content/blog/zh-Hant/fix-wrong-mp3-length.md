---
title: "MP3 顯示的播放長度不對？原因與修正方法"
card_title: "MP3 顯示的播放長度不對？原因與修正方法"
description: "檔案裡可能沒有記錄長度，程式只好用位元率估算。先把副本從頭播到尾。如果聲音完整，就把音訊原封不動複製到新的 MP3 檔，不必重新壓縮。"
short_answer: "檔案裡可能沒有記錄長度，程式只好用位元率估算。先把副本從頭播到尾。如果聲音完整，就把音訊原封不動複製到新的 MP3 檔，不必重新壓縮。"
language: "zh-Hant"
slug: "fix-wrong-mp3-length"
category: "music"
primary_keyword: "播放長度"
secondary_keywords: "變動位元率|MP3 長度"
status: "published"
related_apps: ""
search_intent: "troubleshoot"
tags: "播放長度"
canonical_url: "https://onnellab.com/blog/zh-hant/fix-wrong-mp3-length/"
topic_id: "TOPIC-0211"
image_specs: "播放長度"
related_articles: "在 Android 整理音樂檔案，準備離線播放 => https://onnellab.com/blog/zh-hant/organize-local-music-library-offline-android/|統一專輯與藝人標籤，保留曲目署名 => https://onnellab.com/blog/zh-hant/consistent-album-artist-names/|分辨重複音樂檔案與不同錄音 => https://onnellab.com/blog/zh-hant/distinguish-duplicate-music-files-from-different-recordings/|區分音樂中繼資料中的錄音日期與發行日期 => https://onnellab.com/blog/zh-hant/distinguish-recording-date-from-release-date/|搬移音樂資料夾後，檢查播放清單的檔案路徑 => https://onnellab.com/blog/zh-hant/compare-playlist-reference-paths-before-moving-files/|檢查 EPUB 的目錄連結與章節順序 => https://onnellab.com/blog/zh-hant/check-epub-table-of-contents-and-reading-order/"
published_at: "2027-01-02T22:00:21+09:00"
updated_at: "2027-01-02T22:00:21+09:00"
---

# MP3 顯示的播放長度不對？原因與修正方法

## 問題

兩分鐘的 MP3 為什麼顯示超過四分鐘？

## 簡短回答

檔案裡可能沒有記錄長度，程式只好用位元率估算。先把副本從頭播到尾。如果聲音完整，就把音訊原封不動複製到新的 MP3 檔，不必重新壓縮。

位元率是指每秒音訊所用的資料量。變動位元率的 MP3 在安靜處用得少，在聲音複雜處用得多。許多這類檔案的開頭都有一個 Xing 訊框，這一小塊資料可以記錄總長度。少了它，有些程式會用檔案大小除以開頭附近的位元率，推算播放長度。開頭很安靜的曲子，顯示的時間就可能比實際長很多。

## 建議流程

1. 複製一份 MP3，把副本從頭播到聲音結束，記下時間。直接跳到結尾附近比較不可靠，因為程式定位時也可能只是估算。
2. 比較記下的時間和畫面上的播放長度。聲音完整、只有數字不對，就繼續第 3 步。如果歌曲中途斷掉，請找回原始檔案或重新下載。
3. 換成自己的檔名，執行 `ffmpeg -i input.mp3 -c copy output.mp3`。這個指令會原樣複製已壓縮的音訊，並寫入新的 Xing 訊框。如果不想用命令列，而且還留著當初製作 MP3 的錄音，可以用它重新匯出 MP3。如果只有 MP3，聲音又完整，可以繼續使用，錯的只是顯示的長度。
4. 用平常的播放器開啟新檔案，檢查播放長度、最後幾秒、標題和封面。

| 測試檔案 | 顯示長度 | 聲音結束 |
| --- | --- | --- |
| 沒有 Xing 訊框 | 4:18 | 2:00 |
| 同一段音訊，複製之後 | 2:00 | 2:00 |
| 結尾被截掉，Xing 訊框還在 | 2:00 | 1:27 |

第一個檔案是用 FFmpeg 9.1 做的：先是一分鐘靜音，接著一分鐘雜訊，不含 Xing 訊框。`ffprobe` 和 macOS 內建的 `afinfo` 都回報約 4 分 18 秒。複製之後，兩個工具都顯示 2 分鐘，壓縮後的音訊資料和原本完全相同。我們再用帶有標籤的檔案試一次，標題、演出者、曲目編號和封面都還在。同一個檔案在你的播放器裡，可能會顯示另一個錯誤的數字。

![顯示 4:18 · 實際播放 2:00 · 複製後 2:00](/blog-assets/zh-Hant/fix-wrong-mp3-length/workflow-diagram.svg)

## 參考資料

- [FFmpeg — MP3 輸出與 Xing/LAME 訊框](https://ffmpeg.org/ffmpeg-formats.html#mp3)
- [FFmpeg — 串流複製](https://ffmpeg.org/ffmpeg.html#Streamcopy)
- [Android Developers — 為什麼有些 MP3 檔的跳轉位置不準確](https://developer.android.com/media/media3/exoplayer/troubleshooting#why-is-seeking-inaccurate-in-some-mp3-files)

## 常見問題

### 播放長度看起來正確，歌曲還是可能少一段嗎？

可能。我們把一個正常的兩分鐘 MP3 截掉結尾。開頭的 Xing 訊框沒有變，所以兩個工具仍顯示 2 分鐘，聲音卻在 1 分 27 秒就結束了。對這個檔案執行同樣的指令後，兩個工具都顯示 1 分 27 秒，但少掉的聲音沒有回來。

## 結論

修正數字之前，先把檔案完整聽一遍。在確認新 MP3 的長度正確、能播到結尾、標題和封面也都在之前，請保留舊檔案。

[取代原始檔案前，如何檢查轉檔後的媒體檔案](https://onnellab.com/blog/zh-hant/test-converted-media-before-replacing-original/)

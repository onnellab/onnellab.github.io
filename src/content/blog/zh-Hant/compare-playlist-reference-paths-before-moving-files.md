---
title: "搬移音樂資料夾後，檢查播放清單的檔案路徑"
description: "整理原資料夾前，先確認複製的本機播放清單讀取的是新位置的音訊。"
language: "zh-Hant"
slug: "compare-playlist-reference-paths-before-moving-files"
category: "music"
short_answer: "先複製整個資料夾，再直接開啟副本中的播放清單。確認播放器實際讀取的位置，再整理原資料夾。聽得見第一首歌，不代表搬移成功：播放器可能仍在讀取原本的檔案。"
primary_keyword: "播放清單的檔案路徑"
secondary_keywords: ""
card_title: "搬移音樂資料夾後，檢查播放清單的檔案路徑"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "播放清單的檔案路徑"
canonical_url: "https://onnellab.com/blog/zh-hant/compare-playlist-reference-paths-before-moving-files/"
topic_id: "TOPIC-0169"
image_specs: "確認副本中的播放清單讀取哪些檔案"
related_articles: "區分音樂中繼資料中的錄音日期與發行日期 => https://onnellab.com/blog/zh-hant/distinguish-recording-date-from-release-date/"
published_at: "2026-12-02T09:00:00+09:00"
updated_at: "2026-12-02T09:00:00+09:00"
---

# 搬移音樂資料夾後，檢查播放清單的檔案路徑

先複製整個資料夾，再直接開啟副本中的播放清單。確認播放器實際讀取的位置，再整理原資料夾。聽得見第一首歌，不代表搬移成功：播放器可能仍在讀取原本的檔案。

## 問題

複製的播放清單實際播放哪些檔案？

## 簡短回答

先複製整個資料夾，再直接開啟副本中的播放清單。確認播放器實際讀取的位置，再整理原資料夾。聽得見第一首歌，不代表搬移成功：播放器可能仍在讀取原本的檔案。

在這個範例中，相對路徑是指以 M3U 所在資料夾為起點的檔案位置。絕對路徑則從檔案系統的根目錄寫起。移動播放清單本身不會自動改寫它。

## 建議流程

1. 先另外備份音訊，再複製整個資料夾，包括 M3U 與 Tracks 子資料夾。保留副本的原有目錄結構。
2. 直接開啟複製的 M3U，從播放器的檔案資訊或本機紀錄核對至少兩首曲目。檔名相同時，也要確認音訊是不是同一份。
3. 逐一檢查所有應改用新位置的項目。有些播放器會略過遺失的曲目，因此第一首能播，不代表整份清單都齊全。確認以前請保留原資料夾。

### 核對至少兩首曲目的位置
請直接開啟複製的播放清單，不要從最近播放紀錄開啟。如果播放器的資訊頁有顯示位置，請核對至少兩首曲目。簡單的 M3U 中，Tracks/Opening.wav 是相對路徑；絕對路徑可能仍指向舊資料夾。兩個檔案同名 Opening.wav，也可能一個是 5 秒，另一個是 2 秒。不要只比對名稱。
### 別漏掉缺少的曲目
另外試開只有播放清單的副本，或在另一份副本中省略第二首。即使第一首能播，也要確認後面的曲目。如果看不到實際參照路徑，請先保留原資料夾。

![確認副本中的播放清單讀取哪些檔案](/blog-assets/zh-Hant/compare-playlist-reference-paths-before-moving-files/workflow-diagram.svg)

### mpv 實際開啟的檔案

我們在 mpv 0.40.0 開啟測試 WAV，並關閉音訊輸出。兩份曲目齊全的清單都正常執行，卻有一份仍讀取舊檔。我們用紀錄裡的實際路徑區分，而不是只看時長或結束狀態。

| 測試 | 播放器實際開啟的檔案 |
| --- | --- |
| 只用相對路徑的副本 | 新位置的 Opening（2 秒）和 Closing（3 秒） |
| 混用絕對與相對路徑 | 舊位置的 Opening（5 秒）和新位置的 Closing（3 秒），兩首都能播放 |
| 缺少第二首 | 只開啟新位置的 Opening（2 秒）；找不到 Closing |
| 只有播放清單 | 兩個檔案都無法開啟 |

## 參考資料

- [mpv 0.40.0](https://github.com/mpv-player/mpv/blob/v0.40.0/DOCS/man/options.rst)

## 常見問題

### M3U 有包含音訊嗎？

它可以只列出檔案位置，不包含音訊。音訊檔案需要另外備份。

### 播放器不顯示路徑怎麼辦？

先保留兩個資料夾。還沒查清楚前，不要只憑曲名判定搬移成功。

## 結論

先抽查兩首曲目。整理原資料夾前，逐一確認應該使用新位置的項目，並另外備份音訊檔案。

[區分音樂中繼資料中的錄音日期與發行日期](https://onnellab.com/blog/zh-hant/distinguish-recording-date-from-release-date/)

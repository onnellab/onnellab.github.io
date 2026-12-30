---
title: "ZIP 能正常開啟，怎麼找出漏掉的檔案？"
card_title: "ZIP 能正常開啟，怎麼找出漏掉的檔案？"
description: "把原始資料夾中預計要寄出的檔案清單，和 ZIP 內的完整路徑逐一比對。測試只能檢查已放入壓縮檔的內容，無法判斷你原本想寄出哪些檔案。"
short_answer: "把原始資料夾中預計要寄出的檔案清單，和 ZIP 內的完整路徑逐一比對。測試只能檢查已放入壓縮檔的內容，無法判斷你原本想寄出哪些檔案。"
language: "zh-Hant"
slug: "find-missing-files-in-a-zip"
category: "productivity"
primary_keyword: "漏掉的檔案"
secondary_keywords: "壓縮檔清單|相對路徑"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "漏掉的檔案"
canonical_url: "https://onnellab.com/blog/zh-hant/find-missing-files-in-a-zip/"
topic_id: "TOPIC-0202"
image_specs: "漏掉的檔案"
related_articles: "如何整理可重複使用的文字片段 => https://onnellab.com/blog/zh-hant/turn-repeated-text-into-reusable-snippets/|如何建立一致又好找的檔案命名規則 => https://onnellab.com/blog/zh-hant/design-consistent-file-naming-system/|互換檔名之前，先看看哪個檔案正在用這個名字 => https://onnellab.com/blog/zh-hant/check-destination-ownership-before-swapping-filenames/|在 Android 整理音樂檔案，準備離線播放 => https://onnellab.com/blog/zh-hant/organize-local-music-library-offline-android/|檢查 EPUB 的目錄連結與章節順序 => https://onnellab.com/blog/zh-hant/check-epub-table-of-contents-and-reading-order/|取代原始檔案前，如何檢查轉檔後的媒體檔案 => https://onnellab.com/blog/zh-hant/test-converted-media-before-replacing-original/"
published_at: "2026-12-30T12:23:47+09:00"
updated_at: "2026-12-30T12:23:47+09:00"
---

# ZIP 能正常開啟，怎麼找出漏掉的檔案？

## 問題

為什麼 ZIP 通過測試，收件人卻找不到封面圖？

## 簡短回答

把原始資料夾中預計要寄出的檔案清單，和 ZIP 內的完整路徑逐一比對。測試只能檢查已放入壓縮檔的內容，無法判斷你原本想寄出哪些檔案。

相對路徑指的是從指定資料夾到目標檔案的路徑。寄送整個專案時，可以從專案資料夾內開始記錄。即使檔名看起來都不一樣，也要保留子資料夾名稱，才能看出每個檔案來自哪裡。

## 建議流程

1. 壓縮前列出要分享的檔案，排除私人草稿。將清單存在專案資料夾外，以免連清單本身都一起壓縮。
2. 開啟 ZIP，切換到清單檢視。如果最外層只有一個以專案命名的資料夾，就先進入該資料夾。計算檔案數量時略過資料夾。
3. 先從清單逐筆核對壓縮檔，再反過來核對一次。分別標出應該有卻缺少的路徑，以及意外多出來的路徑。

| 預計寄出 | 壓縮檔內 |
| --- | --- |
| `A/notes.txt` | `A/notes.txt` |
| `B/cover.png` | `B/notes.txt` |

我們用 Python 在記憶體中建立了一個小型 ZIP。兩個檔案都能讀取。檢查檔頭和 CRC 的 `ZipFile.testzip()` 傳回 `None`，表示沒有偵測到損壞的項目。但若直接寄出，對方會收到兩份筆記，卻收不到封面圖。兩邊各有兩個檔案，只看總數就會漏掉這兩個錯誤。

![缺少 B/cover.png · 多出 B/notes.txt](/blog-assets/zh-Hant/find-missing-files-in-a-zip/workflow-diagram.svg)

## 參考資料

- [Python — zipfile · ZipFile.testzip()](https://docs.python.org/3/library/zipfile.html#zipfile.ZipFile.testzip)

## 常見問題

### 路徑都正確，封面卻是舊版，怎麼辦？

開啟壓縮檔中的圖片，查看最後修改的細節，例如封面日期。即使改過好幾版，路徑也可能一直相同。如果需要完全相同的副本，還要比對檔案內容和預計寄出的原始檔。

## 結論

重新選取檔案並建立新的 ZIP。寄出前開啟實際附加的壓縮檔，確認封面已經放進去，另一個資料夾裡的筆記也已排除。

[如何建立一致又好找的檔案命名規則](https://onnellab.com/blog/zh-hant/design-consistent-file-naming-system/)

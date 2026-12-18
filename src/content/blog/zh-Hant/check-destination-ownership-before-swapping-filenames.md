---
title: "互換檔名之前，先看看哪個檔案正在用這個名字"
card_title: "互換檔名之前，先看看哪個檔案正在用這個名字"
description: "預覽裡的兩個新檔名沒有重複，動手改名時卻可能在第一步就覆寫其中一個檔案。要保留兩份內容，可以先讓其中一個檔案暫時換個名字。"
short_answer: "預覽裡的兩個新檔名沒有重複，動手改名時卻可能在第一步就覆寫其中一個檔案。要保留兩份內容，可以先讓其中一個檔案暫時換個名字。"
language: "zh-Hant"
slug: "check-destination-ownership-before-swapping-filenames"
category: "productivity"
primary_keyword: "互換檔名"
secondary_keywords: "暫存檔名|重新命名衝突"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "互換檔名"
canonical_url: "https://onnellab.com/blog/zh-hant/check-destination-ownership-before-swapping-filenames/"
topic_id: "TOPIC-0193"
image_specs: "互換檔名"
related_articles: "如何整理可重複使用的文字片段 => https://onnellab.com/blog/zh-hant/turn-repeated-text-into-reusable-snippets/|如何建立一致又好找的檔案命名規則 => https://onnellab.com/blog/zh-hant/design-consistent-file-naming-system/|在 Android 整理音樂檔案，準備離線播放 => https://onnellab.com/blog/zh-hant/organize-local-music-library-offline-android/|檢查 EPUB 的目錄連結與章節順序 => https://onnellab.com/blog/zh-hant/check-epub-table-of-contents-and-reading-order/|取代原始檔案前，如何檢查轉檔後的媒體檔案 => https://onnellab.com/blog/zh-hant/test-converted-media-before-replacing-original/|如何區分資料筆記與自己的結論 => https://onnellab.com/blog/zh-hant/separate-source-notes-from-conclusions/"
published_at: "2026-12-18T09:00:00+09:00"
updated_at: "2026-12-18T09:00:00+09:00"
---

# 互換檔名之前，先看看哪個檔案正在用這個名字

## 問題

新檔名明明不同，怎麼會少了一個檔案？

## 簡短回答

預覽裡的兩個新檔名沒有重複，動手改名時卻可能在第一步就覆寫其中一個檔案。要保留兩份內容，可以先讓其中一個檔案暫時換個名字。

互換檔名是指交換兩個檔案的名稱，但不改變各自的內容。

## 建議流程

假設你從編輯器匯出 `A.txt` 和 `B.txt`，存檔時卻把名字對調了。打開重新命名的預覽畫面，「新檔名」欄裡的 `B.txt` 和 `A.txt` 各出現一次。回頭看目前的資料夾，這兩個檔名卻都已經有其他檔案在用了。

執行前，逐一比對預覽中的新檔名和資料夾裡現有的檔名。找到同名檔案時，先確認這次有沒有一起選取它。

### 同名檔案也在這次選取的範圍內嗎？

假如你只選了 `A.txt`，打算保留原本的 `B.txt` 不動，這時就該先停下來。你可以替 `A.txt` 另取一個名字，或是另外決定怎麼處理原來的 `B.txt`。別為了讓預覽畫面不再顯示檔名衝突，就把原有的檔案刪掉。

如果兩個檔案都選了，接著要看先改哪一個。想把 `A.txt` 改成 `B.txt`，就得先替原本的 `B.txt` 改名。反過來先改 `B.txt`，又得等 `A.txt` 先讓出名字。光靠這兩個檔名，從哪一邊開始都沒辦法安全地對調。

| 目標名稱 | 下一步 |
| --- | --- |
| 名稱由未選取的檔案使用 | 停止操作，選擇其他名稱 |
| 名稱由另一個要交換的檔案使用 | 先用尚未使用的暫存名稱 |

### 拿測試用的副本，試試兩種改名順序

我們在 Linux 上另外建了一個測試資料夾，全程都沒有動到使用者的實際檔案。`A.txt` 的內容是 `first`，`B.txt` 的內容是 `second`。兩次測試都使用 Python 3.12.16 的 `Path.rename`。

第一次，先把 `A.txt` 改成 `B.txt`。原來的 `B.txt` 在這一步就被覆寫了。接著把 `B.txt` 改回 `A.txt`，資料夾裡最後只剩一個 `A.txt`，裡面寫著 `first`。檔名雖然改回來了，原本的 `second` 卻已經不見了。

Python 文件說明了這項操作在 Unix 上的行為。圖形介面工具、Windows 程式和同步服務處理同名檔案的方式可能各不相同。這次沒有在 Windows 或行動裝置上測試。

第二次，我們重新準備了兩個副本，挑了一個資料夾裡還沒用到、也不在這次改名清單上的暫用檔名，分成三步操作：

1. 先替 `A.txt` 換上暫用檔名，讓出 `A.txt` 這個名字。
2. 把原本的 `B.txt` 改成 `A.txt`。
3. 把第一步取的暫用檔名改成 `B.txt`。

這次逐一比對後，兩個檔案的每個位元組都和各自對應的原始檔相同。如果工具沒說明遇到同名檔案時怎麼處理，也沒交代如何互換檔名，就別假設它會自動替你安排暫用檔名。先拿副本試一次，記下每一步更名前後的檔名。

![先用副本測試: 互換檔名](/blog-assets/zh-Hant/check-destination-ownership-before-swapping-filenames/workflow-diagram.svg)

## 參考資料

- [Python 3.12 文件中的 Path.rename](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.rename)

## 常見問題

### 能假設工具會自動處理嗎？

不能。先確認目標名稱已被使用時工具會怎麼處理，再用可丟棄的副本測試。

## 結論

### 刪除備份前，打開兩個檔案核對內容

以這次的測試來說，打開 `A.txt` 應該看到 `second`，打開 `B.txt` 才會看到 `first`。就算資料夾裡還有兩個檔案，也得核對內容才知道檔名有沒有換對。

如果要一次處理大批檔案，或是讓程式自動改名，可以事先記下每個原始檔的檢查碼（checksum）。完成後，把新 `A.txt` 的檢查碼和原本的 `B.txt` 比對，再把新 `B.txt` 的檢查碼和原本的 `A.txt` 比對。如果中途有一步失敗，請先停手，對照紀錄釐清每個檔案目前的名稱，再開始復原。

[透過預覽安全地重新命名檔案](https://onnellab.com/blog/zh-hant/rename-files-safely-preview-workflow/)

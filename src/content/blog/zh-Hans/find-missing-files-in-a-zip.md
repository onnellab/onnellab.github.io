---
title: "ZIP 能正常打开，怎么找出漏掉的文件？"
card_title: "ZIP 能正常打开，怎么找出漏掉的文件？"
description: "把原文件夹中准备发送的文件清单和 ZIP 内的完整路径逐项核对。检测工具只能检查已打包的内容，无法知道你当初打算把哪些文件放进去。"
short_answer: "把原文件夹中准备发送的文件清单和 ZIP 内的完整路径逐项核对。检测工具只能检查已打包的内容，无法知道你当初打算把哪些文件放进去。"
language: "zh-Hans"
slug: "find-missing-files-in-a-zip"
category: "productivity"
primary_keyword: "漏掉的文件"
secondary_keywords: "压缩包目录|相对路径"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "漏掉的文件"
canonical_url: "https://onnellab.com/blog/zh-hans/find-missing-files-in-a-zip/"
topic_id: "TOPIC-0201"
image_specs: "漏掉的文件"
related_articles: "如何整理可重复使用的文本片段 => https://onnellab.com/blog/zh-hans/turn-repeated-text-into-reusable-snippets/|如何建立一致、好查找的文件命名规则 => https://onnellab.com/blog/zh-hans/design-consistent-file-naming-system/|互换文件名之前，先看哪些文件占用了新文件名 => https://onnellab.com/blog/zh-hans/check-destination-ownership-before-swapping-filenames/|在 Android 上整理音乐文件，准备离线播放 => https://onnellab.com/blog/zh-hans/organize-local-music-library-offline-android/|检查 EPUB 的目录链接和章节顺序 => https://onnellab.com/blog/zh-hans/check-epub-table-of-contents-and-reading-order/|替换原文件前，如何检查转换后的媒体文件 => https://onnellab.com/blog/zh-hans/test-converted-media-before-replacing-original/"
published_at: "2026-12-30T12:23:47+09:00"
updated_at: "2026-12-30T12:23:47+09:00"
---

# ZIP 能正常打开，怎么找出漏掉的文件？

## 问题

为什么 ZIP 检测通过了，收件人却找不到封面图？

## 简短回答

把原文件夹中准备发送的文件清单和 ZIP 内的完整路径逐项核对。检测工具只能检查已打包的内容，无法知道你当初打算把哪些文件放进去。

相对路径指的是从指定文件夹到目标文件所经过的路径。发送整个项目时，可以从项目文件夹内部开始记录。即使文件名看起来各不相同，也要保留子文件夹名称，以便看出每个文件来自哪里。

## 推荐流程

1. 压缩前列出准备分享的文件，排除私人草稿。把清单保存在项目文件夹外，免得把清单本身也打包进去。
2. 打开 ZIP，切换到列表视图。如果最外层只有一个以项目命名的文件夹，就进入这个文件夹再核对。统计文件数时跳过文件夹。
3. 从清单到压缩包查一遍，再反过来查一遍。分别标出应该有却缺少的路径，以及意外多出来的路径。

| 计划发送 | 压缩包内 |
| --- | --- |
| `A/notes.txt` | `A/notes.txt` |
| `B/cover.png` | `B/notes.txt` |

我们用 Python 在内存中创建了一个小型 ZIP。两个文件都能读取。检查文件头和 CRC 的 `ZipFile.testzip()` 返回了 `None`，表示未发现损坏的条目。但如果直接发送，对方收到的就是两份笔记，封面图却不见了。两边的文件数都是两个，只看总数就会漏掉这两处错误。

![缺少 B/cover.png · 多出 B/notes.txt](/blog-assets/zh-Hans/find-missing-files-in-a-zip/workflow-diagram.svg)

## 参考资料

- [Python — zipfile · ZipFile.testzip()](https://docs.python.org/3/library/zipfile.html#zipfile.ZipFile.testzip)

## 常见问题

### 路径都对，封面却是旧版，怎么办？

打开压缩包里的图片，查看最后一次修改的细节，例如封面日期。不同版本可能一直沿用同一路径。如果需要完全一致的副本，还要将文件内容与准备发送的原件进行比较。

## 结论

重新选择文件并创建新的 ZIP。发送前打开实际添加的附件，确认封面已经放进去，另一个文件夹中的笔记也已排除。

[如何建立一致、好查找的文件命名规则](https://onnellab.com/blog/zh-hans/design-consistent-file-naming-system/)

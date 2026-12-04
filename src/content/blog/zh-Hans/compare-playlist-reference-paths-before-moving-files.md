---
title: "移动音乐文件夹后，检查播放列表的文件路径"
description: "整理原文件夹前，确认复制后的本地播放列表读取的是新位置的音频。"
language: "zh-Hans"
slug: "compare-playlist-reference-paths-before-moving-files"
category: "music"
short_answer: "先复制整个文件夹，再从副本中直接打开播放列表。确认播放器实际读取的文件位置，再处理原文件夹。能听见第一首并不代表移动成功：播放器可能还在读取旧位置。"
primary_keyword: "播放列表的文件路径"
secondary_keywords: ""
card_title: "移动音乐文件夹后，检查播放列表的文件路径"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "播放列表的文件路径"
canonical_url: "https://onnellab.com/blog/zh-hans/compare-playlist-reference-paths-before-moving-files/"
topic_id: "TOPIC-0168"
image_specs: "确认复制后的播放列表读取了哪些文件"
related_articles: "区分音乐元数据中的录音日期与发行日期 => https://onnellab.com/blog/zh-hans/distinguish-recording-date-from-release-date/"
published_at: "2026-12-02T09:00:00+09:00"
updated_at: "2026-12-02T09:00:00+09:00"
---

# 移动音乐文件夹后，检查播放列表的文件路径

先复制整个文件夹，再从副本中直接打开播放列表。确认播放器实际读取的文件位置，再处理原文件夹。能听见第一首并不代表移动成功：播放器可能还在读取旧位置。

## 问题

复制的播放列表实际播放的是哪些文件？

## 简短回答

先复制整个文件夹，再从副本中直接打开播放列表。确认播放器实际读取的文件位置，再处理原文件夹。能听见第一首并不代表移动成功：播放器可能还在读取旧位置。

在这个示例中，相对路径是指以 M3U 所在文件夹为起点的文件位置。绝对路径则从文件系统的根位置写起；移动播放列表本身不会自动改写它。

## 推荐流程

1. 单独备份音频，再复制整个文件夹，包括 M3U 和 Tracks 子文件夹。保留副本中的目录结构，不要只复制列表。
2. 直接打开复制的 M3U，在播放器的信息页或本地日志里查看至少两首曲目实际打开的文件。同名文件还要核对音频内容。
3. 逐一检查所有应改用新位置的条目。有些播放器会跳过缺失的曲目，所以首曲正常不代表列表完整。确认完毕前，请保留原文件夹。

### 核对至少两首曲目的位置
不要从最近播放记录打开。若播放器的信息页显示文件位置，就查看至少两首。在简单的 M3U 中，Tracks/Opening.wav 是相对路径；绝对路径可能仍指向旧文件夹。两个文件都叫 Opening.wav，其中一个却可能是 5 秒，另一个是 2 秒。请同时核对路径和音频，别只看文件名。
### 单独检查缺失曲目
另建一个仅有播放列表的副本，或在单独的副本中省去第二首。第一首能播，也要逐项检查后面的音频。如果播放器无法显示实际路径，请保留原文件夹。

![确认复制后的播放列表读取了哪些文件](/blog-assets/zh-Hans/compare-playlist-reference-paths-before-moving-files/workflow-diagram.svg)

### mpv 实际打开的文件

我们用 mpv 0.40.0 打开测试 WAV，关闭音频输出。两份曲目齐全的列表都成功运行，但其中一个仍读了旧文件。实际打开的路径来自日志，不由时长或退出状态推断。

| 测试 | 播放器实际打开的文件 |
| --- | --- |
| 只用相对路径的副本 | 新位置的 Opening（2 秒）和 Closing（3 秒） |
| 混用绝对与相对路径 | 旧位置的 Opening（5 秒）和新位置的 Closing（3 秒），都能播放 |
| 缺少第二首 | 只打开新位置的 Opening（2 秒）；找不到 Closing |
| 仅有播放列表 | 两个文件都打不开 |

## 参考资料

- [mpv 0.40.0](https://github.com/mpv-player/mpv/blob/v0.40.0/DOCS/man/options.rst)

## 常见问题

### M3U 会包含音频吗？

它可以只列出文件位置而不携带音频。请另外备份音频。

### 播放器不显示路径怎么办？

保留新旧两个文件夹，在能够验证前，不要认定已经迁移成功。

## 结论

先抽查两首曲目。整理原文件夹前，逐一确认应当使用新位置的条目，并另外备份音频文件。

[区分音乐元数据中的录音日期与发行日期](https://onnellab.com/blog/zh-hans/distinguish-recording-date-from-release-date/)

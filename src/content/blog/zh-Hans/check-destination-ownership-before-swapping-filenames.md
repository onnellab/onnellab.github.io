---
title: "互换文件名之前，先看哪些文件占用了新文件名"
card_title: "互换文件名之前，先看哪些文件占用了新文件名"
description: "预览里的两个新文件名各不相同，第一步却可能把其中一个文件覆盖掉。想让两个文件互换名字，可以先给其中一个文件起个临时名，腾出位置。"
short_answer: "预览里的两个新文件名各不相同，第一步却可能把其中一个文件覆盖掉。想让两个文件互换名字，可以先给其中一个文件起个临时名，腾出位置。"
language: "zh-Hans"
slug: "check-destination-ownership-before-swapping-filenames"
category: "productivity"
primary_keyword: "互换文件名"
secondary_keywords: "临时文件名|重命名冲突"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "互换文件名"
canonical_url: "https://onnellab.com/blog/zh-hans/check-destination-ownership-before-swapping-filenames/"
topic_id: "TOPIC-0192"
image_specs: "互换文件名"
related_articles: "如何整理可重复使用的文本片段 => https://onnellab.com/blog/zh-hans/turn-repeated-text-into-reusable-snippets/|如何建立一致、好查找的文件命名规则 => https://onnellab.com/blog/zh-hans/design-consistent-file-naming-system/|在 Android 上整理音乐文件，准备离线播放 => https://onnellab.com/blog/zh-hans/organize-local-music-library-offline-android/|检查 EPUB 的目录链接和章节顺序 => https://onnellab.com/blog/zh-hans/check-epub-table-of-contents-and-reading-order/|替换原文件前，如何检查转换后的媒体文件 => https://onnellab.com/blog/zh-hans/test-converted-media-before-replacing-original/|如何区分资料笔记与自己的结论 => https://onnellab.com/blog/zh-hans/separate-source-notes-from-conclusions/"
published_at: "2026-12-18T09:00:00+09:00"
updated_at: "2026-12-18T09:00:00+09:00"
---

# 互换文件名之前，先看哪些文件占用了新文件名

## 问题

新名字没重复，为什么还会少一个文件？

## 简短回答

预览里的两个新文件名各不相同，第一步却可能把其中一个文件覆盖掉。想让两个文件互换名字，可以先给其中一个文件起个临时名，腾出位置。

互换文件名是指交换两个文件的名称，但不改变各自的内容。

## 推荐流程

假设你用编辑器导出了 `A.txt` 和 `B.txt`，却把两个文件的名字起反了。打开重命名预览，“新文件名”这一栏里，`B.txt` 和 `A.txt` 各出现一次。再看一眼当前文件夹，就会发现这两个名字各自都对应着一个现有文件。

执行前，把预览中的每个新名字和文件夹里现有的文件名对照一下。如果找到了同名文件，先看它是不是也在这次选中的文件里。

### 占用这个名字的文件，这次也要改名吗？

如果只选了 `A.txt`，原来的 `B.txt` 要保留不动，那就先停下来。你可以给 `A.txt` 换个名字，或者单独考虑怎么处理现有的 `B.txt`。别为了让预览里的冲突提示消失，就把原文件删掉。

如果两个文件都选了，接下来就得看改名的顺序。要把 `A.txt` 改成 `B.txt`，得先让原来的 `B.txt` 腾出名字。可如果先把 `B.txt` 改成 `A.txt`，又得让 `A.txt` 先改名。只用这两个名字，先改哪一个都没法保证安全。

| 目标名称 | 下一步 |
| --- | --- |
| 被未选中的文件占用 | 停止操作，选择其他名称 |
| 被另一个待交换文件占用 | 先使用未被占用的临时名称 |

### 用副本对比两种改名顺序

我们在 Linux 上建了一个单独的测试文件夹，没有动任何用户的实际文件。`A.txt` 里面写的是 `first`，`B.txt` 里面写的是 `second`。两次测试都用 Python 3.12.16 的 `Path.rename` 来改名。

第一次，先把 `A.txt` 改成 `B.txt`。就在这一步，原来的 `B.txt` 被覆盖了。接着再把 `B.txt` 改回 `A.txt`，文件夹里只剩下一个 `A.txt`，内容是 `first`。第二步把名字改回来了，却没能找回 `second`。

Python 文档说明了这种操作在 Unix 上的行为。图形界面工具、Windows 程序和同步服务处理同名冲突的方式可能不同。这次没有在 Windows 或移动设备上测试。

第二次，我们重新准备了两个副本，找了一个既不在当前文件夹里、也不在这次改名清单上的临时名，分三步操作：

1. 先把 `A.txt` 改成临时名，腾出 `A.txt` 这个名字。
2. 把原来的 `B.txt` 改成 `A.txt`。
3. 把用了临时名的文件改成 `B.txt`。

这一次，改名后的两个文件和各自对应的原文件逐字节一致。如果工具没有说明遇到同名文件怎么办、互换名字时会怎么处理，就别假定它会先给文件起个临时名。先拿副本试一遍，记下每一步改名前后的文件名。

![先在副本上测试: 互换文件名](/blog-assets/zh-Hans/check-destination-ownership-before-swapping-filenames/workflow-diagram.svg)

## 参考资料

- [Python 3.12 文档中的 Path.rename](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.rename)

## 常见问题

### 能默认工具会自动处理吗？

不能。先确认目标名称已被占用时工具会怎么做，再用可丢弃的副本测试。

## 结论

### 删除备份前，打开两个文件核对内容

在这个例子里，打开 `A.txt` 应该读到 `second`，打开 `B.txt` 应该读到 `first`。光看文件夹里还有两个文件，没法判断名字和内容是否对得上。

如果要批量处理文件，或用脚本自动改名，可以提前记录每个原文件的校验和。改名后，用新 `A.txt` 的校验和对照原来 `B.txt` 的值，再用新 `B.txt` 的校验和对照原来 `A.txt` 的值。如果中途有一步失败，先停下来。根据记录弄清楚每个文件现在叫什么，再着手恢复。

[如何通过预览安全地重命名文件](https://onnellab.com/blog/zh-hans/rename-files-safely-preview-workflow/)

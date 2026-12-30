---
title: "How to Spot a Missing File in a ZIP That Opens Normally"
card_title: "How to Spot a Missing File in a ZIP That Opens Normally"
description: "Compare the full paths inside the ZIP with a list from the original folder. An archive test can check stored files but cannot tell which files you meant to include."
short_answer: "Compare the full paths inside the ZIP with a list from the original folder. An archive test can check stored files but cannot tell which files you meant to include."
language: "en"
slug: "find-missing-files-in-a-zip"
category: "productivity"
primary_keyword: "missing file"
secondary_keywords: "ZIP contents|relative path"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "missing file"
canonical_url: "https://onnellab.com/blog/en/find-missing-files-in-a-zip/"
topic_id: "TOPIC-0198"
image_specs: "missing file"
related_articles: "Before Swapping Filenames, Check Which Names Are in Use => https://onnellab.com/blog/en/check-destination-ownership-before-swapping-filenames/|How to Design a File Naming System That Stays Consistent => https://onnellab.com/blog/en/design-consistent-file-naming-system/|How to Rename Files Safely With a Preview Workflow => https://onnellab.com/blog/en/rename-files-safely-preview-workflow/|How to Turn Repeated Text Into Reusable Snippets => https://onnellab.com/blog/en/turn-repeated-text-into-reusable-snippets/|How to Reuse Copied Text Snippets on iPhone => https://onnellab.com/blog/en/reuse-copied-text-snippets-iphone/|How to Turn Rough Notes Into a Structured First Draft => https://onnellab.com/blog/en/turn-rough-notes-into-structured-first-draft/"
published_at: "2026-12-30T12:23:47+09:00"
updated_at: "2026-12-30T12:23:47+09:00"
---

# How to Spot a Missing File in a ZIP That Opens Normally

## Question

Why did the ZIP pass its test even though the cover image is missing?

## Short Answer

Compare the full paths inside the ZIP with a list from the original folder. An archive test can check stored files but cannot tell which files you meant to include.

A relative path is the part of a file's address measured from a starting folder. If you send a project folder, start just inside it. Keep the subfolder names, even when the filenames look unique.

## Recommended Workflow

1. Before packing, list the files you intend to share. Keep that list outside the project. Leave out private drafts and use the same starting folder on both sides.
2. Open the ZIP in list view. If it wraps everything in one project folder, look inside that folder. Ignore directory rows when counting files.
3. Compare in both directions. Mark each expected path that is absent and each stored path that you did not plan to send.

| Expected | Inside the ZIP |
| --- | --- |
| `A/notes.txt` | `A/notes.txt` |
| `B/cover.png` | `B/notes.txt` |

We made a small ZIP in memory with Python. Both entries were readable. The method `ZipFile.testzip()` checked file headers and CRCs and returned `None`, which means it found no bad entry. Yet the recipient would get a second set of notes instead of the cover. Counting two files on each side hides both mistakes.

![Missing B/cover.png · Extra B/notes.txt](/blog-assets/en/find-missing-files-in-a-zip/workflow-diagram.svg)

## References

- [Python — zipfile · ZipFile.testzip()](https://docs.python.org/3/library/zipfile.html#zipfile.ZipFile.testzip)

## FAQ

### What if the names match but the cover is old?

Open the archived image and check a detail that changed in the final version. A path can stay the same through several revisions. If you need an exact copy, compare its contents with the intended original.

## Conclusion

Build a fresh ZIP from the corrected selection. Reopen the exact attachment you plan to send. Check that the cover is there and the extra notes are gone before sharing it.

[How to Design a File Naming System That Stays Consistent](https://onnellab.com/blog/en/design-consistent-file-naming-system/)

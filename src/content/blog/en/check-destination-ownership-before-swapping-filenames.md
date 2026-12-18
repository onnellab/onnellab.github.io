---
title: "Before Swapping Filenames, Check Which Names Are in Use"
card_title: "Before Swapping Filenames, Check Which Names Are in Use"
description: "Even if the proposed names are different, the first rename can overwrite a file. Check which files use those names and test the swap on copies."
short_answer: "Even if the proposed names are different, the first rename can overwrite a file. Check which files use those names and test the swap on copies."
language: "en"
slug: "check-destination-ownership-before-swapping-filenames"
category: "productivity"
primary_keyword: "File name swap"
secondary_keywords: "temporary filename|rename conflict"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "File name swap"
canonical_url: "https://onnellab.com/blog/en/check-destination-ownership-before-swapping-filenames/"
topic_id: "TOPIC-0036"
image_specs: "File name swap"
related_articles: "How to Rename Files Safely With a Preview Workflow => https://onnellab.com/blog/en/rename-files-safely-preview-workflow/|How to Design a File Naming System That Stays Consistent => https://onnellab.com/blog/en/design-consistent-file-naming-system/|How to Reuse Copied Text Snippets on iPhone => https://onnellab.com/blog/en/reuse-copied-text-snippets-iphone/|How to Turn Rough Notes Into a Structured First Draft => https://onnellab.com/blog/en/turn-rough-notes-into-structured-first-draft/|How to Organize Downloads With a Small, Durable Folder System => https://onnellab.com/blog/en/organize-downloads-small-folder-system/|How to Turn Repeated Text Into Reusable Snippets => https://onnellab.com/blog/en/turn-repeated-text-into-reusable-snippets/"
published_at: "2026-12-18T09:00:00+09:00"
updated_at: "2026-12-18T09:00:00+09:00"
---

# Before Swapping Filenames, Check Which Names Are in Use

## Question

Why did one file disappear when both new names were different?

## Short Answer

Even if the proposed names are different, the first rename can overwrite a file. Check which files use those names and test the swap on copies.

A file name swap is a change that exchanges the names of two files without exchanging their contents.

## Recommended Workflow

Before renaming, compare each destination with the folder as it exists now. A preview can show two distinct final names even though both names are already occupied. Check which file uses each name and whether that file is part of the rename.

### Two cases that need different responses

If the destination belongs to a file outside the group you selected, stop. Pick a different destination or make a separate, deliberate decision about the existing file. Do not delete it to make the preview pass.

If the destination belongs to another selected file, check the order. Suppose an editor exports A.txt and B.txt, and you want to swap the names. A.txt needs B.txt to move first, and B.txt needs A.txt to move first. There is no safe direct order for that pair.

| Destination | Next step |
| --- | --- |
| Held by a file outside the selection | Stop and choose another name |
| Held by the other file in the swap | Use an unused temporary name |

### What happened on a disposable copy

In an isolated Linux folder, we tested `Path.rename` in Python 3.12.16. `A.txt` contained `first` and `B.txt` contained `second`. Renaming A.txt to B.txt first replaced the second file. Renaming B.txt back to A.txt left only the first file. The two target names were distinct; the loss happened at the first step. This behavior is documented for Python's Unix rename operation. A graphical tool, a Windows program, or a sync provider can handle conflicts differently.

In a fresh copy, we used three moves:

1. Rename `A.txt` to an unused temporary name.
2. Rename `B.txt` to `A.txt`.
3. Rename the temporary file to `B.txt`.

Both original byte sequences survived: `A.txt` contained `second` and `B.txt` contained `first`. Test on copies and keep a record of the moves. If a tool does not show its conflict policy or how it handles a swap, do not assume it stages the files for you.

![Test on copies: File name swap](/blog-assets/en/check-destination-ownership-before-swapping-filenames/workflow-diagram.svg)

## References

- [Python 3.12 documentation: Path.rename](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.rename)

## FAQ

### Can I assume my tool does this automatically?

No. Check how it handles an occupied destination before testing the swap on disposable copies.

## Conclusion

### Verify the swap before removing your backup

Open both final files and check which original each one contains. For automation or larger batches, record a checksum per original and compare each final file with the expected original, rather than checking the count alone. If a move fails partway through, stop and use your record to identify the file at each name before attempting recovery.

[Rename Files Safely With a Preview Workflow](https://onnellab.com/blog/en/rename-files-safely-preview-workflow/)

---
title: "Check Playlist Paths After Moving a Music Folder"
description: "Check whether a copied local playlist plays files from the new folder before you retire the original."
language: "en"
slug: "compare-playlist-reference-paths-before-moving-files"
category: "music"
short_answer: "Copy the folder first. Open the playlist from the copy and check where the player reads the files before removing the original. Hearing the first song is not enough: the playlist might still point to the old folder."
primary_keyword: "playlist file references"
secondary_keywords: ""
card_title: "Check Playlist Paths After Moving a Music Folder"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "playlist file references"
canonical_url: "https://onnellab.com/blog/en/compare-playlist-reference-paths-before-moving-files/"
topic_id: "TOPIC-0141"
image_specs: "Verify the copied playlist"
related_articles: "Recording Date vs. Release Date in Music Metadata => https://onnellab.com/blog/en/distinguish-recording-date-from-release-date/"
published_at: "2026-12-02T09:00:00+09:00"
updated_at: "2026-12-02T09:00:00+09:00"
---

# Check Playlist Paths After Moving a Music Folder

Copy the folder first. Open the playlist from the copy and check where the player reads the files before removing the original. Hearing the first song is not enough: the playlist might still point to the old folder.

## Question

Which files is the copied playlist actually playing?

## Short Answer

Copy the folder first. Open the playlist from the copy and check where the player reads the files before removing the original. Hearing the first song is not enough: the playlist might still point to the old folder.

Playlist file references tell the player where to look; they do not carry the recording. A relative path is a location interpreted from the folder containing the M3U in this example. An absolute path is a location written from a filesystem root; moving the list does not rewrite it.

## Recommended Workflow

1. Make a separate backup and copy the complete folder, including the M3U and its Tracks subfolder. Keep the same layout inside the copy.
2. Open the copied M3U directly. Inspect at least two resolved file locations in your player or its local log. Compare the recording too, especially when names match.
3. Check every entry that should now use the new folder. A later missing track can go unnoticed if the player skips it. Keep the old folder until every intended entry is verified.

### Check two different tracks
Open the copied playlist directly, not a recent item in your player. Find the file location for at least two entries in the player’s information panel, if it exposes one. In a simple M3U, Tracks/Opening.wav is a relative reference; an absolute path can still point to the original folder. A five-second Opening.wav and a two-second Opening.wav can share a name and contain different audio. Compare the folder and the recording, not just the label.
### Check a missing entry
Try a separate copy with only the playlist, or one where the second track is absent. Inspect the second item explicitly; the first can work while later entries are missing. If the player never exposes file locations, keep the original and treat relocation as unverified.

![Verify the copied playlist](/blog-assets/en/compare-playlist-reference-paths-before-moving-files/workflow-diagram.svg)

### What did the mpv test open?

We ran mpv 0.40.0 with synthetic WAVs and audio output disabled. Both complete playlists ran successfully, even though one read an old file. The player log, not the exit code or duration alone, showed the resolved paths.

| Test | Files the player actually opened |
| --- | --- |
| Relative copy | New Opening (2s), new Closing (3s) |
| Mixed reference | Old Opening (5s), new Closing (3s); both play |
| Second track missing | New Opening (2s); Closing missing |
| Playlist only | Neither file opens |

## References

- [mpv 0.40.0](https://github.com/mpv-player/mpv/blob/v0.40.0/DOCS/man/options.rst)

## FAQ

### Does an M3U contain the music?

No. It can list files without carrying any audio. Back up the tracks separately.

### What if my player cannot show paths?

Keep both folders. Treat the move as unverified rather than guessing from the track name.

## Conclusion

Two tracks are a good first check. Before retiring the old folder, verify every entry that should use the new location and keep a separate backup of the audio files.

[Recording Date vs. Release Date in Music Metadata](https://onnellab.com/blog/en/distinguish-recording-date-from-release-date/)

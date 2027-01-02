---
title: "Why an MP3 Shows the Wrong Length and How to Fix It"
card_title: "Why an MP3 Shows the Wrong Length and How to Fix It"
description: "The file may not say how long it is, so the program guesses from the bitrate. Play a copy to the end first. If the sound is complete, copy the audio into a new MP3 without compressing it again."
short_answer: "The file may not say how long it is, so the program guesses from the bitrate. Play a copy to the end first. If the sound is complete, copy the audio into a new MP3 without compressing it again."
language: "en"
slug: "fix-wrong-mp3-length"
category: "music"
primary_keyword: "wrong length"
secondary_keywords: "variable bitrate|MP3 duration"
status: "published"
related_apps: ""
search_intent: "troubleshoot"
tags: "wrong length"
canonical_url: "https://onnellab.com/blog/en/fix-wrong-mp3-length/"
topic_id: "TOPIC-0207"
image_specs: "wrong length"
related_articles: "How to Clean Up MP3 Metadata Before Organizing Music => https://onnellab.com/blog/en/clean-up-mp3-metadata-before-organizing-music/|How to Number Tracks in a Multi-Disc MP3 Album => https://onnellab.com/blog/en/number-tracks-multi-disc-mp3-album/|Tell Duplicate Music Files from Different Recordings => https://onnellab.com/blog/en/distinguish-duplicate-music-files-from-different-recordings/|Consistent Album and Artist Tags Without Losing Track Credits => https://onnellab.com/blog/en/consistent-album-artist-names/|Organize a Local Music Library for Offline Listening on Android => https://onnellab.com/blog/en/organize-local-music-library-offline-android/|Recording Date vs. Release Date in Music Metadata => https://onnellab.com/blog/en/distinguish-recording-date-from-release-date/"
published_at: "2027-01-02T22:00:21+09:00"
updated_at: "2027-01-02T22:00:21+09:00"
---

# Why an MP3 Shows the Wrong Length and How to Fix It

## Question

Why does a two-minute MP3 say it lasts more than four minutes?

## Short Answer

The file may not say how long it is, so the program guesses from the bitrate. Play a copy to the end first. If the sound is complete, copy the audio into a new MP3 without compressing it again.

A bitrate is the amount of data used for each second of audio. A variable bitrate MP3 uses less for silence and more for dense sound. Many of these files start with a Xing frame, a small block that can store the duration. If it is missing, a program may take the bitrate near the start and divide the file size by it. A quiet opening can then make the track look much longer than it is.

## Recommended Workflow

1. Make a copy of the MP3 and play it from the start until the sound ends. Write down that time. Jumping near the end is less reliable because the program may be guessing the position too.
2. Compare your time with the length on screen. If the sound is complete and only the number is wrong, go on to step 3. If the song stops partway through, find the original or download it again.
3. Run `ffmpeg -i input.mp3 -c copy output.mp3` with your own filenames. This copies the compressed audio as it is and writes a new Xing frame. If you do not use command-line tools and still have the recording the MP3 was made from, export a new MP3 from that. If you only have the MP3 and the sound is complete, you can keep it. Only the length shown is wrong.
4. Open the new file in your usual player. Check the length, the last few seconds, the title and the cover.

| Test file | Length shown | Sound ends |
| --- | --- | --- |
| No Xing frame | 4:18 | 2:00 |
| Same audio after the copy | 2:00 | 2:00 |
| Cut short, Xing frame still there | 2:00 | 1:27 |

We made the first file with FFmpeg 9.1. It has one minute of silence, then one minute of noise, and no Xing frame. Both `ffprobe` and the macOS tool `afinfo` reported about 4:18. After the copy, both reported 2:00, and the compressed audio data was identical. We repeated the copy on a file with tags, and its title, artist, track number and cover were still there. Your player may show a different wrong number for the same file.

![Shown 4:18 · Played 2:00 · After the copy 2:00](/blog-assets/en/fix-wrong-mp3-length/workflow-diagram.svg)

## References

- [FFmpeg — MP3 output and the Xing/LAME frame](https://ffmpeg.org/ffmpeg-formats.html#mp3)
- [FFmpeg — Streamcopy](https://ffmpeg.org/ffmpeg.html#Streamcopy)
- [Android Developers — Why is seeking inaccurate in some MP3 files?](https://developer.android.com/media/media3/exoplayer/troubleshooting#why-is-seeking-inaccurate-in-some-mp3-files)

## FAQ

### Can the length look right when part of the song is missing?

Yes. We cut the end off a normal two-minute MP3. Both tools still showed 2:00 because the Xing frame at the start had not changed, but the sound ended at 1:27. After we ran the same command on that file, both showed 1:27. The missing audio did not come back.

## Conclusion

Play the file to the end before you fix the number. Keep the old MP3 until the new one shows the right length and plays through with its title and cover in place.

[How to Test a Converted Media File Before Replacing the Original](https://onnellab.com/blog/en/test-converted-media-before-replacing-original/)

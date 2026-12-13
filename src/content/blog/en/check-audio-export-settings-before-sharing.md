---
title: "Check Audio Export Settings Before Sharing"
description: "Ask what the recipient accepts, export a short sample, then inspect and play the exported file. A file can play on your computer and still fail the delivery specification."
language: "en"
slug: "check-audio-export-settings-before-sharing"
category: "media"
short_answer: "Ask what the recipient accepts, export a short sample, then inspect and play the exported file. A file can play on your computer and still fail the delivery specification."
primary_keyword: "audio export settings"
secondary_keywords: ""
card_title: "Check Audio Export Settings Before Sharing"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "audio export settings"
canonical_url: "https://onnellab.com/blog/en/check-audio-export-settings-before-sharing/"
topic_id: "TOPIC-0123"
image_specs: "audio export settings"
related_articles: "How to Verify Audio Clips Before Combining Them => https://onnellab.com/blog/en/verify-audio-clips-before-combining/|How to Test a Converted Media File Before Replacing the Original => https://onnellab.com/blog/en/test-converted-media-before-replacing-original/|Choose a Working Copy Before Editing Audio => https://onnellab.com/blog/en/choose-safe-audio-working-copy/|How to Choose a Media Output Format Before Conversion => https://onnellab.com/blog/en/choose-media-output-format-before-conversion/|How to Convert Local Media Files Privately => https://onnellab.com/blog/en/convert-local-media-files-privately/|How to Trim Audio Recordings Without a Full Editor => https://onnellab.com/blog/en/trim-audio-recordings-without-full-editor/"
published_at: "2026-12-12T18:09:42+09:00"
updated_at: "2026-12-12T18:09:42+09:00"
---

# Check Audio Export Settings Before Sharing

Ask what the recipient accepts, export a short sample, then inspect and play the exported file. A file can play on your computer and still fail the delivery specification.

## Question

Which audio export settings should I check before sending a file?

## Short Answer

Ask what the recipient accepts, export a short sample, then inspect and play the exported file. A file can play on your computer and still fail the delivery specification.

The sample rate is how many samples each channel stores per second. Bit depth describes the numerical resolution for a PCM sample; it is not the same as the bitrate shown for a compressed file. Check the number of channels separately. A WAV extension alone does not say whether the file is mono or stereo.

## Recommended Workflow

1. Write down the requested container, codec, sample rate, bit depth if required, and channel count. Ask which settings are mandatory before changing the source.
2. Export a brief section with the final preset. Include a distinct sound on the left and right if stereo matters, and a tail if a fade or reverb must survive. Keep the project and original audio unchanged.
3. Open the exported sample, not the project preview. Check the actual file properties, listen to both channels and the beginning and end, and try the recipient’s software or upload validator if available.
4. Export the full file with the confirmed preset, then reopen and check it before sending. Label the delivery copy clearly so nobody selects the trial by mistake.

### What did a two-second test show?

Our example brief called for stereo WAV with 24-bit PCM at 48 kHz. Both WAVs decoded and lasted two seconds, but only the first met our example brief. The second was deliberately exported at different settings. We checked the actual fields using ffprobe 7.1.6. This was a metadata and decode test, not a listening judgment or proof of compatibility with every app.

| WAV sample | Codec | Sample rate | Channels | PCM bit depth | Matches example spec |
| --- | --- | --- | --- | --- | --- |
| Requested output | pcm_s24le | 48,000 Hz | 2 | 24 | Yes |
| Deliberately different | pcm_s16le | 44,100 Hz | 1 | 16 | No |

```sh
ffprobe -v error -select_streams a:0 -show_entries stream=codec_name,sample_rate,channels,bits_per_sample:format=duration,format_name -of json export.wav
```

![audio export settings](/blog-assets/en/check-audio-export-settings-before-sharing/workflow-diagram.svg)

## References

- [ffprobe](https://ffmpeg.org/ffprobe.html)

## FAQ

### Does a higher sample rate always help?

No. Follow the recipient’s specification. Resampling cannot recover detail missing from the source.

### What if my player does not show bit depth?

Check the actual export with a media inspector. For lossily compressed files, do not infer PCM bit depth from the bitrate.

## Conclusion

Check the short export first, then inspect and listen to the exact file you will send.

[Choose a Working Copy Before Editing Audio](https://onnellab.com/blog/en/choose-safe-audio-working-copy/)

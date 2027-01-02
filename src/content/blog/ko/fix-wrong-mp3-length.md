---
title: "MP3 재생 시간이 실제와 다르게 표시될 때"
card_title: "MP3 재생 시간이 실제와 다르게 표시될 때"
description: "파일에 길이 정보가 없어서 프로그램이 비트레이트로 어림잡았을 수 있습니다. 먼저 복사본을 끝까지 들어 보세요. 소리가 온전하다면 다시 압축하지 말고 오디오를 새 MP3 파일로 복사하면 됩니다."
short_answer: "파일에 길이 정보가 없어서 프로그램이 비트레이트로 어림잡았을 수 있습니다. 먼저 복사본을 끝까지 들어 보세요. 소리가 온전하다면 다시 압축하지 말고 오디오를 새 MP3 파일로 복사하면 됩니다."
language: "ko"
slug: "fix-wrong-mp3-length"
category: "music"
primary_keyword: "재생 시간"
secondary_keywords: "가변 비트레이트|MP3 길이"
status: "published"
related_apps: ""
search_intent: "troubleshoot"
tags: "재생 시간"
canonical_url: "https://onnellab.com/blog/ko/fix-wrong-mp3-length/"
topic_id: "TOPIC-0208"
image_specs: "재생 시간"
related_articles: "음악 정리 전 MP3 메타데이터를 정돈하는 방법 => https://onnellab.com/blog/ko/clean-up-mp3-metadata-before-organizing-music/|여러 장으로 된 MP3 앨범의 트랙 번호를 매기는 방법 => https://onnellab.com/blog/ko/number-tracks-multi-disc-mp3-album/|Android에서 오프라인 감상을 위한 음악 파일 정리하기 => https://onnellab.com/blog/ko/organize-local-music-library-offline-android/|곡별 크레딧을 지키며 앨범과 아티스트 태그 정리하기 => https://onnellab.com/blog/ko/consistent-album-artist-names/|중복 음악 파일과 서로 다른 녹음을 구분하는 방법 => https://onnellab.com/blog/ko/distinguish-duplicate-music-files-from-different-recordings/|음악 메타데이터의 녹음일과 발매일 구분하기 => https://onnellab.com/blog/ko/distinguish-recording-date-from-release-date/"
published_at: "2027-01-02T22:00:21+09:00"
updated_at: "2027-01-02T22:00:21+09:00"
---

# MP3 재생 시간이 실제와 다르게 표시될 때

## 질문

2분짜리 MP3가 왜 4분이 넘는다고 나올까요?

## 짧은 답변

파일에 길이 정보가 없어서 프로그램이 비트레이트로 어림잡았을 수 있습니다. 먼저 복사본을 끝까지 들어 보세요. 소리가 온전하다면 다시 압축하지 말고 오디오를 새 MP3 파일로 복사하면 됩니다.

비트레이트는 소리 1초를 담는 데 쓰는 데이터양을 뜻합니다. 가변 비트레이트 MP3는 조용한 부분에 데이터를 적게 쓰고 소리가 복잡한 부분에 많이 씁니다. 이런 파일은 맨 앞에 Xing 프레임이라는 작은 정보를 두고 전체 길이를 적어 두는 경우가 많습니다. 이 정보가 없으면 프로그램이 앞부분의 비트레이트로 파일 크기를 나눠 길이를 계산하기도 합니다. 그래서 곡이 조용하게 시작하면 실제보다 훨씬 길게 나올 수 있습니다.

## 권장 워크플로

1. MP3를 복사한 뒤 복사본을 처음부터 소리가 끝날 때까지 재생하고, 소리가 끝난 지점의 재생 시간을 적어 두세요. 끝부분으로 바로 건너뛰면 그 위치도 어림값일 수 있어 덜 정확합니다.
2. 적어 둔 시간과 화면에 나온 재생 시간을 비교하세요. 소리는 온전한데 숫자만 틀렸다면 3단계로 넘어가세요. 노래가 중간에 끊긴다면 원본을 찾거나 다시 내려받아야 합니다.
3. `ffmpeg -i input.mp3 -c copy output.mp3`에서 `input.mp3`와 `output.mp3`를 내 파일 이름으로 바꿔 실행하세요. 압축된 오디오를 그대로 복사하고 Xing 프레임을 새로 씁니다. 명령줄 도구를 쓰지 않는 경우, MP3를 만들 때 쓴 녹음이 있다면 그 녹음에서 MP3를 다시 내보내세요. MP3만 있고 소리가 온전하다면 그대로 두어도 됩니다. 표시된 시간만 틀린 파일입니다.
4. 평소 쓰는 플레이어로 새 파일을 여세요. 재생 시간과 마지막 몇 초, 제목과 표지를 확인합니다.

| 시험한 파일 | 표시된 시간 | 소리가 끝난 지점 |
| --- | --- | --- |
| Xing 프레임이 없는 파일 | 4:18 | 2:00 |
| 오디오를 그대로 복사한 새 파일 | 2:00 | 2:00 |
| 뒷부분이 잘렸지만 Xing 프레임은 남은 파일 | 2:00 | 1:27 |

첫 번째 파일은 FFmpeg 9.1로 만들었습니다. 무음 1분 뒤에 잡음 1분을 잇고 Xing 프레임을 뺐습니다. `ffprobe`와 macOS의 `afinfo`는 모두 약 4분 18초라고 알려 줬습니다. 오디오를 복사한 뒤에는 둘 다 2분으로 나왔고, 압축된 오디오 데이터는 복사하기 전과 똑같았습니다. 태그가 든 파일로도 해 보니 제목, 아티스트, 트랙 번호, 표지가 그대로 남았습니다. 같은 파일이라도 플레이어에 따라 다른 숫자가 나올 수 있습니다.

![표시된 시간 4:18 · 실제 재생 2:00 · 복사한 뒤 2:00](/blog-assets/ko/fix-wrong-mp3-length/workflow-diagram.svg)

## 참고 자료

- [FFmpeg — MP3 출력과 Xing/LAME 프레임](https://ffmpeg.org/ffmpeg-formats.html#mp3)
- [FFmpeg — 스트림 복사](https://ffmpeg.org/ffmpeg.html#Streamcopy)
- [Android Developers — 일부 MP3 파일에서 탐색 위치가 부정확한 이유](https://developer.android.com/media/media3/exoplayer/troubleshooting#why-is-seeking-inaccurate-in-some-mp3-files)

## 자주 묻는 질문

### 재생 시간이 맞아 보여도 노래 일부가 빠졌을 수 있나요?

그럴 수 있습니다. 정상적인 2분짜리 MP3의 뒷부분을 잘라 봤습니다. 맨 앞의 Xing 프레임은 바뀌지 않아 두 도구 모두 여전히 2분으로 표시했지만 소리는 1분 27초에서 끝났습니다. 이 파일에 같은 명령을 실행하니 두 도구의 표시가 1분 27초로 바뀌었을 뿐, 잘린 소리는 돌아오지 않았습니다.

## 결론

숫자를 고치기 전에 파일을 끝까지 들어 보세요. 새 파일의 길이가 맞고 제목과 표지도 그대로인 채 끝까지 재생되는지 확인할 때까지 이전 MP3를 지우지 마세요.

[원본을 교체하기 전에 변환한 미디어 파일 확인하기](https://onnellab.com/blog/ko/test-converted-media-before-replacing-original/)

---
title: "ZIP 파일이 정상인데 표지가 빠졌다면"
card_title: "ZIP 파일이 정상인데 표지가 빠졌다면"
description: "원본 폴더에서 보내려던 파일 목록과 ZIP 안의 경로를 대조하세요. 압축 파일 검사는 이미 들어 있는 파일만 확인하므로 처음부터 빠진 그림은 찾아내지 못합니다."
short_answer: "원본 폴더에서 보내려던 파일 목록과 ZIP 안의 경로를 대조하세요. 압축 파일 검사는 이미 들어 있는 파일만 확인하므로 처음부터 빠진 그림은 찾아내지 못합니다."
language: "ko"
slug: "find-missing-files-in-a-zip"
category: "productivity"
primary_keyword: "ZIP 파일"
secondary_keywords: "압축 목록|상대 경로"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "ZIP 파일"
canonical_url: "https://onnellab.com/blog/ko/find-missing-files-in-a-zip/"
topic_id: "TOPIC-0199"
image_specs: "ZIP 파일"
related_articles: "아이폰에서 복사한 텍스트 조각을 다시 사용하는 방법 => https://onnellab.com/blog/ko/reuse-copied-text-snippets-iphone/|미리보기로 여러 파일의 이름을 안전하게 바꾸는 방법 => https://onnellab.com/blog/ko/rename-files-safely-preview-workflow/|거친 메모를 구조화된 초안으로 바꾸는 방법 => https://onnellab.com/blog/ko/turn-rough-notes-into-structured-first-draft/|작고 오래 유지되는 폴더 체계로 다운로드를 정리하는 방법 => https://onnellab.com/blog/ko/organize-downloads-small-folder-system/|반복해서 쓰는 문장을 재사용 가능한 텍스트 조각으로 정리하기 => https://onnellab.com/blog/ko/turn-repeated-text-into-reusable-snippets/|찾기 쉬운 파일명 규칙을 만드는 방법 => https://onnellab.com/blog/ko/design-consistent-file-naming-system/"
published_at: "2026-12-30T12:23:47+09:00"
updated_at: "2026-12-30T12:23:47+09:00"
---

# ZIP 파일이 정상인데 표지가 빠졌다면

## 질문

압축 파일 검사에서 문제가 없다는데 왜 표지 그림이 없을까요?

## 짧은 답변

원본 폴더에서 보내려던 파일 목록과 ZIP 안의 경로를 대조하세요. 압축 파일 검사는 이미 들어 있는 파일만 확인하므로 처음부터 빠진 그림은 찾아내지 못합니다.

상대 경로는 기준 폴더에서 파일까지 가는 길을 뜻합니다. 프로젝트 폴더를 보낼 때는 그 폴더 안을 출발점으로 삼으세요. 파일 이름이 서로 달라도 하위 폴더 이름까지 적어 두면 나중에 어느 폴더에서 가져온 파일인지 알 수 있습니다.

## 권장 워크플로

1. 압축하기 전에 보낼 파일을 골라 목록을 만드세요. 작업 중인 개인 메모는 빼고, 목록 자체가 압축되지 않도록 프로젝트 폴더 바깥에 저장하세요.
2. ZIP 파일을 열고 목록을 보세요. 프로젝트 이름으로 된 폴더가 하나만 보이면 한 단계 더 들어가세요. 파일 개수를 셀 때 폴더는 제외합니다.
3. 목록을 양쪽에서 한 번씩 대조하세요. 보내기로 했는데 빠진 경로와 보낼 생각이 없었는데 들어간 경로를 따로 표시합니다.

| 보낼 파일 | ZIP에 든 파일 |
| --- | --- |
| `A/notes.txt` | `A/notes.txt` |
| `B/cover.png` | `B/notes.txt` |

파이썬으로 메모리에 작은 ZIP 파일을 만들어 봤습니다. 두 파일 모두 열렸고, 파일 헤더와 CRC를 확인하는 `ZipFile.testzip()`도 손상된 항목을 찾지 못해 `None`을 반환했습니다. 하지만 이대로 보내면 상대방은 표지 대신 다른 폴더에 있던 메모를 받습니다. 두 목록 모두 파일이 두 개라 개수만 세면 누락과 잘못 들어간 파일을 모두 놓칩니다.

![빠진 파일 B/cover.png · 잘못 넣은 파일 B/notes.txt](/blog-assets/ko/find-missing-files-in-a-zip/workflow-diagram.svg)

## 참고 자료

- [Python — zipfile · ZipFile.testzip()](https://docs.python.org/3/library/zipfile.html#zipfile.ZipFile.testzip)

## 자주 묻는 질문

### 이름은 맞는데 예전 표지가 들어 있으면 어떻게 하나요?

압축한 그림을 열어 마지막에 수정한 부분을 확인하세요. 표지 문구나 날짜를 고쳐도 경로는 그대로일 수 있습니다. 원본과 완전히 같은 파일이 필요하다면 두 파일의 내용도 대조하세요.

## 결론

보낼 파일을 다시 골라 새 ZIP 파일을 만드세요. 전송 직전에 실제로 첨부한 파일을 다시 열어 표지가 들어 있고 불필요한 메모가 빠졌는지 확인하세요.

[찾기 쉬운 파일명 규칙을 만드는 방법](https://onnellab.com/blog/ko/design-consistent-file-naming-system/)

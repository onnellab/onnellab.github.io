---
title: "파일 이름을 맞바꾸기 전, 새 이름을 이미 쓰는 파일부터 확인하세요"
card_title: "파일 이름을 맞바꾸기 전, 새 이름을 이미 쓰는 파일부터 확인하세요"
description: "미리보기에서 새 이름이 서로 달라도 첫 단계에서 파일 하나를 덮어쓸 수 있습니다. 두 파일의 이름을 맞바꾸려면 우선 한쪽에 임시 이름을 붙여 자리를 비워 두세요."
short_answer: "미리보기에서 새 이름이 서로 달라도 첫 단계에서 파일 하나를 덮어쓸 수 있습니다. 두 파일의 이름을 맞바꾸려면 우선 한쪽에 임시 이름을 붙여 자리를 비워 두세요."
language: "ko"
slug: "check-destination-ownership-before-swapping-filenames"
category: "productivity"
primary_keyword: "파일 이름 맞바꾸기"
secondary_keywords: "임시 파일 이름|이름 충돌"
status: "published"
related_apps: ""
search_intent: "workflow"
tags: "파일 이름 맞바꾸기"
canonical_url: "https://onnellab.com/blog/ko/check-destination-ownership-before-swapping-filenames/"
topic_id: "TOPIC-0190"
image_specs: "파일 이름 맞바꾸기"
related_articles: "아이폰에서 복사한 텍스트 조각을 다시 사용하는 방법 => https://onnellab.com/blog/ko/reuse-copied-text-snippets-iphone/|미리보기로 여러 파일의 이름을 안전하게 바꾸는 방법 => https://onnellab.com/blog/ko/rename-files-safely-preview-workflow/|거친 메모를 구조화된 초안으로 바꾸는 방법 => https://onnellab.com/blog/ko/turn-rough-notes-into-structured-first-draft/|작고 오래 유지되는 폴더 체계로 다운로드를 정리하는 방법 => https://onnellab.com/blog/ko/organize-downloads-small-folder-system/|반복해서 쓰는 문장을 재사용 가능한 텍스트 조각으로 정리하기 => https://onnellab.com/blog/ko/turn-repeated-text-into-reusable-snippets/|찾기 쉬운 파일명 규칙을 만드는 방법 => https://onnellab.com/blog/ko/design-consistent-file-naming-system/"
published_at: "2026-12-18T09:00:00+09:00"
updated_at: "2026-12-18T09:00:00+09:00"
---

# 파일 이름을 맞바꾸기 전, 새 이름을 이미 쓰는 파일부터 확인하세요

## 질문

새 이름이 겹치지 않는데 왜 파일 하나가 사라졌을까요?

## 짧은 답변

미리보기에서 새 이름이 서로 달라도 첫 단계에서 파일 하나를 덮어쓸 수 있습니다. 두 파일의 이름을 맞바꾸려면 우선 한쪽에 임시 이름을 붙여 자리를 비워 두세요.

파일 이름 맞바꾸기는 두 파일의 내용은 그대로 두고 이름만 서로 바꾸는 방법입니다.

## 권장 워크플로

편집기에서 내보낸 `A.txt`와 `B.txt`의 이름이 서로 뒤바뀌었다고 해 보겠습니다. 미리보기의 ‘새 이름’ 열에는 `B.txt`와 `A.txt`가 한 번씩만 나옵니다. 하지만 현재 폴더를 열어 보면 두 이름 모두 이미 사용 중입니다.

실행하기 전에 새 이름을 하나씩 현재 폴더의 파일 목록과 대조하세요. 같은 이름을 찾았다면 그 파일도 이번에 이름을 바꿀 대상으로 선택했는지 확인합니다.

### 이미 그 이름을 쓰는 파일도 선택했나요?

`A.txt`만 선택했고 `B.txt`는 그대로 둘 파일이라면 여기서 멈추세요. `A.txt`에 다른 이름을 붙이거나 기존 `B.txt`를 어떻게 처리할지 별도로 결정하세요. 미리보기에서 충돌 경고를 없애려고 기존 파일을 지우면 안 됩니다.

두 파일을 모두 선택했다면 변경 순서가 문제입니다. `A.txt`를 `B.txt`로 바꾸려면 먼저 `B.txt`가 자리를 비워야 합니다. 반대로 시작해도 이번에는 `A.txt`가 먼저 비어야 합니다. 두 이름만으로는 어느 쪽부터 바꿔도 안전하지 않습니다.

| 대상 이름 | 다음 조치 |
| --- | --- |
| 선택하지 않은 파일이 사용 중 | 중단하고 다른 이름을 고르세요 |
| 맞바꿀 상대 파일이 사용 중 | 사용하지 않는 임시 이름을 거치세요 |

### 복사본으로 두 가지 순서를 시험해 봤습니다

실제 사용자 파일 대신 Linux에 별도 테스트 폴더를 만들었습니다. `A.txt`에는 `first`, `B.txt`에는 `second`를 넣고 Python 3.12.16의 `Path.rename`을 사용했습니다.

먼저 `A.txt`를 `B.txt`로 바꾸자 기존 `B.txt`의 내용이 사라졌습니다. 이어서 `B.txt`를 `A.txt`로 되돌려도 남은 건 `first`가 든 `A.txt` 하나뿐이었습니다. 두 번째 단계에서 되돌린 건 파일 이름뿐입니다.

이는 Python 문서에 나온 Unix에서의 동작입니다. 윈도우 프로그램이나 그래픽 도구, 동기화 서비스는 충돌을 다르게 처리할 수 있습니다. 윈도우와 모바일에서는 시험하지 않았습니다.

이번에는 새 복사본 두 개로 다시 시작했습니다. 폴더에 없고 이번 작업에서도 쓰지 않을 이름 하나를 골라 다음 순서로 바꿨습니다.

1. `A.txt`에 임시 이름을 붙여 `A.txt`라는 이름을 다시 쓸 수 있게 합니다.
2. 기존 `B.txt`를 `A.txt`로 바꿉니다.
3. 임시 이름을 붙인 파일을 `B.txt`로 바꿉니다.

이렇게 바꾸자 두 파일의 내용이 원본과 바이트 단위까지 일치했습니다. 사용하는 도구가 이름 충돌이나 맞교환을 어떻게 처리하는지 설명하지 않는다면 임시 이름을 자동으로 쓸 거라고 가정하지 마세요. 먼저 복사본으로 시험하고 단계마다 바꾸기 전후의 이름을 기록해 두세요.

![복사본으로 먼저 테스트하기: 파일 이름 맞바꾸기](/blog-assets/ko/check-destination-ownership-before-swapping-filenames/workflow-diagram.svg)

## 참고 자료

- [Python 3.12 문서의 Path.rename 설명](https://docs.python.org/3.12/library/pathlib.html#pathlib.Path.rename)

## 자주 묻는 질문

### 프로그램이 자동으로 처리한다고 봐도 되나요?

아니요. 대상 이름을 이미 쓰는 파일을 어떻게 처리하는지 확인하고, 지워도 되는 복사본으로 먼저 시험하세요.

## 결론

### 백업을 지우기 전에 두 파일을 열어 보세요

이 예에서는 `A.txt`에 `second`, `B.txt`에 `first`가 있어야 합니다. 파일이 두 개라는 사실만으로는 내용까지 제자리에 있는지 알 수 없습니다.

파일이 많거나 작업을 자동화할 때는 원본별로 체크섬을 미리 기록하세요. 작업이 끝나면 새 `A.txt`의 체크섬을 원래 `B.txt`의 값과, 새 `B.txt`의 체크섬을 원래 `A.txt`의 값과 비교합니다. 중간에 한 단계라도 실패하면 일단 멈추세요. 기록을 따라 각 파일이 지금 어떤 이름으로 남아 있는지 파악한 뒤 복구를 시작하세요.

[미리보기로 파일 이름을 안전하게 바꾸는 방법](https://onnellab.com/blog/ko/rename-files-safely-preview-workflow/)

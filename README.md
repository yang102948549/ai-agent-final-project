# 다른 곳의 하루

**지구촌의 한 사람이 되어 하루를 살아 보고, 그 경험에서 생긴 질문을 조사해 나의 글로 완성하는 중학교 도덕 수업 웹앱입니다.**

[앱 직접 체험하기](https://onischool.net/anotherday/) · [개선 전후 보기](CHECKLIST.md) · [개발 과정](PROMPTS.md)

![다른 곳의 하루 시작 화면 — 여러 지역의 인물을 만나 하루 체험을 시작합니다](screenshots/2026-12-01-readme-tour/01-home-desktop.png)

환경·물·빈곤·난민·인권을 다루는 **12명의 이야기**를 만납니다. 아침·낮·저녁에 대화하고 선택한 뒤, 개인의 선택만으로 바꾸기 어려운 조건을 돌아봅니다. 체험은 **질문·조사 → 신문 기사·정책 제안서·편지 쓰기 → 피드백과 수정 → 갤러리 공유**로 이어집니다.

## 화면으로 따라가는 수업

### 1. 누구의 하루를 살아 볼까요?

무작위로 인물을 뽑거나 관심 있는 주제에서 직접 고릅니다. 인물의 사는 곳과 상황, 바람을 읽고 체험을 시작합니다.

![가나의 코피 소개 — 카카오 밭과 교실 사이에서 고민하는 열세 살의 상황과 바람](screenshots/2026-12-01-readme-tour/03-profile-desktop.png)

<details>
<summary>열두 명의 인물과 다섯 가지 주제 한눈에 보기</summary>

![환경·물·빈곤·난민·인권 주제로 만나는 열두 명의 인물 목록](screenshots/2026-12-01-readme-tour/02-characters-desktop.png)

</details>

### 2. 그 사람의 입장에서 대화하고 선택합니다

오늘은 코피의 수학 시험 날입니다. 하지만 아빠는 카카오 밭일을 도와 달라고 합니다. 화면의 말을 고르거나 내 말을 직접 쓰며 상황을 살펴보고, 하루의 방향을 결정합니다. 선택에 따라 이어지는 장면과 결과가 달라집니다.

![코피의 아침 — 시험과 밭일 사이의 고민을 읽고 아빠에게 건넬 말을 고르는 체험 화면](screenshots/2026-12-01-readme-tour/04-scene-desktop.png)

### 3. 선택을 돌아보고, 더 알아볼 질문을 만듭니다

아침·낮·저녁의 선택을 다시 읽습니다. 인물에게 중요했던 것과 어떤 선택을 해도 남았던 어려움을 정리한 뒤, 질문·조사 단계에서 자료를 읽고 근거를 모읍니다.

![돌아보기 — 세 장면의 선택과 코피가 겪은 어려움을 내 말로 정리하는 화면](screenshots/2026-12-01-readme-tour/05-reflect-desktop.png)

### 4. 조사한 내용을 나의 글로 완성합니다

신문 기사·정책 제안서·편지 중 하나를 고릅니다. 각 형식에 맞는 쓰는 법과 조언을 따라 글을 쓰고 다듬습니다. 아래는 코피의 이야기를 바탕으로 초콜릿 회사에 보내는 편지를 작성하는 예시입니다.

![편지 작성 — 조사한 내용을 참고하며 받는 사람과 글의 각 부분을 차례로 작성합니다](screenshots/2026-12-01-readme-tour/07-writing-desktop.png)

완성된 글은 고른 형식의 서식으로 확인할 수 있습니다. 제출하면 갤러리에서 친구들의 결과물도 함께 읽을 수 있습니다.

<p align="center">
  <img src="screenshots/2026-12-01-readme-tour/09-letter-detail.png" width="720" alt="완성된 편지 예시 — 코피의 경험을 바탕으로 공정한 카카오 구매를 요청하는 글">
</p>

### 휴대폰에서도 이어지는 하루

좁은 화면에서는 인물 이미지와 이야기, 대화 입력칸을 세로로 배치합니다.

<p align="center">
  <img src="screenshots/2026-12-01-readme-tour/01-home-mobile.png" width="300" alt="모바일 시작 화면 — 인물 사진과 게임 시작, 이어하기">
  <img src="screenshots/2026-12-01-readme-tour/04-scene-mobile.png" width="300" alt="모바일 체험 화면 — 코피의 아침 이야기와 대화 선택지">
</p>

위 이미지는 **2026-12-01 배포 앱에서 직접 촬영한 화면**입니다. 데스크톱은 가로 2,880px, 모바일은 가로 780px의 PNG이며, 완성 편지는 앱의 문서 영역을 별도로 촬영했습니다. 이미지를 열면 원본 크기로 볼 수 있습니다. 돌아보기·글쓰기의 선택 기록과 문장은 소개용 예시 데이터이며 실제 학생의 제출물이 아닙니다. 인물과 대화는 실제 자료를 바탕으로 꾸민 이야기이고 인물 이미지는 AI로 제작했습니다.

## 프로젝트와 개발 기록

이 저장소는 생성형 AI Agent 개발 실습 기말과제로, 수업도구 웹앱의 기획부터 배포와 영상 제작까지의 이력을 담습니다. 수업은 체험·돌아보기, 질문·조사, 글쓰기·공유의 세 차시(각 45분)로 구성합니다.

- **배포 사이트** — https://onischool.net/anotherday/
- **완성 영상** — 제작 후 추가

수정 개발의 출발점은 기존 [global-life-simulator](https://github.com/yang102948549/global-life-simulator) 프로젝트다. 원본 기능과 주요 커밋은 [원본 프로젝트 기록](ORIGINAL_PROJECT.md)에 정리했다.

| 위치 | 제출 시 확인할 내용 |
|---|---|
| [ARCHITECTURE.md](ARCHITECTURE.md) | 웹앱의 프론트엔드·백엔드·AI·DB·배포 아키텍처 소개서 (시스템 구성도 및 기술 스택 정리). |
| [app/](app/) | 수업도구 웹앱의 소스와 실행 방법. |
| [PROMPTS.md](PROMPTS.md)와 커밋 이력 | 실제 요청, 선택한 이유, 구현 내용, 검증 결과를 작업 순서대로 읽을 수 있다. |
| [screenshots/](screenshots/)와 [CHECKLIST.md](CHECKLIST.md) | 포트폴리오에서 확인할 대표 화면과 개선 전후 비교를 작업 ID로 연결한다. |
| [video/](video/) | 과정 영상(2~3분)과 트레일러(30~60초)의 제작 코드. 완성 후 이 README에 두 편의 재생 링크를 추가한다. |

## 웹앱 아키텍처 요약

자세한 시스템 구성도, API 보안·중계 방식, DB 스키마는 [ARCHITECTURE.md](ARCHITECTURE.md)에 정리했다.

- **프론트엔드 (`app/dist/`)** — 빌드 도구 없는 Vanilla HTML5 · CSS3 · ES6+ SPA (`index.html`, `style.css`, `app.js`, `scenarios.js`, `precomputed.js`, `ai.js`). 12명·47장면·96경로 분기 시나리오, 경량 WebP 59장(2.65MB) 및 단계별 순차 큐 프리로딩, `localStorage` 기반 진행 상태 자동 저장을 제공한다.
- **백엔드 · DB (`Cloudflare Pages Functions` + `app/relay/worker.js`)** — 별도 상시 서버 없이 Cloudflare 서버리스 엣지로 구성했다. Pages Functions(`/anotherday/api/chat`, `/api/gallery`)가 API 키 은닉·출처·프롬프트·입력값 검증과 속도 제한을 담당하고, 중계 Worker의 Durable Object `GeminiRelay`(미국 동부 `enam`, 4샤드)가 한국 학교망의 홍콩 경유 Gemini 지역 차단을 우회한다. 학급 갤러리 결과물과 1기기 1하트 반응은 아시아·태평양(`apac`) Durable Object `GalleryStore`의 내장 SQLite(`subs`, `hearts`)에 저장한다.
- **생성형 AI (`Google Gemini Interactions API`)** — `gemini-3.8-flash`와 `gemini-3.5-flash-lite`를 비저장(`store: false`)·JSON Schema 강제 출력 모드로 연동해 장면 자유 대화, 첫머리·브리핑, 조사 도우미, 당사자·교사 피드백 대화를 처리한다.

영상 편집에 사용할 원본 캡처와 중간 산출물은 이 작업 폴더의 `local-assets/`에 저장한다. 이 폴더는 Git에서 제외된다. 제출 근거로 필요한 대표 이미지는 `screenshots/`에 선별해 넣고, 완성 영상의 제출 위치와 링크는 README에 기록한다.

- [개발 가이드](DEVELOPMENT.md) — 평가 기준, 일정, 작업 완료 절차
- [Claude Code 작업 지침](CLAUDE.md) — 새 세션에서도 적용할 기록·커밋 규칙
- [개선 체크리스트](CHECKLIST.md) · [프롬프트 기록](PROMPTS.md)

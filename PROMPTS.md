# 프롬프트와 작업 기록

## 2026-11-25-single-monitor-captures

- 실제 요청 — “대화내용캡쳐를 영상에 활용하려고 하는데 지금 전체 화면 캡쳐여서 모니터 2대가 다 나와. 현재 코덱스가 켜져있는 모니터만 캡쳐하면 돼.”
- 반영 — 전체 화면 원본에서 코덱스가 열린 왼쪽 모니터의 1920×1080 영역을 원본 픽셀로 추출해 `local-assets/conversations/2026-11-25-kickoff/06-codex-monitor.png`에 저장하고 CLAUDE.md 촬영 지침을 수정했다.

## 2026-11-25-windows-fullscreen-capture

- 실제 요청 — “이 방식을 md로 재정리해줘. 앞으로 이런 방식을 활용해야 하니까”
- 반영 — Windows 전체 화면 캡처 절차와 원본 보관, 해상도 확인, 포트폴리오 선별 기준을 CLAUDE.md에 추가했다.
- 확인한 예시 — `local-assets/conversations/2026-11-25-kickoff/05-windows-fullscreen.png`는 `Win + Print Screen`으로 촬영한 3840×1080 원본이다. 듀얼 모니터 전체 화면이 포함되어 있다.

## 2026-11-25-local-capture-assets

- 실제 요청 — “캡쳐본 이미지 해상도가 너무 떨어져. 고화질 해상도 캡쳐본이 있게 해줘. 그리고 이 캡쳐본은 그냥 현재 이 작업 폴더에 저장하게 하면 돼.”
- 반영 — 대화 원본을 `local-assets/conversations/2026-11-25-kickoff/`에 1536×816 PNG로 다시 캡처했다. 영상용 원본은 로컬에 보관하고, Git에는 포트폴리오 기록과 선별한 증거를 남기도록 지침을 고쳤다.
- 확인 — 기존 공개 이미지 세 장은 약 750px 너비였다. 새 원본은 실제 대화 창을 원본 크기로 캡처했다.

시작 단계의 대화 흐름과 영상용 원본은 `local-assets/conversations/2026-11-25-kickoff/README.md`에 정리했다. 이 경로는 로컬 작업 폴더에서 열 수 있다.

## 초기 설정 · 과제 가이드

- 실제 요청 발췌 — “개발할 때 이 가이드라인에 따라 체크리스트 및 다른 커밋, 프롬프트 md등을 정리해야하니까.”
- 추가 요청 — “과제에 제시한 것처럼 스크린샷도 매번 확인해서 넣을 수 있게 해야 해”
- 반영 — 과제 제출 기준, Claude Code의 작업별 기록·커밋 절차, 데스크톱·모바일 캡처 검토 규칙을 작성했다.
- 화면 확인 — 앱 구현 전 문서 설정이므로 촬영 대상이 없다.

## 2026-11-25-portfolio-structure

- 실제 요청 발췌 — “내가 제작을 시작할 때부터 끝날 때까지 하나의 기록을 남기는 포트폴리오 제출과제의 형식을 갖춘 제출용 레포인거야.”
- 반영 — 루트 README와 CLAUDE.md에 수업도구 웹앱, 화면 기록, 과정 영상과 트레일러의 위치를 명시하고 세 폴더에 안내를 추가했다.
- 검증 범위 — 문서와 폴더 연결을 확인한다. 앱 구현 전의 구조 정리로 화면 캡처 대상은 없다.

## 2026-11-25-import-original

- 실제 요청 — “새 배포가 아니라 기존 사이트를 그대로 이용할거야. 캡쳐는 세션을 파악해서 중요한 내용은 자동 캡쳐해서 폴더에 넣어줘. 내가 요구하지 않아도. 해결할 수업문제는 분기별 시나리오 수정이야. (…) 시나리오 분기를 읽고 그 선택에 따른 다른 장면들이 각각 등장할 수 있도록 시나리오를 세분화하도록 하자.”
- 이번 작업 범위 — 분기 개발에 앞서 원본을 가져오고 배포 화면을 기준선으로 남겼다. 분기 구현은 `2026-11-25-branching-scenes`에서 이어서 한다.
- 변경 이유 — 수정 전후를 같은 코드와 같은 화면 조건에서 비교하려면 원본 소스와 배포 기준 화면이 저장소 안에 있어야 한다.
- 변경 파일 — `app/` 전체(원본 `5f5f7b9`의 `dist/`, 스크립트, `relay/`, `design/`, 원본 README·HANDOFF), `app/README.md`, `app/package.json`, `app/tools/capture.mjs`, `.gitignore`(`!app/dist/` 예외), `ORIGINAL_PROJECT.md`
- AI 판단으로 고친 것 — `sync-onischool.cjs`의 기본 경로를 이 저장소 위치(`../../OniSchool/onischool-release`)에 맞췄다. 공개 저장소에 맞게 HANDOFF.md의 이메일·Worker 계정명을 `[이메일 가림]`, `[계정 가림]`으로 가렸다.
- 검증
  - `node validate.cjs` → `PASS: 12 unique scenarios, 36 scenes, 72 choices, 96 complete choice paths`
  - 배포본 비교: `diff -rq --strip-trailing-cr`로 onischool-release `anotherday/`와 비교. `index.html`의 `?v=` 해시만 다르다.
- 화면 — `tools/capture.mjs`(Playwright Chromium)로 https://onischool.net/anotherday/ 를 촬영했다. 촬영 중 `/api/` 요청을 막아 AI 없이 대본 화면을 찍었다. 테스트 데이터는 닉네임 `테스트`, 투발루 시오네다.

| 원본(로컬, Git 제외) | 크기 | 상태 |
|---|---|---|
| `local-assets/screenshots/2026-11-25-import-original/baseline-desktop.png` · `baseline-mobile.png` | 1440×900 · 780×1688 | 첫 화면. 제목, 게임 시작 버튼, 인물 그림이 잘림 없이 보인다. |
| `…/baseline-desktop-noon-after-a.png` · `baseline-mobile-noon-after-a.png` | 1440×900 · 780×1688 | 아침 A(시험 보러 감) 뒤의 낮 장면 「떠날까, 남을까」 |
| `…/baseline-desktop-noon-after-b.png` · `baseline-mobile-noon-after-b.png` | 1440×900 · 780×1688 | 아침 B(집에 남음) 뒤의 낮 장면. 첫 두 문장만 다르고 제목과 A·B 선택지가 같다. |

- 관찰 — 두 경로 모두 「떠날까, 남을까」와 같은 두 선택지가 나온다. 아침 선택이 다음 장면을 바꾸지 못하는 문제를 화면으로 확인했다. 모바일에서는 선택 버튼이 화면 아래에 붙고, 글자와 버튼이 잘리지 않는다.
- 공개한 대표 화면 — [A 경로 낮](screenshots/2026-11-25-import-original/baseline-desktop-noon-after-a.png) · [B 경로 낮](screenshots/2026-11-25-import-original/baseline-desktop-noon-after-b.png) · [A 경로 낮(모바일)](screenshots/2026-11-25-import-original/baseline-mobile-noon-after-a.png)

## 2026-11-25-branching-scenes

- 실제 요청 — “해결할 수업문제는 분기별 시나리오 수정이야. 현재 해당 캐릭터들이 선택한 내용에 따라 시나리오가 분기가 되어야하는데 지금 장면들이 세장면으로 정해져있어서 어떤 선택을 하더라도 다음 정해진 장면으로 넘어갈 수 밖에 없어. 시나리오 분기를 읽고 그 선택에 따른 다른 장면들이 각각 등장할 수 있도록 시나리오를 세분화하도록 하자.”
- 작업 중 추가 요청 — “"C:\Users\USER\Desktop\OneDrive\1.교과서\도덕1\3.사회공동체와의 관계\global-life-simulator" 에서 그 내용들을 파악하면 돼” → 로컬 원본 폴더도 `5f5f7b9`이고, 차이는 `.gitignore` 한 줄과 Git 제외 그림 원본(`art-source/`)뿐임을 확인했다. app/에 가져온 소스가 로컬 원본과 같다.
- AI가 정한 설계 — 장면을 아침 1개 → 낮 2개 → 저녁 4개의 갈래 나무로 나누고, 결말은 8가지로 했다. `scenes`의 낮·저녁 칸을 배열로 바꾸면 갈래가 되고, 배열이 아닌 인물은 원본처럼 동작한다. 그래서 열두 명을 한 번에 바꾸지 않고 인물별로 옮길 수 있다. 이번에는 시범으로 투발루 시오네만 나눴다.
- 시오네의 갈래
  - 아침 「바닷물이 들어온 시험날」
  - 낮: A 뒤 「떠날까, 남을까」(원본), B 뒤 「보충 시험과 모래주머니」(새로 씀)
  - 저녁: AA 「카메라 앞 30초」(원본), AB 「할머니의 빵나무」, BA 「선생님의 추천서」, BB 「마을 회의의 한 표」(셋 다 새로 씀)
  - 새 장면은 원본의 작성 원칙을 따랐다. 두 선택지 모두 무언가를 잃게 하고, 구조적 설명은 `barrier`에 넣었다. 인물·장면은 교육용 가정이며 새 통계나 사실 주장은 넣지 않았다.
- 변경 파일
  - `app/dist/scenarios.js` — 시오네 갈래 장면 4개, `branchIndex`·`resolveCase`
  - `app/dist/app.js` — 진행 중인 인물을 선택에 맞게 해석, 미리 만든 내용을 갈래별로 조회
  - `app/dist/precomputed.js` — 시오네의 갈래별 브리핑·일과·첫머리. 새 갈래 내용은 Claude Code가 직접 썼고, 파일 머리에 그렇게 표시했다.
  - `app/precompute.cjs` — 갈래별 생성과 검토 문서
  - `app/validate.cjs` — 여덟 경로마다 장면과 미리 만든 내용 검사
  - `app/tools/branch-flow.mjs` — 실제 화면에서 여덟 경로 진행
  - `app/tools/capture.mjs` — 이어하기 버튼을 기다리도록 수정
  - `app/검토용-미리만든-내용.html`
- 검증
  - `node validate.cjs` → `PASS: 12 unique scenarios, 40 scenes, 80 choices, 96 complete choice paths; branched slots 2 (tuvalu); precomputed matches every path`
  - `node tools/branch-flow.mjs` → 로컬(http://127.0.0.1:4173/)에서 A·B 버튼과 ‘다음 장면’을 눌러 여덟 경로 모두 PASS. 장면 흐름이 원본 1가지에서 4가지로 늘었고, 돌아보기 화면의 세 선택도 경로와 일치했다.
  - `precompute.cjs`는 Gemini를 부르지 않는 방식으로 프롬프트만 만들어 확인했다. B 뒤 낮 장면의 프롬프트에는 앞 선택이 확정되고 다음 갈래 두 장면이 들어간다. 학교 서버로 실제 생성하는 것은 실행하지 않았다.
- 화면 — 로컬, 닉네임 `테스트`, AI 없음(`/api/` 차단), 데스크톱 1440×900, 모바일 390×844(2배율, 780×1688)

| 원본(`local-assets/screenshots/2026-11-25-branching-scenes/`) | 관찰 |
|---|---|
| `before-desktop.png`·`before-mobile.png` → `after-desktop.png`·`after-mobile.png` (아침 A 뒤 낮) | 원본 갈래라 전후가 같다. 회귀가 없음을 확인했다. |
| `before-*-noon-after-b.png` → `after-*-noon-after-b.png` | 전: 「떠날까, 남을까」. 후: 「보충 시험과 모래주머니」, 선택지도 시험·모래주머니로 바뀌었다. |
| `before-*-evening-bb.png` → `after-*-evening-bb.png` | 전: 「카메라 앞 30초」. 후: 「마을 회의의 한 표」 |
| `after-*-evening-ab.png`, `after-*-evening-ba.png` | 「할머니의 빵나무」, 「선생님의 추천서」. 두 줄 선택지도 버튼 안에 들어간다. |

- 남은 문제 — 모바일 BB 저녁은 첫머리가 길어 원로 할아버지 대사의 마지막 줄이 처음 화면에서 아래 선택 패널에 가려진다. 원본 장면에서는 대사가 다 보였다. 스크롤 동작 확인과 디자인 개선은 다음 작업으로 넘긴다.
- 공개한 대표 화면
  - 전: [B 뒤 낮](screenshots/2026-11-25-branching-scenes/before-desktop-noon-after-b.png)
  - 후: [B 뒤 낮](screenshots/2026-11-25-branching-scenes/after-desktop-noon-after-b.png) · [모바일](screenshots/2026-11-25-branching-scenes/after-mobile-noon-after-b.png) · [AB 저녁](screenshots/2026-11-25-branching-scenes/after-desktop-evening-ab.png) · [BA 저녁](screenshots/2026-11-25-branching-scenes/after-desktop-evening-ba.png) · [BB 저녁](screenshots/2026-11-25-branching-scenes/after-desktop-evening-bb.png)
- 대화 캡처 — `local-assets/conversations/2026-11-25-branching-scenes/01-request.png`(1920×1080, 주제 결정), `02-eight-paths-pass.png`(1920×1080, 로컬 원본 지정과 여덟 경로 통과). 2026-11-25 촬영. 공개본: [주제 결정](screenshots/conversations/2026-11-25-branching-scenes/01-request.png)
- 배포 — 아직 하지 않았다. onischool.net 반영은 사용자 승인 뒤 `sync-onischool.cjs`로 한다.

## 2026-11-25-photoreal-characters

- 실제 요청 — “지금은 2d그래픽으로 되어있는데 이 이미지와 각 캐릭터별 상황을 고려해서 캐릭터 이미지들을 재생성해줘”
- 기록 요청 — “작업기록 저장해줘. 그리고 수정내용은 수정내용에 커밋. 디자인 수정 내역에도 들어가야해.”
- 변경 이유 — 국가별 생활환경과 각 인물이 마주한 상황을 구체적으로 보여 주기 위해 실사풍으로 전환했다.
- 제작 — 내장 image_gen으로 기존 삽화를 각각 참조해 12명을 생성했다. 의복·소품·연령과 시나리오 배경을 지시했다. 원본 PNG와 인물별 지시문은 local-assets/photoreal-characters/에 보관했다. 공통 지시문은 app/design/photoreal-prompts.md에 공개한다.
- 제출용 변경 — app/dist/assets/characters/의 WebP 24개, app/dist/app.js의 이미지 캐시 버전과 기사 이미지 설명, app/dist/index.html의 AI 생성 안내. app/tools/make-faces.py는 얼굴 크롭, app/tools/paint-congo-x.py는 그라스의 집 벽 X 표시 보완에 사용되는 코드다. 현재 작업 폴더에 있던 관련 변경을 함께 검토해 기록한다.
- 원본 저장소 이미지 커밋 — 985770f. 기존 삽화는 원본 art-source/characters-before-photoreal-20261125-144447/에 보관했다. 제출용 저장소는 얼굴 크롭과 배경 보완을 포함하므로 원본 저장소 이미지와 일부 차이가 있다.
- 검증 — app/에서 node validate.cjs 통과. 인물 12명, 장면 40개, 선택지 80개, 전체 경로 96개, 분기와 사전 결과 및 JavaScript 문법 검증 성공.
- 화면 증거 — 기존에 저장되어 있던 local-assets/screenshots/2026-11-25-photoreal-characters/의 before/after-desktop.png(1440×900) 및 before/after-mobile.png(780×1688)를 이번 기록 작업에서 각각 열어 확인했다. 같은 홈 화면에서 삽화가 실사풍으로 바뀌며 제목·내비게이션·시작 버튼이 표시되는 것을 확인했다. 네 장을 screenshots/2026-11-25-photoreal-characters/에 선별했다.
- 추가 촬영 시도 — 샌드박스 브라우저 실행 경로 오류 후 외부 실행을 재시도했으나 로컬 4185 서버 연결이 시간 초과됐다. 이번 기록에서는 보관된 화면을 검토했으며 새 촬영 성공으로 기재하지 않는다.
- 대화 원본 — local-assets/conversations/2026-11-25-photoreal-characters/01-decision.png 및 01-decision-full.png가 있다. 이번 기록에서 대화 이미지 내용 검토는 보류했다.
- 디자인 개선 — CHECKLIST.md에 하나의 개선 항목으로 추가했다. 전후 화면 링크로 비교할 수 있다.
- 남은 검증 — 배포 URL에서 이미지와 모바일 동작 확인. 이번 작업은 로컬 커밋으로 기록한다.

### 2026-11-25-photoreal-characters · Claude Code 작업분(얼굴 다시 자르기, 콩고 X, 배경 재검토)

- 앞 기록과의 관계 — 위 기록과 커밋 `574ea46`은 다른 세션(코덱스)이 남겼다. 그 커밋에는 이 세션이 작업 중이던 얼굴 크롭, 콩고 X, 이미지 재압축, 캐시 버전, 안내 문구 변경이 함께 들어갔다. 이 절은 이 세션에서 실제로 한 일과 검증을 따로 적는다.
- 실제 요청
  - “이미지 수정본들도 확인해줘”
  - “사진풍으로 확정, 얼굴 다시 자르고 콩고 X 넣어서 반영해줘. 그리고 배경들도 안맞는게 있다면 재검토해줘”
- 확인한 문제
  - 새 `-face.webp`는 전신을 정사각형으로 줄인 것이었다. 휴대폰 장면 머리말 같은 작은 원에서 얼굴을 알아볼 수 없었다.
  - 콩고 그림에는 첫 장면 「벽에 그려진 빨간 X」의 X가 없었다.
- 한 일
  1. `app/tools/make-faces.py` — 전신 12장의 얼굴 위치 표로 360×360 얼굴 그림을 다시 잘랐다. 아이티는 너무 꽉 차고 가나는 아래로 치우쳐 좌표를 고쳤다. OpenCV 5에 Haar 검출기가 없어 표 방식을 썼다.
  2. `app/tools/paint-congo-x.py` — 문 왼쪽 회벽에 곱하기 합성으로 붓 자국 X를 칠했다. 벽 질감이 비치게 했고, 흘러내린 자국은 한 줄기로 줄였다.
  3. 전신 12장을 WebP 품질 78로 다시 저장했다(2,352KB → 1,153KB). 앱이 첫 화면 뒤에 모든 그림을 미리 받기 때문이다. 확대 비교에서 차이를 확인하지 못했다.
  4. `ART_V` 캐시 버전을 넣고, 기사 사진 설명과 바닥글에 “AI로 만든 가상 인물(실제 사진이 아님)”을 넣었다. 사진처럼 보여 실존 인물·실제 보도 사진으로 오해될 수 있어서다.
  5. 배경 재검토 — 설계서 2절과 12장을 대조해 `app/design/characters.md` 4절에 표로 남겼다.
     - 콩고 X 누락 외에 고칠 것은 없었다.
     - 방글라데시는 설계의 새벽빛이 아니라 한낮 빛이다.
     - 가자의 먼 회색 건물은 확대해도 잔해로 보이지 않았다.
     - 아이티 칠판에는 지운 자국만 있다.
  6. `app/tools/branch-flow.mjs` — 여덟 경로를 동시에 돌리면 로컬 python 서버가 요청을 놓쳐 실패했다(단독 실행은 통과). 두 경로씩 진행하도록 바꿨다.
- 검증
  - `node validate.cjs` 통과(장면 40, 경로 96).
  - `node tools/branch-flow.mjs` 여덟 경로 PASS.
  - 얼굴 12장과 콩고 X 확대본을 직접 열어 확인했다.
- 화면 — 로컬 http://127.0.0.1:4173/, 테스트 닉네임, AI 없음, 데스크톱 1440×900, 모바일 780×1688. 원본은 `local-assets/screenshots/2026-11-25-photoreal-characters/`에 있다.

| 전 → 후 | 관찰 |
|---|---|
| `before-mobile-tuvalu-noon.png` → `after-mobile-tuvalu-noon.png` | 머리말 원 안의 얼굴이 수채화에서 사진 얼굴로 바뀌고 크게 보인다. 글자와 버튼 가림은 없다. |
| `before-desktop-congo.png` → `after-desktop-congo.png` | 전신 그림 왼쪽 집 벽에 빨간 X가 보여 장면 제목과 맞는다. |
| `before-*-atlas.png` → `after-*-atlas.png` | 캐릭터 목록 카드가 사진으로 바뀌었고 잘림이 없다. |

- 공개한 대표 화면 — [얼굴 전](screenshots/2026-11-25-photoreal-characters/before-mobile-tuvalu-noon.png) · [얼굴 후](screenshots/2026-11-25-photoreal-characters/after-mobile-tuvalu-noon.png) · [콩고 전](screenshots/2026-11-25-photoreal-characters/before-desktop-congo.png) · [콩고 후](screenshots/2026-11-25-photoreal-characters/after-desktop-congo.png)
- 대화 캡처
  - `01-decision.png`(1920×1080, 15:05)는 오른쪽에 업무 메신저(실명·쪽지 제목)가 함께 찍혔다. **비공개**로 둔다.
  - 메신저를 뺀 `01-decision-terminal.png`(1350×1080)만 [공개본](screenshots/conversations/2026-11-25-photoreal-characters/01-decision-terminal.png)으로 올렸다.
- 남은 일 — 배포 전이다. onischool.net 반영과 배포 화면 확인은 사용자 승인 뒤에 한다.

## 2026-11-25-branch-dialogue-review

- 실제 요청
  - “시나리오 분기별 md를 다시 검토하자. 장면들이 바꼈기 때문에 그에 해당하는 대화와 칩들또한 변경되어야 해”
  - “"[로컬 경로 가림]" 시나리오 수정본 md를 다시 검토해줘”
  - “투발루뿐만이 아니라 전체 캐릭터들을 확인해야해.”
  - “지금은 시나리오 분기를 다시 살펴봐야하니까 md정리를 우선해줘 바로 배포하지 않을거야”
- 확인한 사실 — 저장소에 시나리오 분기 md 파일은 없었다. 장면별 대화(첫머리 나레이션·인물 대사)와 답 칩, 전환 일과는 `app/dist/precomputed.js`, 장면 대본은 `app/dist/scenarios.js`에 있고, 사람이 읽는 검토본은 `app/검토용-미리만든-내용.html`뿐이었다. 그래서 두 파일에서 그대로 옮겨 쓰는 md 정리 문서를 새로 만들었다.
- 한 일
  1. 12명 전체의 장면 대본·선택 결과·첫머리·대사·답 칩·일과를 경로별로 출력해 모두 읽고 대조했다. 갈래가 있는 인물은 투발루 하나이고, 나머지 11명은 장면이 고정이다.
  2. 어긋난 다섯 곳을 고쳤다(전후 문장은 [검토 메모](app/design/scenario-review-notes.md) 표).
     - 시오네 인물 소개 「상황」: B 경로에는 없는 “이주, 세상에 할 말” 대신 네 흐름을 모두 담는 문장
     - 시오네 아침 B 뒤 일과: 다음 장면에 나오지 않는 아빠 대신 선생님 문자로 이어지게
     - 시오네 낮 A 뒤 일과: 「카메라 앞 30초」 첫머리 장소(마을 어귀)와 맞춤
     - 나데주 저녁 A 뒤 일과: 아침 배급과 헷갈리던 “배급받은 쌀과 콩”을 “식량 꾸러미”로. 처음 고친 문장은 데스크톱에서 두 줄로 넘어가 더 짧게 다시 고쳤다.
     - 마리암 낮 첫머리 답 칩: 별표 행동으로 적힌 질문을 말로
  3. `app/tools/scenario-md.cjs` → `app/design/scenario-branches.md` 생성. 한눈에 보기 표, 인물별·갈래별 장면, 첫머리와 대사, 답 칩, 선택 결과와 다음 일과를 담는다. 맨 위에는 손으로 쓴 `app/design/scenario-review-notes.md`(현재 구조, 고친 곳, 그대로 둔 것과 결정할 일)를 붙인다.
  4. `node precompute.cjs --review`로 검토용 HTML도 다시 만들었다(Gemini 호출 없음).
  5. `app/tools/capture-daypass.mjs` — 장면 전환 일과와 인물 소개 화면을 찍는 도구. 이 컴퓨터의 Playwright 1169 전용 브라우저가 없어 실패해서, `PW_CHROME`으로 설치된 chrome-headless-shell(1234)을 지정해 촬영했다. 같은 방식으로 `tools/branch-flow.mjs`도 `PW_CHROME`을 받게 했다.
- 그대로 둔 것 — 결과 문장이 다음 장면보다 시간을 앞질러 가는 대본 원문(루파·코피·나데주·누르), 코피 저녁 첫머리의 대본에 없는 소품, 다른 11명에 갈래를 넣을지 여부. 검토 메모의 “결정 필요”에 적었다.
- 검증
  - `node validate.cjs` 통과(인물 12, 장면 40, 선택지 80, 경로 96, 미리 만든 내용이 모든 경로와 맞음).
  - `node tools/branch-flow.mjs` 여덟 경로 PASS(장면 흐름 4가지).
- 화면 — 로컬 http://127.0.0.1:4173/, 닉네임 `테스트`, AI 없음(`/api/` 차단), 데스크톱 1440×900, 모바일 390×844(2배율, 780×1688). 전 화면은 고친 두 파일을 `git stash`로 되돌린 상태에서 찍었다. 원본은 `local-assets/screenshots/2026-11-25-branch-dialogue-review/`.

| 전 → 후 | 관찰 |
|---|---|
| `before-*-tuvalu-pass-morning-b.png` → `after-*` | 낮 12시 줄이 “아빠를 기다린다”에서 “울리는 휴대전화를 꺼낸다”로. 모바일은 두 줄로 넘어가지만 카드 안에 다 보인다. |
| `before-*-tuvalu-pass-noon-aa.png` → `after-*` | 해 질 무렵 줄이 “마을 어귀로 나간다”로 |
| `before-*-haiti-pass-evening-a.png` → `after-*` | 첫 줄이 “식량 꾸러미를 교실 구석에 둔다”로, 데스크톱 한 줄 |
| `before-*-tuvalu-profile.png` → `after-*` | 「상황」 문구가 바뀌어 데스크톱에서 두 줄. 버튼 가림 없음. 모바일은 「상황」이 첫 화면 아래에 있어 그림과 표만 보인다(전후 같음). |

- 마리암 답 칩은 AI가 연결된 대화 화면에서만 보여, AI를 막은 촬영에서는 확인하지 못했다. 문서와 데이터로만 확인했다.
- 공개한 대표 화면 — [일과 전](screenshots/2026-11-25-branch-dialogue-review/before-desktop-tuvalu-pass-morning-b.png) · [일과 후](screenshots/2026-11-25-branch-dialogue-review/after-desktop-tuvalu-pass-morning-b.png) · [소개 전](screenshots/2026-11-25-branch-dialogue-review/before-desktop-tuvalu-profile.png) · [소개 후](screenshots/2026-11-25-branch-dialogue-review/after-desktop-tuvalu-profile.png)
- 대화 캡처 — 이번 세션에서는 대화 창을 촬영하지 못했다. 위 실제 요청 발췌로 대신하고 캡처는 대기 상태다.
- 배포 — 사용자 요청대로 하지 않았다. 로컬 커밋만 한다.

## 2026-11-25-deploy-photoreal-images

- 실제 요청 — “수정된 이미지를 확인하여 사이트 수정 배포해줘. 또 가이드라인을 확인하여 작업기록들은 https://github.com/yang102948549/ai-agent-final-project 커밋 기록 및 체크리스트 및 작업기록에 관련한md에 잘 정리하면서 수정해야 해”
- 작업 중 추가 요청
  - “지금 배포는 수정된 시나리오를 같이 배포하는게 아니라 이미지 수정만 하는거야”
  - “시나리오를 확정하지 않았기 때문에 기존 시나리오를 유지하고 이미지만 교체해”
- 판단 — `sync-onischool.cjs`는 `dist/` 전체를 복사하므로 장면 갈래(투발루)까지 배포된다. 그래서 쓰지 않았다. 배포본과 `dist/`를 비교해 이미지 관련 변경만 골랐다. 그림 24장, `app.js`의 그림 주소 캐시 버전(`ART_V`)과 기사 사진 설명, `index.html` 바닥글의 AI 이미지 안내가 그 대상이다. 이 내용을 `app/tools/deploy-images-only.cjs`로 만들어 배포본에 적용했다. 바꿀 문장이 정확히 한 곳에 있을 때만 고치고, 아니면 멈춘다. `app.js`의 `?v=` 해시만 새로 매겼다.
- 배포 전 확인한 수정 이미지 — `screenshots/2026-11-25-photoreal-characters/after-desktop-congo.png`(문 왼쪽 벽 빨간 X), `after-mobile-tuvalu-noon.png`(머리말 원 안 얼굴)를 다시 열어 확인했다.
- 변경 파일
  - 이 저장소: `app/tools/deploy-images-only.cjs`(새 파일), `app/tools/capture.mjs`(`PW_CHROME` 환경 변수로 다른 Chromium 실행 파일 사용), `app/README.md`, `README.md`(배포 주소), `CHECKLIST.md`(배포 확인 칸), `PROMPTS.md`, `screenshots/2026-11-25-deploy-photoreal-images/`
  - 사이트 저장소 onischool-release: 커밋 `f40818c` “anotherday: 캐릭터 이미지를 사진풍으로 교체(시나리오는 기존 유지)”. 26개 파일(`app.js` 7줄·`index.html` 2줄·WebP 24장)을 바꿔 `main`에 푸시했다. 약 20초 뒤 Cloudflare Pages 배포본에서 새 `app.js?v=09ef1001f5`가 확인됐다.
- 검증
  - `node validate.cjs`(개발본) → `PASS: 12 unique scenarios, 40 scenes, 80 choices, 96 complete choice paths; …`
  - 배포본 `git diff --quiet -- anotherday/scenarios.js anotherday/precomputed.js` → 변경 없음. `node --check anotherday/app.js` 통과.
  - 푸시 전 배포본을 로컬(127.0.0.1:4190)로 띄웠다. 투발루 낮 화면에서 사진풍 그림과 원본 장면이 함께 나오는 것을 확인했다(`local-assets/screenshots/2026-11-25-deploy-photoreal-images/precheck/`).
  - 배포 후 그림 24장을 `?v=20261125-photo` 주소로 내려받았다. `dist/`의 파일과 SHA-1이 모두 같았다. 바닥글에 “캐릭터 이미지는 AI로 만든 가상 인물입니다(실제 사진이 아님)”가 보였다.
- 화면 — 배포 주소 https://onischool.net/anotherday/, 닉네임 `테스트`, AI 호출 차단(`/api/`), 데스크톱 1440×900, 모바일 390×844(2배율, 780×1688)
  - 촬영 도구의 Playwright 1.52용 브라우저(1169)가 없어 설치를 시도했다. 내려받기가 10분 넘게 끝나지 않아 중단했다. 대신 이미 설치된 Playwright Chromium 1234(`chrome-win64/chrome.exe`)를 `PW_CHROME`으로 지정해 촬영했다.

| 원본(`local-assets/screenshots/2026-11-25-deploy-photoreal-images/`) | 관찰 |
|---|---|
| `before-desktop.png`·`before-mobile.png` → `after-desktop.png`·`after-mobile.png` (홈) | 2D 삽화가 사진풍으로 바뀌었다. 제목·시작 버튼·메뉴의 잘림이나 가림은 없다. |
| `before-*-congo.png` → `after-*-congo.png` (콩고 아침) | 배포 후 전신 그림 왼쪽 벽에 빨간 X가 보이고, 모바일 머리말 원에 얼굴이 보인다. 장면 글은 그대로다. |
| `before-*-tuvalu-noon.png` → `after-*-tuvalu-noon.png` (투발루 아침 A 뒤 낮) | 그림만 바뀌었다. 장면 「떠날까, 남을까」와 선택지가 같다. |
| `after-*-tuvalu-noon-b.png` (투발루 아침 B 뒤 낮) | 배포본은 여전히 원본 「떠날까, 남을까」다. 개발본의 「보충 시험과 모래주머니」 갈래가 배포되지 않았음을 확인했다. |

- 공개한 대표 화면 — [홈 전](screenshots/2026-11-25-deploy-photoreal-images/before-desktop.png) · [홈 후](screenshots/2026-11-25-deploy-photoreal-images/after-desktop.png) · [모바일 전](screenshots/2026-11-25-deploy-photoreal-images/before-mobile.png) · [모바일 후](screenshots/2026-11-25-deploy-photoreal-images/after-mobile.png) · [콩고 전](screenshots/2026-11-25-deploy-photoreal-images/before-desktop-congo.png) · [콩고 후](screenshots/2026-11-25-deploy-photoreal-images/after-desktop-congo.png) · [투발루 얼굴 전](screenshots/2026-11-25-deploy-photoreal-images/before-mobile-tuvalu-noon.png) · [투발루 얼굴 후](screenshots/2026-11-25-deploy-photoreal-images/after-mobile-tuvalu-noon.png) · [B 경로 원본 장면 유지](screenshots/2026-11-25-deploy-photoreal-images/after-desktop-tuvalu-noon-b.png)
- 대화 캡처 — 2026-11-25 22:57 촬영
  - `local-assets/conversations/2026-11-25-deploy-photoreal-images/01-images-only-full.png`(4480×1080 전체 원본)
  - `01-images-only.png`(1920×1080). 이번에는 대화 앱이 오른쪽 주 모니터(DISPLAY1)에 있어 그 영역을 잘랐다.
  - 화면에는 배포본 검증 이미지가 보인다. 사용자의 “이미지만 교체” 발화는 스크롤 위로 올라가 캡처에 없다. 위 발췌가 실제 발화다.
  - 오른쪽 창에 같은 저장소에서 시나리오 분기를 정리하는 다른 세션이 함께 보이므로 공개하지 않는다.
- 커밋 범위 — 같은 작업 폴더에서 다른 세션이 시나리오 분기 정리(`app/dist/scenarios.js`·`precomputed.js`, `app/tools/scenario-md.cjs` 등)를 진행 중이다. 이번 커밋에는 넣지 않았다. `app/README.md`도 이번 작업에서 고친 두 곳만 스테이징했다.
- 남은 일 — 장면 갈래는 시나리오 확정 뒤 별도 작업으로 배포한다.

## 2026-11-25-branch-redesign-plan

- 실제 요청
  - “다른 인물들도 마찬가지로 첫장면에서 고르는 상황에 따라 흐름이 바껴. 왜냐하면 어떤 인물은 학교를 안가기로 했는데 다음 장면은 학교에서의 상황인 경우거든. 이런 식으로 내가 선택한 내용들이 다음 장면에 이어서 반영되어야 하는데 그렇지 못한거야.  그리고 마지막 장면이 상황 해결을 위해 목소리를 내는 장면이 많은데 학생의 입장에서 사람들을 대표해서 목소리를 내는 상황은 사실 잘 어울리지 않아. 굳이 목소리를 내지 않아도 자연스러운 장면들이 나올 수 있도록 검토해줘”
  - “"[로컬 경로 가림]", https://github.com/yang102948549/global-life-simulator 내용들을 참고해줘 원본파일이니가”
- 한 일 — 앞 작업에서 읽은 12명 전체 대본을 두 기준(앞 선택과 다음 장면의 이어짐, 마지막 장면의 대표 발언 여부)으로 다시 진단하고, 바꿀 장면 초안을 [재설계안](app/design/scenario-branch-plan.md)에 썼다. 대본(`scenarios.js`)에는 아직 넣지 않았다. 사용자가 검토 후 확정할 초안이다.
  - 이어짐이 끊기는 곳: 코피(밭에 갔는데 낮은 교실), 암나(학습 텐트에 등록했는데 낮은 차드 마을 학교), 누르(집에서 공부하기로 했는데 낮은 공동체 학교 앞), 그라스(서명하지 않았는데 낮은 보상금 이사지), 아시프(일감을 잃었는데 저녁에 동료 대표).
  - 대표 발언 마지막 장면: 시오네 AA·BB, 아시프, 호단, 라마, 코피, 암나, 누르, 그라스. 가족·이웃 한 사람·오늘 밤 살림 크기의 장면으로 바꾸는 초안을 썼다.
  - 유지: 루파, 나데주, 마리암, 람과 시오네의 나머지 장면. 이유는 문서에 적었다.
  - 지금 코드(`branchIndex`의 `k % 칸 수`)로 저녁을 낮 선택만으로 2갈래, 또는 `[X, X, Y, Y]`로 아침 선택만으로 나눌 수 있음을 확인해 구조 표기에 적었다.
- 원본 참고 — 로컬 원본 폴더(GitHub 저장소와 같은 `985770f`)의 `scenarios.js` 머리말과 커밋 `ed10c76`(저녁을 마을 회의 요청으로 반복하지 않기), `3f2ad5f`·`6bf1d95`(아침·낮 결과는 그날 안에서 끝냄), `58adffe`(칩은 대본에 없는 인물을 지어내지 않음)를 확인했다. 이 원칙에 비춰 초안의 낮 결과 4개(코피·암나·누르·그라스)가 다음 날로 넘어가던 것을 그날 안으로 고쳤다. 원래 코피 낮 A 결과도 며칠 뒤로 앞질러 간다는 점을 문서에 적었다. GitHub 페이지는 따로 열지 않고 같은 커밋의 로컬 원본을 읽었다.
- 변경 파일 — `app/design/scenario-branch-plan.md`(새 문서), `app/design/scenario-review-notes.md`(결정할 일에 재설계안 링크), `app/design/scenario-branches.md`(다시 생성).
- 화면 확인 — 문서만 바꾸고 앱 데이터는 그대로라 비대상이다.
- 대화 캡처 — 촬영하지 못했다. 위 발췌로 대신하고 캡처는 대기 상태다.
- 배포 — 하지 않았다.

## 2026-11-25-scene-images-pilot

- 실제 요청
  - “이미지 가이드라인과 현재 이미지를 확인하여 각 상황별 이미지도 생성하도록 하자. 지금은 단순히 하나의 캐릭터 이미지만 있기 때문에 상황별로 다양한 이미지가 필요해. 지금 이미지와 md를 참고해서 어떤 이미지들을 구현할지 방향을 먼저 검토해줘”
  - “상황에 맞게 이미지는 바껴야 해. 지금은 시나리오 수정 중이니 파일럿으로 만들어 검증을 먼저 하자. 모바일은 이미지 로딩을 생각해야 해. 왜냐하면 지금 첫 화면들도 로딩을 먼저 하고 히어로섹션이 출력되기 때문에 이미지 전에 텍스트가 먼저 보이고 있어”
- 방향 검토 및 파일럿 설계
  - 기존 12장 실사 이미지와 가이드라인(`app/design/characters.md`, `app/design/photoreal-prompts.md`)을 대조해, 기존 12장은 대표 프로필·아침(장면 1)으로 유지하고 낮·저녁에 상황별 다큐멘터리 스틸컷을 교체하는 방향을 수립했다.
  - 시나리오 수정 중 폐기를 막기 위해 재설계안에서도 유지되는 확정 장면 위주로 파일럿을 구성했다: 투발루 시오네 4장(낮 A 「떠날까, 남을까」, 낮 B 「보충 시험과 모래주머니」, 저녁 AB 「할머니의 빵나무」, 저녁 BA 「선생님의 추천서」) + 아프가니스탄 마리암 1장(저녁 「사촌 언니의 전화」). 마리암 낮 「이웃 언니의 귓속말」은 이미지 생성 서버 용량 제한(HTTP 503)으로 보류하고 기존 이미지 폴백을 검증했다.
  - 시나리오 편집 작업과 충돌하지 않도록 장면별 이미지 매핑(`SCENE_ART`)은 `scenarios.js`가 아닌 `app.js`에 분리해 두었다.
- 모바일·초기 화면 로딩 최적화
  - `index.html`: 첫 화면 히어로 이미지에 `<link rel="preload" as="image" fetchpriority="high">`를 추가해 스크립트 해석과 병렬로 다운로드한다. 모바일(`≤900px`)은 실제 보이는 2장(`bangladesh`, `ghana`)만 선로딩하고 나머지 2장은 `media="(min-width:901px)"`로 데스크톱에만 선로딩한다.
  - `style.css`·`app.js`: 로딩 중 거대한 첫 글자가 먼저 보이지 않도록 오류 시(`.is-error`)에만 첫 글자를 표시하고 쉬머+페이드인으로 전환했다. 이미 받은 주소는 `loadedSrc`에 기록해 대화 재렌더링 시 깜빡임을 막는다.
  - 캐릭터 진입(`intro`) 시 해당 인물의 상황 이미지만 지연 프리로드(`preloadCaseScenes`)하고, 장면 전환(`dayPass`)이 진행되는 동안 다음 장면 이미지 디코드 완료를 최대 1.5초 한도로 기다려 전환 직후 글과 그림이 함께 뜨게 했다.
  - 모바일(`≤900px`)에서도 상황 변화를 볼 수 있도록 `.scene-card` 본문 상단에 16:9 고정 비율 배너(`.scene-banner`, 최대 높이 220px)를 배치했다.
- 변경 파일
  - `app/dist/assets/scenes/` — 파일럿 WebP 5장(`tuvalu-noon-a`, `tuvalu-noon-b`, `tuvalu-evening-ab`, `tuvalu-evening-ba`, `afghanistan-evening`, 각 896×1200, 45~90KB)
  - `app/dist/index.html` — 히어로 이미지 반응형 `<link rel="preload">`
  - `app/dist/app.js` — `SCENE_ART` 매핑, `preloadCaseScenes`, `waitSceneImage`(전환 중 디코드 대기), `loadedSrc` 캐시, `sceneBanner`, `ART_V='20261125-scene1'`
  - `app/dist/style.css` — `.art` 쉬머·페이드인, 모바일 `.scene-banner` 16:9 고정 레이아웃
  - `app/validate.cjs` — 장면 이미지 파일 존재 검사 추가
  - `app/design/scene-images-pilot.md` — 파일럿 프롬프트·로딩 설계 기록
  - `screenshots/2026-11-25-scene-images-pilot/`, `CHECKLIST.md`, `PROMPTS.md`
  - 원본 JPEG 5장은 Git 제외 폴더 `local-assets/scene-images-pilot/`에 보관했다.
- 검증
  - `node validate.cjs` → `PASS: 12 unique scenarios, 47 scenes, 94 choices, 96 complete choice paths; …` (5장 WebP 파일 존재 확인 포함)
  - `node --check dist/app.js` 통과
  - `node tools/branch-flow.mjs http://127.0.0.1:4179/ tuvalu` → 여덟 경로 모두 PASS (장면 전환 중 이미지 대기 포함 정상 동작)
  - Playwright 모바일 스모크 테스트 → `<link rel="preload" as="image">` 4개, 투발루 낮 A(`tuvalu-noon-a.webp`) 및 아프가니스탄 저녁(`afghanistan-evening.webp`) 배너 이미지 로드(`.is-loaded`) 확인
- 화면 — 로컬(127.0.0.1), 닉네임 `테스트`, AI 차단(`/api/`), 데스크톱 1440×900, 모바일 390×844(2배율, 780×1688). 원본은 `local-assets/screenshots/2026-11-25-scene-images-pilot/`.

| 전 → 후 | 관찰 |
|---|---|
| `before-desktop.png`·`before-mobile.png` → `after-desktop.png`·`after-mobile.png` (투발루 낮 A) | 데스크톱 왼쪽 초상이 아침 물웅덩이 길에서 한낮 집 식탁 가족 논의 장면으로 바뀌었다. 모바일에도 16:9 상황 배너가 본문 위에 잘림 없이 표시된다. |
| `after-*-tuvalu-noon-b.png` (투발루 낮 B) | 아침 B 선택 시 젖은 이불이 널린 마당에서 휴대전화를 보는 다른 이미지로 분기 전환된다. |
| `after-*-tuvalu-evening-ab.png`, `after-desktop-tuvalu-evening-ba.png` | 저녁 AB(할머니와 빵나무 저녁 식탁), 저녁 BA(노을 진 교실 창가와 선생님)가 경로별로 다르게 보인다. |
| `before-*-afghanistan-evening.png` → `after-*-afghanistan-evening-v2.png` | 아침과 같은 흙벽 방·창문이 어두운 밤하늘과 휴대전화 불빛 장면으로 바뀌었다. 초기 모바일 크롭에서 머리 위 여백이 좁아 `pos`를 `50% 15%`로 조정해 개선했다. |
| `after-mobile-afghanistan-noon-v2.png` (미생성 폴백) | 전용 이미지가 없는 장면은 기본 인물 그림으로 자연스럽게 폴백되며 잘림이 없다. |

- 공개한 대표 화면 — [투발루 낮 A 전(데스크톱)](screenshots/2026-11-25-scene-images-pilot/before-desktop.png) · [후(데스크톱)](screenshots/2026-11-25-scene-images-pilot/after-desktop.png) · [전(모바일)](screenshots/2026-11-25-scene-images-pilot/before-mobile.png) · [후(모바일)](screenshots/2026-11-25-scene-images-pilot/after-mobile.png) · [투발루 낮 B](screenshots/2026-11-25-scene-images-pilot/after-desktop-tuvalu-noon-b.png) · [투발루 저녁 AB](screenshots/2026-11-25-scene-images-pilot/after-desktop-tuvalu-evening-ab.png) · [투발루 저녁 AB(모바일)](screenshots/2026-11-25-scene-images-pilot/after-mobile-tuvalu-evening-ab.png) · [투발루 저녁 BA](screenshots/2026-11-25-scene-images-pilot/after-desktop-tuvalu-evening-ba.png) · [마리암 저녁 전](screenshots/2026-11-25-scene-images-pilot/before-desktop-afghanistan-evening.png) · [후](screenshots/2026-11-25-scene-images-pilot/after-desktop-afghanistan-evening.png) · [마리암 저녁 전(모바일)](screenshots/2026-11-25-scene-images-pilot/before-mobile-afghanistan-evening.png) · [후(모바일)](screenshots/2026-11-25-scene-images-pilot/after-mobile-afghanistan-evening.png)
- 대화 캡처 — 이번 세션에서는 대화 창을 촬영하지 못했다. 위 실제 요청 발췌로 대신하고 캡처는 대기 상태다.
- 남은 일 — 파일럿 검토 후 보류된 `afghanistan-noon`과 나머지 인물의 낮·저녁 상황 이미지를 순차 확장한다. 배포는 시나리오 확정 뒤 함께 진행한다.

## 2026-11-26-scene-images-group-a-part1

- 실제 요청
  - “시오네 낮 B 「보충 시험과 모래주머니」 896×1200 · 89.5KB 마당 빨랫줄 젖은 이불, 휴대전화를 쥐고 확성기 소리에 귀 기울이는 구도 이게 이미지와 설명이 맞지 않아. 재검토해줘”
  - “다른 에이전트에게 이미지 생성을 요청할거야. 여기서 몇명의 캐릭터를 수정하면 좋은지 정하고 명단도 알려줘. 그리고 나머지 명단들도 알려줘 다른 에이전트에게 생성 요청을 할거야”
  - “그럼 다른 에이전트에게 요청할 내용과 면담을 핸드오프md로 남겨줘. 캐릭터 분담 작업 md로 파일명을 지어서” / “그리고 a조 작업 시작해줘”
- 한 일
  1. **분담 핸드오프 문서 작성** — `app/design/캐릭터-분담-작업.md`에 최신 확정 시나리오(47장면) 기준 남은 31장을 A조(6명 · 15장, 이 세션)와 B조(6명 · 16장, 다른 에이전트)로 겹치지 않게 분담하고, 공통 규격·16:9 모바일 안전 구도 원칙·바로 복사해 전달할 요청문을 정리했다.
  2. **`tuvalu-noon-b.webp` 재검토·재생성** — 기존 파일럿 이미지에 확성기·모래주머니·공책이 빠지고 모바일 16:9 크롭에서 휴대전화까지 잘리던 문제를 고쳤다. 새 이미지(896×1200 · 81.1KB)에는 고민하는 표정의 시오네, 가슴 높이 공책과 휴대전화, 왼쪽 마당 빨랫줄 이불, 오른쪽 위 전봇대 금속 확성기, 해안에서 모래주머니를 쌓는 주민들이 한 화면에 모두 들어간다.
  3. **`tuvalu-evening-aa.webp` 신규 생성** — 시오네 저녁 AA 「빗물 탱크의 마지막 물」(896×1200 · 84.3KB). 해 질 녘 집 뒤 빗물 탱크 수도꼭지에 손을 올린 시오네와 빈 주전자를 든 펠레 할머니 구도.
  4. `app/dist/app.js`의 `SCENE_ART`에 `빗물 탱크의 마지막 물`(`pos:'50% 42%'`)을 추가하고 `보충 시험과 모래주머니` 초점을 `50% 24%`로 조정했으며 `ART_V`를 `20261126-scene2`로 올렸다(`index.html` preload 주소도 동기화).
- 중단 사유(서버 용량 제한) — A조 나머지 13장(`tuvalu-evening-bb`, `afghanistan-noon`, `pakistan` 3장, `bangladesh` 2장, `somalia` 3장, `gaza` 3장) 생성을 이어 시도했으나 이미지 생성 서버(`gemini-3.1-flash-image`)가 연속 `HTTP 503 UNAVAILABLE (No capacity available)`를 반환해 중단하고 1차 완료분만 먼저 검증·커밋했다.
- 검증
  - `node validate.cjs` → `PASS: 12 unique scenarios, 47 scenes, 94 choices, 96 complete choice paths; …`
  - `node --check dist/app.js` 통과
- 화면 — 로컬(127.0.0.1:4183~4184), 닉네임 `테스트`, AI 차단(`/api/`), 데스크톱 1440×900, 모바일 780×1688. 원본은 `local-assets/screenshots/2026-11-26-scene-images-group-a/`.
  - `before-*-tuvalu-noon-b.png` → `after-*-tuvalu-noon-b.png`: 데스크톱에서는 확성기·모래주머니·공책·휴대전화가 모두 보이고, 모바일 16:9 배너에서도 빨랫줄·고민하는 얼굴·공책과 폰 상단·모래주머니 작업이 한눈에 읽힌다.
  - `after-*-tuvalu-evening-aa.png`: 빗물 탱크·수도꼭지·시오네·주전자 손잡이가 데스크톱과 모바일 모두에서 잘림 없이 보인다.
- 공개한 대표 화면 — [보충 시험과 모래주머니 전](screenshots/2026-11-26-scene-images-group-a/before-desktop-tuvalu-noon-b.png) · [후](screenshots/2026-11-26-scene-images-group-a/after-desktop-tuvalu-noon-b.png) · [모바일 전](screenshots/2026-11-26-scene-images-group-a/before-mobile-tuvalu-noon-b.png) · [모바일 후](screenshots/2026-11-26-scene-images-group-a/after-mobile-tuvalu-noon-b.png) · [빗물 탱크 데스크톱](screenshots/2026-11-26-scene-images-group-a/after-desktop-tuvalu-evening-aa.png) · [모바일](screenshots/2026-11-26-scene-images-group-a/after-mobile-tuvalu-evening-aa.png)
- 대화 캡처 — 촬영하지 못했다. 위 실제 요청 발췌로 대신하고 캡처는 대기 상태다.
- 남은 일 — 이미지 생성 서버 용량이 회복되면 A조 나머지 13장을 이어서 생성·연동한다. `CHECKLIST.md`는 다른 세션의 변경이 작업 트리에 있어 이번 커밋에서는 섞지 않았다.

## 2026-11-26-scene-images-group-a-complete

- 실제 요청
  - “제미나이 api key는?” / “env 문서를 만들어서 넣는게 좋지 않을까?”
  - “저장했어 이어서 작업진행해줘. 그리고 이미지 생성만 지금 api를 이용하는 거지 다른 작업은 api를 이용하지 않을 거야.”
  - “작업이 완료되면 커밋 후 md 정리 후 백그라운드도 작업종료”
- 한 일
  1. 루트에 `.env`(Git 제외)와 `.env.example` 템플릿을 만들고, `.env`의 `GEMINI_API_KEY`로 호출 가능한 이미지 모델을 조회해 `gemini-3-pro-image-preview`(Nano Banana Pro)를 확인했다.
  2. 기존 캐릭터 원본(`local-assets/photoreal-characters/<id>.png`)을 참조 이미지로 첨부해 **A조 남은 13장 전량을 생성**하고 원본은 `local-assets/scene-images/`(Git 제외), 앱용 896×1200 WebP(품질 76, 44~144KB)는 `app/dist/assets/scenes/`에 저장했다:
     - 투발루 시오네: `tuvalu-evening-bb` 「밤 밀물」
     - 아프가니스탄 마리암: `afghanistan-noon` 「이웃 언니의 귓속말」
     - 파키스탄 아시프: `pakistan-noon` 「멈춰 버린 선풍기」, `pakistan-evening-a` 「오늘 일당 1,200루피」, `pakistan-evening-b` 「밤 교대 자리」
     - 방글라데시 루파: `bangladesh-noon` 「동아리 지원금 투표」, `bangladesh-evening` 「열쇠는 누가 가질까」
     - 소말리아 호단: `somalia-noon` 「시장에 염소를 팔까」, `somalia-evening-a` 「옆집 아샤의 빈 그릇」, `somalia-evening-b` 「먼 우물로 가는 길」
     - 팔레스타인 라마: `gaza-noon` 「급수차가 왔다」, `gaza-evening-a` 「빵 두 장과 물 한 통」, `gaza-evening-b` 「할아버지 텐트 앞」
  3. 13장을 모두 직접 열어 인물 일관성·직관적 상황 표현·모바일 16:9 안전 구도·금지 요소(글자·로고·잔해·무기·상처 없음)를 검수했다.
  4. `app/dist/app.js`의 `SCENE_ART`에 A조 6명 전량(19개 장면)을 반영(B조 에이전트가 넣은 6명 항목은 그대로 유지)하고 `ART_V`를 `20261126-scene-all`로 갱신(`index.html` preload 동기화)했다. 이로써 **12명 전체 낮·저녁 49개 장면 슬롯 누락 0건**을 달성했다.
  5. `app/design/캐릭터-분담-작업.md`의 A조 상태를 완료로 갱신했다.
- 검증
  - `node validate.cjs` → `PASS: 12 unique scenarios, 47 scenes, 94 choices, 96 complete choice paths; …` (전 장면 WebP 파일 존재 확인 포함)
  - `node --check dist/app.js` 통과
  - 전체 12명 낮·저녁 제목 매핑 검사 → `covered=49, missing=0`
- 화면 — 로컬(127.0.0.1:4185), 닉네임 `테스트`, AI 차단(`/api/`), 데스크톱 1440×900, 모바일 780×1688. 원본은 `local-assets/screenshots/2026-11-26-scene-images-group-a/`.
  - `before-*-pakistan-noon.png` → `after-*-pakistan-noon.png`: 뙤약볕 공사장 사진에서 정전 실내 멈춘 선풍기와 부채질하는 노모 곁의 아시프로 교체.
  - `before-*-somalia-evening-a.png` → `after-*-somalia-evening-a.png`: 한낮 염소 초상에서 노을 진 문간, 쌀자루와 빈 그릇을 든 아샤 구도로 교체.
  - `before-*-gaza-noon.png` → `after-*-gaza-noon.png`: 텐트 정면 초상에서 급수차 줄·물통 든 할아버지·옷자락 잡은 동생들 구도로 교체.
  - `after-*-bangladesh-evening.png`, `after-*-afghanistan-noon.png`, `after-*-tuvalu-evening-bb.png`: 데스크톱 3:4와 모바일 16:9 배너 모두 얼굴·핵심 소품이 잘림 없이 직관적으로 표시됨을 확인.
- 공개한 대표 화면 — [아시프 낮 전](screenshots/2026-11-26-scene-images-group-a/before-desktop-pakistan-noon.png) · [후](screenshots/2026-11-26-scene-images-group-a/after-desktop-pakistan-noon.png) · [모바일 후](screenshots/2026-11-26-scene-images-group-a/after-mobile-pakistan-noon.png) · [호단 저녁 A 전](screenshots/2026-11-26-scene-images-group-a/before-desktop-somalia-evening-a.png) · [후](screenshots/2026-11-26-scene-images-group-a/after-desktop-somalia-evening-a.png) · [모바일 후](screenshots/2026-11-26-scene-images-group-a/after-mobile-somalia-evening-a.png) · [라마 낮 전](screenshots/2026-11-26-scene-images-group-a/before-desktop-gaza-noon.png) · [후](screenshots/2026-11-26-scene-images-group-a/after-desktop-gaza-noon.png) · [모바일 후](screenshots/2026-11-26-scene-images-group-a/after-mobile-gaza-noon.png) · [루파 저녁](screenshots/2026-11-26-scene-images-group-a/after-desktop-bangladesh-evening.png) · [마리암 낮](screenshots/2026-11-26-scene-images-group-a/after-desktop-afghanistan-noon.png) · [시오네 저녁 BB](screenshots/2026-11-26-scene-images-group-a/after-desktop-tuvalu-evening-bb.png)
- 대화 캡처 — 촬영하지 못했다. 위 실제 요청 발췌로 대신하고 캡처는 대기 상태다.
- 남은 일 — B조 에이전트 커밋 완료 후 배포 전 최종 점검을 거쳐 원격 푸시·배포 여부를 결정한다.

## 2026-11-25-branch-redesign-apply (후속 검증·문서 정리 완료)

- 실제 요청
  - “app/design/HANDOFF-scenario-branches.md 에서 작업하던게 지금 중단이 되었어. 작업현황을 확인한 뒤 이어서 작업해줘”
  - “작업이 완료되면 커밋 후 md 정리 후 백그라운드도 작업종료”
- 확인한 현황 — 직전 세션(`6c6a5e1` 이후)이 `HANDOFF-scenario-branches.md`의 후속 항목 1~4(누르·그라스 각 8경로 PASS, 코피 낮 A·암나 낮 B·시오네 저녁 AA·라마 저녁 B 수정 후 데스크톱/모바일·스크롤 화면 12장 촬영, `tools/scenario-md.cjs` 객체 동일성 묶기 및 `scenario-branches.md` 재생성, `scenario-branch-plan.md`·`scenario-review-notes.md`·`CHECKLIST.md` 갱신, `scenarios.js` 임시 `img/pos` 제거)까지 마친 뒤 `PROMPTS.md` 기록과 로컬 커밋 직전에서 중단되어 있었다.
- 마무리 작업 — `node validate.cjs`(12명·47장면·94선택지·96경로 PASS)와 `node tools/scenario-md.cjs` 재생성 일치 여부를 재확인하고, `screenshots/2026-11-25-branch-redesign-apply/`의 대표 전후·스크롤 화면을 직접 열어 글자 잘림·버튼 가림 없음을 확인한 뒤 `PROMPTS.md`에 기록하고 커밋했다.
- 변경 파일 — `app/dist/scenarios.js`, `app/tools/scenario-md.cjs`, `app/design/scenario-branches.md`, `app/design/scenario-branch-plan.md`, `app/design/scenario-review-notes.md`, `app/design/HANDOFF-scenario-branches.md`, `screenshots/2026-11-25-branch-redesign-apply/`(20장), `CHECKLIST.md`, `PROMPTS.md`.
- 공개한 대표 화면 — [코피 낮 A 전](screenshots/2026-11-25-branch-redesign-apply/before-desktop-ghana-noon-a.png) · [후](screenshots/2026-11-25-branch-redesign-apply/after-desktop-ghana-noon-a.png) · [암나 낮 B 모바일](screenshots/2026-11-25-branch-redesign-apply/after-mobile-sudan-noon-b.png) · [스크롤 후](screenshots/2026-11-25-branch-redesign-apply/after-mobile-scrolled-sudan-noon-b.png) · [시오네 저녁 AA](screenshots/2026-11-25-branch-redesign-apply/after-desktop-tuvalu-evening-aa.png) · [라마 저녁 B](screenshots/2026-11-25-branch-redesign-apply/after-desktop-gaza-evening-b.png).
- 대화 캡처 — 촬영하지 못했다(대기). 위 실제 요청 발췌로 대신한다.

## 2026-11-25-branch-redesign-apply

- 실제 요청
  - “그럼 확정본을 바탕으로 대본을 넣고 그에 따른 대사, 칩, 일과를 테스트해보자”
  - “수정된 내용은 md로 저장 및 핸드오픈 문서로 남겨줘. 토큰 소진이 다되면 이어서 작업해야 하니까. 토큰이 95%에 도달하면 작업을 중지하고 현재까지의 작업 커밋 후 핸드오프 md 문서 작성”
- 한 일 — [재설계안](app/design/scenario-branch-plan.md)의 장면 15개를 `scenarios.js`에 넣고, 갈래마다 첫머리·대사·답 칩·브리핑·일과를 `precomputed.js`에 손으로 썼다. 같은 장면을 여러 갈래가 함께 쓸 수 있게 `validate.cjs`를 고쳤다. 상세와 남은 일은 [인계 문서](app/design/HANDOFF-scenario-branches.md).
- 검증 — `node validate.cjs` PASS(장면 47, 경로 96). 화면 경로 테스트는 시오네·아시프·호단·라마·코피·암나 PASS. 누르는 끝나지 않아 중단했고, 그라스는 실행하지 못했다.
- 화면 — 수정 전만 촬영(`local-assets/screenshots/2026-11-25-branch-redesign-apply/before-*`, 1440×900 / 780×1688). 수정 후 촬영과 이미지 확인은 남은 일이다.
- 대화 캡처 — 하지 못했다(대기).
- 배포 — 하지 않았다.

## 2026-11-26-scene-images-group-b

- 실제 요청
  - “app/design/캐릭터-분담-작업.md 문서를 읽고, 그중 B조(아이티·가나·수단·로힝야·콩고·카타르 6명, 총 16장) 상황별 장면 이미지 생성 및 앱 연동을 진행해 줘.”
  - (후속 통합) “작업이 완료되면 커밋 후 md 정리 후 백그라운드도 작업종료”
- 한 일
  1. B조 6명 16장(`haiti` 2, `ghana` 3, `sudan` 3, `rohingya` 3, `congo` 3, `qatar` 2)을 참조 이미지 기반으로 생성·검수하고 900×1200 WebP(품질 76, 78~236KiB)로 `app/dist/assets/scenes/`에 저장했다. 콩고 그라스 낮 A·B에는 기존 앱 캐릭터 이미지의 문 왼쪽 회벽 빨간 X를 일관되게 유지했다. 상세 프롬프트와 크롭 위치는 [B조 결과 문서](app/design/scene-images-group-b.md).
  2. `app/dist/app.js`의 `SCENE_ART`에 B조 6명 16개 장면이 등록되어 A조 19개와 합쳐 **전체 12명·35장 WebP·49개 낮/저녁 슬롯 100% 반영**을 완료했다.
  3. `app/design/캐릭터-분담-작업.md`의 B조 상태를 완료로 갱신하고 `CHECKLIST.md`에 전체 12명 상황별 장면 이미지 완료 행을 추가했다.
- 검증
  - `node validate.cjs` → `PASS: 12 unique scenarios, 47 scenes, 94 choices, 96 complete choice paths` 및 전 장면 WebP 존재 확인.
  - B조 16/16 모바일 브라우저 검사 PASS(900×1200 로드, 가로 넘침 없음, 양쪽 선택 버튼 클릭 가능).
- 화면 — 데스크톱 1440×900, 모바일 780×1688, AI 차단(`/api/`), 닉네임 `테스트`. 원본은 `local-assets/screenshots/2026-11-26-scene-images-group-b/`.
- 공개한 대표 화면 — [아이티 전](screenshots/2026-11-26-scene-images-group-b/before-desktop-haiti.png) · [후](screenshots/2026-11-26-scene-images-group-b/after-desktop-haiti.png) · [가나 전](screenshots/2026-11-26-scene-images-group-b/before-desktop-ghana.png) · [후](screenshots/2026-11-26-scene-images-group-b/after-desktop-ghana.png) · [가나 모바일 후](screenshots/2026-11-26-scene-images-group-b/after-mobile-ghana.png) · [수단 후](screenshots/2026-11-26-scene-images-group-b/after-desktop-sudan.png) · [로힝야 후](screenshots/2026-11-26-scene-images-group-b/after-desktop-rohingya.png) · [콩고 전](screenshots/2026-11-26-scene-images-group-b/before-desktop-congo.png) · [후](screenshots/2026-11-26-scene-images-group-b/after-desktop-congo.png) · [콩고 낮 A 배너](screenshots/2026-11-26-scene-images-group-b/banner-congo-noon-a.png) · [콩고 낮 B 배너](screenshots/2026-11-26-scene-images-group-b/banner-congo-noon-b.png) · [카타르 후](screenshots/2026-11-26-scene-images-group-b/after-desktop-qatar.png)
- 대화 캡처 — 촬영하지 못했다(대기). 위 실제 요청 발췌로 대신한다.

## 2026-11-26-deploy-branches-and-scenes

- 실제 요청
  - “작업이 완료되면 커밋 후 md 정리 후 백그라운드도 작업종료”
  - “또, 푸시 및 사이트 배포까지 완료해줘야해.”
  - “커밋 후 md정리 및 푸시, 사이트 배포는 api가 아닌 에이전트 모델로 실행”
- 한 일
  1. 배포 전 `https://onischool.net/anotherday/` 기준 화면 10장(홈·투발루 낮 B·파키스탄 낮·콩고 저녁·가나 낮 A 각 데스크톱/모바일)을 먼저 촬영해 기존 미분기 대본·아침 초상 고정·모바일 장면 배너 미적용 상태를 확보했다.
  2. `app/`에서 `node sync-onischool.cjs`를 실행해 배포본 66개 파일(상황별 장면 WebP 35장 포함)을 `onischool-release/anotherday/`에 동기화하고 `node --check` 문법 검사를 통과시켰다.
  3. `onischool-release` `main`에 커밋(`e80cc7a`) 및 푸시해 Cloudflare Pages로 `https://onischool.net/anotherday/`에 배포했다(외부 AI API 미사용).
  4. `CHECKLIST.md`, `app/design/HANDOFF-scenario-branches.md`, `app/design/scenario-branch-plan.md`, `PROMPTS.md`의 배포 상태를 갱신하고, 과제 저장소 `origin main`까지 푸시했다.
- 검증
  - 라이브 HTML 캐시 해시 확인: `app.js?v=c5b4a543ab` 반영 확인.
  - 라이브 상황별 장면 WebP HTTP HEAD 확인: `tuvalu-noon-b.webp`(200, 83,078B), `pakistan-noon.webp`(200, 84,470B), `congo-evening.webp`(200, 110,056B), `ghana-noon-a.webp`(200, 190,058B) 모두 `image/webp` 정상 응답.
- 화면 — 배포 주소 `https://onischool.net/anotherday/`, 닉네임 `테스트`, AI 차단(`/api/`), 데스크톱 1440×900, 모바일 780×1688. 원본 22장은 `local-assets/screenshots/2026-11-26-deploy-branches-and-scenes/`에 보관.
  - `before-*-tuvalu-noon-b.png` → `after-*-tuvalu-noon-b.png`: 기존 「떠날까, 남을까」·아침 초상에서 갈래 분기 「보충 시험과 모래주머니」와 확성기·모래주머니·공책·빨랫줄이 담긴 장면 이미지로 교체. 모바일 16:9 배너도 잘림 없이 표시.
  - `before-*-pakistan-noon.png` → `after-*-pakistan-noon.png`: 공사장 초상에서 정전 실내 멈춘 선풍기·부채질하는 어머니 장면으로 교체, 모바일 16:9 배너 정상 표시.
  - `before-*-congo-evening.png` → `after-*-congo-evening.png`: 기존 「“전기차, 지구를 위한 선택”」에서 재설계된 「할머니의 무덤」과 밤 실내 가족·목사님 대화 장면으로 교체.
  - `before-*-ghana-noon-a.png` → `after-*-ghana-noon-a-v2.png`: 기존 「친구의 비밀」에서 재설계된 「밭에서 만난 아마」와 카카오 밭길 대화 장면으로 교체(초회 `after-*-ghana-noon-a.png`는 최초 원격 다운로드 페이드인 도중 촬영되어 `-v2`로 재촬영해 완전 로드 확인).
- 공개한 대표 화면 — [홈 데스크톱](screenshots/2026-11-26-deploy-branches-and-scenes/after-desktop.png) · [홈 모바일](screenshots/2026-11-26-deploy-branches-and-scenes/after-mobile.png) · [투발루 낮 B 전](screenshots/2026-11-26-deploy-branches-and-scenes/before-desktop-tuvalu-noon-b.png) · [후](screenshots/2026-11-26-deploy-branches-and-scenes/after-desktop-tuvalu-noon-b.png) · [모바일 후](screenshots/2026-11-26-deploy-branches-and-scenes/after-mobile-tuvalu-noon-b.png) · [파키스탄 낮 전](screenshots/2026-11-26-deploy-branches-and-scenes/before-desktop-pakistan-noon.png) · [후](screenshots/2026-11-26-deploy-branches-and-scenes/after-desktop-pakistan-noon.png) · [모바일 후](screenshots/2026-11-26-deploy-branches-and-scenes/after-mobile-pakistan-noon.png) · [콩고 저녁 전](screenshots/2026-11-26-deploy-branches-and-scenes/before-desktop-congo-evening.png) · [후](screenshots/2026-11-26-deploy-branches-and-scenes/after-desktop-congo-evening.png) · [모바일 후](screenshots/2026-11-26-deploy-branches-and-scenes/after-mobile-congo-evening.png) · [가나 낮 A 전](screenshots/2026-11-26-deploy-branches-and-scenes/before-desktop-ghana-noon-a.png) · [후](screenshots/2026-11-26-deploy-branches-and-scenes/after-desktop-ghana-noon-a.png) · [모바일 후](screenshots/2026-11-26-deploy-branches-and-scenes/after-mobile-ghana-noon-a.png)
- 대화 캡처 — 촬영하지 못했다(대기). 위 실제 요청 발췌로 대신한다.


## 2026-11-26-hero-album

- 실제 요청 — “수정 방향에 맞게 진행해줘”
- 앞선 방향 지정 — “캐릭터들은 12명이 결국에 다 나오는 게 좋아. 한명 한명이 아니라 앨범 사진이 넘어가듯 3~4명정도 나오고 점점 페이드인 페이드아웃 되듯이 옆에서 등장하는 거야. 그리고 이 때 옆에 다른 곳의 하루 텍스트 범위는 침범하면 안돼. 그리고 그 텍스트만큼의 높이 비율에 맞춰서 이미지도 조정되어야 해”
- 후속 요청 — “사진들 높이가 맞는지 재검토해줘”
- 구현 및 판단 — 기존 사진 4명·색 타일 모자이크를 없애고 12명 전체를 96초 주기로 가로 이동시키는 앨범으로 교체했다. 데스크톱은 3~4장, 모바일은 2~3장이 동시에 보이며 양 끝 마스크로 출입 시 자연스럽게 페이드된다. 동일한 12장 그룹 두 개로 끝과 시작을 연결한다. 텍스트와 별도 grid 칸 및 overflow clipping으로 침범을 막고, 텍스트 묶음(제목·소개·버튼·안내문)에 사진 높이를 맞췄다. 1차 구현의 개별 사진 88%·94% 높이 차이는 후속 요청에 따라 제거해 모든 사진을 100% 높이로 통일했다.
- 로딩·조작 — 이미지 디코드 후 이동 시작, 일시정지/재생, OS 동작 줄이기 초기 정지와 수동 재생, 화면 밖·숨겨진 탭 정지, 홈을 떠날 때 관찰자/이벤트 해제. AI 생성 안내를 사진 아래 명시했다.
- 변경 파일 — `app/dist/app.js`, `app/dist/style.css`, `app/tools/check-hero-album.mjs`, `app/design/hero-album.md`, `screenshots/2026-11-26-hero-album/`, `PROMPTS.md`, `CHECKLIST.md`, `conversations/README.md`.
- 검증 — `node validate.cjs` PASS(12명·47장면·94선택지·96경로), `node --check app/dist/app.js` PASS. `node tools/check-hero-album.mjs` PASS: 12명 모두 표시, 반복 이음 오차 0px, 데스크톱 텍스트/무대/개별사진 높이 차이 0px·상단 차이 0px·가로 간격 43.1875px, 정지/재생, 동작 줄이기 및 수동 재생, 320/390/768/900/901/1024/1920px 가로 넘침·영역 겹침 없음, 캐릭터 선택·홈 재진입·새 게임 시작, JS 오류 없음.
- 검증 중 재시도 — 최초 소스 편집은 PowerShell 파이프 UTF-8 설정 누락으로 일치 문자열을 찾지 못해 변경 없이 종료했고 UTF-8로 재실행했다. 검증 실행 경로를 app/로 수정했다. 비동기 동작 줄이기 이벤트를 기다리도록 하고 기존 진행의 ‘새로 시작’ 확인창을 처리하도록 검증 스크립트를 수정한 후 통과했다.
- 화면 — `http://127.0.0.1:4191/`, 홈 기본 상태·공개 가상 인물·AI API 차단. 원본은 `local-assets/screenshots/2026-11-26-hero-album/`. `before-desktop.png`·`after-desktop-aligned.png` 1440×900, `before-mobile.png`·`after-mobile-aligned.png` 780×1688(390×844 @2x). 최초 수정본 `after-desktop.png`·`after-mobile.png`는 사진별 높이가 다른 중간 상태로 보존했다. `phase-0~3-desktop-aligned.png`는 실제 브라우저 애니메이션을 0/24/48/72초로 이동시켜 촬영한 12명 구도 검토 자료(1440×900)다. 최종 데스크톱·모바일 및 4개 구간 사진을 각각 다시 열어 얼굴·이름·버튼 가림과 높이 정렬을 확인했다. 양 끝 인물은 의도적으로 부분 노출·페이드되며 중앙으로 이동하면 전체 카드가 보인다.
- 공개 대표 화면 — [전 데스크톱](screenshots/2026-11-26-hero-album/before-desktop.png) · [후 데스크톱](screenshots/2026-11-26-hero-album/after-desktop-aligned.png) · [전 모바일](screenshots/2026-11-26-hero-album/before-mobile.png) · [후 모바일](screenshots/2026-11-26-hero-album/after-mobile-aligned.png) · [라마·마리암·아시프](screenshots/2026-11-26-hero-album/phase-1-desktop-aligned.png) · [호단·나데주·암나](screenshots/2026-11-26-hero-album/phase-2-desktop-aligned.png) · [누르·그라스·람](screenshots/2026-11-26-hero-album/phase-3-desktop-aligned.png).
- 대화 캡처 — 2026-11-26 현재 대화 제목의 Paseo 창을 확인하고 접근을 시도했으나 `Computer Use app approval timed out`(약 303초)으로 캡처 전 실패했다. 사진 높이 재검토 결정은 위 실제 발췌로 남겼으며 원본 모니터 캡처는 대기다. 합성 대화 이미지는 만들지 않았다.
- 배포 — 이번 작업은 로컬 구현·검증·커밋까지. 원격 푸시와 배포는 하지 않았다.


## 2026-11-26-deploy-hero-album

- 실제 요청 — “배포해줘”
- 한 일 — 배포 전 라이브 홈 데스크톱·모바일을 촬영했다. `app/`에서 `node validate.cjs` PASS 후 `node sync-onischool.cjs`로 확인된 `OniSchool/onischool-release/anotherday/`에 동기화했다. 변경은 app.js·style.css·index.html 3개이며 배포 커밋 `44f6096`을 origin main에 푸시했다. 라이브 `app.js?v=cfc3c871c2`, `style.css?v=531e389538` 반영을 확인했다. 루트 README의 오래된 미배포 안내도 실제 배포 현황에 맞게 수정했다.
- 검증 — `check-hero-album.mjs`에 URL·출력 폴더 인자를 추가해 실제 `https://onischool.net/anotherday/`에서 실행, PASS. 12명 전체 등장, 반복 연결 오차 0px, 사진/텍스트 높이·상단 차이 0px, 영역 간격 43.1875px. 일시정지/재생, OS 동작 줄이기, 320~1920px 7개 폭의 가로 넘침·겹침 없음, 캐릭터 선택·홈 재진입·새 게임 시작, JS 오류 없음. 최초 validate 호출은 루트에서 실행해 dist 경로 오류가 나서 app/에서 다시 실행했다.
- 화면 — 라이브 URL, 기본 홈·가상 인물 데이터, API 차단. 원본 `local-assets/screenshots/2026-11-26-deploy-hero-album/`에 before/after-desktop.png(1440×900), before/after-mobile.png(780×1688), phase-0~3-desktop-aligned.png(1440×900)를 보존했다. 저장한 8장을 직접 열어 배포 전 모자이크에서 배포 후 앨범으로 전환, 텍스트 비침범, 사진 높이 정렬, 얼굴·버튼 가림 없음을 확인했다. 구간별 화면은 실제 브라우저 애니메이션을 0/24/48/72초에 정지시켜 촬영했다.
- 대표 화면 — [PC 전](screenshots/2026-11-26-deploy-hero-album/before-desktop.png) · [PC 후](screenshots/2026-11-26-deploy-hero-album/after-desktop.png) · [모바일 전](screenshots/2026-11-26-deploy-hero-album/before-mobile.png) · [모바일 후](screenshots/2026-11-26-deploy-hero-album/after-mobile.png).
- 변경 파일 — README.md, CHECKLIST.md, PROMPTS.md, app/design/hero-album.md, app/tools/check-hero-album.mjs, screenshots/2026-11-26-deploy-hero-album/.
- 대화 캡처 — 앞선 같은 세션에서 대화 앱 접근 승인 시간이 초과되어 캡처 대기 상태다. 실제 요청은 위 발췌로 남겼다.

## 2026-11-26-min-length

- 실제 요청 — “활동 돌아보기 시 질문이 조금 막연해 내가 개인적으로 바꿀 수 없던 것은 무엇이었나요라는 질문 같은 경우 작성하기가 어려워. 그리고 최소 글자를 정하자. 20글자 이상은 작성해야 해. 활동돌아보기 이후에 학생들이 작성하는 모든 내용들은 최소글자가 있어야 해. 개선해줘.”
- 한 일
  1. 돌아보기 두 번째 질문 ‘내 선택만으로는 바꾸기 어려웠던 것은?’을 ‘(인물 이름)가 무엇을 골라도 그대로였던 어려움은?’으로 바꾸고, 누르면 칸에 들어가 첫 빈칸이 선택되는 문장 틀 5개(시설·돈·제도·안전·자연)를 추가했다. 첫 번째 질문에도 ‘무엇이, 왜 중요했는지’ 안내와 20자 이상 예시를 넣었다.
  2. 돌아보기 이후 학생이 쓰는 모든 칸(돌아보기 2칸, 나의 질문, 알게 된 것, 결과물 형식별 4칸)에 최소 20자를 적용했다. 공백은 여러 칸이어도 한 칸으로 센다. 짧아야 자연스러운 신문 제목·제안 이름·편지 받는 사람만 10자로 두었다(`MIN_SHORT`에서 조정 가능). 질문 틀·문장 틀의 ____ 빈칸이 남아 있으면 덜 쓴 것으로 본다.
  3. 칸 아래에 ‘2 / 20자 · 18자 더’처럼 실시간 글자 수를 보여 주고 기준을 넘으면 테마색 ‘n자 · 좋아요’로 바뀐다. 다음 단계·피드백 대화·완성 버튼에서 기준 미달이면 안내창을 띄우고 첫 미달 칸으로 이동한다.
  4. 대화·AI 질문·피드백 대화 입력창은 짧게 주고받는 채팅이라 최소 글자 대상에서 제외했다.
- 변경 파일 — `app/dist/app.js`, `app/dist/style.css`, `app/tools/check-min-length.mjs`(신규), `CHECKLIST.md`, `PROMPTS.md`, `screenshots/2026-11-26-min-length/`.
- 검증 — `npm run validate` PASS(12명·47장면·94선택지·96경로), `node --check dist/app.js` PASS. `node tools/check-min-length.mjs --url http://127.0.0.1:4193/` 15항목 ALL PASS: 새 질문 표시, 글자 수 표시, 문장 틀 입력과 빈칸 안내, 미달 시 돌아보기·질문·조사·결과물 각 단계 진행 차단, 기준 충족 시 이동, 편지 받는 사람 10자 기준, 완성 화면 도달, JS 오류 없음. 첫 실행은 검사 스크립트가 안내창을 `#modal`로 잘못 찾아 실패했고, 실제 안내창(`.modal.dialog`)을 기다리도록 고친 뒤 통과했다.
- 화면 — 로컬 `http://127.0.0.1:4193/`, 투발루 시오네·닉네임 `테스트`·선택 [0,0,0]·첫 칸에 ‘가족’ 입력, AI 차단. 원본은 `local-assets/screenshots/2026-11-26-min-length/`의 before/after-desktop(1440×900), before/after-mobile(780×1688)과 `-fields`(입력 칸으로 이동), `-lab`(질문·조사), after `-starter`(돈 문장 틀 선택) 변형. 저장한 화면을 열어 새 질문과 안내문, 글자 수 표시, 문장 틀 5개가 데스크톱·모바일에서 잘리거나 버튼을 가리지 않는 것, 문장 틀을 누르면 첫 빈칸이 선택되고 ‘빈칸(____)을 채워 주세요’가 뜨는 것을 확인했다.
- 공개한 대표 화면 — [전 PC](screenshots/2026-11-26-min-length/before-desktop-fields.png) · [후 PC](screenshots/2026-11-26-min-length/after-desktop-fields.png) · [전 모바일](screenshots/2026-11-26-min-length/before-mobile-fields.png) · [후 모바일](screenshots/2026-11-26-min-length/after-mobile-fields.png) · [문장 틀 선택](screenshots/2026-11-26-min-length/after-mobile-starter.png) · [질문·조사 글자 수](screenshots/2026-11-26-min-length/after-desktop-lab.png)
- 대화 캡처 — 촬영하지 못했다(대기). 위 실제 요청 발췌로 대신한다.
- 배포 — 로컬 구현·검증·커밋까지. 원격 푸시와 배포는 하지 않았다.

## 2026-11-26-deploy-min-length

- 실제 요청 — “배포 후 캡쳐도 진행. 그리고 작업기록 틈틈히 기록해줘.”
- 진행 기록
  1. (11:05) 대화 캡처 — 첫 시도는 DPI 배율 때문에 가상 화면이 1536×864로 잡혀 잘라내기에 실패했다. `SetProcessDPIAware` 후 재캡처해 1920×1080 원본(`local-assets/conversations/2026-11-26-min-length/01-request-deploy-full.png`, 이번엔 모니터 1대라 전체 = 왼쪽 영역)과 `01-request-deploy.png`를 저장했다. 처음엔 좌우 창의 다른 세션을 빼려고 가운데 대화 창만 자른 `01-request-deploy-terminal.png`(642×975)도 만들었으나, 사용자가 “아냐 그냥 전체 대화 캡쳐해도 돼. 프롬프트 내용이 md로 들어가기 떄문에 그 기록만 있어도 충분해”라고 해 전체 화면 `01-request-deploy.png`를 기본 기록으로 쓴다.
  2. 배포 전 라이브 화면 — `https://onischool.net/anotherday/`, 시오네·닉네임 `테스트`·선택 [0,0,0]·첫 칸 ‘가족’, AI 차단, 두 번째 칸으로 이동. `local-assets/screenshots/2026-11-26-deploy-min-length/before-desktop-fields.png`(1440×900)·`before-mobile-fields.png`(780×1688). 열어 보니 예전 질문 ‘내 선택만으로는 바꾸기 어려웠던 것은?’과 글자 수 표시 없음이 그대로였다.
  3. 배포 — `app/`에서 `npm run validate` PASS 후 `node sync-onischool.cjs`(66개 파일). 바뀐 파일은 app.js·style.css·index.html 3개. onischool-release `722093a`를 origin main에 푸시(Cloudflare Pages 자동 배포). 새 해시 `app.js?v=5215830f0d`, `style.css?v=eaf9a57952`.
  4. 라이브 검증 — 1차 조회 이전 해시, 약 20초 뒤 `app.js?v=5215830f0d` 반영 확인. `node tools/check-min-length.mjs --url https://onischool.net/anotherday/` 15항목 ALL PASS. 같은 조건으로 `after-desktop-fields.png`(1440×900)·`after-mobile-fields.png`(780×1688)·`after-*-starter.png`를 촬영해 열어 보니 새 질문, ‘2 / 20자 · 18자 더’ 표시, 문장 틀 5개와 첫 빈칸 선택, ‘빈칸(____)을 채워 주세요’ 안내가 잘림 없이 보였다.
  5. (11:09) 배포 후 대화 캡처 — 사용자 지시대로 전체 화면 그대로 `local-assets/conversations/2026-11-26-min-length/02-after-deploy.png`(1920×1080)로 저장, 열어서 배포 검증 대화가 읽히는 것을 확인했다.
- 공개한 대표 화면 — [배포 전 PC](screenshots/2026-11-26-deploy-min-length/before-desktop-fields.png) · [배포 후 PC](screenshots/2026-11-26-deploy-min-length/after-desktop-fields.png) · [배포 전 모바일](screenshots/2026-11-26-deploy-min-length/before-mobile-fields.png) · [배포 후 모바일](screenshots/2026-11-26-deploy-min-length/after-mobile-fields.png) · [배포 후 문장 틀](screenshots/2026-11-26-deploy-min-length/after-mobile-starter.png)
- 대화 캡처 — [배포 요청](screenshots/conversations/2026-11-26-min-length/01-request-deploy.png) · [배포 후 검증](screenshots/conversations/2026-11-26-min-length/02-after-deploy.png)
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`, `conversations/README.md`, `screenshots/2026-11-26-deploy-min-length/`, `screenshots/conversations/2026-11-26-min-length/`. 사이트 저장소는 onischool-release `722093a`.


## 2026-11-26-paseo-workflow

- 실제 요청 — “현재 이 paseo 대화창 화면도 캡쳐해서 이런 식으로 작업하고 있다는 걸 알 수 있게 해줘”
- 한 일 — computer-use로 현재 Paseo 창을 확인하고 실제 창 캡처 2장을 저장했다. 대화와 코드/실행 작업을 함께 보여주는 원본을 보존하고 공개본에는 이전 캡처 속 개인정보·전송 전 입력·외부 문서 주소를 명시적으로 가렸다. 화면이나 발화를 합성하지 않았다.
- 원본 — `local-assets/conversations/2026-11-26-paseo-workflow/paseo-window-original.png`, `paseo-workflow-original.png`, 각 1536×816. 2026-11-26 촬영. 후자가 최종 대표 원본이다.
- 공개본 — [Paseo 작업 방식](screenshots/conversations/2026-11-26-paseo-workflow/paseo-workflow-redacted.png), 1536×816. 저장 후 다시 열어 가림과 실제 대화·작업 화면을 확인했다.
- 제한 — 창 선택/접근성 조회가 지연되고 사용자 입력 감지로 확대·스크롤이 중단됐다. 반환된 창 해상도 그대로 저장했으며 1920×1080 모니터 원본으로 확대하거나 완료 처리하지 않았다. 모니터 원본 재촬영은 남아 있다. 앱 화면 수정이 없는 증거 정리이므로 이 항목의 전후 앱 화면 확인은 비대상이다.

## 2026-11-26-hero-autoplay

- 실제 요청 — “그리고 히어로 섹션에서 캐릭터들이 움직이는게 자동 재생이 되어야 해. 지금은 재생을 눌러야 애니메이션이 동작해”
- 원인·수정 — OS 동작 줄이기가 켜지면 `paused=motion.matches`로 시작하던 조건을 제거했다. 사용자 명시 요청에 따라 설정과 무관하게 사진 디코드 후 자동 재생한다. 수동 일시정지/재생, 탭 숨김·화면 밖 정지, 화면 종료 정리는 유지했다.
- 검증 — Playwright의 `reducedMotion: reduce`에서 데스크톱·모바일 모두 최초 정지를 재현했다. 수정 후 클릭 없이 transform이 변하는지, 일시정지 후 고정되는지, 재생 후 다시 변하는지를 `check-hero-autoplay.mjs`로 확인해 PASS. `node validate.cjs` PASS(12명·47장면·94선택·96경로). 기존 `check-hero-album.mjs`의 동작 줄이기 기대값도 자동 재생에 맞게 수정했다.
- 화면 — 기본 홈, API 차단, 동일한 reduced-motion 조건. `local-assets/screenshots/2026-11-26-hero-autoplay/before-desktop-reduced.png`·`after-desktop-reduced.png` 1440×900, `before-mobile-reduced.png`·`after-mobile-reduced.png` 780×1688. 전은 라이브, 후는 로컬 http://127.0.0.1:4191/ 이며 화면을 각각 열어 최초 ‘재생’ 표시가 ‘일시정지’로 바뀌고 사진 위치가 이동함을 확인했다. 별도 `before-desktop.png`·`before-mobile.png`는 기본 OS 설정 촬영으로 재현용 reduced 파일과 구별한다.
- 배포 — 기존 다른 작업을 보존하며 onischool-release의 app.js와 캐시 해시만 갱신하고 `a75fa3f`를 푸시했다. 라이브 검증 결과는 아래에 추가한다.

- 라이브 검증 — `app.js?v=6973754653` 반영. `check-hero-autoplay.mjs https://onischool.net/anotherday/`의 데스크톱·모바일 자동 재생 및 일시정지/재생 모두 PASS. 라이브 후 화면은 `local-assets/screenshots/2026-11-26-hero-autoplay-live/after-desktop-reduced.png`(1440×900), `after-mobile-reduced.png`(780×1688)에 보존하고 각각 직접 열어 확인했다.
- 공개 전후 — [PC 전](screenshots/2026-11-26-hero-autoplay/before-desktop-reduced.png) · [PC 후](screenshots/2026-11-26-hero-autoplay/after-desktop-reduced.png) · [모바일 전](screenshots/2026-11-26-hero-autoplay/before-mobile-reduced.png) · [모바일 후](screenshots/2026-11-26-hero-autoplay/after-mobile-reduced.png).

## 2026-11-26-no-nickname

- 실제 요청 — “그리고 시작 시 이름 닉네님을 입력하는 란은 걷어내자. 왜냐하면 이 사람의 삶을 사는거니까 내가 해당인물이 된거잖아. 갤러리 제출 때에만 지금 현재 방식처럼 내 정보를 입력하면 돼”
- 앞선 확인(같은 대화) — “생각해보기 입력 필드 란에 그냥 ㄷㄷ만 입력해도 다음 단게로 진행되는데?” → 사용자 Chrome 탭이 배포 전 옛 질문 문구와 글자 수 표시 없는 화면이었다. 라이브(`app.js?v=6973754653`)에서 같은 입력을 재현하면 “2 / 20자 · 18자 더”와 안내창이 떠 진행이 막혔다. 첫 페이지는 `Cache-Control: max-age=0`이라 새로고침하면 새 버전이 열리며, 배포 전부터 열려 있던 단일 페이지 탭이 원인이었다. 코드 변경 없음.
- 진행 기록
  1. 수정 전 촬영 — 로컬 `http://127.0.0.1:4193/`, 가나 코피, AI 차단. 인물 소개에서 ‘이 사람으로 시작’을 누른 화면(`before-*-join.png`)에 ‘플레이어 등록 · 플레이어 이름’ 팝업, 장면 화면(`before-*-chat.png`)에 초상 아래 ‘플레이어 · 테스트’ 표시를 확인했다.
  2. 구현 — 이름 입력 팝업(`openJoinModal`, `join-form` 처리)과 초상 아래 플레이어 표시(`playerTag`)를 없애고, ‘이 사람으로 시작’을 누르면 대화 칩을 미리 준비하며 곧바로 아침 장면으로 들어가게 했다. 결과물의 기자·제안자·보내는 사람은 갤러리 제출 칸의 학년·반·이름을 쓰고(`writer()`), 비어 있으면 ‘익명’으로 둔다. 갤러리 제출 칸과 갤러리 표시는 그대로다. 쓰지 않게 된 팝업·플레이어 CSS를 지웠다. 첫 치환 스크립트는 파일 줄바꿈이 CRLF로 바뀌어 있어 일치하지 않아 변경 없이 멈췄고, 줄바꿈과 무관하게 다시 작성해 적용했다.
  3. 검증 — `npm run validate` PASS(12명·47장면·94선택지·96경로), `node --check` PASS. 새 `node tools/check-no-nickname.mjs --url http://127.0.0.1:4193/` 9항목 ALL PASS(팝업 없음, 바로 장면 이동, 선택지 2개, 플레이어 표시 없음, 제출 정보 없으면 ‘익명 드림’, 있으면 ‘2학년 3반 홍길동 드림’, 제출 칸 유지, JS 오류 없음). 기존 `check-min-length.mjs` 15항목 ALL PASS.
  4. 수정 후 촬영 — 같은 조건으로 `after-*-join.png`(시작을 누르면 바로 ‘“오늘 하루만 같이 가자”’ 아침 장면), `after-*-chat.png`, `after-*-reflect.png`(돌아보기 초상에도 플레이어 표시 없음). 각각 열어 잘림·가림이 없음을 확인했다. 원본은 `local-assets/screenshots/2026-11-26-no-nickname/`, 데스크톱 1440×900·모바일 780×1688.
  5. 대화 캡처 — 이번엔 모니터 2대(1920×1080 + 2400×1350)라 전체 4800×1350을 `local-assets/conversations/2026-11-26-no-nickname/01-request-full.png`로 저장했다. 오른쪽 모니터만 잘라 본 파일은 창 경계와 맞지 않아 대화가 잘려 지웠고, 사용자 지시대로 전체 화면을 기록으로 쓴다.
  6. 커밋 정리 — 다른 세션의 히어로 자동 재생 작업(이미 배포·라이브 검증 완료)이 스테이징된 채 남아 있어, 섞이지 않게 그 스테이징 그대로 `d6406b9`로 먼저 커밋하고 이번 작업을 따로 커밋했다.
- 공개한 대표 화면 — [전 · 이름 입력 팝업](screenshots/2026-11-26-no-nickname/before-desktop-join.png) · [후 · 바로 아침 장면](screenshots/2026-11-26-no-nickname/after-desktop-join.png) · [후 모바일](screenshots/2026-11-26-no-nickname/after-mobile-join.png) · [전 모바일 장면](screenshots/2026-11-26-no-nickname/before-mobile-chat.png) · [후 돌아보기](screenshots/2026-11-26-no-nickname/after-desktop-reflect.png)
- 대화 캡처 — [요청 장면](screenshots/conversations/2026-11-26-no-nickname/01-request.png)
- 변경 파일 — `app/dist/app.js`, `app/dist/style.css`, `app/tools/check-no-nickname.mjs`(신규), `PROMPTS.md`, `CHECKLIST.md`, `conversations/README.md`, `screenshots/2026-11-26-no-nickname/`, `screenshots/conversations/2026-11-26-no-nickname/`.
- 배포 — 아래 `2026-11-26-letter-sign`과 함께 배포했다.

## 2026-11-26-letter-sign

- 실제 요청 — “편지쓰기에서 드림은 해당인물의 이름을 넣으면 돼. 마리암 드림, 코피 드림 이렇게 말이야” / 이어서 “작업후 커밋 배포 해줘”
- 한 일 — 편지 서식의 맺음 줄을 제출자 이름(없으면 ‘익명’) 대신 인물 이름으로 바꿨다(`${c.name} 드림`). 신문 기자·정책 제안자는 이전 작업대로 제출 칸 정보를 쓴다. 갤러리에서 보는 편지도 같은 서식이라 인물 이름으로 나온다.
- 검증 — `node --check` PASS. `check-no-nickname.mjs`의 편지 서명 항목을 “코피 드림”(제출 칸이 비었을 때와 채웠을 때 모두)으로 바꿔 9항목 ALL PASS.
- 화면 — 로컬, 가나 코피·편지 형식·예시 문장, AI 차단, 맺음 줄로 스크롤. 원본 `local-assets/screenshots/2026-11-26-letter-sign/` before/after-desktop(1440×900)·mobile(780×1688), 아프가니스탄 마리암 `after-*-afghanistan.png`. 열어 보니 전 ‘익명 드림’ → 후 ‘코피 드림’, ‘마리암 드림’이 잘림 없이 보였다.
- 공개한 대표 화면 — [전](screenshots/2026-11-26-letter-sign/before-desktop.png) · [후 코피](screenshots/2026-11-26-letter-sign/after-desktop.png) · [후 모바일](screenshots/2026-11-26-letter-sign/after-mobile.png) · [후 마리암](screenshots/2026-11-26-letter-sign/after-desktop-afghanistan.png)
- 변경 파일 — `app/dist/app.js`, `app/tools/check-no-nickname.mjs`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-letter-sign/`.


## 2026-11-26-padlet-rubric-and-trailer-prd

- 실제 요청
  - “https://padlet.com/limtaehyeong/15-s025jqwfv5267xpqq43o/wish/XGyBQb3KDqM9ZL6K 이 내용을 파악해서 채점기준 수정 및 가이드라인을 수정하여 깃에 커밋,푸시해줘”
  - “지금은 트레일러 영상 초안 틀을 짜자. 그리고 videos폴더에 들어갈 내용들이 뭐여야되는지 먼저 파악하고 작업을 시작할거야. 영상 초안틀은 md로 작성하자. 이 앱에 대해 발표했을 때 사용한 깃을 제시할게 참고해줘 https://github.com/yang102948549/moral-ai-class-1112”
  - “여러 인물 교차가 좋아. 사운드 방식은 a안으로, 추가캡쳐 방식도 도입하는걸로 해서 초안 틀 작성해줘. 지금은 영상 제작 prd라 생각하고 작성하면 돼”
- 한 일
  1. **패들렛 채점기준·가이드라인 반영 (`d050d8f`, 푸시 완료)** — 패들렛 공지 본문, 첨부 이미지(`CHECKLIST.md 만드는 법`), 첫 댓글 빈 양식을 모두 확인해 `DEVELOPMENT.md`, `CLAUDE.md`(로컬 `AGENTS.md` 동기화), `video/README.md`를 개정했다. 마감일(12월 9일 23:59), 통과 조건·감점 기준, 정성 평가 100점과 3단계 척도(기본값/손봄/깎음), DB·API 가산점 조건, `CHECKLIST.md` 공식 양식·규칙을 반영했다.
  2. **`video/` 폴더 구성 및 트레일러 초안 (`c6efb08`)** — 공식 폴더명이 `videos/`가 아닌 단수 `video/`임을 명시하고, Git 커밋 대상(`TRAILER-PLAN.md`, `PROCESS-PLAN.md`, Remotion 소스·선별 정적 에셋)과 `local-assets/` 제외 대상(`node_modules/`, 완성 MP4)을 `video/README.md`에 정리했다. 발표 슬라이드 저장소 `moral-ai-class-1112`(27장)를 분석해 르포 매거진 톤과 “왜 안 갔니? → 왜 못 갔니?” 질문 구조를 계승한 초안을 작성했다.
  3. **트레일러 영상 제작 PRD 확정 (`video/TRAILER-PLAN.md`)** — 사용자 확정에 따라 ① 여러 인물 교차(12명 얼굴·앨범 + 마리암 + 시오네 분기 + 아시프·코피·그라스·라마 4인 현장 몽타주), ② 사운드 안 A(무내레이션, 타이포 중심 + 잔잔한 BGM + 절제된 SFX), ③ 라이브 추가 캡처 4컷(`CAP-01`~`CAP-04`: AI 대화 칩, 조사 응답·출처 열림, 결과물·피드백, 학급 갤러리) 명세를 포함해 총 54초(1,620 frames @ 30fps) 프레임 단위 스토리보드, Remotion 코드 아키텍처, ‘깎음’ 검수 기준을 PRD 형식으로 완성했다.
- 변경 파일 — `DEVELOPMENT.md`, `CLAUDE.md`, `video/README.md`, `video/TRAILER-PLAN.md`, `PROMPTS.md`.
- 검증 — 문서 내 참조한 기존 앱 캡처 및 상황 이미지 11개 경로 존재 확인(모두 True). 문서 전용 작업이므로 앱 UI 전후 촬영은 비대상이다.
- 대화 캡처 — 촬영하지 못했다(대기). 위 실제 요청 발췌로 대신한다.
- 배포 — 문서 작업이므로 사이트 배포 비대상. `d050d8f`는 원격 푸시 완료, `video/` PRD 커밋은 로컬 커밋까지 수행.

## 2026-11-26-deploy-no-nickname

- 실제 요청 — “작업후 커밋 배포 해줘”
- 진행 기록
  1. 배포 전 라이브 촬영 — `https://onischool.net/anotherday/`, 가나 코피, AI 차단. `before-*-join.png`에 ‘플레이어 등록’ 이름 입력 팝업, `before-*-letter.png`에 ‘익명 드림’을 확인했다.
  2. 배포 — `app/`에서 `npm run validate` PASS, `node sync-onischool.cjs`(66개 파일, 바뀐 파일 app.js·style.css·index.html). 배포본 app.js가 과제 저장소 `d9c16a0`의 app.js와 같은지 해시로 확인한 뒤 onischool-release `f65d635`를 origin main에 푸시했다. 새 해시 `app.js?v=403931cb72`.
  3. 라이브 검증 — 약 20초 뒤 해시 반영. 라이브에서 `check-no-nickname.mjs` 9항목, `check-min-length.mjs` 15항목 모두 ALL PASS. `after-*-join.png`(누르면 바로 ‘“오늘 하루만 같이 가자”’ 아침 장면), `after-*-letter.png`(‘코피 드림’)를 열어 잘림·가림 없음을 확인했다. 원본은 `local-assets/screenshots/2026-11-26-deploy-no-nickname/`, 데스크톱 1440×900·모바일 780×1688.
  4. 대화 캡처 — (12:00) 전체 화면 1920×1080 `local-assets/conversations/2026-11-26-no-nickname/02-after-deploy-full.png`.
- 공개한 대표 화면 — [배포 전 시작](screenshots/2026-11-26-deploy-no-nickname/before-desktop-join.png) · [배포 후 시작](screenshots/2026-11-26-deploy-no-nickname/after-desktop-join.png) · [배포 후 모바일](screenshots/2026-11-26-deploy-no-nickname/after-mobile-join.png) · [배포 전 편지](screenshots/2026-11-26-deploy-no-nickname/before-desktop-letter.png) · [배포 후 편지](screenshots/2026-11-26-deploy-no-nickname/after-desktop-letter.png)
- 대화 캡처 — [배포 후 장면](screenshots/conversations/2026-11-26-no-nickname/02-after-deploy.png)
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`, `conversations/README.md`, `screenshots/2026-11-26-deploy-no-nickname/`, `screenshots/conversations/2026-11-26-no-nickname/02-after-deploy.png`. 사이트 저장소 `f65d635`.

## 2026-11-26-letter-from

- 실제 요청 — “그럼 편지쓸 때는 누구에게 쓸지, 마지막에 작성자의 이름을 작성하는 걸로 하자.”
- 진행 기록
  1. 수정 전 촬영 — 로컬, 가나 코피·편지 형식·예시 문장, AI 차단. `before-*-plan.png`는 편지 칸이 받는 사람·알게 된 것·부탁·나도 할 일 네 칸뿐이고, `before-*-letter.png`는 맺음이 인물 이름 ‘코피 드림’으로 고정된 상태다.
  2. 구현 — 편지 형식 맨 끝에 ‘보내는 사람 · 작성자 이름’ 칸(`l_from`, 최소 2자)을 추가하고 맺음 줄을 그 이름으로 바꿨다(`signOf`). 학생이 ‘드림’·‘올림’까지 적어도 한 번만 나오게 하고, 이 칸이 없던 예전 제출물은 인물 이름으로 보인다. 받는 사람 칸(`l_to`)은 그대로 맨 앞이다. 첫 치환은 정규식의 `\s`가 `s`로 들어가 Edit로 바로잡았다.
  3. 빈 칸 처리 수정 — 검사 중, 칸이 완전히 비어 있으면 textarea의 `required` 때문에 브라우저 기본 말풍선만 뜨고 앱의 안내창·해당 칸 이동이 동작하지 않는 것을 발견했다(이전부터 있던 문제). 돌아보기·결과물 폼에 `novalidate`를 붙여 빈 칸도 앱 안내창으로 처리한다.
  4. 갤러리 서버 — onischool-release `functions/anotherday/api/gallery.js`가 형식별로 정한 칸만 저장해 `l_from`을 선택 칸(`OPTIONAL`)으로 추가했다. 배포 전부터 열려 있던 화면의 제출도 거절되지 않도록 필수는 아니다. `clean()`을 직접 불러 예전 제출(l_from 없음 → 빈 값 저장), 새 제출(‘코피’ 저장), 다른 형식 영향 없음, 필수 칸 누락 시 `empty_field`를 확인했다.
  5. 검증 — `npm run validate` PASS, `node --check` PASS. `check-min-length.mjs` ALL PASS(보내는 사람이 비면 완성 안 됨, 2자 기준 추가). `check-no-nickname.mjs` ALL PASS(예전 편지 ‘코피 드림’, ‘2학년 3반 김하늘 드림’처럼 드림 한 번). 첫 실행은 검사 스크립트 쪽 실수(새 블록에서 `errors` 변수 누락, 부족한 칸 수 2→3)로 실패해 고쳤다.
  6. 수정 후 촬영 — `after-*-plan.png`(보내는 사람 칸과 ‘0 / 2자 · 2자 더’), `after-*-letter.png`(‘2학년 3반 김하늘 드림’). 열어 보니 잘림·가림이 없다. 원본 `local-assets/screenshots/2026-11-26-letter-from/`, 데스크톱 1440×900·모바일 780×1688.
  7. 대화 캡처 — (12:13) 전체 화면을 찍었으나 화면에 다른 업무 창(인증서 로그인, 실명 노출)이 떠 있어 바로 지웠다. 이번 작업 대화 캡처는 없고 위 실제 요청 발췌로 대신한다.
- 공개한 대표 화면 — [전 입력](screenshots/2026-11-26-letter-from/before-desktop-plan.png) · [후 입력](screenshots/2026-11-26-letter-from/after-desktop-plan.png) · [후 모바일](screenshots/2026-11-26-letter-from/after-mobile-plan.png) · [전 편지](screenshots/2026-11-26-letter-from/before-desktop-letter.png) · [후 편지](screenshots/2026-11-26-letter-from/after-desktop-letter.png)
- 변경 파일 — `app/dist/app.js`, `app/tools/check-min-length.mjs`, `app/tools/check-no-nickname.mjs`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-letter-from/`. 사이트 저장소 `functions/anotherday/api/gallery.js`(배포 때 커밋).
- 배포 — 2026-11-26 `2026-11-26-deploy-genre-writing`에서 함께 배포했다(사이트 `695130d`).

## 2026-11-26-genre-writing

- 실제 요청 — “편지 외에 정책제안서와 신문기사도 작성 로직을 수정하자. 지금은 질문에 작성된 내용이 편지, 신문기사, 정책제안서에 그냥 칸칸마다 넣어져서 전혀 그 성격이 드러나질 않아. 편지, 신문기사, 정책제안서 셋 중에 하나를 선택하는 것을 먼저 선택하고 거기에 맞게 작성하도록 유도하는 게 좋아. 지금은 먼저 작성 파악 뒤 편지, 신문기사, 정책제안서에 메일머지 넣듯이 들어가는 구조라서 작성물을 평가할 수도 없어. 내용이 이상하게 들어오니까”
- 진행 기록
  1. 수정 전 촬영 — 로컬, 투발루 시오네·예시 조사 내용, AI 차단. `before-*-lab.png`는 질문·조사에 형식 선택이 없고 질문 틀이 한 가지뿐인 상태, `before-*-letter.png`는 결과물 단계에서야 형식을 고르고 칸 이름(받는 사람·내가 알게 된 것…)만 있는 상태다.
  2. 형식 먼저 — 질문·조사(마무리 2/4) 맨 앞에 ‘① 어떤 글로 세상에 내놓을까’를 두고, 고르기 전에는 질문·조사 칸 대신 안내만 보인다. 고르지 않고 ‘결과물 만들기’를 누르면 안내창이 뜬다. 질문 틀과 ‘알게 된 것’ 안내가 종류별로 달라진다(기사: 독자가 알아야 할 사실·규모, 제안서: 이미 있는 정책과 부족한 점·비용, 편지: 받을 사람이 할 수 있는 일). 형식 카드에 ‘읽는 사람’을 함께 보인다.
  3. 그 글답게 쓰기 — 결과물(마무리 3/4)은 고른 글로 바로 시작한다. 첫머리에 글 이름과 말투 안내(기사 ‘~했다/~이다’, 제안서 ‘~해야 한다/~을 제안한다’, 편지 존댓말·자기소개·부탁·다짐), ‘다른 글로 바꾸기’ 버튼. 칸은 그 글의 차례대로 번호를 붙이고, 칸마다 쓰는 법과 누르면 칸 끝에 이어 붙는 문장 틀을 준다. 편지는 줄 친 편지지, 기사는 큰 제목·명조 본문, 제안서는 장 표시 선으로 쓰는 칸이 그 글의 생김새를 닮게 했다.
  4. 칸 구성 — 편지에 ‘첫인사 · 나를 소개하고 쓰는 까닭’(`l_open`)을, 제안서에 ‘수신 · 누구에게 제안하나’(`p_to`, 최소 2자)를 추가했다. 편지 받는 사람은 이제 부르는 말만 쓰므로 최소 10자→4자. 완성 제안서의 ‘핵심 요약’은 각 칸의 첫 문장을 잘라 붙이던 것이라 지웠고, 수신은 학생이 적은 기관으로 표시한다(없던 예전 제출물은 기존 관련 주체).
  5. 글의 성격 체크 — 종류마다 기준 6개를 화면에 보이고 쓰는 동안 ✓/○로 바로 갱신한다(예: 기사 ‘출처를 밝혔다’, ‘나·저 같은 기자 자신의 말이 없다’, 제안서 ‘실행할 주체’, ‘현지 의견을 들을 방법’, 편지 ‘존댓말’, ‘받는 사람이 할 수 있는 일을 부탁’). 완성을 막지 않는 자기 점검이자 평가 기준이며, 같은 기준을 AI 피드백 대화의 선생님 판단 기준으로 넘긴다(`ai.js` `review`의 `criteria`).
  6. 함께 고친 것 — 글자 수 세기 정규식이 `/s+/`로 들어가 있어(공백을 한 칸으로 줄이지 못함) `/\s+/`로 바로잡았다. 검사 중 ‘옮겨야 한다’가 제안 문장으로, ‘편지를 씁니다’가 쓰는 까닭으로 인식되지 않는 것과 빈 기사가 ‘나·저 없음’을 통과하는 것을 발견해 기준을 고쳤다. 리드 문장 틀이 역할에 이름이 겹쳐 ‘시오네(열세 살 학생 시오네)’로 나와 이름만 쓰게 했다. 모바일에서 번호가 한 줄을 차지해 칸 옆으로 옮겼고, 제안서 칸 이름의 Ⅰ·Ⅱ·Ⅲ이 차례 번호와 겹쳐 뺐다(이 두 수정 전 `after-*-article-desk.png`, `after-*-policy-desk.png`는 지우고 다시 찍었다).
  7. 갤러리 서버 — onischool-release `functions/anotherday/api/gallery.js`의 선택 칸에 `l_open`, `p_to`를 추가했다. `clean()` 직접 검사: 예전 편지·제안서 받음, 새 칸 저장, 기사에는 다른 형식 칸이 붙지 않음, 필수 칸 누락 시 `empty_field` — 모두 PASS.
  8. 검증 — `npm run validate` PASS. 새 `tools/check-genre-writing.mjs` ALL PASS(종류 선택 전 질문 칸 없음, 종류별 질문 틀, 고른 글로 시작, 문장 틀 삽입·빈칸 선택·이어 붙임, 성격 체크 0→6 즉시 갱신과 ‘저는’이 들어가면 6→5, 다른 글로 바꾸기, 제안서 완성 화면 수신·핵심 요약 없음, 편지 첫인사 순서, 예전 제안서 표시, JS 오류 없음). `check-min-length.mjs`(종류 선택 필수, 편지 4칸 부족 안내로 갱신)·`check-no-nickname.mjs` ALL PASS. 캡처 도구에 아래쪽 부분을 찍는 `--scroll` 옵션을 추가했다.
  9. 수정 후 촬영 — `after-*-lab.png`(종류 선택과 안내), `after-*-lab-letter.png`(편지를 고른 뒤 질문 틀), `after-*-letter.png`(글 이름·말투 안내), `after-*-letter-desk.png`(편지지 칸과 문장 틀), `after-*-article-desk.png`, `after-*-article-check.png`(성격 체크 4/6), `after-*-policy-desk.png`, `after-*-policy-report.png`(수신 ‘투발루 정부’, 핵심 요약 없음). 모두 열어 잘림·가림이 없음을 확인했다. 원본 `local-assets/screenshots/2026-11-26-genre-writing/`, 데스크톱 1440×900·모바일 780×1688.
  10. 대화 캡처 — (14:06) 전체 화면 4800×1350을 찍었으나 왼쪽 모니터에 업무포털(실명·학교명)이 떠 있어 바로 지웠다. 이번 작업 대화 캡처는 없고 위 실제 요청 발췌로 대신한다.
- 공개한 대표 화면 — [전 질문·조사](screenshots/2026-11-26-genre-writing/before-desktop-lab.png) · [후 질문·조사](screenshots/2026-11-26-genre-writing/after-desktop-lab.png) · [후 모바일 질문 틀](screenshots/2026-11-26-genre-writing/after-mobile-lab-letter.png) · [전 결과물](screenshots/2026-11-26-genre-writing/before-desktop-letter.png) · [후 결과물](screenshots/2026-11-26-genre-writing/after-desktop-letter.png) · [편지 쓰기](screenshots/2026-11-26-genre-writing/after-desktop-letter-desk.png) · [기사 쓰기 모바일](screenshots/2026-11-26-genre-writing/after-mobile-article-desk.png) · [성격 체크](screenshots/2026-11-26-genre-writing/after-desktop-article-check.png) · [제안서 쓰기](screenshots/2026-11-26-genre-writing/after-desktop-policy-desk.png) · [완성 제안서](screenshots/2026-11-26-genre-writing/after-desktop-policy-report.png)
- 변경 파일 — `app/dist/app.js`, `app/dist/ai.js`, `app/dist/style.css`, `app/tools/check-genre-writing.mjs`(새로), `app/tools/check-min-length.mjs`, `app/tools/capture.mjs`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-genre-writing/`. 사이트 저장소 `functions/anotherday/api/gallery.js`(배포 때 커밋).
- 배포 — 2026-11-26 `2026-11-26-deploy-genre-writing`에서 함께 배포했다(사이트 `695130d`).

## 2026-11-26-deploy-genre-writing

- 실제 요청 — “배포진행해줘 푸시도 같이해줘”
- 진행 기록
  1. 배포 전 라이브 촬영 — `https://onischool.net/anotherday/`, 투발루 시오네·예시 조사 내용, AI 차단. `before-*-lab.png`는 형식 선택 없이 ‘① 나의 질문’부터 시작, `before-*-letter.png`는 결과물 단계에서 형식을 고르는 예전 화면이다.
  2. 배포 — `app/`에서 `npm run validate` PASS, `node sync-onischool.cjs`(66개 파일, 바뀐 파일 app.js·ai.js·style.css·index.html). 배포본 app.js·ai.js·style.css가 과제 저장소 `0554a58`과 같은지 해시로 확인했다. 앞 작업(2026-11-26-letter-from)의 보내는 사람 칸과 갤러리 API 변경(`l_from`, `l_open`, `p_to` 선택 칸)을 함께 담아 onischool-release `695130d`를 origin main에 푸시했다. 새 해시 `app.js?v=069541c211`.
  3. 라이브 검증 — 약 20초 뒤 해시 반영. 라이브에서 `check-genre-writing.mjs` 22항목, `check-min-length.mjs` 19항목, `check-no-nickname.mjs` 10항목 모두 ALL PASS(AI·갤러리 API 호출은 막고 검사해 실제 갤러리에 테스트 제출이 남지 않음). 갤러리 GET 200. `after-*-lab.png`(종류 고르기와 안내), `after-*-letter.png`(편지와 말투 안내, ‘다른 글로 바꾸기’), `after-*-article-check.png`(성격 체크 4/6)를 열어 잘림·가림 없음을 확인했다. 원본 `local-assets/screenshots/2026-11-26-deploy-genre-writing/`, 데스크톱 1440×900·모바일 780×1688.
  4. 대화 캡처 — 직전 작업에서 업무포털(실명) 노출로 지운 상태라 이번에도 찍지 않았다. 위 실제 요청 발췌로 대신한다.
- 공개한 대표 화면 — [배포 전 질문·조사](screenshots/2026-11-26-deploy-genre-writing/before-desktop-lab.png) · [배포 후 질문·조사](screenshots/2026-11-26-deploy-genre-writing/after-desktop-lab.png) · [배포 후 모바일 편지](screenshots/2026-11-26-deploy-genre-writing/after-mobile-letter.png) · [배포 후 성격 체크](screenshots/2026-11-26-deploy-genre-writing/after-desktop-article-check.png)
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-deploy-genre-writing/`. 사이트 저장소 `695130d`.
- 푸시 — 사용자 요청에 따라 과제 저장소 main을 origin에 푸시했다.


## 2026-11-26-process-video-plan

- 실제 요청 — “작업영상 초안도 생각해보자. 왜냐하면 기존 프로젝트에서 수정하는 거기 때문에 어떻게 작업을 시작했는지 어떤 작업과정을 거치고 있는지 영상으로 어떻게 드러낼지가 중요해”
- 한 일 — 기존 프로젝트(`global-life-simulator` `5f5f7b9`) 수정 개발의 시작과 작업 과정을 명확히 보여 주는 **과정 소개 영상(2분 38초, 4,740 frames @ 30fps)** 초안 틀을 `video/PROCESS-PLAN.md`로 작성하고 `video/README.md`를 갱신했다.
  - **Act 1 (시작과 출발선, 26초)**: 기록·검증 규칙(`DEVELOPMENT.md`, `CLAUDE.md`, `CHECKLIST.md`, `PROMPTS.md`) 수립과 원본 기준선(`baseline`) 진단, 첫 분기 요청 대화 캡처(`01-request.png`).
  - **Act 2 (작업 방식, 18초)**: Paseo 3창 멀티 에이전트 병렬 협업(`paseo-workflow-redacted.png`)과 핸드오프 분담, 전/후 캡처 + Playwright 자동 검증 5단계 루프.
  - **Act 3 (수정 전/후 5대 라운드, 90초)**: ① 선택별 갈래 시나리오(8명·47장면·96경로), ② 2D 삽화 → 12명 실사풍·디테일 보완·35장 상황 이미지, ③ 12명 히어로 사진 앨범·높이 정렬·자동 재생, ④ 이름 입력 제거·돌아보기 문장 틀·최소 20자, ⑤ 형식 선선택·장르별 쓰기·성격 체크 6기준. 각 라운드에 실제 AI 요청 원문·전/후 배포 화면·바꾼 이유를 연결했다.
  - **Act 4 (검증·배포·성과 요약, 24초)**: 정량 Before/After 대시보드와 라이브 배포 주소·저장소 안내.
- 변경 파일 — `video/PROCESS-PLAN.md`(신규), `video/README.md`, `PROMPTS.md`.
- 검증 — `video/PROCESS-PLAN.md`에 매핑한 대화·전후 앱 캡처 43개 경로 존재 확인(누락 0건). 문서 전용 작업이므로 앱 UI 전후 촬영은 비대상이다.
- 대화 캡처 — 촬영하지 못했다(대기). 위 실제 요청 발췌로 대신한다.
- 배포 — 문서 작업이므로 사이트 배포 비대상. 로컬 커밋까지 수행.

## 2026-11-26-gallery-hearts

- 실제 요청 — “이제 갤러리에 있는 게시글에 하트표시도 달 수 있게 하자. 인스타 하트처럼”
- 진행 기록
  1. 구조 파악 — 갤러리는 Pages 함수(onischool-release `functions/anotherday/api/gallery.js`)가 검사하고, 저장은 중계 Worker(`app/relay/worker.js`의 `GalleryStore`, Durable Object SQLite)가 한다. 하트도 서버에 저장해야 반 친구들이 같은 숫자를 보므로 세 곳(Worker·Pages 함수·화면)을 함께 고쳤다.
  2. 수정 전 촬영 — 실제 갤러리 데이터 대신 가짜 API(`app/tools/gallery-mock.mjs`, 예시 결과물 3장, 가린 이름)로 `capture-gallery.mjs`를 만들어 찍었다. `before-*.png`는 카드에 하트가 없고, `before-*-open.png`는 크게 보기 위쪽 막대에 닫기만 있다.
  3. 저장소(Worker) — `hearts(key, voter, created)` 표를 추가해 한 기기(voter) 한 결과물에 하트 하나만 저장한다. 목록에 `hearts`(개수)와 `liked`(이 기기가 눌렀는지)를 붙이고, `/gallery/heart`로 켜고 끈다. 없는 결과물은 404, 결과물을 지우면 그 하트도 지운다. 같은 학생이 다시 제출해도 하트는 남는다. 기존 표는 그대로라 마이그레이션이 필요 없다.
  4. Pages 함수 — `{action:'heart', key, voter, on}`을 받아 결과물 번호(학년-반-번호)와 기기 번호 형식을 검사해 넘긴다. 한 반이 학교의 같은 IP에서 함께 누르므로 하트는 제출과 따로 1분 400번까지 센다. 목록 GET은 `?voter=`를 받아 넘긴다.
  5. 화면 — 기기 번호는 로그인이 없으니 브라우저가 무작위로 만들어 `anotherday-voter`에 둔다(‘이 브라우저의 기록 지우기’와 별개). 카드 오른쪽 아래에 하트와 숫자, 누르면 인스타그램 빨강(#ed4956)으로 채워지며 톡 튀고 다시 누르면 취소. 결과물 크게 보기 위쪽 막대에도 하트를 두고, 글을 두 번 톡(0.35초 안) 누르면 가운데 큰 하트가 피며 켜진다(이미 켜져 있으면 그대로, 인스타그램과 같음). 화면을 먼저 바꾸고 서버 답으로 숫자를 맞추며, 실패하면 되돌리고 안내한다. 움직임 줄이기 설정이면 애니메이션을 끈다.
  6. 함께 고친 것 — 모바일 크게 보기에서 하트가 들어가며 ‘닫기’가 두 줄로 깨져 줄바꿈을 막았다(그 전 `after-*-open.png`는 지우고 다시 찍었다).
  7. 검증 — `node relay/test-gallery-store.mjs`(Node 내장 SQLite로 실제 SQL 실행) 11항목 ALL PASS. Pages 함수를 저장소 호출만 가짜로 바꿔 11항목 PASS(voter 전달·이상한 값 버림·잘못된 key/voter 400·다른 사이트 403·하트 120번 뒤에도 같은 IP 제출 가능·하트 400번 초과 429), 기존 제출 검사 6항목 PASS. `tools/check-gallery-hearts.mjs` 24항목 ALL PASS(카드 하트, 3→4→3, 빨강 채움, 하트를 눌러도 카드가 열리지 않음, 두 번 톡 큰 하트와 켜짐, 카드·크게 보기 동시 갱신, 천천히 두 번은 무시, 새로고침 뒤 유지, 기록 지워도 기기 번호 유지, 실패 시 되돌림·안내, 모바일 누르는 칸 58×40). `check-genre-writing`·`check-min-length`·`check-no-nickname`·`npm run validate` 모두 PASS. 전체 검사를 한 번에 돌릴 때 `check-genre-writing`이 로컬 서버에서 멈춰 중단했고, 따로 다시 돌려 통과했다.
  8. 수정 후 촬영 — `after-*.png`(카드 하트, 코피 카드는 내가 눌러 빨강 2), `after-*-open.png`(크게 보기 막대의 빨간 하트 4와 닫기). 모두 열어 잘림·가림이 없음을 확인했다. 원본 `local-assets/screenshots/2026-11-26-gallery-hearts/`, 데스크톱 1440×900·모바일 780×1688.
  9. 대화 캡처 — (15:53) 전체 화면 4800×1350에서 왼쪽 모니터에 다른 업무 창이 있어 원본은 지우고 오른쪽 모니터 1920×1080만 `local-assets/conversations/2026-11-26-gallery-hearts/01-gallery-hearts-right.png`로 남겼다. 개인정보가 없음을 확인했다.
- 공개한 대표 화면 — [전 갤러리](screenshots/2026-11-26-gallery-hearts/before-desktop.png) · [후 갤러리](screenshots/2026-11-26-gallery-hearts/after-desktop.png) · [후 모바일](screenshots/2026-11-26-gallery-hearts/after-mobile.png) · [전 크게 보기](screenshots/2026-11-26-gallery-hearts/before-desktop-open.png) · [후 크게 보기](screenshots/2026-11-26-gallery-hearts/after-desktop-open.png) · [후 모바일 크게 보기](screenshots/2026-11-26-gallery-hearts/after-mobile-open.png)
- 대화 캡처 — [검사 통과 장면](screenshots/conversations/2026-11-26-gallery-hearts/01-checks.png)
- 변경 파일 — `app/dist/app.js`, `app/dist/style.css`, `app/relay/worker.js`, `app/relay/test-gallery-store.mjs`(새로), `app/tools/gallery-mock.mjs`(새로), `app/tools/capture-gallery.mjs`(새로), `app/tools/check-gallery-hearts.mjs`(새로), `PROMPTS.md`, `CHECKLIST.md`, `conversations/README.md`, `screenshots/2026-11-26-gallery-hearts/`, `screenshots/conversations/2026-11-26-gallery-hearts/`. 사이트 저장소 `functions/anotherday/api/gallery.js`(배포 때 커밋).
- 배포 — 2026-11-26 `2026-11-26-deploy-gallery-hearts`에서 Worker → 사이트 순서로 배포했다(사이트 `d3f0dc8`).

## 2026-11-26-deploy-gallery-hearts

- 실제 요청 — “커밋 푸시 배포해해줘”
- 진행 기록
  1. Worker 확인 — 배포된 `anotherday-gemini-relay`의 원본을 Cloudflare API(wrangler 로그인 토큰, 출력하지 않음)로 받아, 이번 수정 직전 `app/relay/worker.js`(커밋 `1c9daba~1`)와 글자 하나까지 같은지 확인했다(4,183자, 같음). 배포된 것을 덮어써 다른 변경이 사라지지 않게 하기 위해서다.
  2. Worker 배포 — `app/relay`에서 `npx wrangler deploy`. 버전 `2312ce80-c618-491a-b81b-f247c062966d`. 바로 뒤 라이브 갤러리 목록(실제 93장)이 정상으로 오고 모든 항목에 `hearts`·`liked`가 붙는 것을 확인했다(기존 화면은 이 칸을 무시하므로 영향 없음).
  3. 배포 전 라이브 촬영 — 실제 학생 결과물 대신 가짜 API(예시 3장)로 `https://onischool.net/anotherday/` 갤러리를 찍었다. `before-*.png`에 하트가 없다.
  4. 사이트 배포 — `npm run validate` PASS, `node sync-onischool.cjs`(바뀐 파일 app.js·style.css·index.html), 배포본이 과제 저장소 `1c9daba`와 같은지 해시로 확인한 뒤 갤러리 API(`functions/anotherday/api/gallery.js`)와 함께 onischool-release `d3f0dc8`를 origin main에 푸시했다. 새 해시 `app.js?v=f9d7c0b6b8`, 약 30초 뒤 반영.
  5. 라이브 검증 — 화면: `check-gallery-hearts.mjs`(가짜 API) 첫 실행은 예외로 끝났고(출력 끝 줄만 받아 원인 미확인, 라이브 페이지 로딩 지연으로 보임) 다시 돌려 24항목 ALL PASS. `check-genre-writing`·`check-min-length`·`check-no-nickname` ALL PASS. 실제 API: 확인용 기기 번호로 실제 결과물 하나에 하트를 켰다가(0→1, 목록에서 liked true) 바로 껐다(→0, 시작과 같음). 잘못된 결과물 번호 400, 없는 결과물 404, 다른 사이트 403. 같은 Worker가 중계하는 AI 대화도 짧은 실제 요청 하나로 200·completed를 확인했다.
  6. 배포 후 촬영 — `after-*.png`(카드 하트, 내가 누른 카드는 빨강 2), `after-*-open.png`(크게 보기 막대 빨간 하트 4와 닫기). 열어 잘림·가림 없음을 확인했다. 원본 `local-assets/screenshots/2026-11-26-deploy-gallery-hearts/`, 데스크톱 1440×900·모바일 780×1688.
  7. 대화 캡처 — 이번 단계는 찍지 않았다. 위 실제 요청 발췌로 대신한다.
- 공개한 대표 화면 — [배포 전](screenshots/2026-11-26-deploy-gallery-hearts/before-desktop.png) · [배포 후](screenshots/2026-11-26-deploy-gallery-hearts/after-desktop.png) · [배포 후 모바일](screenshots/2026-11-26-deploy-gallery-hearts/after-mobile.png) · [배포 후 크게 보기](screenshots/2026-11-26-deploy-gallery-hearts/after-desktop-open.png)
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-deploy-gallery-hearts/`. 사이트 저장소 `d3f0dc8`, Worker 버전 `2312ce80`.
- 푸시 — 사용자 요청에 따라 과제 저장소 main을 origin에 푸시했다.

## 2026-11-26-heart-size

- 실제 요청 — “하트가 너무 크고 굵어. 메모에 맞게 하트 크기를 작게 조정하고 라인굵기도 조정해줘. 지금은 게시글보다 하트가 눈에 더 잘보여.”
- 진행 기록
  1. 수정 전 촬영 — 로컬, 가짜 API(예시 3장), 코피 카드에 하트를 누른 상태. `before-*.png`는 하트 24px·선 1.9·숫자 14px 굵게(검정)라 카드 아래 정보보다 하트가 먼저 보인다.
  2. 수정 — 하트를 카드 아래 작은 정보 글자(13px·회색)와 같은 무게로 맞췄다. 아이콘 24→16px, 선 1.9→1.6(16px에서 약 1px), 숫자 14px 굵게 검정 → 13px 보통 회색. 누르는 칸은 높이 40px을 그대로 두었다(손가락으로 누르기 쉽게). 켜진 하트의 빨강, 톡 튀는 동작, 두 번 톡 큰 하트는 그대로다. 변경 파일은 `app/dist/style.css`뿐이다.
  3. 검증 — `check-gallery-hearts.mjs` ALL PASS(모바일 누르는 칸 44×40).
  4. 수정 후 촬영 — `after-*.png`(작은 회색 하트와 숫자, 켜진 하트만 빨강), `after-mobile-open.png`(크게 보기 막대도 같은 크기). 열어 잘림·가림 없음을 확인했다. 원본 `local-assets/screenshots/2026-11-26-heart-size/`, 데스크톱 1440×900·모바일 780×1688.
  5. 대화 캡처 — 찍지 않았다. 위 실제 요청 발췌로 대신한다.
- 공개한 대표 화면 — [전](screenshots/2026-11-26-heart-size/before-desktop.png) · [후](screenshots/2026-11-26-heart-size/after-desktop.png) · [전 모바일](screenshots/2026-11-26-heart-size/before-mobile.png) · [후 모바일](screenshots/2026-11-26-heart-size/after-mobile.png) · [후 모바일 크게 보기](screenshots/2026-11-26-heart-size/after-mobile-open.png)
- 변경 파일 — `app/dist/style.css`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-heart-size/`.
- 배포 — 2026-11-26 `2026-11-26-deploy-heart-size`에서 배포했다(사이트 `e8c44d9`).

## 2026-11-26-deploy-heart-size

- 실제 요청 — “커밋 푸시 배포해줘”
- 진행 기록
  1. 배포 전 라이브 촬영 — 가짜 API(예시 3장)로 `https://onischool.net/anotherday/` 갤러리, `before-*.png`는 큰 하트(24px)다.
  2. 배포 — `npm run validate` PASS, `node sync-onischool.cjs`(바뀐 파일 style.css·index.html), 배포본이 과제 저장소 `3008dde`와 해시로 같은지 확인한 뒤 onischool-release `e8c44d9`를 origin main에 푸시했다. Worker는 바뀌지 않아 다시 올리지 않았다. 새 해시 `style.css?v=98a7e53b38`, 약 30초 뒤 반영.
  3. 라이브 검증 — `check-gallery-hearts.mjs` ALL PASS(모바일 누르는 칸 44×40). `after-*.png`에서 작은 회색 하트와 켜진 하트만 빨강인 것을 열어 확인했다. 원본 `local-assets/screenshots/2026-11-26-deploy-heart-size/`, 데스크톱 1440×900·모바일 780×1688.
  4. 대화 캡처 — 찍지 않았다. 위 실제 요청 발췌로 대신한다.
- 공개한 대표 화면 — [배포 전](screenshots/2026-11-26-deploy-heart-size/before-desktop.png) · [배포 후](screenshots/2026-11-26-deploy-heart-size/after-desktop.png) · [배포 후 모바일](screenshots/2026-11-26-deploy-heart-size/after-mobile.png)
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-deploy-heart-size/`. 사이트 저장소 `e8c44d9`.
- 푸시 — 사용자 요청에 따라 과제 저장소 main을 origin에 푸시했다.


## 2026-11-26-opening-chips

- 실제 요청 — “이런 식으로 전 캐릭터들의 첫 상황에서의 칩들을 다시 분석해줘.” → “수정해서 커밋 배포해줘”
- 사용자 기준 — “첫 상황은 현장 감독에게서 문자가 와서 고민하는 상황인거잖아? 이런 식의 칩 텍스트들을 물어보는거야”
- 변경 — 12명 첫 칩 36개를 핵심 사건에 대한 반응, 선택의 조건·시간·비용·위험 질문, 갈등 표현으로 정리했다. 모든 path는 none 유지. 저장된 칩뿐 아니라 AI 첫 칩 생성 지침에도 같은 기준을 추가했다.
- 변경 파일 — app/dist/precomputed.js, app/dist/ai.js, app/tools/check-opening-chips.mjs, PROMPTS.md, CHECKLIST.md, screenshots/2026-11-26-opening-chips/.
- 검증 — 전체 12명·47장면·94선택·96경로 validate 통과. PC 1440×900, 모바일 390×844 CSS 픽셀(저장 780×1688), AI 연결 모의, 첫 시작 경로로 12명씩 대본·칩 3개·none·가로 넘침·JS 오류 확인. 아시프 전후 4장을 각각 열어 문구 및 잘림·가림 없음 확인. 원본 local-assets/screenshots/2026-11-26-opening-chips/.
- 재시도 — 최초 API 404 모의에서는 AI 미연결 선택지가 표시되어 칩 대기 시간 초과. configured:true로 고쳐 통과. 검증 스크립트는 최초 잘못된 작업 경로에서 실패해 app/에서 다시 실행했다.
- 공개 화면 — [PC 전](screenshots/2026-11-26-opening-chips/before-desktop.png) · [PC 후](screenshots/2026-11-26-opening-chips/after-desktop.png) · [모바일 전](screenshots/2026-11-26-opening-chips/before-mobile.png) · [모바일 후](screenshots/2026-11-26-opening-chips/after-mobile.png).
- 대화 캡처 — 실제 발췌를 위에 기록. 이번 작업의 대화 창 원본 캡처는 미확보, 캡처 대기. 앱 전후 캡처와 구별한다.
- 배포 확인 — 배포 후 추가 기록. 실시간 AI 응답 품질은 이번 정적 첫 칩 검증 범위 밖이다.

- 배포 완료 — 앱 ca94e61, 사이트 cb7bd8b 푸시. 라이브 ai.js?v=9c3642f5d8 및 precomputed.js?v=2d7cb5bf77 내용이 로컬과 일치. 배포 사이트에서도 12명 × PC·모바일 24회 모두 통과. 라이브 원본 local-assets/screenshots/2026-11-26-opening-chips-live/ (1440×900, 780×1688)을 각각 열어 문구와 잘림·가림 없음 확인. [라이브 PC](screenshots/2026-11-26-opening-chips/live-desktop.png) · [라이브 모바일](screenshots/2026-11-26-opening-chips/live-mobile.png).
- 추가 동작 확인 — 아시프 첫 칩 클릭 시 해당 문구가 그대로 API 입력으로 전달되고, 모의 503 응답에서는 오류 안내가 표시되며 선택은 null로 유지됨. 최초 오류 검사 명령의 한글이 PowerShell 파이프에서 손상되어 대기 시간 초과, 상태 기반 검사로 재시도해 통과.
- 체크리스트 — 기존 표를 공식 열 순서 및 앱 이름·배포 주소 형식으로 정리. 공개 GitHub 표 렌더링 확인 후 중간 빈 줄도 제거해 하나의 표로 정리.

## 2026-11-26-full-sentences

- 실제 요청 — “활동 돌아보기에서 내가 내용을 입력할 때 질문들이 나오는데 빈칸이 있는 질문들이 있어. 이 빈칸은 불필요해. 하나의 전체문장이 있는게 더 좋아. 그리고 내가 신문기사, 정책제안, 편지쓰기 중 활동을 하나 선택했을 떄 내가 알아볼 질문은 밑에 알아보기와 같은 내용이야. 즉 이 질문을 바로 알아보기로 이어져야 해. 즉, 나의 질문과 알아보기는 합쳐져야 맞아. 또 신문기사 작성시 첫문단에 리드라는 용어는 필요없어. 지금 전체적으로 이렇게 쓸데없는 용어들이 있는지 검토해줘. 검토범위는 새로 수정된 활동들이야. 또 빈칸이 있는 질문 혹은 문장들은 다 걷어내고 온전한 문장으로 복원”
- 검토 범위 — 돌아보기(문장 틀 5개), 질문·조사(질문 틀 3종×3개), 결과물(신문 기사·정책 제안서·편지 칸 이름과 예시 문장 15칸).
- 변경
  1. 빈칸(____) 문장 틀을 모두 온전한 문장으로 바꿨다. 인물 이름·지역·주제 낱말(환경→기후 변화, 물→깨끗한 물, 빈곤→가난, 난민→피난 생활, 인권→권리 침해)·첫 자료 기관명(예: UNDP 자료)·관련 정부/기관을 넣어 12명 모두 자연스럽게 읽히는지 출력해 확인했다. 칩 머리말 ‘틀’ → ‘예시’, 안내 문구의 ‘빈칸(____)을 채우면’ → ‘내 생각에 맞게 고치면’.
  2. ‘② 나의 질문’과 ‘③ 알아보기’를 ‘② 질문하고 알아보기’ 한 단계로 합쳤다(질문 고르기 → 질문 칸 → 자료·AI 묻기). ‘④ 알게 된 것’ → ‘③’. 질문 칩의 ‘출발 질문 ·’ 머리말도 뺐다.
  3. 불필요한 용어 정리 — ‘리드 · 첫 문단’→‘첫 문단’, ‘본문 · 원인과 근거’→‘원인과 근거’, ‘맺음’→‘마무리 문단’, 체크 ‘리드에’→‘첫 문단에’, ‘수신 · 누구에게 제안하나’→‘누구에게 제안하나’, ‘받는 사람 · 부르는 말’→‘받는 사람’, ‘첫인사 · 나를 소개하고 쓰는 까닭’→‘첫인사와 쓰는 까닭’, ‘보내는 사람 · 작성자 이름’→‘보내는 사람’.
  4. 남긴 것 — 예전에 저장된 글에 ____가 남아 있을 수 있어 글자 수 검사의 빈칸 안내는 유지했다. 완성 화면(신문 서식)의 ‘팩트 체크’, 제안서 서식의 ‘수신’ 표는 실제 문서 양식의 이름이라 이번 범위(입력 활동)에서 제외했다.
- 검증 — `check-genre-writing.mjs` ALL PASS(질문 예시에 빈칸 없음, 질문·알아보기 한 단계, 결과물 칸에 ____·‘리드’ 없음 항목 추가), `check-min-length.mjs` ALL PASS(빈칸 안내 항목을 ‘예시 문장이 온전한 문장으로 들어감’으로 교체), `npm run validate` PASS. 처음 실행은 Playwright 브라우저가 없어 실패해 설치된 Chrome(`PW_CHROME`)으로 다시 돌렸다.
- 화면 — `app/tools/capture-full-sentences.mjs`로 같은 조건(시오네, 신문 기사, 데스크톱 1440×900·모바일 390×844 CSS, 저장 780×1688)에서 돌아보기·질문조사·결과물 전후 12장을 찍었다. 원본 `local-assets/screenshots/2026-11-26-full-sentences/`. 후 화면을 열어 빈칸·‘리드’가 없고 문장이 잘리거나 가리지 않음을 확인했다.
- 공개한 대표 화면 — [전 돌아보기](screenshots/2026-11-26-full-sentences/before-mobile-reflect.png) · [후 돌아보기](screenshots/2026-11-26-full-sentences/after-mobile-reflect.png) · [전 질문·조사](screenshots/2026-11-26-full-sentences/before-desktop-lab.png) · [후 질문·조사](screenshots/2026-11-26-full-sentences/after-desktop-lab.png) · [전 결과물](screenshots/2026-11-26-full-sentences/before-desktop-plan.png) · [후 결과물](screenshots/2026-11-26-full-sentences/after-desktop-plan.png)
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `app/dist/app.js`, `app/tools/check-genre-writing.mjs`, `app/tools/check-min-length.mjs`, `app/tools/capture-full-sentences.mjs`(새로), `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-full-sentences/`.
- 배포 — 2026-11-26 `2026-11-26-deploy-full-sentences`에서 배포했다(사이트 `8a23d58`).

## 2026-11-26-deploy-full-sentences

- 실제 요청 — “배포 푸시 해줘”
- 진행 기록
  1. 배포 전 라이브 촬영 — `capture-full-sentences.mjs --url https://onischool.net/anotherday/`, 시오네·신문 기사 예시 데이터. `before-*`에 빈칸 틀과 따로 나뉜 ‘나의 질문/알아보기’가 보인다.
  2. 배포 — `npm run validate` PASS, `node sync-onischool.cjs`(바뀐 파일 app.js·index.html), 배포본 app.js가 과제 저장소와 같음(cmp)을 확인하고 onischool-release `8a23d58`을 origin main에 푸시. 새 해시 `app.js?v=6e0a117b03`, 약 30초 뒤 반영.
  3. 라이브 검증 — `check-genre-writing.mjs`·`check-min-length.mjs`를 라이브 주소로 돌려 ALL PASS.
  4. 배포 후 촬영 — 원본 `local-assets/screenshots/2026-11-26-deploy-full-sentences/`(데스크톱 1440×900·모바일 780×1688). after-desktop-lab·after-mobile-reflect를 열어 ‘질문하고 알아보기’와 완성 문장 예시, 잘림·가림 없음을 확인했다.
  5. 대화 캡처 — 찍지 않았다. 위 실제 요청 발췌로 대신한다.
- 공개한 대표 화면 — [배포 전](screenshots/2026-11-26-deploy-full-sentences/before-desktop-lab.png) · [배포 후](screenshots/2026-11-26-deploy-full-sentences/after-desktop-lab.png) · [배포 후 모바일 돌아보기](screenshots/2026-11-26-deploy-full-sentences/after-mobile-reflect.png) · [배포 후 결과물](screenshots/2026-11-26-deploy-full-sentences/after-desktop-plan.png)
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-deploy-full-sentences/`. 사이트 저장소 `8a23d58`.
- 푸시 — 사용자 요청에 따라 과제 저장소 main을 origin에 푸시했다.

## 2026-11-26-writing-coach

- 실제 요청 — “예시를 어떻게 하는지 어디에 보내는지 예시 문장을 통째로 제시하는 게 아니라 이런 식으로 쓰라는 지도 및 조언처럼 해줘. 왜냐하면 이용자들이 생각안하고 이 칩들을 바로 선택해서 제출할 수 있거든. 그리고 피드백 대화시 피드백을 통해 내 글을 직접 고칠 수 있어야 하는데 이 단계에서는 고칠 수 있는 방식이 이 창 안에서는 없어. 즉, 피드백 대화를 통해 내가 작성한 글을 다시 수정할 수 있는 단계로 넘어갈 수 있어야 해. 다시 위로 올라가서 수정하는건 다소 불편하거든”
- 변경
  1. 눌러 넣는 문장 칩을 모두 없애고 읽는 조언 목록(`.tips`)으로 바꿨다. 돌아보기는 원인 갈래 5개(시설·돈·제도·안전·자연)마다 무엇을 떠올릴지, 질문·조사는 글 종류별로 질문을 만드는 방향 3개와 ‘이야기가 던진 질문’(참고용 글, 누를 수 없음), 결과물은 칸마다 쓰는 조언을 보인다. ‘어디에 보내는지’는 문장 대신 그 이야기의 관련 기관 목록(예: 주민·투발루 정부·기후재정 지원국·국제기구)을 보여 주고 고르게 했다. 이전 작업에서 문장 틀용으로 만든 주제 낱말·자료 이름·기관 고르기 함수와 클릭 처리 코드는 지웠다.
  2. 피드백 대화에 ‘피드백 보며 내 글 고치기’ 버튼을 두고, 누르면 창이 열린다. 왼쪽(모바일은 위쪽, 화면 높이의 32%까지)에 마지막 피드백, 오른쪽에 글의 모든 칸이 있고 글자 수도 바로 갱신된다. ‘고친 글 다시 보여 주기’를 누르면 창을 닫고 고친 글로 다시 피드백을 요청한다. 닫으면 결과물 화면이 고친 글로 다시 그려지고 피드백 대화 위치로 돌아온다. 같은 칸이 화면에 두 개 생기므로 글자 수 표시는 모두 갱신하도록 바꿨다.
- 검증 — 새 `tools/check-feedback-edit.mjs`(PC·모바일 각 10항목: 창 열림, 피드백 표시, 4칸 편집, 글자 수 갱신, 화면 안 넘침, 닫은 뒤 반영·저장, 다시 보여 주기 요청에 고친 글 포함, JS 오류 없음) ALL PASS. `check-genre-writing`(칩 없음·조언 표시로 항목 교체)·`check-min-length`·`check-no-nickname` ALL PASS, `npm run validate` PASS. `check-no-nickname`은 Playwright 브라우저가 없어 처음엔 실행되지 않았고, 설치된 Chrome(`PW_CHROME`)을 쓰도록 고쳐 다시 돌렸다.
- 화면 — `app/tools/capture-coach.mjs`로 시오네·신문 기사 예시 글과 예시 피드백(선생님·시오네 두 마디, 실제 AI 응답 아님)을 넣어 같은 조건에서 촬영. 원본 `local-assets/screenshots/2026-11-26-writing-coach/`(데스크톱 1440×900, 모바일 780×1688). 전 8장, 후 10장(고치기 창은 새 화면이라 후만 있음). 처음 찍은 모바일 고치기 창에서 머리의 ‘닫기’가 가로로 늘어나고 아래 버튼 글자가 두 줄로 깨져 고친 뒤 후 화면을 다시 찍었다. 다시 찍은 화면을 열어 잘림·가림이 없음을 확인했다. 질문·조사 화면은 전후 기준 요소가 달라(전: 묻기 칸, 후: 조언 목록) 스크롤 위치가 다르다.
- 공개한 대표 화면 — [전 결과물](screenshots/2026-11-26-writing-coach/before-desktop-plan.png) · [후 결과물](screenshots/2026-11-26-writing-coach/after-desktop-plan.png) · [전 돌아보기](screenshots/2026-11-26-writing-coach/before-mobile-reflect.png) · [후 돌아보기](screenshots/2026-11-26-writing-coach/after-mobile-reflect.png) · [전 질문·조사](screenshots/2026-11-26-writing-coach/before-desktop-lab.png) · [후 질문·조사](screenshots/2026-11-26-writing-coach/after-desktop-lab.png) · [전 피드백](screenshots/2026-11-26-writing-coach/before-mobile-review.png) · [후 피드백](screenshots/2026-11-26-writing-coach/after-mobile-review.png) · [고치기 창](screenshots/2026-11-26-writing-coach/after-desktop-review-edit.png) · [고치기 창 모바일](screenshots/2026-11-26-writing-coach/after-mobile-review-edit.png)
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `app/dist/app.js`, `app/dist/style.css`, `app/tools/check-feedback-edit.mjs`(새로), `app/tools/capture-coach.mjs`(새로), `app/tools/check-genre-writing.mjs`, `app/tools/check-min-length.mjs`, `app/tools/check-no-nickname.mjs`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-writing-coach/`.
- 배포 — 2026-11-26 `2026-11-26-deploy-writing-coach`에서 배포했다(사이트 `aef0709`).

## 2026-11-26-lesson-guide

- 실제 요청 — “사이트의 수업안내 글은 말 그대로 이 앱에서 어떻게 진행되는지를 알려주는 소개글이어야 해. ai대화설정, 안전장치, 공감을 다루는 방법, 12명을 모두 다루려면과 같은 내용은 이 수업 안내와 관련이 없어. 수정해줘”
- 추가 지시 — “yolo 모드로 전환”. 추가 확인 없이 수정·검증·기록·로컬 커밋까지 진행한다고 안내했다.
- 변경 이유와 내용 — 교사 운영·기술 설명 대신 학생이 앱에서 진행하는 활동을 소개하도록 수업안내 전체를 정리했다. 1차시 인물 선택·세 장면 대화·돌아보기, 2차시 글 형식 선택·질문·자료 조사, 3차시 글쓰기·피드백을 보며 수정·제출·갤러리 순으로 설명한다. AI 설정·안전장치·12명 배분·공감 지도·평가 항목과 기록 삭제 버튼을 안내에서 제거하고 게임 시작·캐릭터 고르기로 연결했다.
- 검증 — http://127.0.0.1:4173/ 수업 안내를 빈 브라우저 기록에서 열어 데스크톱·모바일 실제 화면 촬영. 삭제한 네 제목 없음, 가로 넘침 없음, JS 오류 없음, 캐릭터 고르기 → 열두 명의 하루 이동 PASS. npm run validate PASS(12명·47장면·94선택·96경로). 정적 소개글이므로 별도 입력 오류 상태는 없으며 기존 API 오류 상태는 이번 문구 수정의 확인 대상이 아니다.
- 원본 — local-assets/screenshots/2026-11-26-lesson-guide/. 데스크톱 viewport 1440×900, 모바일 viewport 390×844·배율 2, 전체 페이지 PNG. 전후 네 이미지를 각각 직접 열어 올바른 수업안내 화면, 문구 변경, 잘림·버튼 가림 없음 확인. 실제 PNG 크기는 아래 기록.
- 공개 대표 — [PC 전](screenshots/2026-11-26-lesson-guide/before-desktop.png) · [PC 후](screenshots/2026-11-26-lesson-guide/after-desktop.png) · [모바일 전](screenshots/2026-11-26-lesson-guide/before-mobile.png) · [모바일 후](screenshots/2026-11-26-lesson-guide/after-mobile.png).
- 재시도 — 촬영 도구 생성 및 수정 명령에서 app/ 작업 폴더에 app/ 경로를 중복해 첫 실행 실패. 경로를 바로잡았다. 수정 전 화면을 after로 촬영한 1장은 failed-before-edit-desktop.png로 별도 보존하고 실제 수정 후 다시 촬영·검증했다.
- 대화 화면 — 실제 대화 창 캡처 접근은 확인하지 못했으며 캡처 대기. 위 실제 발췌를 기록했고 대화 증거 이미지를 합성하지 않았다.
- 변경 파일 — app/dist/app.js, app/tools/capture-guide.mjs, PROMPTS.md, CHECKLIST.md, screenshots/2026-11-26-lesson-guide/.
- 배포 — 이번 작업은 로컬 수정·검증·커밋까지 수행. 배포 사이트 반영 및 공개 GitHub 표 확인은 미실시.

## 2026-11-26-deploy-writing-coach

- 실제 요청 — “커밋 푸시 배포해줘”
- 진행 기록
  1. 배포 전 라이브 촬영 — `capture-coach.mjs --url https://onischool.net/anotherday/`(예시 글·예시 피드백, AI 연결 상태만 모의). `before-*`에 눌러 넣는 예시 칩이 보이고 고치기 창은 없다(8장).
  2. 배포 — `npm run validate` PASS, `node sync-onischool.cjs`(바뀐 파일 app.js·style.css·index.html), 배포본이 과제 저장소와 같음(cmp)을 확인하고 onischool-release `aef0709`를 origin main에 푸시. 새 해시 `app.js?v=951caf9f28`, 약 45초 뒤 반영.
  3. 라이브 검증 — `check-feedback-edit`·`check-genre-writing`·`check-min-length`·`check-no-nickname`를 라이브 주소로 돌려 모두 ALL PASS.
  4. 배포 후 촬영 — 원본 `local-assets/screenshots/2026-11-26-deploy-writing-coach/`(데스크톱 1440×900·모바일 780×1688, 후 10장). after-desktop-plan(칸별 조언)·after-mobile-review-edit(피드백과 칸이 함께 보이는 고치기 창)를 열어 잘림·가림 없음을 확인했다.
  5. 대화 캡처 — 찍지 않았다. 위 실제 요청 발췌로 대신한다.
- 공개한 대표 화면 — [배포 전](screenshots/2026-11-26-deploy-writing-coach/before-desktop-plan.png) · [배포 후](screenshots/2026-11-26-deploy-writing-coach/after-desktop-plan.png) · [고치기 창](screenshots/2026-11-26-deploy-writing-coach/after-desktop-review-edit.png) · [고치기 창 모바일](screenshots/2026-11-26-deploy-writing-coach/after-mobile-review-edit.png)
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-deploy-writing-coach/`. 사이트 저장소 `aef0709`.
- 푸시 — 사용자 요청에 따라 과제 저장소 main을 origin에 푸시했다.

- PNG 크기: after-desktop.png: 1440×900
- PNG 크기: after-mobile.png: 780×2894
- PNG 크기: before-desktop.png: 1440×1138
- PNG 크기: before-mobile.png: 780×4254
- 추가 요청: 커밋 푸시 배포까지 완료해줘. 배포 및 원격 푸시 진행.
- 배포 완료 — 추가 요청에 따라 사이트 저장소 032417d를 origin/main에 푸시. 실제 https://onischool.net/anotherday/ 에서 데스크톱·모바일 수업안내 문구 및 캐릭터 목록 이동 PASS. 라이브 두 PNG도 각각 직접 열어 잘림·가림 없음을 확인했다. [배포 PC](screenshots/2026-11-26-lesson-guide/after-live-desktop.png), [배포 모바일](screenshots/2026-11-26-lesson-guide/after-live-mobile.png). 원본 동일 작업 폴더, 1440×900·780×2896. 앞의 배포 미실시 기록은 추가 요청 이전 상태다.
- 기록 재시도 — PNG 크기를 출력하는 Python 명령이 cp949 인코딩 오류로 실패해 python -X utf8로 재실행했다.

## 2026-11-26-character-diversity

- 실제 요청
  - “각 캐릭터들 이미지를 보았을 때 유사한 인물들이 많아 예를 들어 히잡을 착용한 캐릭터만 해도 4명이 되는데 이목구비도 흑인같은 경우 비슷한 인물들이 있어. 어떻게 보면 한 구역에 치중된 거 아닌가 싶은데 한번 검토해줘”
  - “일단 a방향으로 진행하도록 하자” (1단계로 아침 대표 이미지와 얼굴 썸네일을 먼저 수정·검토한 뒤 확정된 외모로 낮·저녁 상황 이미지 맞춤)
  - “2번으로 진행” (겹치는 인물 확대 수정)
  - “그리고 람 같은 경우 실사가 아니라 그림같은 느낌이야. 캐릭터들을 보고 실사보다 그림처럼 느껴지는 경우를 검토해서 더 실제 인물처럼, 배경도 실제처럼 다듬을 필요가 있어”
- 검토 및 변경 이유
  1. **복장(히잡·머릿수건) 중복 해소**: 기존 1차 실사풍 이미지는 여학생 5명(호단·라마·암나·누르·마리암)과 남성 1명(아시프)까지 총 6명이 머리에 스카프/히잡을 두르고 있어 목록에서 실루엣이 겹쳤다. 집 안 방에 있는 **마리암(아프가니스탄)**은 붉은 숄을 어깨에 걸치고 검은 반묶음 웨이브 머리가 드러나게 했고, **암나(수단)**는 보라색 타르하를 어깨에 두르고 자연스러운 짧은 아프로 퍼프 번(양쪽 묶음 머리)이 드러나게 했으며, **아시프(파키스탄)**는 청록 스카프를 목에 걸고 땀에 젖은 검은 머리카락이 보이게 해 머릿수건 착용 인물을 3명(호단·라마·누르)으로 줄였다.
  2. **인종·권역별 이목구비·헤어·표정 차별화**:
     - 흑인 5명: **그라스(콩고)**는 가르마를 탄 짧은 아프로 헤어와 또렷한 광대·단호한 옆모습으로, **나데주(아이티)**는 둥근 볼과 호박색 리본 양갈래 땋은 머리·환한 미소로, **호단(소말리아)**은 동아프리카 특유의 갸름한 얼굴형과 높은 콧대·파랑/황금빛 가르바사르로, **암나(수단)**는 나일계 특유의 깊은 흑단빛 피부와 둥근 이마·퍼프 번 헤어로, **코피(가나)**는 짧은 페이드 컷과 환하게 웃는 소년 얼굴·톱니바퀴 스케치 공책으로 서로 완전히 다른 인물로 구분했다.
     - 남아시아·동남아: **누르(로힝야)**는 동남아/미얀마 접경의 부드러운 턱선과 눈매·타나카 분장·한쪽 팔에 낀 교과서로 **루파(방글라데시)**와 구도와 얼굴을 분리했다.
  3. **다큐멘터리 실사 사진 질감 강화**: 기존에 2D 일러스트를 원본 참조(`image-to-image`)로 삼아 생성하면서 **람(카타르)**, **시오네(투발루)**, **루파(방글라데시)**, **라마(가자)** 등에 남아 있던 디지털 페인팅 느낌(에어브러시 피부, 그려진 듯한 배경 빌딩·나뭇잎·수면)을 없애고 12명 모두 실제 35mm 다큐멘터리 카메라 촬영 질감(자연스러운 피부 결·모공·실제 직물과 광학 아웃포커싱 배경)으로 재생성했다.
  4. **후처리(콩고 X·얼굴 썸네일 12장)**: `app/tools/paint-congo-x.py`의 좌표를 새 콩고 집 회벽(`cx=135, cy=530, r=36`)에 맞춰 붉은 페인트 X를 칠했고, `app/tools/make-faces.py`의 12명 얼굴 좌표를 새로 재어 360×360 `-face.webp` 12장을 생성했다. 캐시 버전(`ART_V`)과 `index.html` 프리로드 주소를 `20261126-diversity`로 갱신했다.
- 변경 파일 — `app/dist/assets/characters/*.webp`(전신 12장 + 얼굴 12장), `app/dist/app.js`, `app/dist/index.html`, `app/tools/make-faces.py`, `app/tools/paint-congo-x.py`, `app/design/characters.md`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-character-diversity/`.
- 검증
  - `node validate.cjs` → `PASS: 12 unique scenarios, 47 scenes, 94 choices, 96 complete choice paths; branched slots 13 ...`
  - 12명 얼굴 밀착 시트(`local-assets/photoreal-characters/diversity-20261126/faces-sheet.jpg`)와 앱 데스크톱·모바일 캡처 12장을 각각 직접 열어 얼굴 중심 정렬, 히잡 비중 축소, 흑인·남아시아 인물 간 이목구비 차별화, 람·시오네 등의 실사 질감, 그라스 집 벽의 빨간 X(데스크톱 3:4 및 모바일 16:9 배너 모두 노출), 글자·버튼 잘림 없음을 확인했다.
- 화면 — 로컬 `http://127.0.0.1:4173/`, AI 차단, 데스크톱 1440×900·모바일 780×1688. 원본 PNG는 `local-assets/screenshots/2026-11-26-character-diversity/`, 생성 원본 PNG 12장은 `local-assets/photoreal-characters/diversity-20261126/`, 직전 WebP 백업은 `local-assets/photoreal-characters/before-diversity-20261126/`에 보관했다.
- 공개한 대표 화면 — [전 목록](screenshots/2026-11-26-character-diversity/before-desktop-atlas.png) · [후 목록 상단](screenshots/2026-11-26-character-diversity/after-desktop-atlas.png) · [후 목록 하단](screenshots/2026-11-26-character-diversity/after-desktop-atlas-bottom.png) · [전 모바일 목록](screenshots/2026-11-26-character-diversity/before-mobile-atlas.png) · [후 모바일 목록](screenshots/2026-11-26-character-diversity/after-mobile-atlas.png) · [후 모바일 하단](screenshots/2026-11-26-character-diversity/after-mobile-atlas-bottom.png) · [후 홈](screenshots/2026-11-26-character-diversity/after-desktop.png) · [후 그라스](screenshots/2026-11-26-character-diversity/after-desktop-congo.png) · [후 람](screenshots/2026-11-26-character-diversity/after-desktop-qatar.png)
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 남은 일 — 1단계 아침 대표 이미지에 대한 사용자 확인 후, 2단계로 낮·저녁 상황별 이미지(`assets/scenes/`)의 인물 외모·복장 일관성 맞춤 및 배포 진행.
- 원격 완료 — 과제 저장소 5070906 및 분리 커밋 e48c791을 origin/main에 푸시했다. 같은 app.js에 동시 진행된 캐릭터 캐시·조사 기록 변경이 최초 커밋에 섞인 것을 확인하여, 작업 폴더의 다른 변경은 보존하고 Git 인덱스만 검증한 배포본으로 분리했다. 이력 수정·강제 푸시는 하지 않았다.
- 공개 표 확인 — 로그인 없는 GitHub CHECKLIST.md 요청 HTTP 200, HTML table 및 이번 수업안내 행 존재 확인. 배포·화면 검증 완료. 대화 창 캡처는 여전히 대기 상태다.

## 2026-11-26-no-question-field

- 실제 요청 — “내가 알아볼 질문이 필요가 없어. 왜냐하면 밑에 이미 질문을 물어보고 ai와 대화하기를 하잖아. 이 부분 수정이 필요한거야.” (질문하고 알아보기 화면 캡처 첨부)
- 변경
  1. 질문·조사의 ‘내가 알아볼 질문’ 칸을 없앴다. 조언 목록 바로 아래에 자료와 AI 묻기가 이어진다. 그 칸을 전제로 한 ‘내 질문에 답해 줘’ 빠른 칩도 없앴다.
  2. 결과물로 넘어갈 때 질문 칸 검사를 빼고 ‘알게 된 것’만 검사한다.
  3. 학생이 AI에게 물은 말을 차례대로 `fields.question`에 저절로 기록한다. 결과물 화면 요약, 완성 화면의 탐구 과정, 갤러리 크게 보기에는 ‘내가 물어본 것’으로 보이고, 기록이 없으면 그 줄을 숨긴다. AI 조사 도우미·피드백 지침에는 ‘학생이 물어본 것’으로 넘긴다. 갤러리에 이미 제출된 글의 질문도 같은 이름으로 보인다.
- 검증 — 새 `tools/check-ask-record.mjs`(아이티·정책 제안서: 질문 칸 없음, 조언이 AI 묻기 위, 두 질문이 차례대로 기록, 알게 된 것만 채우면 결과물로 이동, 결과물에 ‘내가 물어본 것’, JS 오류 없음) ALL PASS. `check-genre-writing`(질문 칸·‘내 질문에 답해 줘’ 칩 없음 항목 추가)·`check-min-length`(질문 칸 항목 교체)·`check-feedback-edit`·`check-no-nickname` ALL PASS, `npm run validate` PASS.
- 화면 — `capture-coach.mjs --out local-assets/screenshots/2026-11-26-no-question-field`로 전후 각 10장(데스크톱 1440×900·모바일 780×1688). 전 촬영 첫 실행에서 마지막 한 장이 페이지 로딩 대기 시간 초과로 실패해 그 장만 다시 찍었다. after-desktop-lab·after-mobile-lab을 열어 질문 칸이 없고 조언 → 자료 열어 보기 → AI 묻기 순서임을 확인했다.
- 공개한 대표 화면 — [전](screenshots/2026-11-26-no-question-field/before-desktop-lab.png) · [후](screenshots/2026-11-26-no-question-field/after-desktop-lab.png) · [전 모바일](screenshots/2026-11-26-no-question-field/before-mobile-lab.png) · [후 모바일](screenshots/2026-11-26-no-question-field/after-mobile-lab.png)
- 대화 캡처 — 사용자가 첨부한 화면 외에는 찍지 않았다(캡처 대기).
- 변경 파일 — `app/dist/app.js`, `app/dist/ai.js`, `app/tools/check-ask-record.mjs`(새로), `app/tools/check-genre-writing.mjs`, `app/tools/check-min-length.mjs`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-no-question-field/`.
- 배포 — 2026-11-26 `2026-11-26-deploy-no-question-field`에서 배포·검증했다(사이트 `ebc0e88`, 최종 `8b5d2cb`).

## 2026-11-26-scene-diversity

- 실제 요청
  - “상황별 장면 이미지도 다듬고 썸네일 이미지 및 다른 이미지들도 다 파악해서 수정된 내용에 맞게 업데이트 해줘”
  - “그리고 이에 맞게 페이지 히어로 섹션 이미지들도 다 변경되어야 해 / 그라스 집의 x표시도 집에 있는 x표시가 아니야. x표시는 없애자”
- 검토 및 변경 내용
  1. **그라스(콩고) 집 벽의 빨간 X 표시 제거**: 사용자 지시에 따라 아침 대표 이미지(`app/dist/assets/characters/congo.webp`)에서 합성했던 빨간 페인트 X를 없애고 원본 다큐멘터리 사진의 깨끗한 회벽으로 복원했으며, 얼굴 썸네일(`congo-face.webp`)도 다시 생성했다. 낮 장면(`congo-noon-a.webp`, `congo-noon-b.webp`)에서도 벽에 X 표시를 넣지 않고 깨끗한 외벽으로 생성했다.
  2. **12명 낮·저녁 상황별 장면 이미지 35장 전량 재생성(`app/dist/assets/scenes/*.webp`)**: 새로 확정된 12명 대표 초상 원본(`local-assets/photoreal-characters/diversity-20261126/<id>.png`)을 참조 이미지(`inline_data`)로 넣어 35장 모두 동일한 인물 외모·복장·헤어스타일·35mm 다큐멘터리 사진 질감으로 재제작했다(900×1200, WebP 품질 76).
     - **암나(수단)**: 낮 A·낮 B·저녁 3장 모두 히잡 없이 양쪽 아프로 퍼프 번 헤어와 어깨에 두른 보라색 타르하 숄, 깊은 흑단빛 피부로 통일(`sudan-noon-b` 초안의 배경 천막 로고는 로고 없는 무지 흰 천막으로 재생성해 제거).
     - **마리암(아프가니스탄)**: 낮(귓속말)·저녁(사촌 언니 통화) 2장 모두 히잡 없이 반묶음 웨이브 머리와 어깨에 걸친 붉은 숄로 통일.
     - **그라스(콩고)**: 낮 A·낮 B·저녁 3장 모두 가르마를 탄 짧은 자연 아프로 헤어와 장미색·금색 왁스 프린트 원피스, X 표시 없는 집 외벽으로 통일.
     - **아시프(파키스탄)**: 낮·저녁 A·저녁 B 3장 모두 머리 스카프 없이 땀에 젖은 검은 머리카락과 목에 두른 청록 스카프로 통일(`pakistan-evening-a` 선풍기 중앙의 작은 글자 제거).
     - **호단(소말리아)·누르(로힝야)·나데주(아이티)·코피(가나)·람(카타르)·루파(방글라데시)·시오네(투발루)·라마(가자)**: 모두 새로 바뀐 대표 초상의 얼굴 골격·피부 톤·의상과 일치하고 디지털 페인팅 느낌이 없는 실제 다큐멘터리 사진 질감으로 35장 전량 교체(`tuvalu-evening-ab` 식탁 위 종이에 인쇄된 글자가 나온 시안은 완전한 무지 백지로 재생성해 해결).
  3. **모바일 16:9 배너 크롭(`SCENE_ART` `pos`) 전수 검수 및 히어로 앨범 연동**: 35장의 모바일 16:9 배너 밀착 시트(`local-assets/scene-images/diversity-20261126/mobile-banners-sheet.jpg`)를 만들어 머리나 핵심 소품이 잘리지 않도록 `app/dist/app.js`의 `SCENE_ART` `pos` 값을 조정했다. 캐시 버전(`ART_V`)과 `app/dist/index.html`의 히어로 `<link rel="preload">` 4개를 `20261126-diversity-all`로 올려 홈 히어로 앨범 12장·목록·뽑기 썸네일·장면 화면이 모두 새 이미지를 불러오도록 동기화했다.
- 변경 파일 — `app/dist/assets/scenes/*.webp`(35장), `app/dist/assets/characters/congo.webp`, `app/dist/assets/characters/congo-face.webp`, `app/dist/app.js`, `app/dist/index.html`, `app/tools/check-hero-album.mjs`(`PW_CHROME` 지원), `app/design/characters.md`, `app/design/scene-images-group-b.md`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-scene-diversity/`.
- 검증
  - `node validate.cjs` → `PASS: 12 unique scenarios, 47 scenes, 94 choices, 96 complete choice paths; branched slots 13 ...` (35장 WebP 파일 존재 및 문법 검증 통과)
  - `node tools/check-hero-album.mjs` → `PASS` (홈 히어로 섹션 12명 전체 노출, 반복 이음 오차 0px, 텍스트·사진 높이 차이 0px, 7개 해상도 가로 넘침·겹침 없음, JS 오류 0건)
  - 35장 16:9 모바일 배너 시트와 데스크톱·모바일 전후 캡처 16장 및 히어로 4개 구간(`phase-0~3`) 화면을 각각 직접 열어 인물 외모 일관성, 그라스 집 X 표시 제거, 글자·버튼 잘림 없음을 확인했다.
- 화면 — 로컬 `http://127.0.0.1:4174/`, AI 차단, 데스크톱 1440×900·모바일 780×1688. 원본 PNG는 `local-assets/screenshots/2026-11-26-scene-diversity/`, 생성 원본 PNG 35장은 `local-assets/scene-images/diversity-20261126/`, 직전 장면 WebP 백업은 `local-assets/scene-images/before-diversity-20261126/`에 보관했다.
- 공개한 대표 화면 — [암나 낮 A 전](screenshots/2026-11-26-scene-diversity/before-desktop-sudan-noon-a.png) · [후](screenshots/2026-11-26-scene-diversity/after-desktop-sudan-noon-a.png) · [모바일 후](screenshots/2026-11-26-scene-diversity/after-mobile-sudan-noon-a.png) · [그라스 아침(X 제거)](screenshots/2026-11-26-scene-diversity/after-desktop-congo-morning.png) · [그라스 낮 A 전](screenshots/2026-11-26-scene-diversity/before-desktop-congo-noon-a.png) · [후(X 제거)](screenshots/2026-11-26-scene-diversity/after-desktop-congo-noon-a.png) · [모바일 후](screenshots/2026-11-26-scene-diversity/after-mobile-congo-noon-a.png) · [마리암 낮 전](screenshots/2026-11-26-scene-diversity/before-desktop-afghanistan-noon.png) · [후](screenshots/2026-11-26-scene-diversity/after-desktop-afghanistan-noon.png) · [모바일 후](screenshots/2026-11-26-scene-diversity/after-mobile-afghanistan-noon.png) · [호단 낮 전](screenshots/2026-11-26-scene-diversity/before-desktop-somalia-noon.png) · [후](screenshots/2026-11-26-scene-diversity/after-desktop-somalia-noon.png) · [람 낮 전](screenshots/2026-11-26-scene-diversity/before-desktop-qatar-noon.png) · [후](screenshots/2026-11-26-scene-diversity/after-desktop-qatar-noon.png) · [모바일 후](screenshots/2026-11-26-scene-diversity/after-mobile-qatar-noon.png) · [히어로 앨범](screenshots/2026-11-26-scene-diversity/phase-3-desktop-aligned.png)
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 배포 — 2026-11-26 `2026-11-26-deploy-character-diversity`에서 배포했다(사이트 `8b5d2cb`).

## 2026-11-26-deploy-character-diversity

- 실제 요청 — “커밋 푸시 배포”
- 진행 기록
  1. 배포 전 라이브 촬영 — `https://onischool.net/anotherday/`, 캐릭터 목록·그라스 낮 A·암나 낮 A·람 낮 장면 데스크톱(1440×900)·모바일(780×1688) 8장(`local-assets/screenshots/2026-11-26-deploy-character-diversity/before-*`). 모바일 목록 첫 시도는 30초 타임아웃이 발생해 바로 재실행하여 확보했다. 배포 전 그라스 낮 A에는 땋은 머리와 집 벽의 빨간 X가, 암나 낮 A에는 보라색 히잡이, 람 낮에는 예전 그림풍 이미지가 남아 있음을 확인했다.
  2. 배포 — `app/`에서 `node validate.cjs` PASS 후 `node sync-onischool.cjs`(66개 파일 동기화). 바뀐 파일은 `app.js`, `index.html`, `congo.webp`, `congo-face.webp`, `assets/scenes/*.webp` 35장(총 39개 파일). 사이트 저장소 `onischool-release`에서 `node --check anotherday/app.js` 통과 후 `8b5d2cb` 커밋 및 `origin main` 푸시. 새 해시 `app.js?v=92392f2baf`.
  3. 라이브 검증 — Cloudflare Pages에 `app.js?v=92392f2baf` 반영 확인. `node tools/check-hero-album.mjs https://onischool.net/anotherday/` 실행 → 12명 전체 노출, 반복 이음 오차 0px, 텍스트·사진 높이 정렬 오차 0px, 7개 화면 폭 넘침·겹침 없음, JS 오류 0건 PASS.
  4. 배포 후 라이브 촬영 — 같은 조건으로 `after-*` 8장 및 히어로 앨범 4개 구간(`hero/phase-0~3-desktop-aligned.png`) 촬영. 첫 `after-desktop-congo-noon-a.png`는 원격 이미지 다운로드 중 쉬머 상태에서 찍혀 바로 재촬영해 이미지 로드를 확인했다. 모든 이미지를 직접 열어 그라스 집 벽 X 제거·아프로 헤어, 암나 퍼프 번 헤어·어깨 숄, 람 다큐멘터리 실사 질감, 모바일 16:9 배너 및 원형 얼굴 썸네일이 잘림·가림 없이 표시됨을 확인했다.
  5. 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 공개한 대표 화면 — [배포후 목록](screenshots/2026-11-26-deploy-character-diversity/after-desktop-atlas.png) · [배포후 모바일 목록](screenshots/2026-11-26-deploy-character-diversity/after-mobile-atlas.png) · [그라스 낮 전](screenshots/2026-11-26-deploy-character-diversity/before-desktop-congo-noon-a.png) · [그라스 낮 후](screenshots/2026-11-26-deploy-character-diversity/after-desktop-congo-noon-a.png) · [그라스 낮 모바일 후](screenshots/2026-11-26-deploy-character-diversity/after-mobile-congo-noon-a.png) · [암나 낮 전](screenshots/2026-11-26-deploy-character-diversity/before-desktop-sudan-noon-a.png) · [암나 낮 후](screenshots/2026-11-26-deploy-character-diversity/after-desktop-sudan-noon-a.png) · [암나 낮 모바일 후](screenshots/2026-11-26-deploy-character-diversity/after-mobile-sudan-noon-a.png) · [람 낮 전](screenshots/2026-11-26-deploy-character-diversity/before-desktop-qatar-noon.png) · [람 낮 후](screenshots/2026-11-26-deploy-character-diversity/after-desktop-qatar-noon.png) · [람 낮 모바일 후](screenshots/2026-11-26-deploy-character-diversity/after-mobile-qatar-noon.png) · [히어로 앨범](screenshots/2026-11-26-deploy-character-diversity/phase-3-desktop-aligned.png)
- 변경 파일 — `CHECKLIST.md`, `PROMPTS.md`, `screenshots/2026-11-26-deploy-character-diversity/`. 사이트 저장소 `8b5d2cb`.
- 푸시 — 사용자 요청에 따라 과제 저장소 `origin main`에 푸시했다.

## 2026-11-26-deploy-no-question-field

- 실제 요청
  - “이미지 수정이 완료 커밋 되면 배포하도록 하자”
  - “이미지 수정이 완료되었기 때문에 질문하기 피드백 대화 수정 작업을 읽어서 커밋 중단되었던 부분을 파악하여 다시 이어서 커밋해줘”
- 중단 지점 파악 — 이전 세션은 캐릭터 이미지 커밋(`e6b7d62`)을 확인한 뒤 사이트 저장소에 `ebc0e88`(질문 칸 제거·AI 질문 기록 + 그 시점 캐릭터 이미지)을 배포하고 라이브 검사 5개를 통과시켰다. 그러나 사용자가 이미지 작업이 끝날 때까지 기다리라고 해서 배포 후 화면 확인, 이 기록, CHECKLIST 배포 확인 칸 갱신은 하지 않은 채 멈췄다. 그 뒤 이미지 세션이 사이트 `8b5d2cb`로 최종 이미지를 배포하고 과제 저장소를 푸시했다(`3dfe828`은 이때 함께 원격에 올라감). 이번 작업은 남은 라이브 확인과 기록만 이어서 했다. 배포를 다시 하지는 않았다.
- 배포 상태 확인 — 사이트 저장소 `anotherday/app.js`·`ai.js`·`style.css`가 과제 저장소 `app/dist`와 같다(`cmp`). `index.html`은 배포 때 넣는 버전 해시만 다르다. 라이브 `app.js?v=92392f2baf`가 사이트 저장소 `index.html`과 같다.
- 라이브 검증 — `https://onischool.net/anotherday/`에서 `check-ask-record`·`check-feedback-edit`·`check-genre-writing`·`check-min-length`·`check-no-nickname` 5개 ALL PASS(`ebc0e88` 배포 직후 1회, 최종 `8b5d2cb` 상태에서 다시 1회).
- 화면 — 데스크톱 1440×900, 모바일 780×1688. `capture-coach.mjs`로 찍었다. `local-assets/screenshots/2026-11-26-deploy-no-question-field/`에 배포 전 `before-*` 10장, `ebc0e88` 배포 직후 `after-*` 10장(중간 단계 캐릭터 이미지라 대표 화면에서 뺌), 최종 사이트 `final-*` 10장을 보관했다. before-desktop-lab, final-desktop-lab, final-mobile-lab을 직접 열어 봤다. 배포 전에는 ‘내가 알아볼 질문(필수)’ 칸이 있었다. 배포 후에는 그 칸 없이 조언 → 자료 열어 보기 → AI 묻기로 이어지고, ‘내가 물어본 것은 저절로 기록돼요’ 안내와 새 시오네 사진이 보인다. 글자·버튼 잘림은 없었다.
- 공개한 대표 화면 — [배포 전](screenshots/2026-11-26-deploy-no-question-field/before-desktop-lab.png) · [배포 전 모바일](screenshots/2026-11-26-deploy-no-question-field/before-mobile-lab.png) · [배포 후](screenshots/2026-11-26-deploy-no-question-field/final-desktop-lab.png) · [배포 후 모바일](screenshots/2026-11-26-deploy-no-question-field/final-mobile-lab.png)
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`(질문 칸 없애기 행 배포 확인), `screenshots/2026-11-26-deploy-no-question-field/`. 사이트 저장소 `ebc0e88`(이후 `8b5d2cb`에 포함).

## 2026-11-26-image-loading-opt

- 실제 요청
  - “사이트 접속시 이미지 로딩이 걸리는데 해결방안은?”
  - “적용해서 커밋 푸시 배포해줘”
- 변경 이유 — 35mm 다큐멘터리 실사풍 교체 뒤 전체 WebP 59장 용량이 4,781.3KB(캐릭터+얼굴 24장 1,351.8KB, 장면 35장 3,429.4KB)에 달했고, 첫 화면 진입 시 히어로 앨범이 12장 전체 디코딩 완료까지 멈춰 있는 동시에 400ms 뒤 `preloadArt()`가 24장을 한꺼번에 요청해 초기 대역폭 경합이 발생했다. 또한 캐릭터 선택 시 해당 인물의 낮·저녁 분기 이미지 2~6장을 동시에 요청해 당장 필요한 장면 이미지 로딩이 늦어졌다.
- AI에 추가로 내린 지시와 판단
  1. **실제 표시 해상도(2x 레티나) 맞춤 WebP 재인코딩(총 용량 44.6% 절감)**: 카드 표시 폭(최대 330~340px)의 2배 레티나 해상도에 맞춰 캐릭터 전신 12장은 `660×884`(`quality=68`), 얼굴 썸네일 12장은 `200×200`(`quality=74`), 상황별 장면 35장은 `660×880`(`quality=68`)으로 재인코딩해 전체 용량을 `4,781.3KB → 2,649.8KB`(캐릭터+얼굴 752.0KB, 장면 1,897.7KB, 평균 44.9KB/장)로 줄였다. `app/tools/make-faces.py`도 변경된 전신 이미지 폭에 비례(`img.width / 900.0`)하도록 보정했다.
  2. **히어로 앨범 상위 4장 즉시 시작 + 동시 2장 순차 배경 프리로드 큐(`enqueuePreload`)**: `mountHeroAlbum()`에서 12장 전체가 아니라 첫 화면에 보이는 상위 4장(`bangladesh`, `ghana`, `tuvalu`, `gaza`)만 디코딩되면 즉시 앨범 애니메이션을 시작(`ready=true`)하도록 바꾸고, 개별 이미지가 디코딩되는 즉시 `.art.is-loaded`를 부여해 쉬머 노출 시간을 줄였다. 초기 4장이 끝난 뒤에만 나머지 히어로 8장과 얼굴 썸네일 12장을 동시 요청 수 2개(`preloadActive < 2`)로 제한한 `enqueuePreload` 큐로 순차 로드한다.
  3. **도달 가능한 다음 단계 우선 장면 프리로드**: `preloadCaseScenes(id)`에서 모든 분기 이미지를 한꺼번에 요청하던 방식을 바꿔 현재 단계(`step`)와 바로 다음 단계(`step + 1`)의 도달 가능한 장면만 우선 프리로드하고 나머지 분기는 배경 큐에 넣었다. 특히 사용자가 `lock(c, n)`으로 선택지를 확정하는 즉시 다음 단계의 확정된 분기 장면(`sceneSrc(nextC, state.run.step + 1)`)을 `high` 우선순위로 프리로드해, 브리핑 카드를 읽고 ‘다음 장면 →’을 누를 때는 이미 디코딩이 끝나 있도록 했다.
  4. **캐시 버전 갱신 및 라이브 배포**: `ART_V`와 `app/dist/index.html`의 `<link rel="preload">` 4개를 `20261126-fast`로 올리고 `node sync-onischool.cjs`로 사이트 저장소(`onischool-release`)에 동기화해 커밋(`c647967`)·푸시했다.
- 변경 파일 — `app/dist/app.js`, `app/dist/index.html`, `app/tools/make-faces.py`, `app/dist/assets/characters/*.webp`(24장), `app/dist/assets/scenes/*.webp`(35장), `CHECKLIST.md`, `PROMPTS.md`, `screenshots/2026-11-26-image-loading-opt/`. 사이트 저장소 `c647967`.
- 검증
  - `node validate.cjs` 및 `node --check dist/app.js` → `PASS`
  - 로컬 및 라이브 `node tools/check-hero-album.mjs https://onischool.net/anotherday/` → `PASS` (12명 노출, 이음새 오차 0px, 텍스트·사진 높이 오차 0px, 7개 화면 폭 넘침·겹침 없음, JS 오류 0건)
  - 전후 화면 캡처(`local-assets/screenshots/2026-11-26-image-loading-opt/`의 `before-desktop.png` 1440×900, `before-mobile.png` 390×844, `after-desktop.png` 1440×900, `after-mobile.png` 390×844, `after-desktop-atlas.png` 1440×900, `after-mobile-atlas.png` 390×844, `after-desktop-scene.png` 1440×900, `hero/phase-0~3-desktop-aligned.png`)를 각각 직접 열어 화질 저하 없이 선명하게 렌더링되고 글자나 버튼 가림이 없음을 확인했다.
- 공개한 대표 화면 — [PC 전](screenshots/2026-11-26-image-loading-opt/before-desktop.png) · [PC 후](screenshots/2026-11-26-image-loading-opt/after-desktop.png) · [모바일 전](screenshots/2026-11-26-image-loading-opt/before-mobile.png) · [모바일 후](screenshots/2026-11-26-image-loading-opt/after-mobile.png) · [목록 PC](screenshots/2026-11-26-image-loading-opt/after-desktop-atlas.png) · [목록 모바일](screenshots/2026-11-26-image-loading-opt/after-mobile-atlas.png)
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.

## 2026-11-26-doc-layout

- 실제 요청 — “한글로 대답해. 지금 수정을 요구한건 돌아보기 활동에 대한 수정을 의미해. 그리고 신문기사와 편지, 정책제안서 제시했을 시 학생들이 작성한 글이 짤려서 보이거나 제대로 보이지 않는 경우가 있어. 레이아웃을 한번 살펴봐야해 특히 신문기사 같은 경우 사진 등의 이미지로 인해 학생이 작성한 기사가 잘 안보여. 인물 밑에 인물의 바람을 넣고 오른쪽에 학생이 작성한 기사 내용을 넣는게 레이아웃 배치가 맞아. 그리고 함께 생각해볼것은 밑에 제시하는게 좋아.”
- 살펴본 것 — 완성 화면과 갤러리 크게 보기에서 세 형식을 데스크톱 1440px·모바일 390px로 열고 가로 넘침을 재었다. 세 형식 모두 가로 넘침은 없었다. 신문 기사는 사진·본문·바람·함께 생각해 볼 것을 CSS 두 단(`column-count:2`)으로 흘려서, 학생 본문이 사진 밑 왼쪽 단에서 시작해 오른쪽 단 위로 이어졌다. 그래서 글이 중간에 끊긴 것처럼 보였다. 정책 제안서와 편지는 한 단이라 끝까지 보였다. 처음 찍은 문서 화면에서 윗부분이 가려진 것은 위에 붙은 메뉴 막대가 덮은 촬영 문제였다. 촬영 도구에서 메뉴 막대를 고정하지 않게 바꿔 다시 찍었다(`before-full-*`).
- 변경
  1. 신문 기사(`docArticle`)를 왼쪽 `np-side`(인물 사진과 그 아래 인물의 바람)와 오른쪽 `np-story`(학생 본문 한 단)로 나누었다. ‘함께 생각해 볼 것’은 그 아래 전체 폭으로 옮겼다. 그 다음이 팩트 체크다.
  2. 문서 폭에 맞추는 컨테이너 쿼리를 썼다. 문서 안쪽 폭이 520px 이하이면(모바일) 사진 → 바람 → 본문 → 함께 생각해 볼 것 차례로 쌓는다. 완성 화면은 왼쪽에 인물 그림이 있어 문서가 좁아도 두 칸이 유지된다.
  3. 옛 `np-cols` 두 단 규칙(화면·모바일·인쇄)을 지웠다.
- 검증
  - 새 `tools/check-doc-layout.mjs`: 1440px에서 학생 본문이 인물 오른쪽, 바람이 사진 아래, 본문 칸에는 학생 글만 있음, 함께 생각해 볼 것이 아래에 있음을 확인한다. 390px에서는 차례로 쌓이는지 확인한다. 세 형식 모두 가로 넘침이 없는지도 본다. 결과 ALL PASS.
  - `check-genre-writing`·`check-feedback-edit`·`check-ask-record`·`check-gallery-hearts` ALL PASS, `npm run validate` PASS. `check-gallery-hearts`가 Chrome 경로 설정(`PW_CHROME`)을 읽지 않아 처음에 실행 오류가 났다. 실행 줄만 고쳐 다시 돌렸다.
- 화면 — 새 `tools/capture-docs.mjs`로 찍었다(투발루 예시 글, 갤러리는 가짜 API). 문서 전체는 요소 캡처, 갤러리는 데스크톱 1440×900·모바일 780×1688이다. 원본은 `local-assets/screenshots/2026-11-26-doc-layout/`에 있다(`before-*` 12장, `before-full-*` 6장, `after-*` 12장). 다음 화면을 직접 열어 확인했다: after-desktop-article(676×1397), after-mobile-article(644×3960), after-desktop-gallery-article, after-desktop-policy, after-mobile-gallery-letter. 왼쪽에 사진과 바람, 오른쪽에 본문이 있고 함께 생각해 볼 것이 아래에 있다. 모바일은 차례로 쌓인다. 정책 제안서·편지는 잘림이 없었다. 갤러리 크게 보기에서는 본문이 짧으면 오른쪽 아래가 비어 보인다.
- 공개한 대표 화면 — [전](screenshots/2026-11-26-doc-layout/before-full-desktop-article.png) · [후](screenshots/2026-11-26-doc-layout/after-desktop-article.png) · [갤러리 전](screenshots/2026-11-26-doc-layout/before-desktop-gallery-article.png) · [갤러리 후](screenshots/2026-11-26-doc-layout/after-desktop-gallery-article.png) · [모바일 전](screenshots/2026-11-26-doc-layout/before-full-mobile-article.png) · [모바일 후](screenshots/2026-11-26-doc-layout/after-mobile-article.png)
- 확인할 것 — 요청의 “돌아보기 활동에 대한 수정”이 정확히 어느 부분을 가리키는지 사용자에게 다시 묻는다(이번 수정은 결과물 문서 배치에 한정).
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `app/dist/app.js`, `app/dist/style.css`, `app/tools/capture-docs.mjs`(새로), `app/tools/check-doc-layout.mjs`(새로), `app/tools/check-gallery-hearts.mjs`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-doc-layout/`.
- 배포 — 2026-11-26 `2026-11-26-deploy-doc-layout`에서 배포했다(사이트 `213807c`).

## 2026-11-26-deploy-doc-layout

- 실제 요청 — “커밋 푸시 배포해줘”
- 진행 기록
  1. 배포 전 라이브 촬영 — `capture-docs.mjs --url https://onischool.net/anotherday/`로 `before-*` 12장을 찍었다(데스크톱 1440×900·모바일 780×1688, 문서 전체 요소 캡처 포함).
  2. 배포 — `npm run validate` PASS 후 `node sync-onischool.cjs`(66개 파일)를 돌렸다. 사이트 저장소에 다른 세션의 `c647967`(WebP 경량화·프리로드)이 먼저 올라가 있었다. 그 변경은 과제 저장소 `76308c4`에도 들어 있어 동기화 차이가 이번 변경(`app.js`, `style.css`, `index.html` 버전 해시)뿐임을 확인했다. 되돌린 것은 없다. `node --check` 통과 후 `213807c` 커밋·푸시, 새 해시 `app.js?v=76c41f32ec`가 약 15초 뒤 반영됐다.
  3. 라이브 검증 — 실제 주소로 `check-doc-layout`·`check-genre-writing`·`check-feedback-edit`·`check-ask-record`·`check-gallery-hearts` 5개를 돌려 ALL PASS. 라이브 `style.css`에 `np-spread`가 있음을 확인했다.
  4. 배포 후 촬영 — 같은 조건으로 `after-*` 12장을 찍었다. 직접 연 화면은 after-desktop-article(676×1397), after-mobile-gallery-article(780×1688), before-desktop-gallery-article(1440×900)이다. 배포 전에는 본문이 사진 옆 단에서 바람·함께 생각해 볼 것과 섞여 있었다. 배포 후에는 왼쪽에 사진과 바람, 오른쪽에 본문 한 단, 아래에 함께 생각해 볼 것이 놓였다. 모바일은 차례로 쌓이고 잘림이 없었다.
- 원본 — `local-assets/screenshots/2026-11-26-deploy-doc-layout/`
- 공개한 대표 화면 — [배포 전 갤러리](screenshots/2026-11-26-deploy-doc-layout/before-desktop-gallery-article.png) · [배포 후](screenshots/2026-11-26-deploy-doc-layout/after-desktop-article.png) · [배포 후 모바일 갤러리](screenshots/2026-11-26-deploy-doc-layout/after-mobile-gallery-article.png)
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-deploy-doc-layout/`. 사이트 저장소 `213807c`.

## 2026-11-26-restore-reset

- 실제 요청 — “수정하면서 이전에 기록했던 캐릭터 내용을 초기화하는 기능이 사라졌어. 이는 복원이 필요해”
- 원인과 수정 — 수업안내 개편 때 기록 지우기 버튼을 함께 제거했다. 기존 clear 처리·확인창은 남아 있어 수업안내 하단에 ‘이 브라우저의 기록 지우기’를 복원했다. 다른 안내문은 유지한다.
- 검증 — tools/check-reset.mjs로 공개 예시 진행 기록(파키스탄), 완료 캐릭터 2명, 테스트용 하트 기기 번호를 별도 브라우저에 심었다. PC·모바일에서 삭제 취소 후 원본 기록 동일, 삭제 확인 후 run:null·completed:[], 새로고침 후 이어하기 없음·완료 0/12 표시, 하트 기기 번호 유지, JS 오류·가로 넘침 없음 PASS. 실제 사용자 기록이나 서버 제출물은 건드리지 않았다. npm run validate PASS(12명·47장면·94선택·96경로). 이 변경은 로컬 초기화 버튼 복원으로 네트워크 오류 상태는 관련 없음.
- 화면 — http://127.0.0.1:4173/ 수업 안내. 동일 예시 데이터·PC 1440×900·모바일 390×844 CSS(배율 2) 전후 캡처. 원본 local-assets/screenshots/2026-11-26-restore-reset/. 전후와 확인창·초기화 뒤 목록 PNG 각각 직접 열어 확인. 최초 확인창 촬영에 애니메이션 중간 상태와 모바일 전체 페이지 고정 요소 문제가 보여 after-check-*는 애니메이션을 끝내고 확인창·빈 기록 목록은 viewport로 재촬영했다. 최초 PNG는 덮어쓰지 않았다. 모바일 목록 아래의 로딩 전 이미지는 전체 페이지 촬영의 지연 로딩이며 빈 기록 0/12 표시는 정상이다.
- 공개 대표 — [PC 전](screenshots/2026-11-26-restore-reset/before-desktop.png) · [후](screenshots/2026-11-26-restore-reset/after-desktop.png) · [모바일 전](screenshots/2026-11-26-restore-reset/before-mobile.png) · [후](screenshots/2026-11-26-restore-reset/after-mobile.png) · [확인창](screenshots/2026-11-26-restore-reset/after-check-mobile-confirm.png).
- 실행 재시도 — 최초 PowerShell 검색 문자열 따옴표 오류를 고쳐 재실행. after-check 실행 위치를 잘못 지정해 모듈을 찾지 못한 뒤 app/에서 다시 실행해 PASS.
- 대화 캡처 — 실제 대화 창 캡처는 미확보, 캡처 대기. 위 실제 발췌로 기록하며 증거를 합성하지 않았다.
- 변경 파일 — app/dist/app.js, app/tools/check-reset.mjs, PROMPTS.md, CHECKLIST.md, screenshots/2026-11-26-restore-reset/.
- 배포 — 기존 배포 승인 범위에 따라 사이트 bb106a7을 origin/main에 푸시. 실제 사이트 검증은 아래 추가 기록.

- PNG 크기: after-check-desktop-confirm.png: 1440×900
- PNG 크기: after-check-desktop-empty.png: 1440×900
- PNG 크기: after-check-desktop.png: 1440×900
- PNG 크기: after-check-mobile-confirm.png: 780×1688
- PNG 크기: after-check-mobile-empty.png: 780×1688
- PNG 크기: after-check-mobile.png: 780×3014
- PNG 크기: after-desktop-confirm.png: 1440×900
- PNG 크기: after-desktop-empty.png: 1440×1672
- PNG 크기: after-desktop.png: 1440×900
- PNG 크기: after-mobile-confirm.png: 780×3014
- PNG 크기: after-mobile-empty.png: 780×11470
- PNG 크기: after-mobile.png: 780×3014
- PNG 크기: before-desktop.png: 1440×900
- PNG 크기: before-mobile.png: 780×2894
- 라이브 검증 — https://onischool.net/anotherday/ 에서 같은 테스트를 PC·모바일 모두 실행해 취소 보존·초기화·새로고침·완료 0/12·하트 기기 번호 보존 ALL PASS. 라이브 안내·확인창·초기화 뒤 목록 6장도 각각 직접 열어 버튼·확인창·빈 기록 표시와 잘림 없음 확인. [배포 PC](screenshots/2026-11-26-restore-reset/after-live-desktop.png) · [배포 모바일](screenshots/2026-11-26-restore-reset/after-live-mobile.png). 라이브 PC 1440×900, 모바일 안내 780×3016, 확인창·목록 780×1688.

## 2026-11-26-chip-align

- 실제 요청 — “모바일에서 대화하고 칩을 선택할 때 텍스트 정렬이 이상해 두줄이상이 되면 왼쪽 정렬로 하면 되는데 지금은 띄어쓰기가 이상하게 정렬이 되고 있어 검토해줘”
- 원인 — 대화 칩(`<button class="chip">`)은 플렉스 상자이고, 모바일에서는 `justify-content:space-between`이다. AI 칩 글에 행동 표시 `*…*`(`<i>`)가 들어가면 칩 안의 글이 ‘행동’·‘말’·‘→’ 여러 조각으로 나뉜다. 각 조각이 따로 벌어지고 따로 줄바꿈되어, 왼쪽에 “고개를 / 끄덕이며”가 좁은 칸으로, 오른쪽에 말이 다른 칸으로 놓였다. 시작 칩 24개(12명×2화면)는 모두 한 줄이라 증상이 없었고, 대화가 이어진 뒤 긴 칩에서 생겼다.
- 변경 — 칩 글을 `<span class="chip-t">`로 한 덩어리로 묶었다(`flex:1; text-align:left`). 화살표는 `<span class="chip-go">`로 따로 오른쪽에 둔다. 묻기 칩·피드백 칩은 글 한 조각이라 바꾸지 않았다.
- 검증 — 새 `tools/capture-chat-chips.mjs`로 긴 칩 3개(행동 표시 + → 칩 2개, 일반 칩 1개)를 넣은 파키스탄 대화를 찍었다. 칩마다 자식 조각 수도 재었다(전 3개 → 후 2개, 글 1 + 화살표 1). `check-opening-chips`(Chrome 경로 설정 `PW_CHROME`을 읽게 실행 줄 수정) 24개 PASS, `check-feedback-edit`·`check-ask-record`·`check-doc-layout` ALL PASS, `npm run validate` PASS.
- 화면 — 데스크톱 1440×900, 모바일 780×1688. 원본은 `local-assets/screenshots/2026-11-26-chip-align/`에 있다. before/after-mobile-long과 before/after-desktop-long을 직접 열어 봤다. 수정 전 모바일은 행동 표시가 왼쪽 좁은 칸에 세로로 끊겨 있었다. 수정 후에는 “고개를 끄덕이며 그럼 오늘은 학교에 가지 말고 / 어머니를 도와 물을 길어 올게요”처럼 한 문단으로 왼쪽 정렬되고 화살표만 오른쪽에 있다. 데스크톱도 행동과 말 사이 넓은 틈이 없어졌다.
- 공개한 대표 화면 — [모바일 전](screenshots/2026-11-26-chip-align/before-mobile-long.png) · [모바일 후](screenshots/2026-11-26-chip-align/after-mobile-long.png) · [데스크톱 전](screenshots/2026-11-26-chip-align/before-desktop-long.png) · [데스크톱 후](screenshots/2026-11-26-chip-align/after-desktop-long.png)
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `app/dist/app.js`, `app/dist/style.css`, `app/tools/capture-chat-chips.mjs`(새로), `app/tools/check-opening-chips.mjs`, `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-chip-align/`.
- 배포 — 2026-11-26 `2026-11-26-deploy-chip-align`에서 배포했다(사이트 `c0c1023`).

## 2026-11-26-deploy-chip-align

- 실제 요청 — “커밋 푸시 배포해줘”
- 진행 기록
  1. 배포 전 라이브 촬영 — `capture-chat-chips.mjs --ids pakistan --url https://onischool.net/anotherday/`로 `before-*` 4장을 찍었다(데스크톱 1440×900·모바일 780×1688).
  2. 배포 — `npm run validate` PASS 후 `node sync-onischool.cjs`를 돌렸다. 사이트 저장소에 다른 세션의 `bb106a7`(캐릭터 기록 초기화 버튼 복원)이 먼저 있었다. 같은 변경이 과제 저장소 `ce579c2`에 있어 동기화 차이가 칩 변경(`app.js` 1줄, `style.css` 3줄, `index.html` 버전 해시)뿐임을 확인했다. 되돌린 것은 없다. `node --check` 통과 후 `c0c1023` 커밋·푸시, 새 해시 `app.js?v=66ddee7e27`가 약 30초 뒤 반영됐다.
  3. 라이브 검증 — 라이브 `style.css`에 `chip-t` 규칙이 있다. `check-feedback-edit`·`check-ask-record`·`check-doc-layout` ALL PASS. `check-opening-chips`는 처음 두 번이 라이브 페이지 로딩 대기(`networkidle` 30초) 시간 초과로 중간에 멈췄다(16/24 통과 후, 그리고 첫 새로고침에서). 세 번째 실행에서 24/24 PASS였다. 칩 내용 오류는 없었다.
  4. 배포 후 촬영 — 같은 조건으로 `after-*` 4장을 찍었다. before-mobile-long과 after-mobile-long을 직접 열어 봤다. 배포 전에는 “고개를 / 끄덕이며”, “잠시 / 망설이다 / 가”가 왼쪽 좁은 칸에 따로 떨어져 있었다. 배포 후에는 행동 표시와 말이 한 문단으로 왼쪽 정렬되고 →만 오른쪽에 있다. 칩마다 조각 수는 글 1 + 화살표 1이다.
- 원본 — `local-assets/screenshots/2026-11-26-deploy-chip-align/`
- 공개한 대표 화면 — [배포 전 모바일](screenshots/2026-11-26-deploy-chip-align/before-mobile-long.png) · [배포 후 모바일](screenshots/2026-11-26-deploy-chip-align/after-mobile-long.png)
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `PROMPTS.md`, `CHECKLIST.md`, `screenshots/2026-11-26-deploy-chip-align/`. 사이트 저장소 `c0c1023`.

## 2026-11-26-paseo-capture-rule

- 실제 요청
  - “이 paseo 이 창도 윈도우캡쳐도구를 활용해서 캡쳐해서 작업폴더에 넣어줘. 어떤 도구를 통해서 어떻게 하고 있다는 걸 작업 영상에 스크린샷 몇개를 넣는 용도야”
  - “앞으로도 이런 paseo 작업 창들도 간혹 캡쳐해줘”
  - “캡쳐도 알아서 해서 넣어야 해. 작업기록 md에 추가해줘”
- 변경 이유와 한 일 — 과정 소개 영상(작업 영상)에서 어떤 도구(Paseo 3분할 멀티 에이전트 창: Codex · Claude Code · Antigravity CLI)로 어떻게 협업·검증하며 개발했는지를 시각적으로 보여 주기 위해, 사용자가 매번 따로 지시하지 않아도 에이전트가 주요 작업 단계마다 알아서 Paseo 작업 창을 캡처해 작업 폴더(`local-assets/conversations/<작업ID>/` 및 선별본 `screenshots/conversations/<작업ID>/`)에 넣도록 `CLAUDE.md`, 로컬 `AGENTS.md`, `conversations/README.md`, `PROMPTS.md`에 규칙과 기록을 명시했다.
- 현재 세션 캡처 제약 기록 — 이 터미널(Antigravity CLI)은 Windows 격리 데스크톱(`exebox-*`) 안에서 실행되어 `CopyFromScreen`/`ImageGrab` 호출 시 실제 모니터(`Default` 데스크톱의 Paseo 창)에 접근할 수 없어 검은 화면만 반환된다(빈 테스트 캡처 파일은 즉시 삭제 완료). 따라서 `exebox-*` 격리 없이 실제 데스크톱(`Default`)에서 실행되는 세션(Claude Code 또는 Codex `cua_repl`)에서 Paseo 작업 창을 주기적으로 자동 캡처해 `local-assets/conversations/<작업ID>/`와 `screenshots/conversations/<작업ID>/`에 보충하도록 작업 지침을 동기화했다. 문서·규칙 갱신 작업이므로 앱 화면 전후 촬영은 비대상이다.
- 변경 파일 — `CLAUDE.md`, `PROMPTS.md`, `conversations/README.md` (및 로컬 `AGENTS.md`).


## 2026-11-27-architecture-readme

- 실제 요청 — “현재 이 웹앱의 아키텍쳐를 소개하는 내용도 md로 정리해서 readme의 성격으로 올려줘. 즉, 프론트엔드는 어떤걸 활용, 백엔드는 어떻게 활용했는지”
- 변경 이유와 한 일 — 포트폴리오 방문자와 평가자가 웹앱의 기술 구성을 한눈에 파악할 수 있도록 실제 소스(`app/dist/*`, `app/relay/worker.js`, `app/relay/wrangler.toml`, `app/HANDOFF.md`, `app/validate.cjs`, `app/sync-onischool.cjs`)를 대조해 [ARCHITECTURE.md](ARCHITECTURE.md)를 새로 작성하고, 루트 [README.md](README.md)에도 아키텍처 요약 절과 링크를 추가했다.
  - 프론트엔드: Zero-build Vanilla HTML5·CSS3·ES6+ SPA 구조, 6개 핵심 파일 역할, `localStorage` 키(`global-life-lab-v1`, `anotherday-voter`), 59장 WebP(약 2.65MB) 및 단계별 순차 큐 프리로드 최적화
  - 백엔드·DB: Cloudflare Pages Functions(`/anotherday/api/chat`, `/api/gallery`) 보안 게이트웨이, 중계 Worker(`anotherday-gemini-relay`)의 미국 동부(`enam`) 4샤드 `GeminiRelay` Durable Object(학교망 홍콩 경유 지역 차단 우회), 아시아·태평양(`apac`) `GalleryStore` Durable Object 내장 SQLite(`subs`, `hearts` 테이블)
  - AI 및 배포: Google Gemini Interactions API(`v1beta/interactions`, `store: false`, JSON Schema 강제 출력, 4종 역할·안전 필터)와 `validate.cjs` · Playwright · `sync-onischool.cjs`(SHA-1 캐시 버스팅) · `wrangler deploy` 파이프라인을 Mermaid 구성도와 표로 정리했다.
- 검증 — 문서 작성 전 `cd app && node validate.cjs` 실행(`PASS: 12 unique scenarios, 47 scenes, 94 choices, 96 complete choice paths; branched slots 13 ...`) 및 에셋·파일 크기 실측치와 문서 수치 일치 확인. 문서 전용 변경으로 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `ARCHITECTURE.md`(신규), `README.md`, `PROMPTS.md`.

## 2026-11-27-trailer-prd-day

- 실제 요청
  - “트레일러 영상을 만드려고 해. 초안을 읽어줘. 인물 12명의 삶이 드러나고 이 인물들의 삶 하루를 살아가는 것인만큼 인물들이 잘 드러나는게 좋아. 지금은 prd를 다듬는 과정이야”
  - “영상 제작시 너무 빠르게 흘러가서 사람들이 못보고 지나치지 않게 배분을 잘해야 해”
  - “qr, 링크는 제시안해도 돼. 왜 안갔니? 왜 못갔니? 문장으로부터 시작하는 것도 바꾸자. 아예 틀을 바꾸자. 기존에 제시했던 html을 잊고 12명의 하루를 조명하고 그 사람들의 하루를 대신 살아가는 느낌의 트레일러 영상으로”
- 검토에서 찾은 문제 — 이전 초안(`2f6697f`)은 54초 중 약 32초를 앱 화면에 썼다. 12명 중 6명(루파·호단·나데주·암나·누르·람)은 얼굴 격자에만 나왔고, 4인 몽타주는 1명당 1초라 읽을 수 없었다. 이 밖에도 “12개국 또래”라는 표현(아시프 36살·람 24살은 어른이고, 방글라데시가 두 번 나옴), 6명분뿐인 인물 색, 앱에 없는 아침 장면 그림, 스토리보드에 빠진 가상 인물 안내를 확인했다.
- 변경 — `video/TRAILER-PLAN.md`를 새 틀로 다시 썼다.
  - 앱 화면, QR, 주소, “왜 안 갔니 / 왜 못 갔니” 시작을 모두 뺐다.
  - “오늘 하루, 당신은 열두 사람이 됩니다.”로 시작해 아침·낮·저녁에 4명씩 12명이 컷마다 3.5초씩 화면 전체를 차지한다. 중간에 시오네의 아침 선택 앞에서 “당신이라면?”으로 멈추고, 낮 A/B 그림을 나란히 보여 준다.
  - 끝은 12명 얼굴 격자 → 「다른 곳의 하루」 제목과 대상 사용자 부제, 가상 인물 안내로 맺는다. 59초(1,770f) 프레임 표를 새로 짰다.
  - 머무는 시간 규칙을 넣었다. 그림을 0.5초 먼저 보여 주고, 글자는 글자 수 ÷ 8 + 1초(최소 2초) 머물며, 장면 제목은 12자 이내로 한다. 글은 왼쪽, 그림은 오른쪽에 고정하고, 핵심 문장 뒤에는 2초 정지한다.
  - 인물 색은 앱 `TONE` 12개로 채웠다. 장면 제목은 `app/design/scenario-branches.md` 대본 그대로 쓰고, 그림 경로는 `app/dist/assets/`의 실제 파일로 적었다.
  - 앱 기능 설명(AI 대화·조사·결과물·갤러리)은 과정 소개 영상으로 넘겼다.
  - `video/README.md`에서 QR 폴더 줄을 지우고 설명을 맞췄다.
- 검증 — 문서 전용 변경이라 앱 화면 전후 촬영은 비대상이다. 4절 표의 그림 14장과 얼굴 12장이 `app/dist/assets/`에 있는 것을 파일 목록으로 확인했다. 장면 제목은 대본 문서의 제목과 대조했다. 그림 내용과 제목이 맞는지 눈으로 보는 확인은 제작 순서 2단계로 남겼다.
- 대화 캡처 — `local-assets/conversations/2026-11-27-trailer-prd-day/full-screen-01.png`(2026-11-27, 2560×1600, 단일 모니터 전체). 직접 열어 보니 Paseo 3분할 창 오른쪽에 이 작업(README 수정 중)이 보인다. 틀을 바꾸자는 결정 발화는 화면에 없어 공개 선별본은 만들지 않았고, 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `video/README.md`, `PROMPTS.md`


## 2026-11-27-trailer-video-clips-plan

- 실제 요청
  - “영상에 들어갈 수 있도록 인물들의 이미지가 조금 움직이거나 걷거나 웃거나 하는 영상이 있으면 좋아. 이미지는 썸네일 이미지를 기준으로 영상을 만들거야. 이 때 움직이는 영상은 트레일러 영상을 기준으로 몇초의 영상 이미지를 생성하는 게 좋을지 검토해줘”
  - “12명 모두가 필요한 건 아니야 즉, 트레일러 영상이기 때문에 몇몇은 이미지고 몇몇만 영상을 만들면 돼”
  - “6개균형안이 좋아” / “md 커밋해줘”
- 변경 이유와 한 일 — 트레일러 PRD([video/TRAILER-PLAN.md](video/TRAILER-PLAN.md))의 59초 타임라인(컷당 3.5초, 시오네 4.0초, 디졸브 0.3초)에 맞춰 움직이는 인물 영상 클립을 **시간대별 2컷씩 총 6개(아시프·시오네·라마·호단·암나·그라스)**로 배치하는 **6개 균형안**을 확정해 문서에 반영했다.
  - 생성 길이: **클립당 5초** (시작·끝 흔들림을 피해 가장 자연스러운 중간 3.5~4.0초 트리밍 사용), 3:4 세로 비율, 무음(사운드는 Remotion에서 별도 믹싱)
  - 기준 이미지: 저해상도 얼굴 썸네일(`-face.webp`, 200×200) 대신 `local-assets/`의 고해상도 3:4 PNG 원본 6장 경로를 확인하고, 각 실제 이미지를 직접 열어 구도·소품·조명에 맞춘 5초 I2V 프롬프트 6건을 `video/TRAILER-PLAN.md` 7.1절에 기록했다.
- 검증 — `local-assets/`의 6개 원본 PNG 실존 여부 확인 및 6장 이미지 육안 검토 완료. 문서 전용 변경으로 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `PROMPTS.md`.

## 2026-11-27-trailer-conti-question

- 실제 요청 — “콘티를 다시 구상해보자. 그리고 열두 사람의 하루를 살았습니다 라는 문구는 너무 어색한 비문이야. 질문으로 시작해서 질문으로 끝나는 게 좋아. 그 안에서 이 앱이 어떤 내용인지도 담을 수 있어야 해”
- 변경 — `video/TRAILER-PLAN.md` 5절을 질문 세 개가 이끄는 콘티로 다시 짰다. 다른 세션이 넣은 6개 영상 클립안(`3a6af0e`)은 그대로 두었다.
  - 여는 질문 “오늘 아침, 당신은 어디에서 눈을 떴나요?” → 아침·낮·저녁 12명(사는 곳이 질문의 답이 되는 구조) → 가운데 질문 “당신이라면 어느 쪽을 고를까요?”(시오네 갈림길, “선택에 따라 낮이 달라집니다.”) → 제목 카드 → 닫는 질문 “내일 아침, 이들은 어디에서 눈을 뜰까요?”
  - 처음과 끝은 같은 암전 바탕, 같은 자리에 같은 틀의 질문을 놓아 짝을 이룬다.
  - 앱 내용은 가운데 질문(선택이 하루를 가른다)과 제목 카드(“중학교 도덕 · 지구촌 문제 수업 / 다른 곳의 하루 / 그들의 하루를 살아 보고, 해결책을 씁니다.”)에 담았다.
  - “열두 사람의 하루를 살았습니다.”를 지우고, 화면 문장을 소리 내어 읽어 자연스러워야 한다는 글 다듬기 기준을 넣었다. 물음표는 세 질문에만 쓴다.
  - 59초(1,770f)는 그대로 두고 프레임을 다시 나눴다. 인물 컷은 3.5초를 유지하고 세 질문은 각각 2초 이상 멈춘다.
  - 원칙(1절), 머무는 시간 규칙(2절), 바탕(3절), 사운드, 코드 구조(`Question.tsx`·`TitleCard.tsx`), 검수 기준 4번도 맞췄다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다. 장면 시작 프레임이 앞 장면 끝과 맞물려 합계 1,770f가 되는지 계산으로 확인했다. 질문 세 개와 제목 카드 문장의 글자 수에 머무는 시간 규칙(글자 수 ÷ 8 + 1초)을 적용했다.
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `PROMPTS.md`

## 2026-11-27-trailer-open-close-line

- 실제 요청 — “이들은 어디세어 눈을 뜰까요라는 게 아니라 내일, 우리들의 하루는 어떻게 될까요로 가는게 자연스러워. 시작시에도 오늘, 나와 다른 하루를 사는 사람들이 있습니다 로 시작하는 게 좋아”
- 변경 — `video/TRAILER-PLAN.md`의 처음과 끝 문장을 바꿨다.
  - 여는 질문을 여는 문장 “오늘, 나와 다른 하루를 사는 사람들이 있습니다.”로 바꿨다.
  - 닫는 질문을 “내일, 우리들의 하루는 어떻게 될까요?”로 바꿨다.
  - 여는 문장이 21자로 길어져 머무는 시간 규칙(3.6초)을 지키도록 S1을 105f에서 120f로 늘렸다. 전체 길이는 59초(1,770f)에서 59.5초(1,785f)로 바뀌었고, 60초 제한까지 0.5초가 남는다. S2~S7의 프레임 번호는 모두 15f씩 뒤로 옮겼다.
  - 1절 원칙, 2절 규칙, 3절 바탕·하루 막대, 사운드, 코드 구조(`BlackCard.tsx`), 검수 기준, 제작 순서의 문구를 맞췄다. 물음표는 가운데 질문과 닫는 질문 두 곳에만 쓴다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다. 장면 경계가 맞물려 합계 1,785f가 되는지 계산했다. 이전 문구(“눈을 뜰까요”, “1,770”, “세 질문”)가 문서에 남지 않았는지 검색으로 확인했다.
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `PROMPTS.md`

## 2026-11-27-trailer-mid-question

- 실제 요청 — “어느 쪽을 고를까요 보다는 당신이라면 어떤 선택을 하시겠습니까?”
- 변경 — `video/TRAILER-PLAN.md`의 가운데 질문을 “당신이라면 어떤 선택을 하시겠습니까?”(17자)로 바꿨다(1절 원칙, 5절 표와 S3).
  - 질문이 13자에서 17자로 늘어 머무는 시간 규칙상 3.1초가 필요하다.
  - S3 길이(540–720f)는 그대로 두고, 질문을 시오네 컷이 물러날 때 함께 띄우도록 555f에서 540f로 앞당겼다. 갈래 A·B는 552f·564f로, 화면 분할 시작은 630f에서 633f로 옮겼다.
  - 질문은 3.1초, 갈래 B는 2.3초 머문다. 이어지는 “선택에 따라 낮이 달라집니다.”는 2.6초 그대로다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다. 이전 문구가 남지 않았는지 검색했고, S3 안의 프레임이 540–720f 안에서 맞물리는지 계산했다.
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `PROMPTS.md`


## 2026-11-27-trailer-clips-gen

- 실제 요청
  - “md는 수정했기 때문에 콘티를 참고해서 인물영영상 제작을 진행하도록 하자”
  - “api 이용해줘 env에 있는 키를 활용해서”
- 변경 이유와 한 일 — [video/TRAILER-PLAN.md](video/TRAILER-PLAN.md)의 6개 균형안과 콘티에 따라 `.env`의 `GEMINI_API_KEY`로 Gemini Interactions API(`v1beta/interactions`)의 **`gemini-omni-1.2-flash`** 모델을 호출해 6개 인물 영상 클립(각 5초 · 720p · 9:16 세로)을 일괄 생성해 `local-assets/video/clips/`(Git 제외)에 저장했다.
  - 생성 결과 (6/6 성공, 각 35~38초 소요):
    1. `local-assets/video/clips/01-pakistan.mp4` (4.00 MB) — 아시프: 이마를 닦던 오른손을 천천히 내리며 숨을 고르고 스카프가 바람에 흔들림
    2. `local-assets/video/clips/04-tuvalu.mp4` (2.28 MB) — 시오네: 잔잔하게 미소 지으며 파란 공책을 고쳐 쥐고 야자수·물웅덩이가 흔들림
    3. `local-assets/video/clips/05-gaza-noon.mp4` (2.92 MB) — 라마: 물통을 든 할아버지를 바라보며 고개를 끄덕이고 동생이 팔을 꼭 잡음
    4. `local-assets/video/clips/08-somalia-noon.mp4` (5.95 MB) — 호단: 아버지가 차분히 손짓하며 말하고 호단이 시선을 옮기며 경청, 염소 움직임 자연스러움
    5. `local-assets/video/clips/10-sudan-evening.mp4` (3.25 MB) — 암나: 흰 물통을 안고 이웃의 말에 고개를 끄덕이며 경청
    6. `local-assets/video/clips/12-congo-evening.mp4` (2.96 MB) — 그라스: 등유 램프 불꽃이 일렁이고 목사님 설명에 그라스가 차분히 고개를 끄덕임
- 검증 — 6개 MP4 파일을 모두 직접 열어 프레임별 육안 검수 완료(얼굴·복장·소품 일관성 양호, 왜곡 없음). `08-somalia-noon`, `10-sudan-evening`, `12-congo-evening`에는 생성 모델의 영어 대사 오디오가 포함되어 있으므로 Remotion 조립 시 `<OffthreadVideo muted />`로 음소거 처리하고 `TRAILER-PLAN.md` 6절의 장소별 효과음·BGM을 별도 믹싱한다. 앱 소스 변경이 없는 영상 에셋 생성 작업이므로 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `PROMPTS.md` (생성 MP4 6개는 Git 제외 폴더 `local-assets/video/clips/`에 보관).


## 2026-11-27-trailer-clips-veo-flow

- 실제 요청
  - “클립 영상이 버벅임이 있는데 구글 플로우에서 다시 만들어보자”
  - “구글 플로우 연결해서 작업 진행해줘” / `/browser` / “다시 진행해줘”
  - “veo로 진행하자. 그리고 대화할 필요는 없어 어차피 다 음소거를 할거니까” / “지금 아시프도 veo로 진행해야해”
  - “저장된 파일은 바탕화면에 있어 파악해서 옮겨줘”
- 변경 이유와 한 일 — 앞서 `gemini-omni-1.2-flash` API로 생성한 6개 클립에 미세한 버벅임과 영어 대사 혼입이 있어, `/browser` 브라우저 에이전트로 Google Flow 프로젝트(`Veo 3.1 - Fast`, 9:16 세로 · 720p · 8초 · `x1` · 무음 옵션)에서 **1번 아시프부터 6번 그라스까지 6편 전량**을 새로 생성·다운로드했다(총 120 크레딧 사용, 잔여 906 크레딧).
  - 기존 API v1 클립 6편은 `local-assets/video/clips/_omni-api-v1/`에 백업하고, 바탕화면(`C:\Users\yang4\Desktop\`)에 내려받은 Veo 3.1 Fast MP4 6편을 `local-assets/video/clips/`로 이동·정리했다:
    1. `01-pakistan.mp4` (3.85 MB, 8초) — 아시프: 이마에서 손을 천천히 내리며 침착하게 호흡, 입 다문 상태 유지
    2. `04-tuvalu.mp4` (2.80 MB, 8초) — 시오네: 잔잔한 미소로 파란 공책을 두 손으로 고쳐 쥠, 야자수 잎 흔들림
    3. `05-gaza-noon.mp4` (2.24 MB, 8초) — 라마: 물통을 든 할아버지를 바라보며 고개를 끄덕임, 스카프 바람결 자연스러움
    4. `08-somalia-noon.mp4` (6.35 MB, 8초) — 호단: 아버지가 손을 내리고 호단이 시선을 옮기며 경청, 염소 움직임 매끄러움
    5. `10-sudan-evening.mp4` (3.73 MB, 8초) — 암나: 흰 물통을 안고 이웃의 손짓을 보며 잔잔히 고개 끄덕임
    6. `12-congo-evening.mp4` (2.49 MB, 8초) — 그라스: 등유 램프 불빛 아래 목사님이 두 손을 모으고 그라스가 차분히 경청
- 검증 — 이동 완료 후 6개 MP4 파일을 모두 직접 열어 프레임별 육안 검수 완료(얼굴·복장·배경 일관성 및 동작 부드러움 양호). 최종 HyperFrames 조립 시 모든 `<video>`에 `muted`를 적용하고 가장 자연스러운 3.5~4.0초 구간을 트리밍해 사용한다. 앱 소스 변경이 없는 영상 에셋 작업이므로 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `PROMPTS.md` (Veo 3.1 Fast MP4 6편은 Git 제외 폴더 `local-assets/video/clips/`에 보관).

## 2026-11-27-trailer-worklog

- 실제 요청
  - “선택에 따라 낮이 달라집니다 문구가 아니라 하루가 달라집니다로 바껴야 해. 그리고 이 비디오 제작 영상에 관한 작업기록들은 어디에 저장되고 있는 거지? 이것도 하나의 작업기록인데”
  - “하루가 갈라진다가 아니라 선택에 따라 하루가 달라집니다야”
- 변경
  - `video/TRAILER-PLAN.md`: 화면 문구를 “선택에 따라 하루가 달라집니다.”(14자)로 바꿨다. 1절 원칙 3·6의 “하루가 갈라진다” 표현도 “선택에 따라 하루가 달라진다/달라집니다”로 맞췄다. 한 글자가 늘어 머무는 시간 규칙상 2.75초가 필요하다. 그래서 화면 분할을 633–642f에서 633–639f로 줄이고 문구를 639f부터 띄워 2.7초 머물게 했다.
  - 작업 기록 위치: 영상 작업 기록은 그동안 루트 `PROMPTS.md`에 다른 개발 기록과 섞여 쌓였고, 영상만 모은 목차가 없었다. `video/README.md`에 ‘영상 제작 작업 기록’ 절을 만들어 영상 관련 기록 10건을 링크로 모았다. 기획·기록·대화 캡처·클립·MP4가 각각 어디에 있고 Git에 들어가는지도 표로 적었다. `conversations/README.md`에는 트레일러 콘티 결정 절을 더했다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다. 문서에 “낮이 달라집니다”와 “하루가 갈라진다”가 남지 않았는지 검색했다. 남은 “갈라진다”는 화면이 좌우로 나뉘는 연출 설명 한 곳뿐이다. 목차의 작업 ID 10개가 `PROMPTS.md` 제목과 같은지 대조했다.
- 대화 캡처 — `local-assets/conversations/2026-11-27-trailer-worklog/full-screen-01.png`(2026-11-27 16:56, 4480×1080, 두 모니터)를 찍고, Paseo가 있는 오른쪽 모니터만 `paseo-monitor-01.png`(1920×1080)로 잘라 냈다. 직접 열어 보니 Paseo 왼쪽 창에서 다른 세션이 Veo 클립 6개를 검수하고 시오네 클립을 다시 만드는 장면이 읽힌다. 이 세션 창은 비어 보이고, 로컬 사용자 경로가 보여 공개 선별본은 만들지 않았다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `video/README.md`, `conversations/README.md`, `PROMPTS.md`


## 2026-11-27-trailer-sione-retake

- 실제 요청 — “시오네 영상같은 경우는 대사를 하는게 아니라 그냥 줌인하며서 미소를 보이는게 자연스러워 지금은 대사를 하고 있는데 사실 오디오 생성도 되지 않았기 때문에 대사를 하는건 무의미해”
- 변경 이유와 한 일 — 기존 `04-tuvalu.mp4`(입이 열리며 말하는 동작 포함)를 `local-assets/video/clips/_veo-v1/04-tuvalu-speaking.mp4`에 백업하고, Google Flow(`Veo 3.1 - Fast`, 9:16 세로 · 720p · 8초 · 무음 동영상 반환 ON)에서 입을 다문 채 잔잔하게 미소 지으며 천천히 줌인하는 프롬프트로 재촬영해 `local-assets/video/clips/04-tuvalu.mp4`(2.15 MB)로 교체했다(잔여 Flow 크레딧 886).
- 검증 — 새 `04-tuvalu.mp4`를 직접 열어 00:00~00:07 전 구간 육안 확인 완료. 입이 한 번도 열리지 않고 잔잔한 미소와 부드러운 시네마틱 줌인으로 이어짐을 확인했다. 앱 소스 변경이 없는 영상 에셋 작업이므로 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `PROMPTS.md` (교체된 `04-tuvalu.mp4`는 Git 제외 폴더 `local-assets/video/clips/`에 보관).


## 2026-11-27-trailer-clips-cleanup-paths

- 실제 요청 — “영상클립이 여러개가 섞여있는데 이번에 생성한 클립만 남기고 다른건 다 지워줘. 그리고 md로 어느 영상을 참고하면 되는지 경로를 지정해줘. 콘티에서 클립을 활용해야 하니까 클립이 어디에 있는지 알려줘야 해”
- 변경 이유와 한 일 — `local-assets/video/clips/` 안에 남아 있던 이전 테스트·백업 폴더(`_omni-api-v1/`, `_veo-v1/`, `flow/`)를 모두 삭제해 **최종 Veo 3.1 Fast 확정 클립 6편**만 남기고, [video/TRAILER-PLAN.md](video/TRAILER-PLAN.md)의 4절(12명 배치 표)과 7.1절(확정 클립 경로·용량·콘티 구간·트리밍 권장 구간)에 각 영상 파일의 정확한 경로(`local-assets/video/clips/01-pakistan.mp4` ~ `12-congo-evening.mp4`)를 명시했다.
- 검증 — `local-assets/video/clips/` 하위 재귀 조회 결과 최종 MP4 6개만 존재함을 확인. 문서·로컬 파일 정리 작업으로 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `PROMPTS.md`.

## 2026-11-27-trailer-hyperframes-v1

- 실제 요청 — “이제 영상클립을 참고하여 콘티를 근거로 하여 트레일러 초안을 만들거야. 폰트는 프리텐다드로 통일하고 최대한 잔잔하고 간결하게 만들거야. 그리고 콘티 md를 수정중인데 수정이 완료되는대로 트레일러 영상을 하이퍼프레임을 활용하여 만들어보자. md가 정리될때까지 기다려줘. md커밋 되면 바로 진행”
- 진행
  1. `video/TRAILER-PLAN.md`가 바뀌는 다음 커밋을 기다렸다(백그라운드 감시). 다른 세션의 `0958c1f`(확정 Veo 클립 6편 경로·콘티 매핑)가 커밋된 뒤 시작했다. 대화 캡처에서도 그 세션이 “콘티 md 커밋 완료”를 보고한 장면을 확인했다.
  2. HyperFrames 플러그인(0.9.102)의 런처로 `video/trailer/`에 프로젝트를 만들었다(`init --skip-skills`). 사용 통계 전송(`events`)은 개인정보 보호를 위해 실행하지 않았다.
  3. 에셋을 준비했다.
     - Pretendard 가변 글꼴(woff2)을 받았다.
     - `local-assets`의 900×1200 원본 PNG 8장을 JPG로 바꿨다(앱의 660×880 WebP보다 선명).
     - 얼굴 12장을 준비했다.
     - Veo 클립 6편은 9:16 원본의 1.0~6.0초를 잘라 3:4(위에서 60px)로 자르고 810×1080·30fps·무음으로 만들었다. 오른쪽 아래 생성기 표시도 이때 잘려 나간다.
     - 클립(11MB)은 Git에서 빼고 `tools/prepare-assets.sh`로 다시 만들 수 있게 했다.
  4. 콘티의 7개 장면을 `compositions/`에 만들었다.
     - opening / choice / titlecard / closing은 직접 썼다.
     - morning / noon / evening은 `tools/build-blocks.mjs`가 12명 데이터로 만든다.
     - 루트 `index.html`에는 하루 막대(아침·낮·저녁)를 두었다.
     - 모든 글은 Pretendard다. 글은 흐림이 걷히며 0.2초에 나타난 뒤 움직이지 않는다. 그림은 2%만 천천히 다가가고, 컷은 0.3초 겹쳐 바뀐다.
  5. 검사와 수정
     - `hyperframes check` 오류 0건.
     - 이미지 패널 전체를 확대하던 방식이 겹침 경고를 내서, 안쪽 래퍼(`.kb`)만 확대하도록 바꿨다.
     - 선택 장면 문구가 제목 안전 영역(아래 10%)을 넘어서, 갈래 그림을 600×800으로 줄이고 문구를 948px로 올렸다.
     - 코피 그림(`ghana-noon-a`)이 「밭에서 만난 아마」 장면과 맞는지 대본·이미지 설계 문서로 확인했다.
  6. `local-assets/video/trailer-v1.mp4`로 렌더링했다.
     - 규격: 59.5초, 1920×1080, 30fps, H.264 yuv420p, 38.5MB, 무음.
     - ffprobe로 규격을 확인하고, 8개 프레임을 뽑아 직접 봤다.
     - 영상 컷 안의 움직임은 프레임 차이로 확인했다(아시프 37.6, 암나 25.1).
- 콘티와 다르게 한 것 — 선택 장면의 갈래 제목 두 개를 빼고 한 줄만 남겼다. 시간대 빛 보정은 넣지 않았다. 하루 막대는 52초에 사라진다. 소리는 넣지 않았다(음원 미정, HeyGen 로그인 필요). 자세한 내용은 [video/trailer/REVIEW.md](video/trailer/REVIEW.md)에 있다.
- 검증 한계 — 처음부터 끝까지 실시간으로 재생해 본 체감 속도는 아직 사용자 확인이 필요하다. 앱 코드 변경이 없어 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — `local-assets/conversations/2026-11-27-trailer-hyperframes-v1/full-screen-01.png`(2026-11-27 17:26, 4480×1080, 두 모니터)를 찍고, Paseo 모니터만 `paseo-monitor-01.png`(1920×1080)로 잘라 냈다. 직접 열어 보니 왼쪽 창(Antigravity·Gemini)이 콘티 MD 커밋·푸시를 끝내고, 오른쪽 창(Claude Code)이 HyperFrames 에셋을 만들고 렌더링을 확인하는 멀티 에이전트 협업 장면이 읽힌다. 로컬 경로가 보여 공개 선별본은 만들지 않았다.
- 변경 파일 — `video/trailer/`(index.html, compositions/7개, tools/, assets/의 글꼴·그림·얼굴, REVIEW.md, .gitignore, HyperFrames 기본 파일), `video/TRAILER-PLAN.md`(8절 도구 변경 메모), `video/README.md`(목차·위치 표), `PROMPTS.md`

## 2026-11-27-trailer-conti-v2

- 실제 요청
  - “콘티가 잘못되었어. 지금은 처음 보는 사람들은 이게 무슨 내용인지 전혀 알 수 없어. 예를 들어 인물이 있고 그 인물의 첫 시나리오 장면 제목이 있는데 처음 보는 사람들은 이게 뭔지도 모르고, 이게 앱이라는 것도 전혀 알 수 없어. 즉 앱 이용하는 장면이 있어야지. 그리고 12명을 일일히 다 소개할 필요가 없어. 지금은 소개도 아니고 그냥 제목만 나오는 거잖아. 그리고 시오네 장면은 웃으며 끝나기 때문에 마지막에 넣는 걸로 해야 해. 콘티를 다시 짜자.”
  - (콘티 제안 뒤) “중학교 도덕 수업이라는 문구는 걷어내도 돼. 그냥 우리는 오늘 누군가의 하루를 대신 살아봅니다 로 수정. 그리고 엡 첫 화면을 띄워주면서 끝나거나 앱공개시 그 장면을 띄워도 돼. 자연스러운 흐름으로 md 수정해줘”
- 판단 — v1(`e2dbbb0`, `local-assets/video/trailer-v1.mp4`)은 12명의 장면 제목만 이어져, 처음 보는 사람이 인물의 상황도 앱이라는 사실도 알 수 없었다. 대화에서 콘티 표를 먼저 제안했고, 사용자 수정 두 가지(대상 문구 삭제, 앱 공개 문장)를 반영해 확정했다.
- 변경 — `video/TRAILER-PLAN.md`를 v2 콘티로 다시 썼다(59.5초 유지).
  - **처음:** 여는 문장 다음 **세 사람(아시프·라마·암나)**을 4.6초씩 보여 준다. 각 컷에는 클립에 보이는 행동과 대본 장면에 맞춘 한 문장(“아시프는 아침부터 38도 더위 속에서 일합니다.” 등)을 띄운다.
  - **앱 공개:** 앱의 캐릭터 고르기 화면 위에 “우리는 오늘 누군가의 하루를 대신 살아 봅니다.”를 띄운다.
  - **가운데:** 실제 앱 녹화로 고르기(“당신이라면 어떤 선택을 하시겠습니까?” → “선택에 따라 하루가 달라집니다.”) → AI 대화 → 돌아보기·신문 기사 → 갤러리를 보여 준다.
  - **끝:** 웃으며 끝나는 **시오네** 클립 → 앱 첫 화면(제목, 12명 앨범. 시오네 카드로 이어짐) → 닫는 질문.
  - “중학교 도덕 수업” 문구를 뺐다. 앱 녹화 REC-01~06의 녹화 명세와 개인정보 규칙(갤러리에 실제 학생 글이 보이면 녹화하지 않고 예시 캡처 사용)을 넣었다. 처음 보는 사람이 소리 없이 세 가지를 말할 수 있는지를 검수 기준으로 삼았다. HyperFrames 장면 10개 구조도 적었다.
  - 여는 문장과 닫는 질문은 머무는 시간 규칙(각 3.6초·3.0초)에 맞게 프레임을 조정했다.
  - `video/README.md` 작업 목차에 한 줄을 더했다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다. 장면 경계가 맞물려 합계 1,785f가 되는지 계산했다. 문장마다 머무는 프레임을 규칙(글자 수 ÷ 8 + 1초)과 대조했다. S2 인물 문장만 3.8초로 기준(4.1초)보다 약간 짧아, 렌더 후 체감 확인 항목으로 남겼다.
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `video/README.md`, `PROMPTS.md`

## 2026-11-27-trailer-v2

- 실제 요청 — “응 바로 진행해줘” (콘티 v2 확정 뒤 앱 화면 녹화와 영상 재제작 진행)
- 앱 화면 녹화 — 새 `video/trailer/tools/record-app.mjs`로 배포 사이트(`onischool.net/anotherday`)를 녹화했다.
  - 방식: Playwright(설치된 Chrome)로 조작하며 Chrome 화면 전송(CDP screencast)으로 1440×900 프레임을 받는다. 커서는 페이지에 그려 넣고 천천히 움직인다. AI 응답 대기(약 10초)는 녹화를 멈춰 뺐다.
  - REC-01: 캐릭터 고르기(열두 명의 하루) 화면을 훑는다.
  - REC-02: 아시프 낮 「멈춰 버린 선풍기」에서 A를 누르면 결과가 나온다(AI 미연결 상태 화면).
  - REC-03: 답 칩을 누르면 어머니의 실제 AI 대답(“아시프야, 너 일하러 가야지…”)이 이어진다. 대답이 장면에 맞는지 확인했다.
  - REC-04a/b: 시오네 돌아보기 입력 / 신문 기사 결과물. 예시 작성본이다.
  - REC-05: 갤러리. `app/tools/gallery-mock.mjs` 예시 데이터로 가로채 실제 학생 글이 찍히지 않는다.
  - REC-06: 앱 첫 화면(커서 없음).
- 녹화 검토와 다시 녹화 — 녹화마다 처음·중간·끝 프레임을 열어 봤다. 두 개를 고쳐 다시 녹화했다.
  - REC-04a: 입력 칸이 화면 아래 끝에 걸려 있었다 → 320px 더 내려 가운데로 옮겼다.
  - REC-06: 커서가 보였다 → 커서 없이 녹화했다.
  - 고르기 클릭 결과(4.87초)와 AI 대답(4.33초)이 나타나는 시각은 장면 변화 감지로 재서 각 장면의 잘라 쓰는 시작점으로 썼다.
- 영상 — v1 장면 파일(morning·noon·evening·choice·titlecard)과 쓰지 않는 그림·얼굴을 지웠다.
  - `tools/build-scenes.mjs`가 people·app-reveal·app-choice·app-chat·app-write·app-gallery·sione·app-home을 만든다. opening·closing은 시간을 콘티에 맞췄다.
  - 클립은 세 사람(1.0초부터 4.9초)과 시오네 끝 4.6초(웃는 얼굴로 끝남)로 다시 만들었다.
  - 시오네 → 앱 첫 화면은 0.3초 겹쳐 넘어가고, 앨범 속 시오네 카드로 이어진다.
  - `hyperframes check` 오류 0건이다. 시오네 글이 겹침 구간에 남는 문제는 스냅숏으로 찾아 고쳤다.
  - `local-assets/video/trailer-v2.mp4`로 렌더링했다(59.5초, 1920×1080, 30fps, 25.5MB, 무음).
  - MP4에서 프레임 8장을 뽑아 고르기 클릭 → 결과, 칩 → AI 대답, 기사, 갤러리를 직접 확인했다. 앱 틀 안 변화량도 쟀다(고르기 10.35, 대화 2.93, 갤러리 0.05).
- 남은 확인 — 실시간 재생 체감 속도, 앱 속 작은 글자의 가독성(1344×840 축소), 갤러리 장면이 거의 정지인 점, 음원(무음). 자세한 내용은 [video/trailer/REVIEW.md](video/trailer/REVIEW.md)에 있다. 앱 코드 변경이 없어 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — `local-assets/conversations/2026-11-27-trailer-v2/full-screen-01.png`(2026-11-27 21:32, 4480×1080)와 Paseo 모니터만 잘라 낸 `paseo-monitor-01.png`(1920×1080). 직접 열어 보니 Paseo 3분할 창이 담겼다.
  - 왼쪽: Antigravity(Gemini) 클립 정리 기록
  - 가운데: Claude Code의 시오네 겹침 수정과 v2 렌더링
  - 오른쪽: Codex 작업 기록 분석
  - 세 에이전트가 함께 일하는 장면이지만 로컬 경로가 보여 공개 선별본은 만들지 않았다.
- 변경 파일 — `video/trailer/`(index.html, compositions/ 10개, tools/record-app.mjs·build-scenes.mjs·prepare-assets.sh, REVIEW.md, .gitignore, v1 파일 삭제), `video/README.md`, `PROMPTS.md`

## 2026-11-27-worklog-guidance

- 실제 요청 — “그럼 작업기록을 남기는 효율적인 방식을 다시 참고 개선하여 작업기록 md를 수정 커밋하는 방식으로만 하자. 새로운 방식을 도입하는 게 아니라”
- 변경 이유 — 기존 기록·촬영·커밋 방식을 유지하면서 누적 문서의 반복 읽기, 여러 문서의 상세 기록 중복, 근거 없는 재검증을 줄인다. 별도 에이전트나 스크립트는 도입하지 않는다.
- 변경 파일 — AGENTS.md, CLAUDE.md, PROMPTS.md. 두 도구의 지침에 관련 기록 우선 읽기, 작업 ID별 기록 보완, 상세 기록과 목차의 역할 구분, 검증 재실행 조건을 동일하게 반영했다. 기존 화면 증거와 공개 검수 기준은 유지했다.
- 검증 — 문서 변경분 검토 완료. 두 지침의 본문 일치 검사 PASS, 작업 ID 중복 없음, git diff --check 통과. 문서 전용 변경으로 앱 실행·전후 화면 검증은 비대상이며 CHECKLIST.md에 앱 개선 행을 추가하지 않는다.
- 대화 캡처 — 이번 세션에서는 촬영하지 않았다. 실제 요청을 위에 발췌하고 캡처 대기로 남긴다. 촬영·검수 완료로 처리하지 않는다.


## 2026-11-27-process-video-plan

- 실제 요청 — “작업 영상도 콘티를 기획해보자. md를 참고하여 영상을 어떻게 제작하면 좋을지 구상해서 md를 만들어보자”
- 변경 이유와 한 일 — 기존 Remotion 기준 초안이었던 [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md)를 트레일러 v2([video/TRAILER-PLAN.md](video/TRAILER-PLAN.md))와 동일한 **HyperFrames(`video/process/`)** 제작 구조와 비주얼 시스템(`#f4f3ef` / `#111111`, `PretendardVariable.woff2`, 0.3초 전환, 안전 여백)으로 전면 개편해 **2분 40초(160초 · 4,800f @ 30fps · 1920×1080)** 과정 소개 영상 콘티와 확정 에셋 매핑을 완성했다.
  - 11월 25~27일 전체 개선 이력을 반영해 **5막 · 11개 씬(개선 전/후 6대 라운드)**으로 구성: ① 시나리오 분기(36→47장면·96경로) ② 2D→35mm 다큐 실사 47장·로딩 44.6% 경량화 ③ 히어로 앨범 정렬·이름 팝업 제거 ④ 돌아보기 20자·형식 선선택·피드백 보며 바로 고치기·기사 2단 배치 ⑤ 갤러리 하트(Durable Object SQLite DB)·하트 절제·모바일 칩 정렬 ⑥ 트레일러 v1→v2 재설계 & Veo 시오네 재촬영까지 모든 라운드에 실제 AI 요청 원문·대화 캡처·전후 화면·바꾼 이유를 매핑했다.
- 검증 — `screenshots/` 하위 35개 이상 전후 폴더와 `local-assets/video/trailer-v1.mp4`, `trailer-v2.mp4` 실존 확인. 문서 전용 변경으로 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `video/PROCESS-PLAN.md`, `PROMPTS.md`.

## 2026-11-27-trailer-conti-v3

- 실제 요청 — “해상도가 상당히 떨어지고 사이트를 확인하려고 하면 바로 다음 장면으로 넘어가버려. 즉 1분이 넘어가도 되니까 2분 이내로 맞추는 걸로 해서 만들자. 두 선택 중 하나를 고르는 건 상황을 알기 쉽게 한 문장으로 제시한 뒤 선택지 a,b를 텍스트로 제시한 뒤 그 다음에 실제 웹앱에서 어떤 식으로 선택하는지 알 수 있어야 해. 또, 신문기사 외에 정책제안, 편지쓰기 다 쓰잖아. 이런 것들도 다 다뤄야지. 콘티 md를 재수정하자.”
- 원인 판단 — v2(`814bd1e`)는 1440×900 녹화를 1344×840으로 줄여 넣어 앱 글자가 흐렸고, 앱 장면이 4~8초라 화면을 살펴볼 시간이 없었다.
- 변경 — `video/TRAILER-PLAN.md`를 v3 콘티로 다시 썼다.
  - **길이:** 118.5초(2분 이내).
  - **앱 장면:** 최소 8초, 확대 뒤 1.5초 정지.
  - **해상도:** 앱 녹화는 2배 해상도(2880×1800)로 찍고 1392×870으로 넣는다. 설명하는 부분은 1.5~1.9배 확대한다.
  - **선택:** S6 상황 한 문장(“정전된 찜통 집에서 어머니가 숨이 차지만, 쉼터까지는 걸어서 30분이 걸립니다.”) → S7 질문과 A/B 글(배포 화면의 버튼 문구 그대로) → S8 실제 앱에서 A를 눌러 결과로 넘어가는 모습.
  - **세 가지 글:** S10에서 형식 고르기 → 신문 기사(시오네) → 정책 제안서(마리암) → 편지(코피)를 각 5초씩 보여 준다. 위쪽 문장은 이어 읽으면 한 문장이 된다.
  - **앱 흐름:** 실제 사용 순서(사람 고르기 → 장면·AI 대화 → 선택 → 돌아보기 → 글 → 갤러리)에 맞췄다.
  - **녹화 계획:** 녹화는 REC-01~11로 늘렸다. 갤러리는 카드를 열어 크게 보는 동작까지 녹화한다.
  - **분량 주의:** 패들렛 기준(`video/README.md`의 30~60초)과 다르다는 점을 PRD 머리에 적고, 제출 전 확인 항목으로 남겼다.
  - `video/README.md` 작업 목차에 한 줄을 더했다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다.
  - 장면 길이를 더해 118.5초가 되는지 계산했다. 처음 쓴 표에서 끝부분 겹침 계산이 맞지 않아(117.5초로 잘못 적음) 바로잡았다.
  - 문장별 머무는 시간을 규칙과 대조했다. S7 선택지 카드는 세 줄 합계 기준(7.9초)보다 0.3초 짧은 7.6초라 렌더 후 체감 확인으로 남겼다.
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `video/README.md`, `PROMPTS.md`


## 2026-11-27-process-plan-agent-chat-ui

- 실제 요청 — “paseo외에도 코덱스 데스트탑에서도 있잖아. 그리고 대표적인 요구사항들은 프롬프트 창이 뜨는 애니메이션과 타이핑 애니메이션을 활용하여 대화하는 형식 느낌이 있어야 돼. 그리고 그게 비포어에서 애프터 장면을 비교 대조하는 식으로 해야지. 캡쳐본은 그냥 잠깐의 스크린샷 실제 어떻게 했는지 보여주는 화면이고, 수정의 흐름은 에이전트 데스크탑앱을 모방하여 그 안에서 대화하면서 발전하는 방식을 보여주는 방식이어야 해. 관건은 이 대화창 애니메이션을 얼마나 깔끔하고 간결하게 구현하는 것인가야. 콘티 다시 수정”
- 변경 이유와 한 일 — [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md)의 콘티를 전면 수정했다.
  - **작업 환경 확장(`P02`·`P03`)**: Paseo 3분할뿐 아니라 실제 **Codex 데스크탑** 작업 화면(`06-codex-monitor.png`, `01-request.png`, `01-request-deploy.png`)을 함께 배치해 두 도구의 병행 개발 과정을 드러냈다.
  - **핵심 연출 엔진(`2절`, `P04`~`P09`)**: 6대 개선 라운드 전체를 **에이전트 데스크탑 2분할 UI(왼쪽 560px 대화창 + 오른쪽 1168px Before→After 비교 미리보기)**로 통일하고, **프롬프트 입력창 포커스 → GSAP 결정론 타이핑 애니메이션 → 전송·말풍선 전환 → 에이전트 2줄 요약·`PASS` 칩 → Before→After 와이프/좌우 대조 → 2차 ‘깎음’ 재요청 턴 → 실제 캡처 1.5초 증거 컷인**의 16초 표준 박자표를 설계했다.
  - 제작 순서에도 공통 대화창 컴포넌트(`p04-round1-branch.html`) 1개를 먼저 구현해 타이핑·가독성을 스냅숏 검수한 뒤 전체로 확장하는 단계를 넣었다.
- 검증 — 문서 전용 수정으로 앱 화면 전후 촬영 비대상.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `video/PROCESS-PLAN.md`, `PROMPTS.md`.

## 2026-11-27-trailer-conti-v3-1

- 실제 요청 — “캐릭터들은 화면에서 캡쳐하는 것보다 이미지 썸네일로 제시하는 게 더 좋아. 그리고 각 캐릭터별로 어느 나라 어떤 상황에 있는지 간략하게 표시할 수 있으면 좋지. 그리고 마지막에 문구를 띄울 때 검은 화면이 아니라 시모네의 웃는 얼굴과 같이 문구를 띄우는게 좋아. 그리고 그 다음에 캐릭터 이미지 썸네일들 12명을 다 배치한 뒤 다른 곳의 하루 타이틀 제시후 페이드 아웃. 이 내용을 반영하여 콘티 ㄷ사시 계획”
- 변경 — `video/TRAILER-PLAN.md`를 v3.1로 고쳤다(119.4초, 장면 13개).
  - **S3 12명 썸네일:** 앱의 캐릭터 화면 녹화(이전 REC-01)를 사진 썸네일로 바꿨다. 사진(`local-assets/photoreal-characters/…` 900×1200) 아래에 이름·나라와 상황 한 줄을 붙인다. 상황 한 줄은 앱의 인물별 이야기 제목(예: 시오네 · 투발루 “바다가 가까워진 우리 집”)이다. 다 놓인 뒤 7초 머물고, 끝에 아시프만 남아 S4 인물 소개로 넘어간다.
  - **S12:** 닫는 질문 “내일, 우리들의 하루는 어떻게 될까요?”를 검은 화면 대신 웃는 시오네 영상(끝 프레임 정지)과 함께 띄운다.
  - **S13:** 12명 썸네일 → 「다른 곳의 하루」 타이틀(3.8초) → 1.1초 검은 페이드아웃으로 끝낸다. 앱 첫 화면 녹화(이전 REC-11)와 검은 화면 닫는 질문은 뺐다.
  - **녹화 계획:** 앱 녹화는 REC-01~09로 다시 번호를 매겼다.
  - `video/README.md` 작업 목차에 한 줄을 더했다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다.
  - 장면 길이 합계가 119.4초(3,582f)인지 계산했다.
  - 12명의 상황 한 줄을 `app/design/scenario-branches.md` 인물 제목과 대조했다.
  - 썸네일 순서를 앱 캐릭터 화면 순서(REC-01 v2 녹화 프레임)와 대조했다.
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `video/README.md`, `PROMPTS.md`

## 2026-11-27-video-checklist

- 실제 요청
  - “영상 수정하는 내용에 대한 작업기록은 어디에 저장되고 이에 대한 체크리스트는 어디에 있지?”
  - “영상 작업 기록들도 체크리스트를 만들되 뭐가 수정됐는지 이미지를 제시한 필요는 없어. 고치기 전 문제상황 고친후 어떻게 바꼈는지만 기록하게 하자. video 폴더에 이 작업기록 md를 추가하여 관리하도록 하자”
- 판단 — 영상 작업 기록은 `PROMPTS.md`(작업별 상세)와 `video/README.md`(목차)에 있었다. 루트 `CHECKLIST.md`는 앱 개선용이라 영상 행이 없었고, 버전별로 무엇이 문제였고 어떻게 바뀌었는지 한눈에 볼 곳이 없었다.
- 변경
  - `video/CHECKLIST.md`를 새로 만들었다(작업 ID · 구분 · 고치기 전 문제 · 고친 후 · 반영, 이미지 없음).
    - 트레일러 수정 22건을 PROMPTS.md 기록(다른 세션의 클립 작업 포함)에서 옮겼다.
    - 버전별 영상 표(v1·v2·v3 예정)를 넣었다.
    - 과정 소개 영상 표는 빈칸으로 두었다.
  - `video/README.md`에 링크와 위치 표 행을 더했다.
  - `CLAUDE.md`와 `AGENTS.md`에 "영상을 고치면 `video/CHECKLIST.md`에 한 줄씩 추가, 루트 CHECKLIST.md에는 영상 행을 만들지 않음" 규칙을 더했다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다. 22건의 작업 ID가 PROMPTS.md 제목과 일치하는지 대조했다.
- 변경 파일 — `video/CHECKLIST.md`(새로), `video/README.md`, `CLAUDE.md`, `AGENTS.md`, `PROMPTS.md`

## 2026-11-27-paseo-worklog-review

- 실제 요청 — “현재 이 paseo창들 내에 작업기록들을 체크해주고 이 대화창도 캡쳐를 통해 작업영상에 만들 수 있는 소스가 될 수 있도록 하자”
- 확인 — Paseo 3분할의 왼쪽은 과정 영상 대화형 프로토타입 제작과 검증 진행, 가운데는 영상 수정 체크리스트 22건 정리 보고, 오른쪽은 기존 기록 지침 개선 완료와 이번 캡처 요청이다. 화면에 보인 보고는 PROMPTS.md의 process-plan-agent-chat-ui·video-checklist 기록 및 f7ec4e2·8d15e89 커밋과 대조했다. 왼쪽 프로토타입은 실행 중이므로 완성·렌더 검증 완료로 판단하지 않았다.
- 캡처 — 2026-11-27 22:28 KST 화면 시계 기준. `local-assets/conversations/2026-11-27-paseo-worklog-review/monitor-2.png`(1920×1080)에 Paseo가 있는 모니터 한 장을 저장했다. 이 대화의 요청과 직전 기록 개선 결과가 읽힌다. `monitor-1.png`(1707×1067)는 다른 모니터의 GitHub 기록 화면이며 DPI 영향이 있는 보조 캡처로, 원본 해상도 증거 및 영상 선별본에서 제외한다. 두 파일은 각각 직접 열어 확인했다.
- 도구와 한계 — Computer Use 및 CUA의 native pipe 연결이 실패했다. 화면 입력·스크롤 없이 PowerShell CopyFromScreen으로 현재 모니터별 PNG를 저장했다. 보이는 작업 내용만 확인했으며 각 창의 과거 대화 전체를 검토한 것은 아니다.
- 영상 활용 — monitor-2.png는 세 도구의 병행 작업을 보여 주는 실제 증거 컷으로 사용 가능하다. 3분할 전체는 작업 환경 소개에 사용하고, 이 대화는 오른쪽 패널을 편집 단계에서 확대해 요청·결정 부분을 보여 준다. 사용자 경로·터미널 하단 정보가 있으므로 공개 전에 해당 영역을 제외하거나 가림 처리하고 가독성을 재검수해야 한다. 현재는 로컬 원본만 보존하며 screenshots/ 공개 선별본은 만들지 않았다. 앞선 worklog-guidance의 대화 캡처 대기는 이 후속 장면으로 보충하되 당시 결정 순간의 캡처로 취급하지 않는다.
- 변경 파일 — PROMPTS.md, conversations/README.md. PNG 두 장은 Git 제외 local-assets에 보관한다. 다른 세션의 paseo.json 및 video/process/는 변경하거나 커밋하지 않는다.
- 검증 — 저장 PNG 2장 재열람 완료, 최근 작업기록·커밋 대조 완료. 문서와 증거 수집 작업이므로 앱 전후 화면 검증은 비대상. 공개용 가림·선별과 영상 삽입은 남은 작업이다.


## 2026-11-27-process-proto-and-spec

- 실제 요청
  - “프로토타입을 먼저 보여줘”
  - “지금 이 방식을 작업영상콘티 md안에 정리해줘. 이런 방식으로 하되 콘티는 다듬어야 해”
- 변경 이유와 한 일 — `video/process/`에 HyperFrames 기반 **에이전트 데스크탑 대화창 프로토타입(`p04-round1-branch.html`, 16초)**을 구현하고, 검증된 연출·기술 규격을 [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md) 2.4절과 7절에 정리했다.
  - 프로토타입 구현 및 보완: 순수 결정론 타이핑(`onUpdate: syncTyping`), `word-break: keep-all`, 상단 통계 색 `#176a67`(WCAG AA 4.5:1 이상 통과), `BEFORE → AFTER` 와이프 완료 시 `BEFORE` 배지 페이드아웃, 2차 ‘깎음’ 턴 2분할 비교 + 우측 하단 실제 Codex 캡처 증거 카드 컷인.
  - `video/process/.gitignore`를 `video/trailer/.gitignore`와 동일한 규칙으로 구성해 복사 에셋·렌더 산출물을 Git에서 제외했다.
- 검증
  - `hyperframes check --json` 통과 (`check_exit=0`, lint·runtime·layout·contrast·craft 오류 0건).
  - `hyperframes snapshot --at 1.8,4.9,6.5,8.8,13.5` 6장 및 렌더링된 `local-assets/video/process-proto-p04.mp4`(794.8 KB, 16.0s, 1920×1080, 30fps) 전 구간 직접 열어 육안 확인 완료. 앱 소스 변경이 없는 영상 프로토타입·문서 작업이므로 앱 화면 전후 촬영은 비대상이다.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `video/PROCESS-PLAN.md`, `video/process/index.html`, `video/process/package.json`, `video/process/hyperframes.json`, `video/process/.gitignore`, `video/process/compositions/p04-round1-branch.html`, `PROMPTS.md`.


## 2026-11-27-process-resolution-guide

- 실제 요청 — “그리고 해상도가 현저히 떨어져. 이를 위한 개선방안을 검토한 뒤 md 작업 지침에 해상도에 관한 내용을 넣어줘”
- 원인 진단 (`ffprobe` 실측) — 프로토타입 `process-proto-p04.mp4`는 `--quality draft`로 렌더링되어 `1920×1080`이지만 비트레이트가 **`405 kbps`**(`trailer-v2.mp4`의 `3,423 kbps` 대비 약 1/8.5)에 불과했고, Stage 2 2분할 카드(`540×338px`, 37.5%)와 우측 하단 Codex 증거 카드(`392×174px`, 20%)의 과도한 축소가 겹쳐 UI·터미널 글자가 뭉개졌다.
- 변경 이유와 한 일 — [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md)에 **2.5절 해상도·선명도 확보 지침**을 추가해 ① 검토용 `--quality looks`(CRF 16) / 최종 `--quality delivery` 필수 사용 및 `ffprobe` 확인 ② 앱 비교는 폭 `1080px` 이상 단일 대형 화면(와이프·순차 교체) 기본, 2분할 시 핵심 영역 확대 크롭 ③ Codex·Paseo 실제 캡처는 작은 썸네일 대신 전용 풀프레임 컷(`1440~1728px`) 또는 발화 확대 크롭 ④ `local-assets/` 고해상도 원본·2x DPR 캡처 및 `22~28px`·고대비 서체 기준을 명문화했다.
- 검증 — `ffprobe`로 `process-proto-p04.mp4`(405 kbps)와 `trailer-v2.mp4`(3,423 kbps) 실측 비교 및 `hyperframes render --help`의 `--quality looks`/`delivery` 옵션 확인. 문서 전용 수정으로 앱 화면 전후 촬영 비대상.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `video/PROCESS-PLAN.md`, `PROMPTS.md`.

## 2026-11-27-trailer-conti-v4

- 실제 요청
  - “트레일러 v3 md 부터 다시 검토해보자”
  - (검토 보고 뒤) “길이는 1분 20초 정도로 줄이자. 2.돌아보기는 아시프로 맞추되, 이러한 어려움을 겪는 다양한 사람들의 하루를 체험할 수 있음이 드러나야 해. 3.질문한 것을 ai가 찾아서 답변하는 모습만 보여줘도 충분해, 4.마지막에 다른 곳의 하루 타이틀 위에 도덕 인권 수업용이라는 h3느낌으로 넣어주면 돼. md수정해줘”
- 검토에서 찾은 것(v3.1) — 네 가지였다.
  1. 119.4초로 채점 기준(30~60초)의 두 배다.
  2. 아시프의 하루를 따라가다 돌아보기에서 시오네로 바뀌어 주인공이 끊긴다.
  3. AI의 조사 도우미 역할이 빠졌고, 실제 앱 순서(돌아보기 → 질문·조사 → 글)와도 어긋난다.
  4. "누구에게"를 드러내는 단서가 약하다.
- 변경 — `video/TRAILER-PLAN.md`를 v4로 다시 썼다(81.8초, 2,454f, 장면 13개).
  - **처음:** 여는 문장 → 아시프 한 명 → 12명 썸네일(이름·나라·상황).
  - **아시프의 하루:** 장면·AI 대화 → 상황 한 문장(“정전된 찜통 집에서 숨이 찬 어머니, 쉼터까지는 걸어서 30분입니다.”) → 선택지 → 웹앱에서 고르기 → **아시프 돌아보기** → **질문을 보내면 AI가 자료를 찾아 답하는 조사 장면**.
  - **다양한 사람들(새 장면):** 라마·암나·그라스 영상 세 개와 “열두 사람이 겪는 서로 다른 어려움을 살아 볼 수 있습니다.”
  - **세 가지 글:** 신문 기사 → 정책 제안서 → 편지.
  - **끝:** 웃는 시오네와 닫는 질문 → 12명 썸네일, 소제목 **도덕 · 인권 수업용**, 타이틀 「다른 곳의 하루」 → 검게 페이드아웃.
  - **뺀 장면:** 길이를 맞추려고 인물 소개 화면·글 형식 고르기·갤러리 장면을 뺐다. 앱 녹화는 REC-01~07로 줄였다.
  - **기록:** `video/CHECKLIST.md`에 23~29번을 더하고 12·17번 반영 칸과 v3 길이를 고쳤다. `video/README.md` 목차에 한 줄을 더했다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다.
  - 장면 길이 합계가 81.8초인지 계산했다.
  - 문장마다 머무는 시간을 규칙(글자 수 ÷ 8 + 1초)과 대조했다. 모두 맞고, S6 선택지 카드만 7.7초로 기준(7.9초)에 0.2초 모자란다.
  - S3 썸네일의 상황 한 줄은 5.5초 안에 다 읽지 못해도 되는 것으로 검수 기준에 적었다(이름·나라는 읽힘).
  - S9 질문 문구와 아시프의 질문·조사 화면은 녹화 전에 앱에서 확인할 항목으로 남겼다.
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md`


## 2026-11-27-process-conti-refine

- 실제 요청 — “콘티 다듬어줘”
- 변경 이유와 한 일 — [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md)의 콘티를 앞서 확정한 **에이전트 데스크탑 대화창 방식**과 **해상도·선명도 확보 지침(2.4절)**에 100% 맞도록 전면 다듬었다.
  - **축소 뭉개짐 구조 제거**: 2분할 데스크톱 카드(`540×338px`)와 작은 우측 하단 증거 썸네일(`396px`)을 폐기하고, 모든 데스크톱 비교를 **`1104×690px` 단일 대형 화면 순차 와이프**로 통일했다. 실제 Codex 데스크탑·Paseo 3분할 캡처는 **Act 2(`P03`) 전용 풀프레임 컷(`1600×900`)**으로 분리해 선명도를 지켰다.
  - **호흡·밀도 최적화**: 6대 라운드(16초씩 빽빽함)를 **핵심 5대 라운드 × 18초**(시나리오 분기 · 35mm 실사/앨범/경량화 · 몰입/글쓰기/피드백 · 갤러리 SQLite DB/모바일 칩 · Veo 재촬영/트레일러 v1→v2)로 압축해 **총 2분 36초(156초 · 10씬)**의 여유 있는 리듬으로 완성했다.
- 검증 — `video/PROCESS-PLAN.md` 3절 타임라인 합산(`7+14+20+18×5+16+9 = 156초`) 및 참조 에셋 경로 대조 완료. 문서 전용 수정으로 앱 화면 전후 촬영 비대상.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `video/PROCESS-PLAN.md`, `PROMPTS.md`.


## 2026-11-27-process-rec-fullscreen-cutin

- 실제 요청 — “코덱스 및 paseo에서 한 캡쳐본은 전체화면에서 잠깐 보여주고 다시 넘어가는게 좋아 즉 이때 실제 작업화면이라는 텍스트와 recording하고 있는 듯한 깜박이는 표시를 넣어주면 더 좋아.”
- 변경 이유와 한 일 — [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md)의 1절·2.4절·`2.5절(전체화면 ● REC · 실제 작업 화면 컷인 규격)`·`P03-workflow`에 Codex 데스크탑 및 Paseo 실제 캡처를 **`1920×1080` 전체화면으로 `1.8~2.5초` 잠깐 보여 준 뒤 넘어가는 컷인** 방식으로 반영하고, 좌측 상단에 **깜빡이는 빨간 `● REC · 실제 작업 화면`** 배지(결정론 GSAP 점멸, `repeat: -1` 금지) 규격을 추가했다.
- 검증 — 문서 전용 수정으로 앱 화면 전후 촬영 비대상.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `video/PROCESS-PLAN.md`, `PROMPTS.md`.

## 2026-11-27-kofi-clip

- 실제 요청 — “코피 클립을 제작해줘 그럼”
- 기준 이미지 — `local-assets/photoreal-characters/diversity-20261126/ghana.png`를 직접 열어 확인했다. 카카오 나무 앞에서 황토색 셔츠를 입고 검은 가방끈을 잡으며 공책과 연필을 든 코피다. 이미지의 얼굴·옷·소품을 유지한다.
- 제작 명세 — 기존 클립과 맞춰 세로 9:16, 8초, 무음. 코피가 가방끈을 가볍게 잡고 나무 사이를 잠시 바라본 뒤 공책으로 시선을 옮긴다. 대사·입 모양 연기·위험한 노동은 넣지 않는다. 트레일러에서 3:4로 잘라도 얼굴과 공책이 남도록 구성한다.
- 생성 프롬프트 — Use the supplied character image as the identity and first-frame reference. Preserve this exact Ghanaian schoolboy, face, short hair, ochre shirt, black backpack, notebook and pencil, and the cocoa trees. A single continuous 8-second photorealistic shot. He gently holds his backpack strap, his initial smile softly settles into a thoughtful closed-mouth expression, he briefly looks toward the cocoa grove, then lowers his gaze to his notebook. Subtle natural breathing and leaves moving in a light breeze. Very slow camera push-in, no cuts. Keep face and notebook within the central 3:4 safe area of a vertical 9:16 frame. No speech, no lip-sync, no audio, no added text, no new people, no tools or dangerous labor. Preserve natural anatomy and the original clothing and props.
- 실행 결과 — 기존 Google Flow 브라우저 접근은 Computer Use native pipe 연결 실패로 진행 불가. 대안으로 연결된 Weave에서 Veo 3.1 Fast를 조회했지만 Figma–Weave 계정 미연결 응답을 받았다. 생성 요청은 제출되지 않았으며 새 MP4는 없다. 완료로 처리하지 않는다.
- 남은 작업 — Flow 브라우저 제어 연결 복구 또는 영상 생성 서비스 연결 후 생성·다운로드, 기존 클립과 재생 비교, 얼굴·손·공책의 일관성·무음·해상도 검수. 예정 저장 경로는 `local-assets/video/clips/07-ghana.mp4`이며 아직 존재하지 않는다.
- 검증·기록 — 참조 이미지 직접 확인. 앱 변경이 없어 앱 전후 촬영 비대상. 대화 캡처는 이번 실행에서 확보하지 못해 대기로 남긴다. 변경 파일은 PROMPTS.md뿐이며 콘티와 체크리스트에 제작 완료를 기재하지 않는다.
- 추가 요청 — “그럼 코피 프롬프트만 정리해서 핸드오프 문서로 남겨줘”
- 핸드오프 — [video/KOFI-CLIP-HANDOFF.md](video/KOFI-CLIP-HANDOFF.md)에 참조 이미지, 기존 클립, 생성 설정, 복사할 영어 프롬프트, 저장 경로와 검수 기준을 정리했다. 원본의 웃는 표정에서 자연스럽게 입을 다물도록 하고 공책·연필을 유지하도록 구체화했다. 영상 생성 및 콘티 교체는 수행하지 않았다.
- 문서 검증 — 참조 이미지와 기존 시오네 클립 경로 존재 확인, git diff --check 통과. 앱 전후 촬영 비대상. 브라우저 연결 재확인도 native pipe 오류여서 대화 캡처 대기 상태는 유지한다. 이번 변경 파일은 video/KOFI-CLIP-HANDOFF.md, PROMPTS.md다.
- 후속 요청 — “코피 클립 핸드오프 문서를 확인하여 코피 클립 영상을 만들어줘” / `/browser` / “클립 작업 폴더에 옮겨줘”
- 생성 실행 — `/browser` 에이전트로 기존 Google Flow 프로젝트(`11월 27 - 16:22`, `Veo 3.1 - Fast`, 세로 9:16, 720p, 8초, `x1`, 무음 동영상 반환 ON)에 `local-assets/photoreal-characters/diversity-20261126/ghana.png`를 시작 프레임으로 업로드해 생성했다.
  - 1차 시도: 핸드오프 원문의 `"Kofi, the same 13-year-old Ghanaian schoolboy"` 문구가 유명인(Kofi Annan) 정책 필터에 오탐되어 실패(크레딧 환불, 잔여 886 유지).
  - 2차 시도: 해당 구절에서 `"Kofi"`와 `"Ghanaian"`만 제거해 `"the same 13-year-old schoolboy in the reference"`로 수정(나머지 연출·제약 동일)하여 정상 생성 및 720p 원본 MP4 다운로드 완료(20 크레딧 사용, 잔여 866).
- 저장 및 무음 사본 — 바탕화면 다운로드 원본(`Boy_holding_notebook_in_grove_cae8db3c.mp4`)을 `local-assets/video/clips/07-ghana.mp4`(4,272,341 B, 4.07 MB)로 이동했다(기존 6편 미덮어씀). Flow UI에서 무음 옵션을 켰으나 `ffprobe`/`volumedetect` 확인 결과 AAC 오디오 트랙(`mean_volume: -47.6 dB`, `max_volume: -17.5 dB`)이 남아 있어, 핸드오프 기준에 따라 원본을 보존하고 `ffmpeg -c:v copy -an`으로 오디오를 제거한 편집용 무음 사본 `local-assets/video/clips/07-ghana-silent.mp4`(4,122,245 B, 3.93 MB)를 별도 생성했다.
- 검수 결과 — `ffprobe` 실측 `720×1280`(9:16), `24fps`, `7.93s`(무음 사본 `7.92s`, 비디오 단독 스트림). `07-ghana.mp4` 00:00~00:07 전 구간을 직접 열어 육안 대조했다: ① 00:00 얼굴·짧은 머리·황토색 셔츠·검은 배낭·공책(기어 그림)·연필·카카오 나무가 `ghana.png`와 일치 ② 00:01~00:02 미소가 차분한 표정으로 바뀌며 입 다문 상태 유지(말하는 입 모양 없음) ③ 00:03~00:05 천천히 줌인하며 카카오 나무 쪽으로 시선 이동, 00:06~00:07 공책을 내려다보며 연필을 자연스럽게 쥐고 머무름 ④ 손가락·공책·연필 변형이나 컷 전환 없음, 중앙 3:4 편집 안전 영역 유지. 앱 소스 변경이 없는 영상 클립 생성 작업이므로 앱 전후 촬영은 비대상이며, 대화 캡처는 격리 세션이어서 대기 상태를 유지한다.
- 남은 항목 — 아시프(A안) vs 코피(B안) 트레일러 최종 선택 및 B안 채택 시 앱 녹화(REC-K1~K4)와 트레일러 조립 반영(이번 작업은 클립 1편 생성·검수까지만 완료).

## 2026-11-27-trailer-plan-kofi

- 실제 요청 — “상황을 아시프가 아닌 코피 소개 → 코피의 대화·선택·돌아보기·조사 → 다른 학생들의 상황로 이어지게 코피의 상황이 적용된 md도 만들줘. 왜냐하면 학생들이 이용하는 수업용 앱인데 학생들의 상황으로 하는게 더 공감이 되기 때문이야”
- 변경 — A안(`video/TRAILER-PLAN.md`, 아시프)은 두고, B안 `video/TRAILER-PLAN-KOFI.md`를 새로 만들었다(82.7초, 2,481f).
  - **주인공:** 코피(13살, 가나 카카오 마을). 아침 장면 「“오늘 하루만 같이 가자”」의 대본(`app/design/scenario-branches.md`)에서 사실을 가져왔다.
  - **상황:** “일손이 모자란 아빠는 밭에 같이 가자고 하고, 오늘은 수학 시험 날입니다.”
  - **선택지:** A 아빠를 따라 밭에 간다 / B “학교에 갈게요. 대신 저녁에 집안일을 다 할게요.”
  - **웹앱 장면:** B를 누른다. 대본상 결과는 시험은 잘 봤지만 아빠가 허리를 삐끗한 것이다.
  - **돌아보기:** “어느 쪽을 골라도 일꾼을 쓸 돈이 없는 건 그대로였다.”
  - **AI 조사:** 질문 예시는 “카카오 농가 아이들은 왜 학교 대신 밭에 갈까?”다.
  - **다른 학생들:** 라마·암나·그라스(모두 14살)와 “다른 나라 또래들이 겪는 서로 다른 어려움도 살아 볼 수 있습니다.”
  - **이어짐:** 세 가지 글의 마지막 편지가 코피의 글이라 처음 만난 코피로 앱 장면이 맺어진다.
  - **문서 구성:** 2·3·6·8절(규칙·비주얼·사운드·구조)은 A안을 따르고 달라지는 부분만 적었다.
  - **확인할 점:** 코피는 영상 클립이 없어 S2는 사진으로 하고, 클립을 새로 만들지는 결정 항목으로 남겼다.
  - **연결:** A안 머리에 B안 링크를, `video/CHECKLIST.md`에 30번을, `video/README.md`에 파일 구성과 목차를 더했다.
- 검증 — 문서 전용 변경이라 앱 화면 촬영은 비대상이다.
  - 장면 길이 합계가 82.7초인지 계산했다.
  - 상황·선택지·결과·돌아보기 문장을 코피 아침 대본과 대조했다.
  - 선택지 버튼 문구와 질문·조사 화면은 녹화 때 배포 화면과 대조할 항목으로 남겼다.
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN-KOFI.md`(새로), `video/TRAILER-PLAN.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md`


## 2026-11-27-process-proto-v2-delivery

- 실제 요청 — “아직 프로그램을 완성한게 아니기 때문에 첫 수정화면 즉 코덱스 데스크탑 앱에서 영상을 읽고 채점기준 및 작성방법을 md로 정리해달라는 것부터 시작해서 간단한 몇가지 수정사항을 다룬 프로토타입 영상으로 제시해줘 시간은 15초만 있어도 돼. 지금은 어떤방식으로 되어가는지를 보는거니까”
- 변경 이유와 한 일 — `video/process/compositions/proto-v2-flow.html`과 `video/process/index.html`에 **15초 전체 흐름 프로토타입 v2**를 구현하고, `PROCESS-PLAN.md` 2.4~2.5절 기준대로 **`--quality delivery`**로 렌더링했다.
  - `0:00–0:02.9`: 전체화면 `● REC · 실제 작업 화면`(Codex Desktop 과제 분석 `10-assignment.png` → MD 규칙 정리 `12-recording-rules.png`, 빨간 점 점멸)
  - `0:02.9–0:12.4`: 에이전트 데스크탑 대화창 2턴(시나리오 분기 + 35mm 실사·12명 앨범) + `1104×690px` 단일 대형 가로 와이프 비교
  - `0:12.4–0:15.0`: 전체화면 `● REC · 실제 작업 화면`(Paseo 3분할 멀티 에이전트 `paseo-workflow-redacted.png`)
- 검증
  - `hyperframes check --json` 오류 0건 통과.
  - `ffprobe` 실측: `1920×1080` · `30fps` · `15.0s` · **`6,803 kbps`** (`12.2 MB`, 이전 `draft` `405 kbps` 대비 약 **16.8배** 화질 향상).
  - `local-assets/video/process-proto-v2.mp4` 전 구간(00:00~00:14) 직접 열어 육안 검수 완료. 앱 소스 변경이 없는 영상 프로토타입 작업이므로 앱 화면 전후 촬영 비대상.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `video/process/index.html`, `video/process/compositions/proto-v2-flow.html`, `PROMPTS.md` (완성 MP4는 Git 제외 `local-assets/video/process-proto-v2.mp4`).

## 2026-11-27-trailer-render-quality

- 실제 요청 — “이 떄 영상 제작 md에 비트레이트 즉 고화질 렌더링을 위한 내용도 포함되어 있어야 해” (B안 작성 중에 받은 요청)
- 판단 — v2 렌더 결과(`local-assets/video/trailer-v2.mp4`)는 59.5초에 25.5MB, 평균 약 3.4Mbps였다. 앱 녹화 프레임도 JPEG(품질 95)로 받았다. HyperFrames `render --help`에서 `--crf`, `--video-bitrate`, `--max-bitrate`, `--video-frame-format png`(화면 녹화용 원본 프레임 추출), `--resolution 1440p/4k`를 확인했다.
- 변경 — `video/TRAILER-PLAN.md`에 **3.1 고화질 렌더링 규격**을 추가했다.
  - **녹화 원본:** PNG 2880×1800
  - **중간 MP4:** 앱 녹화 CRF 10, 인물 영상 CRF 12, 썸네일 PNG 또는 JPG 95
  - **최종 제출본:** `--quality delivery --video-bitrate 16M --max-bitrate 24M --video-frame-format png --resolution 1080p`
  - **선택 보관본:** 1440p 24Mbps
  - **예상 크기:** 82초 기준 1080p 약 164MB, 1440p 약 246MB. 제출처 파일 크기 제한을 먼저 확인하고, 넘으면 업로드본(8M)을 따로 만든다.
  - **렌더 후 확인:** `ffprobe` 평균 비트레이트와 100% 크기 프레임을 본다.
  - 녹화 규격 줄과 검수 기준 3번, 제작 순서 4번도 맞췄다.
  - `video/TRAILER-PLAN-KOFI.md`(B안)는 이 규격을 따른다고 적고 출력 줄에 렌더 규격을 더했다.
  - `video/CHECKLIST.md` 31번과 `video/README.md` 목차에 한 줄씩 더했다.
- 검증 — 문서 전용 변경. 옵션 이름은 설치된 HyperFrames 0.9.102의 `render --help` 출력과 대조했다. 예상 크기는 82초 × 비트레이트로 계산했다. 실제 화질은 v3 렌더 뒤 확인할 항목이다.
- 변경 파일 — `video/TRAILER-PLAN.md`, `video/TRAILER-PLAN-KOFI.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md`


## 2026-11-27-cleanup-lowres-captures

- 실제 요청 — “paseo 캡쳐본이 해상도가 꺠져있는 것들이 있어 이를 파악해서 고해상도가 아닌 작업 캡쳐본 이미지들은 다 삭제해줘”
- 변경 이유와 한 일 — `local-assets/conversations/`, `screenshots/conversations/`, `video/process/assets/conv/`의 모든 작업 캡처 PNG 해상도를 전수 측정해, 1920×1080 네이티브 해상도에 미달해 확대 시 깨지는 저해상도 캡처 6개 파일을 삭제하고 [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md)의 Paseo 에셋 경로를 네이티브 `1920×1080` 고해상도 캡처(`local-assets/conversations/2026-11-27-paseo-worklog-review/monitor-2.png` · `2026-11-27-trailer-v2/paseo-monitor-01.png`)로 교체했다.
  - 삭제된 저해상도 파일:
    - `local-assets/conversations/2026-11-26-paseo-workflow/paseo-window-original.png` (`1536×816`)
    - `local-assets/conversations/2026-11-26-paseo-workflow/paseo-workflow-original.png` (`1536×816`)
    - `screenshots/conversations/2026-11-26-paseo-workflow/paseo-workflow-redacted.png` (`1536×816`)
    - `video/process/assets/conv/paseo-workflow-redacted.png` (`1536×816`)
    - `local-assets/conversations/2026-11-26-min-length/01-request-deploy-terminal.png` (`642×975`)
    - `local-assets/conversations/2026-11-27-paseo-worklog-review/monitor-1.png` (`1707×1067`, 150% DPI 축소·개인 브라우저 탭 포함)
  - 유지된 원본 픽셀 크롭: `2026-11-25-photoreal-characters/01-decision-terminal.png` (`1350×1080`, 1080p 원본에서 개인 메신저만 잘라낸 공개 증거).
- 검증 — 삭제 후 잔존 Paseo 캡처 4종(`1920×1080`) 육안 선명도 확인 완료. 문서·에셋 정리 작업으로 앱 화면 전후 촬영 비대상.
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `screenshots/conversations/2026-11-26-paseo-workflow/paseo-workflow-redacted.png`(삭제), `video/PROCESS-PLAN.md`, `PROMPTS.md`.


## 2026-11-27-trailer-v3-kofi

- 실제 요청 — “b안으로 트레일러 다시 만들자.”
- 변경 이유와 한 일 — [video/TRAILER-PLAN-KOFI.md](video/TRAILER-PLAN-KOFI.md) B안(13살 학생 코피 시점, 82.7초 · 2,481f @ 30fps)과 [video/TRAILER-PLAN.md](video/TRAILER-PLAN.md) 3.1절 고화질 규격에 맞춰 `video/trailer/` 프로젝트를 전면 개편하고 본편을 렌더링했다.
  - **고화질 앱 녹화 7편 (`video/trailer/tools/record-app.mjs`)**: 배포 사이트(`https://onischool.net/anotherday/`)를 `1440×900` × `deviceScaleFactor: 2` (`2880×1800` PNG 무손실 CDP screencast) → `30fps` H.264 High **CRF 10**으로 `REC-K1~K7` 녹화(`REC-K1` 코피 아침 본문·답 칩·실제 배포 아빠 AI 대답, `REC-K2` 선택지 B 클릭·결과 화면[선택지 즉시 노출용 `/api/chat` 모의], `REC-K3` 돌아보기 입력, `REC-K4` 질문·실제 배포 AI 조사 도우미 답과 ILO 원문 자료, `REC-K5~K7` 완성 신문 기사·정책 제안서·코피 편지, 학생 이름은 `김*늘`·`이*아`·`박*준`으로 가림).
  - **인물 클립·썸네일 준비 (`video/trailer/tools/prepare-assets.sh`)**: 방금 생성한 코피 무음 클립(`07-ghana-silent.mp4`)과 라마·암나·그라스·시오네(끝 4.6초 + 끝 정지 프레임 `04-tuvalu-last.jpg`)를 3:4 `810×1080` CRF 12로 가공하고, 12명 썸네일(`video/trailer/assets/cast/*.jpg`, `600×800` JPG 95)을 생성했다.
  - **13개 장면 구현 (`video/trailer/tools/build-scenes.mjs`, `video/trailer/index.html`)**: S1 `opening` ~ S13 `finale`(82.7초) 구성, 구 v2 장면 파일 8개 정리.
  - **스냅숏 검수 후 보정**: 19장 스냅숏 육안 검수에서 S11 세 가지 글 상단 제목이 살짝 잘리는 것을 확인해 `scale: 1.26, x: -125, y: 112`(편지 `y: 100`)로 보정하고, S3·S5·S6 의도적 정지 구간에 `data-hold`를 추가했다.
  - **고화질 렌더링**: `--fps 30 --quality delivery --video-bitrate 16M --max-bitrate 24M --video-frame-format png --resolution 1080p`로 `local-assets/video/trailer-v3-kofi.mp4` 생성.
- 검증
  - `hyperframes check --json`: `lint` · `runtime` · `layout` · `contrast` · `craft` · `audio` 전 항목 오류 0건 통과.
  - `ffprobe` 실측: `1920×1080`, `30fps`, `h264`, `yuv420p`, `82.70s`, `128,487,541 B` (`122.5 MB`), 평균 비트레이트 **`12.43 Mbps`** (목표 16M의 77.7%, v2 `3.4 Mbps` 대비 3.6배).
  - 육안 검수: 녹화 원본 `REC-K1~K7` 7편, 스냅숏 19장 + S11 보정 3장, 최종 MP4 추출 100% 프레임 3장(`20s` AI 대화, `53.5s` AI 조사, `82.65s` 마지막 검은 화면) 직접 열어 본문·버튼·ILO 자료 글자 선명도와 마지막 검은 화면 확인 완료. 앱 소스 변경이 없는 영상 제작 작업이므로 앱 전후 촬영은 비대상이며, 대화 캡처는 격리 환경이어서 대기 상태를 유지한다.
- 남은 항목 — 배경 음악·클릭 효과음(현재 무음), 패들렛 파일 크기 제한 확인(초과 시 `8M` 업로드본 별도 생성), 최종 길이(82.7초 vs 30~60초) 확인.
- 변경 파일 — `video/trailer/index.html`, `video/trailer/tools/build-scenes.mjs`, `video/trailer/tools/record-app.mjs`, `video/trailer/tools/prepare-assets.sh`, `video/trailer/compositions/*` (B안 12개 생성·구 v2 8개 삭제), `video/trailer/assets/cast/*.jpg` (12장), `video/trailer/REVIEW.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md` (완성 MP4는 Git 제외 `local-assets/video/trailer-v3-kofi.mp4`).

## 2026-11-28-trailer-audio-plan

- 실제 요청
  - “/local-assets/video/trailer-v3-kofi.mp4로 만들었는데 배경음악과 나레이션을 넣어야 하는데 어떤 방식으로 하면 좋을까 검토를 먼저해줘”
  - “일단 내용 정리후 커밋해줘”
  - “나레이션은 tts 활용 음원은 heygen 활용”
- 확인
  - `trailer-v3-kofi.mp4`는 82.7초, 1920×1080, 평균 12.4Mbps, 128MB이고 소리 트랙이 없다(`ffprobe`).
  - HyperFrames 내장 TTS(Kokoro-82M)는 한국어를 지원하지 않는다(`hyperframes tts --help`의 언어 목록).
  - HyperFrames 오디오 도구는 직접 녹음 파일도 받아 단어 타이밍을 뽑는다(`media-use/references/audio.md`).
- 변경 — `video/TRAILER-PLAN-KOFI.md`에 **5. 오디오 계획**을 넣고 정할 것을 6절로 옮겼다.
  - **5절 내용:** 나레이션 목소리 비교, 배경음악 방법, 대본 원칙(화면 글을 그대로 읽지 않고 약 200~250자만), 장면별 대본 초안, 넣는 방식(프로젝트 안 `<audio>` + 다시 렌더), 소리 크기(덕킹, −16~−14 LUFS, −1dBTP).
  - **결정 반영:** 나레이션은 Gemini TTS(“tts 활용”을 한국어가 되는 TTS로 해석), 배경음악은 HeyGen 음악 목록. 대본은 결정 대기로 남겼다.
  - **다른 세션 결정 표시:** B안 제작(`6b5de02`)과 코피 클립 생성(`59c18e1`)을 결정 완료로 적었다.
  - `video/CHECKLIST.md` 32번과 `video/README.md` 목차에 한 줄씩 더했다.
- 검증 — 문서 전용 변경. 측정값은 위 명령 결과와 대조했다.
- 남은 항목 — HeyGen 로그인, 대본 확정(S1 “오늘도/오늘” 포함), Gemini TTS 목소리 고르기, 생성 뒤 장면 길이 조정과 소리 측정·청취 확인.
- 대화 캡처 — 찍지 않았다(캡처 대기). 위 실제 요청 발췌로 대신한다.
- 변경 파일 — `video/TRAILER-PLAN-KOFI.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md`


## 2026-11-28-trailer-kofi-polish-spec

- 실제 요청
  - “앱 화면을 확대해서 누르는 장면이 있는데 이때 확대본이 선명도가 깨져. html에서 확대하면서 녹화하면 되는 거 아닐까? 한번 검토해줘. 그리고 세가지 활동을 보여줄 때 옆에 인물 이름이 나오는 공간이 짤려 전체 화면이 다 나올 수 있게 해야 해. 그리고 마지막 페이드아웃 시 나오는 인물은 그냥 원래 히어로 섹션에 있었던 이미지 크기를 그대로 살려서 페이드 인으로 나와서 페이드아웃하면 돼. 바로 렌더링 하지 말고 검토해줘. 그리고 수정 내용 커밋 푸시하자”
  - “수정내용 md 수정후 커밋 푸시”
- 검토 및 문서 반영 내용 — 바로 렌더링하지 않고 세 가지 개선 명세를 [video/TRAILER-PLAN-KOFI.md](video/TRAILER-PLAN-KOFI.md), [video/TRAILER-PLAN.md](video/TRAILER-PLAN.md), [video/CHECKLIST.md](video/CHECKLIST.md)(34~36번), [video/README.md](video/README.md)에 반영했다.
  1. **확대본 선명도 해결 (`S4 · S7 · S8 · S9`)**: `REC-K1~K4` 원본이 `2880×1800`이어도 HyperFrames에서 `1392×870` `<video>`에 CSS `transform: scale(1.55~1.65)`를 걸면 래스터 재확대로 글자가 뭉개진다. `record-app.mjs` 녹화 단계에서 HTML/브라우저 자체를 확대(벡터 폰트 네이티브 재래스터화)하며 녹화하고 HyperFrames에서는 `scale: 1` 1:1 픽셀 매핑으로 재생하도록 명세를 변경했다.
  2. **세 가지 활동 전체 화면 (`S11`)**: `scale: 1.26` 확대로 왼쪽 인물 사진·이름(`시오네`·`마리암`·`코피`)이 잘리던 문제를 없애기 위해 `scale: 1` 전체 화면(`1392×870`) 노출로 변경했다.
  3. **마지막 인물 히어로 크기 (`S13`)**: 작은 6×2 썸네일 격자(`196×224`) 대신 앱 원래 히어로 섹션(`app/design/hero-album.md`)의 큰 3:4 사진 카드 크기와 비율을 그대로 살려 페이드인 → 타이틀 → 검은 화면 페이드아웃으로 변경했다.
- 검증 — 문서 전용 수정으로 앱 화면 전후 촬영 비대상. `git diff --check` 통과, `video/CHECKLIST.md` 표 구문 및 작업 ID 링크 대조 완료. 대화 캡처는 격리 환경이어서 대기 상태를 유지한다.
- 남은 항목 — `record-app.mjs` 브라우저 자체 확대 녹화 구현, `build-scenes.mjs` S11 전체 화면·S13 히어로 크기 반영, 스냅숏 확인 후 v3.1 재렌더링.
- 변경 파일 — `video/TRAILER-PLAN-KOFI.md`, `video/TRAILER-PLAN.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md`.
- 후속 요청 — “수정된 md를 근거로 트레일러 영상 만들어줘”
- 구현 및 렌더링 (v3.1)
  - **`video/trailer/tools/record-app.mjs`**: `1440px` 데스크톱 레이아웃을 고정한 채 브라우저 네이티브 `CSS zoom(1.5~1.55)` + `scrollTo`로 확대하며 `2880×1800` PNG 무손실 → CRF 10 MP4로 `REC-K1~K4`를 재녹화했다(`REC-K1` 12.8s, `REC-K2` 12.2s, `REC-K3` 10.4s, `REC-K4` 11.6s — 1차 녹화에서 `#ask-panel` 스크롤 위치를 확인해 바로 보정 재녹화). `REC-K5~K7`은 이미 2880×1800 전체 화면이므로 재사용.
  - **`video/trailer/tools/build-scenes.mjs` & `compositions/*`**: `app-scene`, `app-choice`, `app-reflect`, `app-ask`에서 CSS `transform: scale()`을 제거해 `scale: 1` 1:1 픽셀 매핑으로 변경하고, `app-docs`(S11)도 `scale: 1` 전체 화면(`1392×870`)으로 왼쪽 인물 이름·초상과 오른쪽 문서를 모두 노출했다. `finale`(S13)는 앱 히어로 섹션 원래 3:4 큰 사진 카드(`330×440`, 양끝 7% 투명 마스크, 하단 캡션)로 페이드인 → 타이틀 → 1.1초 검은 화면 페이드아웃을 구현했다. 라마(`gaza`)·아시프(`pakistan`) 썸네일(`assets/cast/`)도 최신 미디엄 샷으로 동기화.
  - **렌더링**: `--fps 30 --quality delivery --video-bitrate 16M --max-bitrate 24M --video-frame-format png --resolution 1080p`로 `local-assets/video/trailer-v3-kofi.mp4` 재생성.
- 검증
  - `hyperframes check --json`: 전 항목(`lint` · `runtime` · `layout` · `contrast` · `craft` · `audio`) 오류 0건, `dead_stretch` 경고 0건 통과.
  - `ffprobe` 실측: `1920×1080`, `30fps`, `h264`, `yuv420p`, **`82.70s`** (2,481f), **`124.1 MB`** (`130,103,226 B`), 평균 비트레이트 **`12.59 Mbps`** (`12,585 kbps`).
  - 육안 검수: 재녹화 `REC-K1~K4` 4편, v3.1 스냅숏 13장, 최종 MP4 추출 100% 프레임 5장(`20s` AI 대화 확대, `53.5s` AI 조사 확대, `63s` 신문 기사 전체 화면, `80.5s` 히어로 타이틀, `82.65s` 검은 화면)을 직접 열어 확대 구간 글자 번짐 없음·S11 왼쪽 인물 이름 노출·S13 히어로 크기 페이드아웃을 확인 완료. 앱 소스 변경이 없는 영상 작업이므로 앱 전후 촬영 비대상, 대화 캡처는 격리 환경으로 대기 유지.
- 남은 항목 — B안 5절 오디오(Gemini TTS 나레이션 대본 확정 + HeyGen 배경음악 적용), 패들렛 업로드 용량 확인(`124.1 MB`).
- 후속 변경 파일 — `video/trailer/tools/record-app.mjs`, `video/trailer/tools/build-scenes.mjs`, `video/trailer/compositions/*`, `video/trailer/assets/cast/gaza.jpg`, `video/trailer/assets/cast/pakistan.jpg`, `video/trailer/REVIEW.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md` (완성 MP4는 Git 제외 `local-assets/video/trailer-v3-kofi.mp4`).


## 2026-11-28-portrait-framing-balance

- 실제 요청
  - “인물들 첫 이미지를 보면 라마만 다른 인물들과 다르게 배율이 커. 즉 다른 인물들은 조금 멀리서 찍은 듯한 느낌으로 배율이 비슷한데 라마만 가까이 찍은 느낌이야. 한번 검토해줘”
  - “라마와 아시프 둘다 수정 진행해줘 수정 후 커밋 푸시”
- 변경 이유와 한 일 — 12명 전체 대표 초상(`app/dist/assets/characters/*.webp`)을 육안 비교한 결과, 나머지 10명이 머리 위 여백 20~28%의 미디엄 샷인 반면 라마(`gaza.webp`, 여백 12%)와 아시프(`pakistan.webp`, 여백 14%)만 카메라가 가까워 홈 히어로 앨범과 캐릭터 목록에서 배율이 튀었다.
  - 기존 고해상도 원본(`local-assets/photoreal-characters/diversity-20261126/gaza.png`, `pakistan.png`)의 얼굴·복장·소품·배경을 그대로 유지하고 `tuvalu.png`의 미디엄 샷 구도(머리 위 여백 ~22%, 허벅지 위)에 맞춰 2장을 재생성(`local-assets/photoreal-characters/framing-20261128/` 원본 보관)했다.
  - 660×884 WebP(`gaza.webp` 41.7KB, `pakistan.webp` 66.4KB)와 200×200 얼굴 썸네일(`gaza-face.webp` 5.0KB, `pakistan-face.webp` 7.7KB)을 교체하고 `app/dist/app.js`·`app/dist/index.html`의 `ART_V`를 `20261128-frame`으로 올렸다.
- 검증
  - `cd app && node validate.cjs` → `PASS: 12 unique scenarios, 47 scenes, 94 choices, 96 complete choice paths; branched slots 13 ...`
  - 로컬 http://127.0.0.1/ (API 차단)에서 PC(1440×900)·모바일(390×844, 2x 780×1688) 홈·캐릭터 목록 전후 촬영(`local-assets/screenshots/2026-11-28-portrait-framing-balance/`).
  - 전후 PNG와 새 얼굴 썸네일 2장을 모두 직접 열어 확인한 결과, 캐릭터 목록 1행(시오네·아시프·루파·호단)과 2행(라마·나데주·코피·암나)의 얼굴 크기·눈높이·여백이 균일하게 정렬되었고 잘림·가림 없음.
- 공개한 대표 화면 — [목록 전](screenshots/2026-11-28-portrait-framing-balance/before-desktop-atlas.png) · [목록 후](screenshots/2026-11-28-portrait-framing-balance/after-desktop-atlas.png) · [홈 전](screenshots/2026-11-28-portrait-framing-balance/before-desktop.png) · [홈 후](screenshots/2026-11-28-portrait-framing-balance/after-desktop.png) · [모바일 후](screenshots/2026-11-28-portrait-framing-balance/after-mobile.png)
- 대화 캡처 — 이 세션은 격리 데스크톱(`exebox-*`) 환경이므로 Paseo 창 직접 촬영은 불가하며, 위 실제 요청 발췌로 기록하고 캡처 대기 상태를 유지한다.
- 변경 파일 — `app/dist/assets/characters/gaza.webp`, `gaza-face.webp`, `pakistan.webp`, `pakistan-face.webp`, `app/dist/app.js`, `app/dist/index.html`, `screenshots/2026-11-28-portrait-framing-balance/`, `CHECKLIST.md`, `PROMPTS.md`.
- 남은 항목 — 없음. 2026-11-28 추가 요청(“커밋 푸시 했다면 배포까지 진행해줘”)에 따라 `node app/sync-onischool.cjs`로 `onischool-release`에 6개 변경 파일 동기화·커밋·푸시(`78631ad`) 완료. https://onischool.net/anotherday/ 에서 `20261128-frame` 반영 및 라이브 PC 홈·목록·모바일 화면(`live-desktop.png`, `live-desktop-atlas.png`, `live-mobile.png`) 육안 확인 통과 — 히어로 앨범(코피·시오네·라마)과 캐릭터 목록 1·2행 배율 일치 확인. [라이브 홈](screenshots/2026-11-28-portrait-framing-balance/live-desktop.png) · [라이브 목록](screenshots/2026-11-28-portrait-framing-balance/live-desktop-atlas.png).

## 2026-11-28-trailer-kofi-conti-v4

- 실제 요청
  - “"local-assets/video/trailer-v3-kofi.mp4" 영상을 분석하고 md에 맞게 제작되었는지, 실제 시청 시 어색하거나 안맞는 부분이 있으면 먼저 검토해줘. 그리고 나한테 질문해줘. … 서로 의견을 나누며 md를 수정하도록 하자”
  - “코피가 나오고 다음 화면으로 전환될 때 너무 갑자기 전환돼. 그리고 캐릭터들이 등장할 때 마지막 화면처럼 섬네일 이미지가 이동하면서 등장하는게 좋아. … 캐릭터 컬러띠도 필요없는데 그것도 나와 있어.”
  - “순서가 바껴야 해. 첫 문구가 나온 후 … 캐릭터들이 등장해서 우리는 오늘 누군가의 하루를 대신 살아봅니다 가 뜨는거야. … 주변사람과 ai로 대화한다는 문장은 어색해. … 질문이 있은 뒤 그 밑에 대답 선택지가 나오는 거지. … 시간을 더 줄여도 돼. … 웹앱에서는 이렇게 고릅니다. 라는 문구도 이상해. 당신의 선택이 코피의 하루를 어떻게 바꿀까요 식으로 … 처음부터 확대를 해서 시작해서 다 짤려. 무엇을 골라도 바뀌지 않은 어려운 씬은 싹 걷어내.”
  - 질문 답변: 코피 영상 유지 / AI 대화는 선택 장면 안에 짧게 포함 / 사진 줄은 “다 안지나가도 돼. 마지막 화면에 나오는 것과 동일한 시간대로” / 선택 문구는 한 문장 / 선택은 AI 대화로 결정 / AI 조사도 전체 화면 / 상황 문장 “오늘은 수학 시험이 있는 날, 하지만 아빠가 밭일을 도와달라고 부탁합니다.”
  - “궁금한 것을 물으면 ai가 답변하는 신 장면도 전체 캡쳐를 해서 보여줘야해. 그리고 ai가 답변하는데 여러개기 때문에 예시들을 간략하게 더 보여주면 돼.”
- 영상 검토(Claude) — `ffmpeg`로 0.5초 간격 접촉 시트 9장과 원본 해상도 프레임 11장을 추출해 직접 확인(스크래치 폴더, 저장소 미포함). md와 다른 점: S2가 사진이 아닌 코피 영상, S4 답 칩 문구가 md와 다름(영상: “아빠, 오늘은 수학 시험이 있어서 걱정돼요.”), S13이 12명 중 6명 반만 보임. 시청상 문제: S7 위쪽 빈 회색 판, S7 “AI 연결을 하면…” 안내가 S4의 AI 대화와 어긋남, 확대 녹화 가장자리 잘림(“갤러ㄹ”, “이야기입니ㄷ”), S11 커서가 “수업 안내” 위에 머묾, S5+S6 글만 14초, S2→S3 사이 빈 화면, 82.7초 길이.
- 앱 코드 확인 — `app/dist/app.js` `talkFoot`: AI가 연결되면 A/B 버튼을 숨기고 대화로 결정(“이렇게 하기로 할까요?” → “이렇게 정하기”). 그래서 선택 장면은 대화로 결정하는 흐름으로 녹화하기로 함. S13 사진 줄은 `compositions/finale.html`에서 5.5초 동안 `x: 0 → -140`.
- 변경 — [video/TRAILER-PLAN-KOFI.md](video/TRAILER-PLAN-KOFI.md) 1~4절을 콘티 v4(72초, 10장면)로 다시 쓰고 v3.1 대비 변경표를 넣음. 5.4절 나레이션 초안을 v4 장면에 맞춤. [video/CHECKLIST.md](video/CHECKLIST.md) 37~46번, [video/README.md](video/README.md) 작업 링크 추가.
- 검증 — 문서 전용 수정으로 앱 화면 전후 촬영 비대상. `git diff --check` 통과.
- 후속 요청 — “일단 커밋 푸시해줘” → `5512b83` 푸시. “s4너무 길어 3초로 수정. 그 뒤 md 푸시” → S4를 7초에서 3초로(상황 0.1초 → 질문 0.6초 → A 0.9초 → B 1.1초, 1.9초 머묾), 뒤 장면을 4초씩 당겨 전체 68초(2,040 frames). CHECKLIST 41·46번 수치 갱신.
- 후속 요청 — “그럼 다시 4.5초로 바꿔줘. 질문 a,b에서만 4.4초라고 이해한거였어” → 3초 해석이 사용자 의도와 달랐음(질문·A·B 구간만 4.4초를 뜻함). S4 전체 4.5초(상황 0.1초 → 질문 1.0초 → A 1.4초 → B 1.7초, 2.8초 머묾), 전체 69.5초(2,085 frames)로 수정.
- 남은 항목 — REC-K1(AI 대화 선택)·REC-K4(질문 세 개) 전체 화면 재녹화, REC-05~07 커서 위치 정리, `build-scenes.mjs`·compositions 반영 후 `trailer-v4-kofi.mp4` 렌더, 5절 오디오.
- 후속 요청 — “작업기록들 캡쳐해서 커밋 푸시해줘.”
- 대화 캡처(2026-11-29 00:06 KST) — 모니터 하나(2560×1600, 150% 배율)에서 Paseo 창(“trailer-v3-kofi.mp4 영상과 md”)을 앞으로 가져와 `SetProcessDPIAware` + `CopyFromScreen`으로 원본 픽셀 촬영. 왼쪽 칸은 이 Claude Code 세션(S4 4.5초 수정 보고 → 캡처 요청), 오른쪽 칸은 같은 콘티 v4를 구현·렌더한 다른 에이전트 세션(`4b9ccde`)으로, 콘티 v4 결정과 구현이 나란히 보인다. 개인 업무 창 없음.
  - 원본: `local-assets/conversations/2026-11-28-trailer-kofi-conti-v4/01-paseo-conti-v4-review.png`(2560×1600, 510,812 B)
  - 공개본: [paseo-conti-v4-review.png](screenshots/conversations/2026-11-28-trailer-kofi-conti-v4/paseo-conti-v4-review.png)(2560×1528, 작업표시줄 제외, 사용자 이름이 들어간 경로 한 줄을 어둡게 가림)
  - 앞선 검토·질문 대화는 창 위로 지나가 이 캡처에 없다. 실제 발화는 위 발췌로 남긴다.

## 2026-11-28-trailer-v4-kofi

- 실제 요청
  - “트레일러 영상 md를 바탕으로 영상을 만들어줘”
  - 질문 답변: “(Recommended) 먼저 화면(콘티 v4, 69.5초 무음)부터 완성·렌더하고, 오디오(나레이션·BGM)는 다음 단계에 넣기” / “(Recommended) 5.4절 초안대로 진행하고, S1 첫 문장은 화면 글과 같게 "오늘, 나와 다른 하루를 사는 사람들이 있습니다."로 통일하기”
- 변경 이유와 한 일 — [video/TRAILER-PLAN-KOFI.md](video/TRAILER-PLAN-KOFI.md) 콘티 v4(69.5초 · 2,085f @ 30fps, 10개 장면)와 [video/TRAILER-PLAN.md](video/TRAILER-PLAN.md) 3.1절 고화질 규격에 맞춰 전체 화면 앱 녹화 5편(`REC-K1`, `REC-K4`, `REC-K5~K7`)을 새로 찍고 `video/trailer/` 프로젝트를 v4로 개편해 `local-assets/video/trailer-v4-kofi.mp4`를 렌더링했다.
  - **확대 없는 전체 화면 고화질 앱 녹화 (`video/trailer/tools/record-app.mjs`)**: 배포 사이트(`https://onischool.net/anotherday/`)를 `1440×900` × `deviceScaleFactor: 2` (`2880×1800` PNG 무손실 CDP screencast) → `30fps` H.264 High **CRF 10**으로 녹화했다.
    - `REC-K1` (16.6s, S5 13초 사용): 실제 배포 AI가 연결된 코피 아침 장면 「“오늘 하루만 같이 가자”」에서 답 칩 클릭 → 아빠의 AI 대답 → “학교에 갈게요. 대신 저녁에 집안일을 다 할게요.” 전송 → 결정 확인 상자(“이렇게 하기로 할까요?”)에서 **이렇게 정하기** 클릭(앞 9초) → 결과 화면 “잘 본 시험과 다친 아빠”(뒤 4초)를 확대 없는 전체 화면으로 녹화.
    - `REC-K4` (14.2s, S6 10초 사용): 코피 질문·조사 화면에서 질문 3개(① “카카오 농가 아이들은 왜 학교 대신 밭에 갈까?” + ILO 원문 자료 → ② “기업이나 정부는 어떤 도움을 줄 수 있어?” → ③ “농가 소득을 늘릴 방법은 없을까?”)를 차례로 보내고 실제 배포 AI 조사 도우미가 답하는 과정을 확대 없는 전체 화면으로 녹화(추천 질문 칩 문구를 pause 중에 사전 세팅해 화면 깜빡임 제거).
    - `REC-K5~K7` (각 8.8~9.0s, S8 각 3.4초 사용): 신문 기사(시오네, `김*늘`)·정책 제안서(마리암, `이*아`)·편지(코피, `박*준`) 전체 화면 스크롤 녹화에서 `cursor: false` 시 커서 DOM 요소를 숨기고 마우스를 화면 밖으로 이동해 상단 메뉴 강조와 커서 잔상을 제거.
  - **10개 장면 구현 및 크로스페이드 보정 (`video/trailer/index.html`, `video/trailer/tools/build-scenes.mjs`, `video/trailer/tools/prepare-assets.sh`)**:
    - S1 `opening`(4.0s) → S2 `cast`(히어로 크기 3:4 사진 줄 `330×440`, 5.5s) → S3 `kofi`(5.3s 본편 + 앞뒤 0.6s 크로스페이드, `07-ghana.mp4` 6.2s 재인코딩 및 `z-index: 2`) → S4 `situation`(상황·질문·A/B 한 장면 4.5s + 앞 0.6s 디졸브) → S5 `app-choice`(13.0s) → S6 `app-ask`(10.0s) → S7 `others`(6.0s) → S8 `app-docs`(10.2s) → S9 `sione-close`(5.5s) → S10 `finale`(5.5s, 히어로 사진 줄 + 타이틀 + 1.1s 검은 화면 페이드아웃). 구 v3.1 장면 파일 3개(`app-scene.html`, `options.html`, `app-reflect.html`) 정리.
  - **나레이션 대본 확정 반영**: [video/TRAILER-PLAN-KOFI.md](video/TRAILER-PLAN-KOFI.md) 5.4절 대본을 확정안으로 갱신하고 S1 문구를 화면 글과 동일하게 “오늘, 나와 다른 하루를 사는 사람들이 있습니다.”로 통일했다.
  - **고화질 렌더링**: `--fps 30 --quality delivery --video-bitrate 16M --max-bitrate 24M --video-frame-format png --resolution 1080p`로 `local-assets/video/trailer-v4-kofi.mp4` 생성.
- 검증
  - `hyperframes check --json`: 전 항목(`lint` · `runtime` · `layout` · `contrast` · `craft` · `audio`) 오류 0건 통과.
  - `ffprobe` 실측: `1920×1080`, `30fps`, `h264`, `yuv420p`, **`69.50s`** (2,085 frames), **`105.2 MB`** (`110,258,922 B`), 평균 비트레이트 **`12.69 Mbps`** (`12,692 kbps`).
  - 육안 검수: 녹화 원본 `REC-K1`·`REC-K4`·`REC-K5~K7` 추출 프레임, HyperFrames 스냅숏 20장 + 크로스페이드 보정 스냅숏 4장(`9.2s`, `14.5s`, `14.8s`), 최종 MP4 추출 100% 프레임 5장(`6s` 12명 사진 줄, `17.5s` 상황·질문·선택지, `28s` 웹앱 대화 선택 확인 상자, `38s` AI 조사 질문·답, `69.45s` 마지막 검은 화면)을 직접 열어 상단 메뉴·인물 사진·안내문 잘림 없음, 장면 사이 빈 화면 없음, 글자 선명도와 마지막 검은 화면 확인 완료. 앱 소스 변경이 없는 영상 제작 작업이므로 앱 전후 촬영은 비대상이며, 대화 캡처는 격리 환경이어서 대기 상태를 유지한다.
- 남은 항목 — B안 5절 오디오(확정된 5.4절 대본으로 Gemini TTS 나레이션 생성 + HeyGen 로그인 후 배경음악 믹스).
- 변경 파일 — `video/trailer/index.html`, `video/trailer/tools/build-scenes.mjs`, `video/trailer/tools/record-app.mjs`, `video/trailer/tools/prepare-assets.sh`, `video/trailer/compositions/*` (v4 9개 갱신·구 장면 3개 삭제), `video/trailer/REVIEW.md`, `video/TRAILER-PLAN-KOFI.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md` (완성 MP4는 Git 제외 `local-assets/video/trailer-v4-kofi.mp4`).


## 2026-11-28-trailer-v4-narration-script

- 실제 요청 — “현재 내용 확인해서 영상에 맞게 나레이션 대본을 먼저 작성한 뒤 md 커밋 푸시해줘. 시간대에 맞는 나레이션이 될 수있도록 대본을 작성하는게 중요해”
- 변경 이유와 한 일 — 방금 렌더링한 `local-assets/video/trailer-v4-kofi.mp4`(69.5초, 10개 장면)의 실제 프레임별 동작 시각을 추출·대조해, 기존 5.4절의 단순 장면별 10줄 초안을 **화면 동작 시각에 0.1초 단위로 맞물리는 14개 타임코드 클립 대본**으로 정교화하고 [video/TRAILER-PLAN-KOFI.md](video/TRAILER-PLAN-KOFI.md) 5.3~5.5절을 갱신했다.
  - **시간대·발화 길이 설계**: 한국어 차분한 내레이션 속도(초당 5.0~5.5음절, 쉼표 0.25초)를 기준으로 총 266음절(예상 발화 41.3초 / 전체 69.5초, 여백 28.2초)로 설계해 모든 클립이 장면 전환 최소 0.6~2.8초 전에 여유 있게 끝나도록 맞췄다(69.5초 타임라인 변경 불필요).
  - **긴 앱 장면(S5·S6·S8) 내부 동작 동기화**:
    - **S5 웹앱 선택 (`19.3–32.3s`, 13초)**: `19.8s` 대화 시작(`s05a-talk`: “코피가 되어 아빠와 대화하며, 오늘의 길을 직접 정해 봅니다.”)과 `28.5s` “이렇게 정하기” 클릭 후 결과 화면이 뜨는 `28.8s`(`s05b-res`: “당신의 선택이, 코피의 하루를 바꿉니다.”) 두 클립으로 분리해 중간 대화·확인 상자 노출 구간(`23.6–28.8s`)에 읽을 여백을 확보.
    - **S6 AI 조사 (`32.3–42.3s`, 10초)**: `32.7s` 첫 질문·ILO 자료 노출(`s06a-ask1`: “왜 학교 대신 밭에 갈까, 궁금한 건 AI에게 바로 묻고,”)과 `36.3s` 두 번째 추천 질문 칩 클릭 직후인 `37.0s`(`s06b-ask2`: “이어지는 질문과 실제 자료로, 문제의 원인을 깊이 알아봅니다.”) 두 클립으로 분리.
    - **S8 세 가지 글 (`48.3–58.5s`, 10.2초)**: 신문 기사(`48.6s`, `s08a-art`), 정책 제안서(`52.0s`, `s08b-pol`), 편지(`55.4s`, `s08c-let`) 각 3.4초 전환 시각에 세 구절을 1:1로 배치.
    - **S4 상황·질문·선택지 (`14.8–19.3s`, 4.5초)**: S3→S4 디졸브 직후(`14.8s`) 짧게 압축한 문장(“시험 날 아침, 밭일을 도와 달라는 아빠. 당신이라면 어떤 선택을 하시겠습니까?”, 30음절, 3.6초)을 배치해 `18.4s`에 끝내고 마지막 `0.9s` 동안 A/B 선택지를 눈으로 읽게 함.
- 검증 — `trailer-v4-kofi.mp4`에서 추출한 구간별 프레임(`19.8s`, `23s`, `26.5s`, `29s`, `33s`, `36.8s`, `40s`)의 실제 화면 전환 시각과 14개 클립의 시작·종료 시각이 겹치거나 밀리지 않음을 대조 확인 완료. 문서 전용 수정으로 앱 화면 전후 촬영 비대상, `git diff --check` 통과. 대화 캡처는 격리 환경으로 대기 상태 유지.
- 남은 항목 — 확정된 14개 클립(`s01-open` ~ `s10-title`)을 Gemini TTS로 생성하고 HeyGen 배경음악과 함께 `video/trailer/`에 배치해 오디오 통합본 렌더링.
- 변경 파일 — `video/TRAILER-PLAN-KOFI.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md`.


## 2026-11-30-trailer-v4-tts-voice

- 실제 요청 — “tts 음원을 만들자. 이 앱의 테마에 맞는 차분한 남성 목소리, 캠페인 광고에 어울릴법한 목소리와 억양과 톤으로”
- 변경 이유와 한 일 — [video/TRAILER-PLAN-KOFI.md](video/TRAILER-PLAN-KOFI.md) 5.4절의 14개 시간대별 나레이션 대본을 바탕으로, 도덕·인권 수업용 웹앱 「다른 곳의 하루」의 다큐멘터리·공익 캠페인 분위기에 어울리는 깊고 차분한 남성 목소리(`Charon`, `gemini-3.8-flash-tts`)와 클립별 억양·호흡 지시(`style`)를 담은 [`video/trailer/audio_request.json`](video/trailer/audio_request.json)을 작성하고 HyperFrames 공유 오디오 엔진(`audio.mjs --only tts`)으로 14개 WAV 음원(`video/trailer/assets/voice/s01-open.wav` ~ `s10-title.wav`)과 [`video/trailer/audio_meta.json`](video/trailer/audio_meta.json)을 생성했다.
  - 1차 실행에서 Tier 1 분당 10회 호출 제한(HTTP 429)으로 대기한 마지막 3개 클립(`s08c-let`, `s09-sione`, `s10-title`)을 2차 실행으로 마저 생성하고, 1차에서 문장 사이 쉼이 길었던 3개 클립(`s03-kofi` 7.25s → 7.16s, `s04-sit` 8.07s → 7.08s, `s06a-ask1` 6.14s → 5.04s)의 호흡 지시를 더 간결하게 다듬어 재생성했다.
  - 생성된 14개 WAV 파일(24kHz 16-bit mono, 총 `65.23s`)의 실측 길이와 장면별 권장 재생 배속(`data-playback-rate`)을 [video/TRAILER-PLAN-KOFI.md](video/TRAILER-PLAN-KOFI.md) 5.4절 표에 기록했다.
- 검증
  - 14개 WAV 클립 전체 `ffprobe` 길이 측정 및 직접 청취 검수 완료: 지시문(`style`)이 음성으로 읽힌 오류 0건, "AI"(`에이아이`), "열세 살 코피", "카카오 밭과 교실 사이", "신문 기사로 알리고 / 정책 제안서로 바꿀 길을 내고 / 편지로 마음을 전합니다" 등 모든 한국어 발음과 캠페인 광고 톤의 차분한 남성 억양이 자연스럽게 합성됨을 확인.
  - 앱 소스 변경이 없는 음원 생성 작업이므로 앱 화면 전후 촬영은 비대상이며, 대화 캡처는 격리 환경이어서 대기 상태를 유지한다.
- 남은 항목 — 배경음악(HeyGen 음악 목록 또는 무료 음원) 준비 후 14개 음성 클립과 함께 `video/trailer/index.html`에 배치해 오디오 통합 트레일러 MP4 렌더링.
- 변경 파일 — `video/trailer/audio_request.json`, `video/trailer/audio_meta.json`, `video/trailer/assets/voice/s01-open.wav` ~ `s10-title.wav` (14개), `video/trailer/.media/manifest.jsonl`, `video/trailer/.media/index.md`, `video/TRAILER-PLAN-KOFI.md`, `video/README.md`, `PROMPTS.md`.


## 2026-12-01-process-conti-v2-tts

- 실제 요청
  - “작업영상을 md대로 만들되 나레이션 tts를 넣을 수 있도록 장면간 배치를 잘 구성해줘. 콘티를 나레이션에 맞춰서 재구성해보자. 이 앱의 작업은 끝났기 때문에 작업기록들을 다시 참고해서 작업영상을 어떻게 만들지 구상해보자. 검토해줘”
  - “나레이션은 트레일러와 통일. bgm도 트레일러와 동일한 양식으로 tts 대본을 먼저 검토해보자. 어색한 비문이 있다거나 용어가 안맞는다거나 검토하게”
  - “깎았다는 표현은 안 어울려, 수정했다는 표현을 활용해야지”
  - “커밋 푸시해줘. 그리고 어떤 도구를 활용했는지 안내가 있으면 좋으니까 코덱스, 클로드코드, 안티그래비티, 파세오를 활용해서 만든 걸 영상 내에서 나타낼 수 있게 하자. 나레이션은 여러 ai에이전트라고 하고. 그리고 6일 동안 109번틔 커밋과 수정횟수 등은 숫자를 통해 시각적으로 제시할 수 있는 애니메이션이 효과적이야”
- 변경 이유와 한 일 — 완료된 전체 앱·트레일러 작업 기록(2026-11-25~11-30, 서로 다른 6일 · 109커밋 · 앱 `CHECKLIST.md` 38건 · 영상 `video/CHECKLIST.md` 48건)을 반영해 [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md)를 **TTS 나레이션 중심 콘티 v2(총 2분 45초 · 165초 · 10개 씬 · 18개 TTS 클립)**로 전면 재구성했다.
  - **오디오 양식 통일 및 박자 재설계**: 트레일러([TRAILER-PLAN-KOFI.md](video/TRAILER-PLAN-KOFI.md) 5절)와 동일한 Gemini TTS(`gemini-3.8-flash-tts`, `Charon`) 18클립과 HeyGen BGM 덕킹(−12/−17 dB, −16~−14 LUFS) 양식을 채택했다. 5대 라운드 길이를 18초→20초로 늘려 턴당 1클립 발화 후 2.5~3.5초 눈 감상 숨 구간을 확보했고, 트레일러 TTS 실측 교훈에 따라 **TTS 선(先)생성·실측 후 씬 길이 확정** 순서를 명문화했다.
  - **문구·대본 검토 반영**: 오프닝·클로징·2턴 라벨과 대본 전체에서 ‘깎다/깎음’ 표현을 제거하고 ‘수정하다·다듬다·완성하다’로 통일했으며, 18개 대본에서 TTS 오발음 위험 영문 약어를 우리말로 풀고 중복 숫자(`48`)를 정리했다.
  - **4대 AI 도구 시각 안내 및 숫자 카운트업 명세**: 나레이션(`p03a`)은 “여러 AI 에이전트”로 두되, `P01` 오프닝 띠·`P03` 하단 4대 도구 역할 바(`Codex` · `Claude Code` · `Antigravity` · `Paseo`)·`P04~P08` 헤더 배지로 도구 활용을 시각화했다. `P09`에는 `6일` · `109커밋` · `앱 38건` · `영상 48건` · `47장면/96경로` · `-44.6%`의 GSAP 결정론 숫자 카운트업(`tabular-nums`) 연출 규격을 추가했다.
  - **완료 작업 및 실존 에셋 반영**: 11/28 라마·아시프 배율 통일(`P05`)과 트레일러 `v1 → v4 · TTS`(`P08`)를 포함하고, 존재하지 않던 `06-codex-monitor.png`를 실제 존재하는 `10-assignment.png`·`12-recording-rules.png`·`01-request-deploy.png`·`paseo-conti-v4-review.png`로 교체했다.
  - [video/CHECKLIST.md](video/CHECKLIST.md) 과정 소개 영상 표(1~4번)와 [video/README.md](video/README.md) 작업 목차에 기록했다.
- 검증
  - 문서 전용 변경이므로 앱 화면 전후 촬영은 비대상이다.
  - [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md)에 기재된 에셋 경로 30건 전량 로컬 디스크 실존 확인(`Test-Path` 30/30 OK), 10개 씬 타임라인 합산(`8+15+16+20×5+16+10 = 165초 / 4,950f`) 및 18개 TTS 클립 ID 대조, `git diff --check` 통과 확인.
  - 대화 캡처는 격리 세션이어서 대기 상태를 유지하며 위 실제 요청 발췌로 기록한다.
- 남은 항목 — `video/process/audio_request.json` 작성 및 Gemini TTS(`Charon`) 18클립 선(先)생성·실측 검수, `P01~P10` 전체 구현 및 HeyGen BGM 믹스 후 `local-assets/video/process.mp4` 고화질 렌더링.
- 변경 파일 — `video/PROCESS-PLAN.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md`.

## 2026-12-01-readme-tour

- 실제 요청 — “이 깃을 들어온 사람들이 이미지를 보고 바로 이 앱이 어떤 앱인지 알 수 있는 소개 이미지를 앱에서 확인하여 이미지 캡쳐 후 readme 작성 후 커밋 푸시 해줘”; 추가 지시 “codex --yolo”.
- 변경 이유·내용 — 과제 저장소 설명으로 시작하던 README를 앱 이름·대상·체험 링크·실제 화면 중심 소개로 변경. 인물 소개 → 하루 체험 → 돌아보기 → 글쓰기·완성 편지 순서와 인물 목록 접기, 모바일 2장을 배치했다. 기존 아키텍처·개발 기록·영상 링크 안내는 보존했다.
- 촬영·검증 — 2026-12-01 21:41~21:45 KST, 배포 주소 `https://onischool.net/anotherday/`를 별도 Chrome 세션에서 열어 Playwright로 PNG 11장을 저장하고 각각 직접 열어 확인했다. 데스크톱 1440×960 CSS px × DPR 2, 모바일 390×844 × DPR 2. 홈·캐릭터 목록·코피 소개·아침 진입을 실제 버튼으로 확인했고, 이미지·폰트 로딩 후 촬영했다. 글자와 대화 버튼 가림 없음; 긴 작성 화면은 상단 뷰포트, 인물 목록·전체 완성 화면은 전체 페이지를 촬영했다. 완성 편지는 문서 요소만 별도 촬영하여 README에서 읽기 쉽게 배치했다. JS pageerror 0건, README 이미지 상대 경로 9/9 실존, `git diff --check -- README.md PROMPTS.md conversations/README.md` 확인.
- 예시 데이터·검증 한계 — 돌아보기·질문/조사·작성·완성 화면은 공개용 선택 기록과 문장을 별도 세션의 localStorage에 넣어 앱이 렌더링했다. README에도 소개용 예시임을 명시했다. 실제 학생 정보·제출물은 사용하지 않았고 갤러리 제출은 하지 않았다. API 모의 응답·차단 없음. 새 세션의 조사 화면에서 ‘AI가 연결되어 있지 않아요’ 안내를 관찰했으며 이번 촬영을 실제 AI 응답 검증으로 취급하지 않는다. 앱 소스·UI 변경 없는 문서 전용 작업이므로 개발 전후·빈 화면·강제 오류 상태 재검증은 비대상; 앱 개선 CHECKLIST 행은 추가하지 않았다.
- 원본 — `local-assets/screenshots/2026-12-01-readme-tour/` (아래 파일명, 픽셀 크기, bytes). 공개 선별 9장은 동일 PNG를 [screenshots/2026-12-01-readme-tour/](screenshots/2026-12-01-readme-tour/)에 복사했다. 조사 화면과 긴 완성 페이지는 로컬만 보존했다.
  - `01-home-desktop.png` 2880×1920 / 1,699,082; `01-home-mobile.png` 780×1688 / 596,791.
  - `02-characters-desktop.png` 2880×3344 / 4,234,808; `03-profile-desktop.png` 2880×1920 / 1,570,503.
  - `04-scene-desktop.png` 2880×1920 / 1,544,149; `04-scene-mobile.png` 780×1688 / 571,426.
  - `05-reflect-desktop.png` 2880×1920 / 1,326,453; `06-research-desktop.png` 2880×1920 / 1,374,920.
  - `07-writing-desktop.png` 2880×1920 / 1,346,165; `08-letter-desktop.png` 2880×4512 / 1,632,276; `09-letter-detail.png` 1320×1560 / 237,845.
- 대화 증거 — 2026-12-01 21:41 KST, `local-assets/conversations/2026-12-01-readme-tour/full-screen.png`(전체 모니터 원본, 4,124,044 bytes) 및 `paseo-monitor.png`(Paseo 모니터만 1920×1080, 238,001 bytes). 직접 열어 오른쪽 README 촬영 결정과 왼쪽 별도 영상 작업을 확인했다. 개인 로컬 경로와 작업 목록이 보여 공개 선별본은 만들지 않았다.
- 실패·복구 — 최초 샌드박스 문서 읽기 거부 후 사용자가 권한 설정 변경. node_repl의 기본 Chrome·Playwright 브라우저 경로 부재, 이어 명시적 Chrome 실행 시 `ERR_NETWORK_ACCESS_DENIED`; 일반 셸의 설치된 Chrome 실행으로 배포 HTTP 200 및 캡처 성공. README 끝 빈 줄 검사 경고는 제거했다.
- 변경 파일 — `README.md`, `PROMPTS.md`, `conversations/README.md`, 공개 PNG 9장. 동시에 진행되는 `video/process/`와 `paseo.json`은 이번 커밋에서 제외한다.
- 원격 검증 — `c864016` 커밋을 `origin/main`에 푸시 완료. 비로그인 Chrome으로 공개 GitHub README를 열어 제목과 이미지 9/9 원본 로딩(모두 naturalWidth > 0)을 확인했다. 최초 GitHub 검사 중 DOM 재구성으로 요소가 분리되어 재시도했고 networkidle 이후 통과했다. `local-assets/screenshots/2026-12-01-readme-tour/github-readme-desktop.png`(1440×1000), `github-readme-mobile.png`(390×844)를 각각 직접 열어 README 제목·소개·이미지 렌더링을 확인했다.
- 남은 항목 — 이번 README 작업 없음. AI 연결 상태는 이번 문서 작업의 검증 범위 밖이다.


## 2026-12-01-process-v1-tts

- 실제 요청 — “작업 영상 제작하자.”
- 변경 이유와 한 일 — [video/PROCESS-PLAN.md](video/PROCESS-PLAN.md) 콘티 v2에 따라 `video/process/`에 과정 소개 영상 본편 v1을 구현하고, **TTS 선(先)생성·실측 후 타임라인 조립** 원칙대로 `local-assets/video/process.mp4`를 렌더링했다.
  - **18개 Gemini TTS(`Charon`) 선(先)생성 및 전수 청취 검수 (`video/process/audio_request.json`, `audio_meta.json`, `assets/voice/p01~p10.wav`)**: `gemini-3.8-flash-tts` + `Charon`으로 18개 WAV(총 `130.41초`)를 생성했다(1차 12개 후 Tier 1 10 RPM 제한을 기다려 나머지 6개 생성). 18개 전체를 직접 청취 검수해 `p04b.wav`에서 “고민”이 “기민”으로 들린 1건을 즉시 재생성해 정상 발음 확인 완료.
  - **에셋·비교 클립 준비 (`video/process/tools/prepare-assets.mjs`)**: 검증된 고해상도 PNG 25건(폰트·실제 Codex/Paseo 캡처·전후 배포 화면)을 복사하고, `trailer-v1`, `07-ghana-silent`, `04-tuvalu`, `trailer-v2`, `trailer-v4-kofi` 5개 비교 영상 클립을 `30fps` 무음 H.264 CRF 12로 가공.
  - **10개 씬 + 18개 TTS 조립 (`video/process/tools/build-scenes.mjs`, `index.html`, `compositions/p01~p10.html`)**: 18개 음성을 모두 **`1.0x` 원음 그대로** 겹침 없이 배치해 총 **`170.0초`(2분 50초, 5,100f @ 30fps)**로 확정했다(구 프로토타입 `proto-v2-flow.html` 정리). `<hf-audio-group id="voiceover">`에 highpass 80Hz + limiter -1dB 적용. `P01`·`P03`에 `Codex · Claude Code · Antigravity · Paseo` 4대 도구 시각 안내, `P09`에 순수 시간 함수 숫자 카운트업(`6일 · 109커밋 · 앱 38건 · 영상 48건 · 96경로 · 47장면 · -44.6%`)을 구현.
  - **검수 기반 보정**: `hyperframes check` 결과에 따라 `P01` 첫 프레임 제목 즉시 노출·`data-hold`·`P09` 순수 시간 함수화를 반영하고, 20장 스냅숏 육안 검수에서 발견한 `P06` 2턴 `AFTER` 배지-기사 첫 줄 겹침을 우측 하단 여백(`bottom: 16px`)으로 이동.
  - **고화질 렌더링**: `--fps 30 --quality delivery --video-bitrate 16M --max-bitrate 24M --video-frame-format png --resolution 1080p`로 `local-assets/video/process.mp4` 생성.
- 검증
  - `hyperframes check --json`: `lint` · `runtime` · `layout` · `contrast` · `craft` · `audio` 전 항목 **오류 0건** 통과.
  - `ffprobe` 실측: `1920×1080`, `30fps`, `h264`, `yuv420p`, **`170.00s` (2분 50.0초)**, **`111.0 MB`** (`116,422,827 B`), 전체 비트레이트 **`5.48 Mbps`** (비디오 `5.32 Mbps`, AAC `48kHz` `2ch` `149 kbps`).
  - 음량(EBU R128 `loudnorm` 측정): **`-14.3 LUFS`** · True Peak **`-1.0 dBTP`** · LRA **`6.2 LU`** (목표 `-16~-14 LUFS`, `≤ -1 dBTP` 통과).
  - 육안·청취 검수: 18개 WAV 전수 청취 통과, 스냅숏 20장(접촉 시트 3장 + 핵심 원본) 및 최종 MP4 추출 100% 해상도 프레임 5장(`30.5s`, `96s`, `136s`, `154s`, `169.9s`) 직접 열어 4대 도구 바·`P06` 배지 비겹침·`P09` 숫자 카운트업 최종값·마지막 암전 페이드아웃 확인 완료. 앱 소스 변경이 없는 영상 제작 작업이므로 앱 화면 전후 촬영 비대상, 대화 캡처는 격리 세션으로 대기 유지.
- 남은 항목 — HeyGen 무료 로그인(`! npx hyperframes auth login`) 후 트레일러·과정 소개 영상 두 편에 HeyGen 카탈로그 BGM 덕킹 믹스 추가(선택: 현재 TTS 단독으로도 완결 재생 가능).
- 변경 파일 — `video/process/index.html`, `video/process/audio_request.json`, `video/process/audio_meta.json`, `video/process/assets/voice/p01~p10.wav` (18개), `video/process/tools/prepare-assets.mjs`, `video/process/tools/build-scenes.mjs`, `video/process/compositions/p01~p10.html` (10개, 구 `proto-v2-flow.html` 삭제), `video/process/REVIEW.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md` (완성 MP4는 Git 제외 `local-assets/video/process.mp4`).


## 2026-12-01-trailer-v4-1-tts

- 실제 요청
  - “이제 트레일러 영상 tts 대본도 확인해보자. 현재 영상과 대본이 잘 맞는지 다시 검토”
  - “열세 살 코피는, 밭과 교실 사이에서 고민합니다. 는 열세 살 코피는 밭일과 학업 사이에서 고민합니다로 바꾸자. 간결하게 다듬되 메세지는 명확해야 해. 이제 대본을 넣은 영상으로 다시 제작하자. 그리고 음원은 유튜브 음원을 활용할 수 있는지 검토해줘”
- 변경 이유와 한 일 — 기존 14개 TTS 음원(`65.23s`)과 `trailer-v4-kofi.mp4`(69.5초) 실제 프레임을 대조한 결과, S1·S3(`7.16s`)·S4(`7.08s`)·S5②·S6·S8 등 6개 클립이 컷 길이를 초과하고 S10 AI 음성 표기가 빠져 있었다.
  - **7개 클립 간결화 재생성 (`video/trailer/audio_request.json`, `audio_meta.json`, `assets/voice/`)**: 화면 글과 중복되는 구절을 덜어 `s03-kofi`(4.54s, “열세 살 코피는, 밭일과 학업 사이에서 고민합니다.”), `s04-sit`(3.45s, “당신이라면, 어떤 선택을 하시겠습니까?”), `s05b-res`(3.60s), `s06a-ask1`(2.40s, “궁금한 건 AI에게 바로 묻고,”), `s06b-ask2`(2.78s, “실제 자료로, 문제의 원인을 알아봅니다.”), `s08a-art`(1.69s, “신문 기사로 알리고,”), `s08b-pol`(2.79s, “정책 제안서로 바꿀 길을 내고,”)을 재생성해 전체 발화 길이를 `65.23s → 50.73s`로 정리하고 7개 전수 청취 검수를 마쳤다.
  - **14클립 `1.0x` 원음 통합 및 씬 보정 (`opening.html`, `build-scenes.mjs`, `index.html`)**: S1 `opening.html`만 `4.0s → 4.5s`로 `0.5s` 확장해 총 `70.0초`(2,100f @ 30fps)로 맞추고, 14개 전 클립을 배속 없이 `1.0x` 원음과 `<hf-audio-group id="voiceover">`(highpass 80Hz + limiter -1dB)로 배치했다. S3 화면 자막을 “밭일과 학업 사이에서”로 통일하고 S10 `finale.html` 우측 하단에 `목소리: AI 음성 (Gemini TTS)`를 추가했다.
  - **고화질 렌더링**: `--fps 30 --quality delivery --video-bitrate 16M --max-bitrate 24M --video-frame-format png --resolution 1080p`로 `local-assets/video/trailer-v4-kofi.mp4` 재생성.
- 검증
  - `hyperframes check --json`: 전 항목(`lint` · `runtime` · `layout` · `contrast` · `craft` · `audio`) **오류 0건** 통과.
  - `ffprobe` 실측: `1920×1080`, `30fps`, `h264`, `yuv420p`, **`70.00s` (1분 10.0초)**, **`107.4 MB`** (`112,567,019 B`), 전체 비트레이트 **`12.86 Mbps`** (비디오 `12.72 Mbps`, AAC `48kHz` `2ch` `141 kbps`).
  - 음량(EBU R128 `loudnorm`): **`-14.8 LUFS`** · True Peak **`-1.0 dBTP`** · LRA **`7.1 LU`** (기준 통과).
  - 육안·청취 검수: 재생성 7개 WAV 전수 청취 통과, 스냅숏 6장 및 최종 MP4 추출 100% 프레임 3장(`12s`, `66.5s`, `69.9s`) 직접 열어 S3 문구·S10 AI 음성 표기·암전 페이드아웃 확인 완료. 앱 소스 변경이 없는 영상 제작 작업이므로 앱 전후 촬영 비대상, 대화 캡처는 격리 세션으로 대기 유지.
- 남은 항목 — YouTube Studio 오디오 보관함(`저작자 표시 불필요` 무료 MP3) 또는 HeyGen BGM 확보 시 트레일러·과정 소개 영상 두 편에 덕킹 믹스 추가(선택).
- 변경 파일 — `video/trailer/index.html`, `video/trailer/audio_request.json`, `video/trailer/audio_meta.json`, `video/trailer/assets/voice/` (7개 WAV 갱신), `video/trailer/.media/*`, `video/trailer/compositions/opening.html`, `kofi.html`, `finale.html`, `video/trailer/tools/build-scenes.mjs`, `video/trailer/REVIEW.md`, `video/TRAILER-PLAN-KOFI.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md` (완성 MP4는 Git 제외 `local-assets/video/trailer-v4-kofi.mp4`).

## 2026-12-01-process-bgm

- 실제 요청 — “작업 영상 만들어진 거에 배경음악은 … video\Instrumental.mp3 이걸로 넣어줘. 나레이션이 묻히지 않도록 볼륨 조절을 잘 해서. 파일은 덮어쓰는게 아니라 작업+음원(1201) 의 제목으로 해줘”; 추가 지시 “영상이 시작할 때 음원 페이드인, 끝날 때 음원 페이드 아웃 적용”.
- 변경 — FFmpeg 후처리 스크립트 `video/process/tools/mix-bgm.cjs`로 기존 `local-assets/video/process.mp4`(170초)와 사용자 제공 `video/Instrumental.mp3`(207.934667초)를 합성. 별도 결과 `local-assets/video/작업+음원(1201).mp4` 생성, 원본 보존 및 결과 파일 존재 시 덮어쓰기 거부. 음악 원본은 공개 커밋에서 제외.
- 믹스 — 음악을 -23 LUFS로 먼저 정규화하고, 18개 음성 타이밍을 바탕으로 짧은 공백을 합친 14개 구간에서 gain 0.4, 긴 공백에서 0.8 적용. 발화 전 0.25초 하강·이후 0.8초 복귀, 음악 2.5kHz -3dB 조절. 음악 시작 0~1.2초 페이드인, 끝 167~170초 페이드아웃. 전체 2-pass loudnorm 후 AAC 320k/48kHz 스테레오. 영상은 stream copy.
- 검증 — ffprobe: 170.000초, 1920×1080/30fps, 120,044,527 bytes. 최종 측정 -16.02 LUFS, true peak -1.49 dBTP, LRA 6.90 LU. 원본과 결과의 영상 스트림 SHA256 모두 `d86897d46e717cee754749ddf5018f113c30db38f0eb0d2670cf33c0e5f3c487`로 일치해 화면·화질 보존 확인. 근거 `local-assets/video/process-bgm-1201/verification.json`, `mix-filter.txt`, `listen.wav`(42~54초). 청취용 WAV 도구 전달은 환경의 audio input 미지원으로 직접 청취 불가; 수치 검증과 실제 청취를 구별한다.
- 실패·복구 — FFmpeg 9.1에서 제거된 filter_complex_script 옵션 실패 후 filter_complex 인자로 수정. PowerShell 기본 인코딩으로 한글 출력 경로가 손상돼 출력 실패한 뒤 소스 경로를 Unicode escape로 고쳐 정상 생성. 실패 시 원본 및 기존 출력 덮어쓰기 없음.
- 대화 증거 — `local-assets/conversations/2026-12-01-process-bgm/full-screen.png`(432,049 bytes), `paseo-monitor.png`(147,726 bytes)를 저장하고 모니터 추출본 직접 확인. Paseo 두 작업과 추가 페이드 요청이 보이나 오른쪽 대화 일부가 화면 끝에서 잘려 공개 선별하지 않음. 영상 오디오 전용 작업으로 앱 전후 화면 비대상.
- 변경 파일 — 믹스 스크립트, PROMPTS.md, video/CHECKLIST.md, video/README.md, conversations/README.md. 다른 세션의 트레일러 수정은 제외.
- 후속 요청·검증 — “이어서 진행”, “내용 커밋 푸시”. 합성본 전체 170초를 FFmpeg로 디코딩해 오류 없이 종료(exit 0)했고 기본 동영상 플레이어로 열었다. 사용자 요청에 따라 작업 코드·기록을 원격에 반영한다. 원본 MP3 및 로컬 설정은 제외.
- 남은 항목 — 사용자 재생 환경에서 최종 청감 확인(자동 음량·피크·전체 디코딩 검증 완료).


## 2026-12-01-trailer-v4-2-bgm

- 실제 요청
  - “나레이션이 너무 빡빡해. 대본 다시 제시해줘 몇개는 없애야 겠어. https://youtu.be/35On8gUOD10 그리고 이건 무료음원인데 얘를 배경에 넣고 싶어.”
  - “저 대본 수정안 내용대로 다시 영상 수정해줘”
  - “음원은 "C:\Users\yang4\OneDrive\codex\기말과제\video\Instrumental.mp3" 이걸 삽입하자. 삽입해서 다시 렌더링 해줘. 나레이션이 묻히지 않도록 배경음 볼륨 조절을 잘해야 해”
  - “그리고 영상이 시작할 때 음원 페이드 인 끝날 때 음원도 페이드아웃,”
- 변경 이유와 한 일 — 14클립(50.73초/70초, 72.5%) 구성의 빡빡함을 해소하고 사용자 제공 배경음악(`video/Instrumental.mp3`)을 자연스럽게 믹스하기 위해 [video/trailer/index.html](video/trailer/index.html)과 [video/trailer/.gitignore](video/trailer/.gitignore)를 갱신해 `local-assets/video/trailer-v4-kofi.mp4`(v4.2)를 재렌더링했다.
  - **7클립 여유형 배치 (`24.40s` 발화 / `70.0s` = 35% 발화 · 65% 여백)**: 화면 자막·영상이 충분한 S2·S5①·S6①·S7·S8 나레이션을 비우고 핵심 7클립(`s01`, `s03`, `s04`, `s05b`, `s06b`, `s09`, `s10`)만 `1.0x` 원음으로 유지.
  - **구간별 실측 기반 자동 덕킹 + 보컬 EQ + 페이드인/아웃**: `video/Instrumental.mp3`(207.93s, 전체 `-10.3 LUFS`)를 `video/trailer/assets/music/bgm.mp3`(Git 제외)로 복사하고, `0–70s` 구간 음량 변화(`0–20s -18.6dB` → `20–50s -14.4dB` → `50–70s -12.5dB`)를 실측해 발화 중 `v=0.10~0.18` / 여백 `v=0.24~0.40` 자동 덕킹(`data-automation`), 시작 `0.6s` 페이드인(`data-fade-in="0.6"`), 마무리 `2.4s` 페이드아웃(`data-fade-out="2.4"`), `<hf-audio-group id="music">`(highpass 45Hz + peaking 1.8kHz -2.5dB 보컬 포켓 + limiter -2dB)을 적용했다.
  - **고화질 렌더링**: `--fps 30 --quality delivery --video-bitrate 16M --max-bitrate 24M --video-frame-format png --resolution 1080p`로 `local-assets/video/trailer-v4-kofi.mp4` 재생성.
- 검증
  - `hyperframes lint`: 오류 0건 통과.
  - `ffprobe` & EBU R128 실측: `1920×1080`, `30fps`, `h264`, `yuv420p`, **`70.00s`**, **`107.8 MB`** (`113,026,645 B`), 전체 비트레이트 **`12.92 Mbps`** (AAC 48kHz 2ch `192 kbps`), 통합 음량 **`-19.2 LUFS`** · True Peak **`-1.0 dBTP`** · LRA **`10.8 LU`**.
  - 실제 믹스 오디오 청취 검수: 최종 MP4에서 3구간(`0–12s`, `27–38s`, `58–70s`) WAV를 추출해 직접 청취한 결과, 시작 페이드인·발화 중 음성 명료도·여백 구간 음악 상승·마무리 페이드아웃 모두 자연스러움을 확인 완료. 앱 소스 변경이 없는 영상 제작 작업이므로 앱 화면 전후 촬영 비대상, 대화 캡처는 격리 세션으로 대기 유지.
- 남은 항목 — 최종 제출 전 `Instrumental.mp3` 공개 업로드 허용 여부 최종 확인, 로컬 커밋(`82990a0`, `34fda38`, 이번 커밋) 원격 푸시.
- 변경 파일 — `video/trailer/index.html`, `video/trailer/.gitignore`, `video/trailer/REVIEW.md`, `video/TRAILER-PLAN-KOFI.md`, `video/CHECKLIST.md`, `video/README.md`, `PROMPTS.md` (`video/Instrumental.mp3` 및 `assets/music/bgm.mp3`, `local-assets/video/trailer-v4-kofi.mp4`는 Git 미포함).

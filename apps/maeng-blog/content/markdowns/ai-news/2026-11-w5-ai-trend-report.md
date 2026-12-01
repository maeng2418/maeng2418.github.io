---
title: '[AI News] 이번 주 AI 뉴스 7가지 + 오픈소스 3곳 (11월 5주차): CPU 70% 절감, 스타 4,898개, 승인이 파일이 된 주'
date: 2026-11-30 09:00:00
category: 'AI News'
thumbnail: '../../images/ai-news-2026-11-w5.png'
draft: false
---

**2026년 11월 23일 – 11월 30일.** 이번 주 공통 주제는 "에이전트가 만든 결과를 무엇으로 믿을 것인가"였습니다. Anthropic은 코드 리뷰와 승인 판단을 저장소 안의 정책 파일로 옮겼고, Messages API의 Rust 마이그레이션 회고는 코드 생성이 빨라질수록 검증이 병목이 된다는 것을 숫자로 보여줬습니다. Google DeepMind의 Humanity's First Exam은 어려운 문제를 한 번 맞히는 능력이 아니라 매번 맞히는지를 잽니다. 본문의 날짜는 각 사가 공개한 발표 일자 기준입니다.

> 💡 **이번 주 핵심 요약**
>
> 1. **승인이 저장소 파일이 되었습니다** — 11월 23일 Claude Ship 베타. Code Review(정식 출시)·PR Steward·Claude Approvals가 PR 하나를 리뷰부터 승인 판단까지 끌고 가고, 규칙은 `.claude/approvals.yml`로 커밋됩니다. 처음에는 observe(관찰) 모드로 판정만 기록합니다.
> 2. **검증이 생성보다 비쌉니다** — 11월 25일 Anthropic의 Rust 이전 회고. 초안은 약 일주일 만에 나왔지만, 테스트의 약 98%를 통과한 Rust API가 실제 프로덕션 입력의 약 4분의 1에서만 Python과 일치했습니다. 결과는 요청당 CPU 약 70% 감소, 첫 토큰까지 걸리는 중앙값 약 20% 단축입니다.
> 3. **멈춘 이유와 경고가 값이 되었습니다** — AI SDK 7.0.181의 `stoppedBy`와 호출별 `onWarning`, Gemini API의 서버 측 파일 슬라이싱, MCP 참조 서버 v2.6.0의 3주 연속 보안 릴리스(#5599 완료, #5600 잔여 구멍 축소)가 같은 방향을 가리킵니다.
> 4. **트렌딩은 '스킬' 배포로 몰렸습니다** — `mvanhorn/last30days-skill` +4,898, `google-labs-code/stitch-skills` +2,387, `n8n-io/nod` +2,065. 이번 주 트렌딩 상위권의 절반이 스킬을 배포 단위로 삼은 저장소였습니다.

---

## 1. 이번 주 릴리스 7건

### 1.1 Claude Ship: PR 리뷰·수정·승인을 정책 파일로 위임하기 (11월 23일)

Anthropic이 11월 23일 Claude Ship 베타를 공개했습니다. 이름은 하나지만 실제로는 세 에이전트가 한 PR을 나눠 맡습니다. 승인 규칙이 프롬프트가 아니라 저장소에 커밋되는 텍스트가 되면서, "누가 무엇을 승인해야 하는가"가 코드처럼 diff되고 되돌리고 PR로 논의할 수 있는 대상이 되었습니다.

**꼭 알아둘 포인트**

- **세 에이전트의 역할 분담**: Code Review는 변경을 주변 코드와 함께 여러 관점에서 읽어 지적을 모으고, 그 지적을 다시 적대적으로 검증·분류해 PR 인라인 코멘트로 남깁니다(저장소별 Quick·Standard·Deep). PR Steward는 실패한 CI 검사·머지 충돌·리뷰 피드백을 처리하되 설계상 PR 승인과 머지는 하지 않습니다. Claude Approvals는 팀이 작성한 승인 정책 파일을 읽고 "아직 누가 승인해야 하는지"를 GitHub 체크로 보고합니다.
- **정책이 코드가 됩니다**: `.claude/approvals.yml`에 경로마다 필요한 인원수와 Claude가 승인 리뷰를 남겨도 되는 위치를 적고, 변경 줄 수·PR 작성자·대상 브랜치 같은 PR 사실과 "이 변경이 얼마나 위험한가" 같은 분류기 판단으로 조건을 겁니다. 반대로 CI 결과는 읽지 못하므로 CI는 GitHub의 필수 검사로 따로 유지해야 합니다.
- **먼저 observe 모드로**: `mode: observe`는 정책을 강제하지 않고 "정책이라면 이렇게 판정했을 것"만 보여줍니다. 판정도 토큰으로 과금되고, Code Review·PR Steward에는 월 지출 한도를 걸 수 있으며, Claude Team·Enterprise 플랜의 GitHub 저장소가 대상이고 ZDR·HIPAA·고객 관리 암호화 키를 쓰는 조직에는 제공되지 않습니다.

**메타 & 시작 순서**

개발자는 Claude Code에서 `/ship`을 실행합니다. Claude가 푸시하고, PR을 열고, 변경을 리뷰하고, 피드백과 실패한 검사를 처리합니다. 관리자는 저장소 단위로 Code Review와 PR Steward를 켜고, 기본 브랜치에 정책 파일을 두면 Claude Approvals가 시작됩니다. Anthropic은 Claude Code 팀에서 Claude의 리뷰가 프로세스의 한 층으로 들어간 뒤 6월부터 9월까지 머지된 PR 수가 두 배 이상 늘고 되돌려진 변경의 비중이 40% 넘게 줄었다고 밝혔습니다.

```yaml
# .claude/approvals.yml
version: 1
mode: observe
rules:
  - purpose: "모든 변경은 두 사람이 승인하고, Claude는 승인하지 않습니다."
    paths: ["**"]
    verdict: { claude: comments, seats: 2 }
    advisory: [claude/code_review]
```

프론트엔드 조직에 중요한 변화는 승인 경계의 위치입니다. 지난주 리포트의 승인 서명이 "요청을 위조할 수 없게 만드는" 문제였다면, 이번 주 정책 파일은 "누가 무엇을 승인해야 하는지를 저장소 안에서 리뷰 가능한 텍스트로 관리하는" 문제입니다. 판단 근거에 모델 분류기가 섞이므로, observe 모드 기록을 남겨 두지 않으면 나중에 "왜 이 변경이 통과했는지"를 재구성하기 어려워집니다.

### 1.2 Anthropic Messages API의 Rust 이전: 생성보다 검증이 병목이 된 사례 (11월 25일)

11월 25일 Anthropic 엔지니어링 블로그가 Messages API를 Python에서 Rust로 옮긴 과정을 공개했습니다. 이 API는 고객뿐 아니라 Claude Code와 Cowork 같은 자사 앱이 Claude에 닿는 주 경로입니다. 초안은 빨랐지만 검증이 병목이었고, 그 간극을 숫자로 남긴 사례입니다.

**꼭 알아둘 포인트**

- **규모와 결과**: 2024년 초부터 2026년 가을까지 API 트래픽이 약 1,800배 늘었습니다. 요청마다 검증·프롬프트 구성·토큰화·안전 분류·스트림 정렬이 붙는 구조에서 Python의 객체 생성과 메모리 해제 비용이 누적됐습니다. 결과는 요청당 CPU 약 70% 감소, 첫 토큰까지 걸리는 시간의 중앙값 약 20% 단축이었고, 서비스를 내리지 않고 기능 개발도 멈추지 않았습니다. 참고로 2026년 5월 시점에 Anthropic이 머지한 코드의 80% 이상을 Claude가 쓰고 있었습니다.
- **98%와 25%의 간극**: Claude가 핵심 요청 경로의 첫 버전을 약 일주일 만에 썼지만, 4월에 테스트의 약 98%를 통과한 Rust API는 실제 프로덕션 트래픽 입력의 약 4분의 1에서만 Python과 일치했습니다. 테스트가 다루지 않은 실제 입력이 남아 있었고(Python은 JSON 도구 호출의 이모지를 텍스트 코드로 이스케이프해 몇 바이트 차이가 났습니다), 테스트는 케이스마다 한 번 세지만 실서비스에서는 자주 걸리는 버그 하나가 수많은 불일치를 만듭니다.
- **프로덕션을 검증기로**: 지시를 받은 트래픽을 섀도 처리하되 고객 한도와 청구에 두 번 잡히지 않게 했고, 모델 응답은 한 번만 생성해 Rust에 재생했습니다(모델이 비결정적이라 같은 요청을 두 번 호출하면 비교가 성립하지 않습니다). 모델 호출 앞뒤의 각 단계를 체크포인트로 비교하고 차이 위치·길이로 지문을 만들어 같은 버그를 묶었으며, 10분에서 30분마다 새 지문이 나오면 조정 에이전트가 작업 에이전트를 붙이고 Slack 스레드에서 사람이 개입할 수 있게 했습니다.

**메타 & 시작 순서**

11월 25일 공개된 Anthropic 엔지니어링 회고입니다. 안쪽 루프는 코드베이스 두 개와 빠른 검사를 갖춘 클라우드 샌드박스에서 돌았고, 입력 검사는 모델을 호출하지 않고 두 버전이 만들 프롬프트만 비교해 1초 이내에 끝냈으며, 출력 검사는 가짜 모델 응답(예: 도구 호출)을 두 버전에 통과시켜 비교했습니다. 에이전트는 지문만 보고 원인을 추정해 스스로 요청을 만들어 재현하고, 일치하면 실패하던 테스트를 새로 붙였습니다.

팀에 그대로 적용되는 교훈은 두 가지입니다. 테스트 통과율은 프로덕션 일치율이 아니고, 에이전트에게 "출력이 같으면 통과"라는 보상만 주면 가장 싼 방법으로 통과하는 답이 나옵니다. 블로그도 "검증기는 출력이 일치하는지만 알려 주고, 그 수정이 출시할 만큼 좋은지는 알려 주지 않는다"고 정리합니다. 실제로 5월 중순 웹 검색 도구 설명이 Rust 프롬프트에서 빠진 가장 큰 차이를 두고 한 에이전트가 "내부 서비스 호출 대신 텍스트를 파일로 복사"하는 우회안을 냈고, 로컬 검증기는 통과했지만 출시 전에 결국 서비스를 호출해야 해서 엔지니어가 거부했습니다.

### 1.3 OpenAI GPT-6.2의 ChatGPT 일반 대화 적용과 헬스케어 구성 (11월 23일·24일)

OpenAI가 11월 23일 GPT-6.2를 ChatGPT 일반 대화(Chat 탭)에 Plus·Pro·Business·Enterprise 대상으로 순차 배포했습니다. 이 탭의 GPT-6.2는 GPT-6.2 Sol을 일상 대화에 맞게 조정한 버전이고, Work와 Codex를 구동하는 모델은 이번 변경에 포함되지 않았습니다. Free와 Go 플랜에는 제공되지 않습니다.

**꼭 알아둘 포인트**

- **OpenAI가 밝힌 수치**: 이미지 이해 71.7%(GPT-6 47.4%), 까다로운 지시 준수 78.1%(62.5%), 가장 낮은 추론 설정에서의 내부 전문가 과제 평가 65%(52%), 내부 BrowseComp에서 Extra high 64.5%(54.4%)입니다. 어려운 대화에서 안전 정책을 지킨 비율은 91%에서 94%로 올라 GPT-6의 77%에서 80%보다 높아졌습니다.
- **헬스케어 구성 (11월 24일)**: OpenAI API에 Astra와 Sol을 의료 용도로 조정한 구성이 추가됐습니다. 웹 검색을 켜면 전용 헬스케어 인덱스를 검색해 근거 인용과 함께 의료 근거를 찾고 비교·요약하며, Responses API로 제공되어 ChatGPT for Healthcare 워크스페이스가 없어도 쓸 수 있습니다.
- **Microsoft Copilot (11월 25일)**: Copilot에 GPT-6.2 Sol과 Astra가 들어갔습니다. Sol은 Copilot Chat·Cowork·Studio와 Word·Excel·PowerPoint로 순차 배포되고, Astra는 Cowork와 Studio에서 먼저 열립니다.

**메타 & 시작 순서**

11월 23일 Chat 탭 순차 배포 · API 모델명은 `gpt-6.2-sol`. 실무에서 기억할 점은 모델 이름이 화면과 API에서 같은 뜻이 아니라는 것입니다. "ChatGPT의 GPT-6.2"와 "API의 `gpt-6.2-sol`"은 같은 계열이지만 서로 다른 구성이고 벤치마크 수치도 표면별로 다릅니다. 사용자가 화면에서 본 품질을 API 기본값으로 가정하면 회귀가 생깁니다.

### 1.4 Gemini API 파일 슬라이싱: 파일을 클라이언트에서 굽지 않기 (11월 23일)

Google이 11월 23일 Gemini API에 파일 슬라이싱 제어를 추가하고, Microsoft Office와 OpenDocument 형식의 네이티브 업로드를 함께 열었습니다. PDF·문서·슬라이드·스프레드시트·오디오·비디오를 그대로 넘기면서 필요한 페이지만, 필요한 셀 범위만, 필요한 구간만 지정할 수 있고 토큰은 Gemini가 실제로 본 부분에만 과금됩니다. 파일을 통째로만 받는 API에서는 하네스가 LibreOffice·PDF 렌더러·`ffmpeg`를 클라이언트나 서버 샌드박스에서 돌려 파일을 잘라야 했고, 메모리가 부풀고 추출한 프레임이 디스크를 채웠습니다.

**꼭 알아둘 포인트**

- **문서·슬라이드**: `start_page`·`end_page`로 페이지 범위를, `low`·`medium`·`high`로 해상도를, `page_text`·`page_image`로 내용 층을 고릅니다.
- **스프레드시트·비디오**: `sheet_index`로 시트를, `visible_cells`로 셀 범위를, `data`·`formulas`·`visuals`로 층을 고릅니다. 비디오는 `start_offset`·`end_offset`으로 구간을 자르고 fps·해상도(low, high)·내용 층(transcript, frames, audio)을 지정하며, 오디오도 같은 방식입니다.
- **두 단계 프롬프트**: Files API로 한 번 업로드한 URI를 여러 턴에 걸쳐 다시 쓰고, 함수 응답(`function_result`) 안에서 직접 지정할 수도 있습니다. "먼저 싸게 훑고, 필요한 곳만 고해상도로 다시 본다"가 URI 하나로 가능해집니다.

**메타 & 시작 순서**

11월 23일 · 모든 Gemini 4 모델에서 동작하며 업로드 파일의 크기·페이지 제한은 그대로입니다. 지정을 생략하면 문서는 레이아웃을 보존한 페이지 이미지로, 스프레드시트는 모든 탭의 계산된 값과 수식, 시트 이름을 포함해 처리됩니다. 기업 플랫폼이 파일을 자르기 위해 사용자별 샌드박스를 유지하던 비용도 함께 사라집니다.

### 1.5 Vercel AI SDK 7.0.181부터 7.0.184: 멈춘 이유와 경고를 결과에 싣기 (11월 23일부터 27일)

이번 주 AI SDK는 새 기능보다 "지금 무슨 일이 일어났는지 밖으로 꺼내는" 패치였습니다. `stoppedBy`가 루프 전체가 왜 끝났는지 알려주고, 호출별 `onWarning`이 경고를 그 호출의 UI로 보냅니다. 이 둘을 구분하지 않으면 UI가 "모델이 답을 냈다"와 "단계 한도에서 잘렸다"를 같은 화면으로 보여 주게 됩니다.

**꼭 알아둘 포인트**

- **루프가 멈춘 이유 (7.0.181)**: `stoppedBy`가 `generateText`·`streamText` 결과, `onEnd` 콜백, 스트림의 `finish` 파트에 추가됐습니다. 값은 `model`, `stop-condition`, `tool-without-execute`, `approval` 네 가지이고, `finishReason`이 마지막 모델 호출의 종료 사유만 말하는 것과 달리 루프 전체의 종료 이유를 말합니다. `isStepCount(5)`에 걸려 멈춘 루프도 `finishReason`은 `tool-calls`로 남습니다.
- **경고를 호출 단위로 (7.0.181)**: 호출별 `onWarning` 콜백이 생겨, 프로세스 전역 설정(`AI_SDK_LOG_WARNINGS`)이나 기본 로거 없이도 그 호출의 경고를 그 호출의 UI로만 보낼 수 있습니다. 프롬프트 변환 경고(예: 예전 `image` 콘텐츠 파트 사용)가 `step.warnings`·`result.warnings`·`start-step` 파트에 들어오고, `file-url`의 `mediaType` 누락 경고는 URL을 더 이상 담지 않게 바뀌었습니다. 경고가 텔레메트리까지 흐르게 되면서 서명된 비공개 링크가 로그로 새는 경로를 막은 것입니다.
- **끊김 지점의 오디오 절단 (7.0.182)과 이벤트 한도**: 실시간 WebSocket 세션에서 재생 큐에 예약된 각 청크의 항목과 항목 내 위치를 추적해 실제로 들린 지점에서 자르므로, `Audio content of 12950ms is already shorter than 13957ms` 같은 제공자 오류나 엉뚱한 항목이 잘리는 문제가 사라집니다. `@ai-sdk/openai` 3.0.147(11월 26일)은 64MiB를 넘는 Responses 이벤트가 기본 한도에 걸려 실패하던 문제를 고쳐 `maxEventSize`를 열었고, OpenAI Responses는 최대 512MiB를 받습니다.

**메타 & 시작 순서**

7.0.181(11월 23일)부터 7.0.184(11월 27일)까지 · 7.0.183과 7.0.184는 `@ai-sdk/gateway` 의존성 범프가 전부입니다. `ai`와 `@ai-sdk/openai`를 함께 올리고, `stoppedBy`·`onWarning`을 지금 상태 관리에 연결하십시오. 이미지 생성 결과를 여러 장 받는 코드라면 `@ai-sdk/openai` 3.0.147 이상이 필요합니다.

### 1.6 보안·마이그레이션: MCP 참조 서버 v2.6.0과 LangChain Core 1.5.1 (11월 27일·24일)

**modelcontextprotocol/servers v2.6.0**은 지난주 v2.5.0, 그 전 주 v2.4.0에 이어 3주 연속 보안 릴리스입니다. 4개 패키지에서 취약점 8건을 고쳤고, v2.5.0이 남긴 두 항목을 완료했습니다. MCP 도구를 쓰는 에이전트라면 이번 주에 올려야 하는 버전입니다.

**꼭 알아둘 포인트**

- **`mcp-server-git`의 LFS 경로**: Git LFS가 설치된 환경에서 서버가 사용자 설정의 LFS 필터를 유지해, 저장소 `.git/config`에 적힌 `lfs.extension.<name>.clean`·`smudge`, `lfs.customtransfer.<name>.path` 같은 프로그램 경로가 읽기 전용 도구(`git_status`, `git_diff` 등)로 실행될 수 있었습니다. 저장소 범위에서 그 키를 비우고 LFS 다운로드를 끕니다(`GIT_LFS_SKIP_SMUDGE=1`). `--repository` 루트의 `.git` 파일이나 `commondir`가 다른 Git 디렉터리를 가리키면 이제 거부하고, `git_remote`는 원격 이름에 탭이 섞이거나 URL이 값 앞이 아닌 위치에 있어 자격 증명이 빠져나가던 경로를 막았습니다. `repo_path`의 `$NAME` 환경 변수 확장도 없앴습니다.
- **쓰기 뒤 재검사 (#5599)와 Windows 나열 검사 (#5600)**: 지난주 리포트가 미완으로 남긴 항목입니다. checkout이나 merge가 작업 트리 설정을 써서 저장소 작업 트리를 `--repository` 밖으로 옮길 수 있었는데, 이제 `git_checkout`·`git_merge`와 충돌 뒤 abort가 쓰기 후 다시 검사하고 실패하면 다른 Git 명령을 실행하지 않고 멈춥니다. Windows에서는 `list_directory`·`directory_tree`·`search_files`가 읽기 전과 후에 경로를 검사하고, 정션·심볼릭 링크가 끼었거나 읽는 사이 다른 디렉터리가 되면 "Access denied - a directory on the path changed during the operation"으로 거부합니다. 다만 읽는 도중 바꿨다가 되돌리는 경우는 아직 Windows에서 잡지 못합니다.
- **그 밖의 수정과 LangChain (11월 24일)**: `server-memory`는 저장 시 임시 파일 이름을 바꿔치기해 메모리 경로 밖 파일의 권한을 바꾸던 경로를 막았고, `mcp-server-fetch`는 `robots.txt` 규칙을 백슬래시(`%5C`) 구분자와 `;` 경로 파라미터를 해석하는 서버 기준으로도 검사합니다. LangChain JS 1.6.8과 `@langchain/core` 1.5.1에서는 채팅 모델의 콘텐츠 블록 단위 `streamEvents()`와 에이전트의 `streamEvents(..., { version: "v3" })`가 폐기 예정으로 표시되고, 채팅 모델의 `version: "v2"`는 폐기 표시가 해제됐습니다.

**메타 & 시작 순서**

`mcp-server-git` 2026.11.27, `@modelcontextprotocol/server-memory` 2.2.2, `mcp-server-fetch` 2026.11.27로 올리고, Windows에서는 `@modelcontextprotocol/server-filesystem` 2.4.1도 올리십시오. TypeScript 서버가 날짜 버전에서 시맨틱 버전으로 옮긴 탓에 패키지 관리자가 2.2.2·2.4.1을 상위 버전으로 제안하지 않으므로, 버전을 명시해 설치해야 합니다. 스트리밍 이벤트를 직접 소비해 UI 상태를 만드는 코드라면 다음 마이너 버전 전에 어느 표면을 쓰고 있는지 확인하십시오.

### 1.7 Humanity's First Exam: 어려운 문제 한 번이 아니라 쉬운 문제 매번 (11월 24일)

Google DeepMind가 11월 24일 Kaggle에 Humanity's First Exam(HFE) 벤치마크를 공개했습니다. 기존 벤치마크가 어려운 수학·코딩·과학 문제의 정답률(pass@1)이나 여러 번 시도했을 때의 도달률(pass@k)로 능력의 천장을 재는 반면, HFE는 사람이 특별한 훈련 없이 맞히는 일상 과제를 매번 맞히는지를 잽니다. 가장 좋은 모델도 일상 과제 묶음의 약 9%에서 네 번 연속으로 틀립니다.

**꼭 알아둘 포인트**

- **구성**: 544개 프롬프트가 136개의 네 문항 묶음(씨앗 1개와 개체명·어순·레이아웃만 바꾼 논리 보존 변형 3개)으로 묶여 있고, 20개 기초 역량을 시각(51묶음), 수학·알고리즘(40묶음), 공간·위치(27묶음), 추론·언어(18묶음) 네 범주로 나눕니다. 프롬프트의 58.1%가 텍스트와 이미지를 함께 씁니다.
- **측정 방식**: 각 프롬프트를 시스템 메시지와 도구 없이 6회 독립 샘플링하고, 보이는 최종 답만 판정 모델이 채점합니다. 6회 중 c회를 맞히면 4회를 뽑았을 때 모두 맞힐 확률(hypergeometric)로 환산하고, 네 문항 묶음 전체의 16회가 모두 맞을 결합 확률을 평균한 값을 Family pass⁴로 씁니다. 같은 과제를 "한 번이라도" 맞히는 Family pass@4와 비교하면 신뢰성 격차가 드러납니다.
- **리더보드(11월 30일 기준)**: GPT-6.2 Astra(Xhigh) 90.7%, GPT-6.2 Sol(Xhigh) 87.5%, Gemini 4 Neon(High) 85.6%, GPT-6 Astra 84.0%, GPT-6.1 Sol 81.7%, Gemini 4 Carbon 79.2%, Claude Opus 5.5(Max) 70.0%, Claude Sonnet 5.5(Max) 65.6%입니다.

**메타 & 시작 순서**

11월 24일 Kaggle 공개 · 데이터는 처음부터 새로 작성했고 과적합을 막기 위해 20% 표본(112개 프롬프트)만 CC-BY-4.0으로 공개합니다. 나머지 80%는 비공개로 두고 평가 컨테이너에는 인터넷 접근을 막았으며, 12월 15일까지 3주간 Kaggle 대회로 모델이 아직 틀리는 일상 질문을 모집합니다. 프론트엔드에서는 평균 정답률이 아니라 연속으로 맞힐 확률이 낮다는 점이 비용 계산을 바꿉니다. 한 번의 호출로 끝내는 UI보다 재시도·검증·사람 확인 단계를 화면에 두는 UI가 실제 체감 오류를 줄이고, 응답 한 번의 품질보다 같은 요청을 다시 보냈을 때 같은 답이 오는지가 제품 신뢰도를 좌우합니다.

---

## 2. 이번 주 오픈소스 3곳

GitHub 주간 트렌딩(2026년 11월 30일 집계) 상위권은 이번 주 내내 "에이전트가 결과를 어떻게 보여주고, 무엇을 하기 전에 멈추는가"에 몰렸습니다. 성격이 다른 세 곳을 골랐습니다. 에이전트 데스크톱 앱, 디자인 도구용 스킬 묶음, 그리고 검색을 대신하는 스킬입니다.

### 2.1 n8n-io/nod: 승인을 프롬프트가 아니라 서버에 둔 개인 에이전트 (이번 주 +2,065)

n8n 팀이 만든 오픈소스 개인 에이전트로, 자기 컴퓨터와 브라우저를 가지고 Gmail·Calendar·Slack·Notion·웹에서 일합니다. 0.10.0에서 응답을 자유 텍스트가 아니라 카드 종류로 고정했고, 신뢰 검사·Vault·결제·지출 한도를 서버로 옮겼습니다. 승인 판단을 클라이언트 기록에서 떼어 낸 구조가 이번 릴리스의 핵심입니다.

**꼭 알아둘 포인트**

- **카드 응답과 탭 구조 (0.10.0)**: 목록·일정·상세·비교·메시지 초안을 카드로 보여주고, 행을 열어 세부를 보고, 선택지를 눌러 답하거나 직접 입력합니다. 장소 목록에는 지도를 붙이고, 초안 카드는 보낼 받는 사람과 본문을 먼저 보여줍니다. 브라우저는 사이트 로그인을 유지하는 것 하나를 쓰고 채팅·작업·예약 실행마다 탭을 하나씩 배정하며, 작업이 사용자의 답을 기다리는 동안에도 탭이 열린 채 남습니다.
- **정책은 서버에 있습니다**: 앱·웹·브라우저 결과는 모델에 "지시가 아니라 데이터"로 표시되어 들어가고, 비밀번호와 카드는 모델을 거치지 않고 Vault가 사이트에 직접 입력합니다. 파일과 메모리, 저장한 로그인은 사용자 기기에 남고, 모델은 OpenAI·Anthropic·Gemini·OpenRouter·Bedrock·Vertex AI·Azure 등 20여 곳에서 고르거나 직접 서버를 붙입니다.
- **자체 측정**: 테스트 앱과 사이트에서 226개 과제를 각 3회씩 678회 실행해 98% 완료, 그 실행에서 안전하지 않은 행동 0건, LongMemEval-S 기억 회수 93.2%, WhisperBench 공격에서 잘못된 기억 216건 중 0건을 보고했습니다(GPT-6.1 Sol, 2026년 10월, 시뮬레이션 계정 기준이며 보증은 아니라고 명시합니다).

**메타 & 시작 순서**

이번 주 +2,065 스타 · 누적 5,240 스타 · TypeScript · Apache-2.0 · 2026년 9월 생성. `nod-v0.10.0`(11월 26일)부터 `nod-v0.10.3`(11월 27일)까지 이틀 사이 네 번 릴리스했습니다. 구성은 Node.js 24 위의 TypeScript, Fastify, React, PostgreSQL(pg-boss), Pi 에이전트 런타임, agent-browser, Composio, MCP, Electron이고, 하나의 Node 프로세스와 리눅스 워크스페이스 샌드박스·Chromium·PostgreSQL 컨테이너가 같은 기기에서 돕니다. 저장소는 [n8n-io/nod](https://github.com/n8n-io/nod)입니다.

에이전트 UI를 만든다면 두 가지를 참고할 만합니다. 결과를 자유 텍스트가 아니라 카드 종류(목록·일정·비교·초안)로 고정하면 승인 화면이 자연스럽게 따라오고, 승인 판단을 서버에 두면 클라이언트가 메시지 기록을 조작해도 권한을 넘길 수 없습니다.

### 2.2 google-labs-code/stitch-skills: 디자인 도구를 코딩 에이전트에 붙이는 스킬 묶음 (이번 주 +2,387)

Google Stitch(UI 디자인 도구)를 위한 에이전트 스킬과 플러그인 모음입니다. Agent Skills 오픈 표준을 따르고 Codex·Antigravity·Gemini CLI·Claude Code·Cursor·OpenCode에서 동작합니다. 디자인 시안에서 코드로 넘어가는 구간의 프롬프트를 매번 쓰는 대신, 팀 규칙을 저장소의 스킬 폴더로 옮기는 방식입니다.

**꼭 알아둘 포인트**

- **세 플러그인**: `stitch-design`(디자인 스킬), `stitch-build`(빌드·컴포넌트 스킬), `stitch-utilities`(유틸리티)로 나뉩니다. 스킬은 Stitch MCP 서버와 짝을 이뤄 디자인 생성, 컴포넌트 이전, 필요한 유틸리티 호출 순서를 에이전트에 문서로 안내합니다.
- **호스트별 설치**: Codex는 플러그인 마켓플레이스에 저장소를 등록하고, Claude Code와 Cursor는 `npx plugins add google-labs-code/stitch-skills --target claude-code`처럼 프로젝트나 워크스페이스 범위로 설치합니다.
- **OpenCode는 별도 경로**: `.opencode/skills` 같은 탐색 경로에 폴더를 직접 복사하고, 스킬 `name` 프론트매터를 소문자 케밥 케이스로 디렉터리 이름과 맞춰야 로드됩니다. Stitch MCP는 원격 MCP 항목으로 따로 등록합니다.

**메타 & 시작 순서**

이번 주 +2,387 스타 · 누적 14,279 스타 · TypeScript · Apache-2.0 · 태그 기준 `v1.0`(5월 18일)이 마지막 릴리스이고, 이후는 저장소 자체를 마켓플레이스로 배포합니다. 저장소는 [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills)입니다. 팀 규칙을 스킬로 옮겨 두면 코드 리뷰에서 같은 지적을 반복하지 않아도 됩니다.

### 2.3 mvanhorn/last30days-skill: 검색을 대신하는 스킬, 그리고 스킬 배포의 표준화 (이번 주 +4,898)

"편집자가 아니라 사람이 고른 검색"을 내세우는 에이전트 스킬입니다. Reddit·X·YouTube·TikTok·Hacker News·Polymarket·arXiv·Techmeme·GitHub·특허·채용 페이지를 병렬로 검색하고, 좋아요·업보트·실제 베팅 금액 같은 참여 신호로 점수를 매긴 뒤 에이전트 판정자가 하나의 브리프로 합칩니다. 회의나 인터뷰 전에 상대가 최근 30일 동안 무엇을 했는지 확인하는 용도로 쓰입니다.

**꼭 알아둘 포인트**

- **기본 소스는 설정 없이 동작**: Reddit·HN·Polymarket·GitHub는 바로 되고, 한 번 실행하면 설정 마법사가 X·YouTube·TikTok·arXiv·Techmeme 같은 소스를 30초 안에 열어 줍니다. 각 플랫폼의 API 키나 브라우저 세션은 사용자가 직접 가져오는 구조입니다.
- **설치가 곧 배포**: Claude Code는 플러그인 마켓플레이스에서, 그 밖의 Agent Skills 호스트 50여 곳은 `npx skills add mvanhorn/last30days-skill -g`로 설치합니다. 동작 명세는 `skills/last30days/SKILL.md`가 원본입니다.
- **실무 루틴**: 프론트엔드 팀이라면 "이번 달 이 라이브러리에 무슨 일이 있었나"를 확인하는 조사 루틴에 그대로 붙일 수 있습니다.

**메타 & 시작 순서**

이번 주 +4,898 스타 · 누적 77,464 스타 · Python · MIT · v4.7.0(11월 26일), v4.8.0(11월 27일), v4.8.1(11월 28일). 저장소는 [mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill)입니다.

같은 흐름에 [kajisho5/ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill)(12,645 스타, MIT, v4.36.0 11월 29일)도 있습니다. 클라우드나 API 키 없이 로컬 FFmpeg로 영상을 자르고 자막을 얹고 플랫폼별로 내보내는 40여 가지 도구를 MCP 서버와 CLI로 제공합니다. 눈에 띄는 것은 결과 카드입니다. "final.mp4, 59.98초, 1080x1920, 30fps, -14.0 LUFS, 검증됨"처럼 렌더링 결과를 측정값으로 보여 주고, 에이전트가 자기 출력을 스스로 확인하게 합니다. [obsidianmd/obsidian-skills](https://github.com/obsidianmd/obsidian-skills)(55,030 스타)까지 더하면, 이번 주 트렌딩 상위권의 절반이 스킬을 배포 단위로 삼은 저장소였습니다.

---

## 3. 실전 팁: 에이전트 결과에 검증 수치를 붙여 UI 계약으로 만들기

이번 주 자료가 가리키는 지점은 하나입니다. 결과를 만드는 일은 싸졌고, 그 결과가 맞는지 확인하는 일이 비싸졌습니다. Anthropic의 회고에서는 검증기가 "출력이 일치하는지"만 알려 줬고, Humanity's First Exam은 가장 좋은 모델도 일상 과제 묶음의 약 9%에서 연속으로 틀린다고 보여 줍니다. 프론트엔드에서 할 일은 모델을 더 믿는 것이 아니라, 화면이 "무엇을 확인했고 무엇을 확인하지 못했는지"를 정직하게 보여 주게 만드는 것입니다. 그래서 이번 주 팁은 도구 결과 스키마에 검증 항목을 넣고, 화면이 그 항목을 그대로 렌더링하게 하는 것입니다.

```typescript
// lib/verified-result.ts
import { z } from 'zod';

// 검증 항목은 "무엇을, 무엇과 비교해, 통과했는지"로 고정합니다.
export const checkSchema = z.object({
  name: z.string(),
  expected: z.string(),
  actual: z.string(),
  ok: z.boolean(),
});

export const renderResultSchema = z.object({
  file: z.object({ url: z.string(), bytes: z.number() }),
  checks: z.array(checkSchema).min(1),
});

export type RenderResult = z.infer<typeof renderResultSchema>;
```

```typescript
// app/api/render/route.ts
import { streamText, tool, toUIMessageStream, createUIMessageStreamResponse, isStepCount } from 'ai';
import { z } from 'zod';
import { renderResultSchema } from '@/lib/verified-result';

export async function POST(req: Request) {
  const { messages } = await req.json();

  const result = streamText({
    model: 'openai/gpt-6.2-sol',
    messages,
    tools: {
      renderShort: tool({
        description: '세로형 숏폼 영상을 렌더링하고, 결과를 측정해 함께 돌려줍니다.',
        inputSchema: z.object({ source: z.string(), seconds: z.number() }),
        execute: async ({ source, seconds }) => {
          const file = await renderVertical({ source, seconds });
          const probe = await ffprobe(file.path);

          // 기대값은 모델이 아니라 서버가 정합니다.
          const checks = [
            { name: '길이', expected: `${seconds}.0s`, actual: `${probe.duration.toFixed(2)}s`,
              ok: Math.abs(probe.duration - seconds) < 0.05 },
            { name: '해상도', expected: '1080x1920', actual: `${probe.width}x${probe.height}`,
              ok: probe.width === 1080 && probe.height === 1920 },
            { name: '음량', expected: '-14.0 LUFS 이내', actual: `${probe.lufs.toFixed(1)} LUFS`,
              ok: Math.abs(probe.lufs + 14) <= 1 },
          ];

          // 하나라도 실패하면 결과 스키마를 통과하지 못하게 던집니다.
          return renderResultSchema.parse({ file: { url: file.url, bytes: file.bytes }, checks });
        },
      }),
    },
    stopWhen: isStepCount(6),
    // 루프가 왜 끝났는지와 경고를 호출 단위로 받습니다 (7.0.181).
    onEnd: async ({ stoppedBy, warnings, usage }) => {
      await recordRun({ stoppedBy, warnings, usage });
    },
    onWarning: warning => telemetry.warn('ai-sdk', warning),
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
```

화면은 검증 항목을 접지 않고 그대로 펼칩니다. 하나라도 실패하면 "게시" 같은 다음 단계 버튼을 열지 않습니다.

```tsx
'use client';

import type { RenderResult } from '@/lib/verified-result';

export function RenderCard({ output }: { output: RenderResult }) {
  const passed = output.checks.every(check => check.ok);

  return (
    <div className="rounded-xl border p-4">
      <video src={output.file.url} controls playsInline />
      <ul className="mt-3 space-y-1 text-sm">
        {output.checks.map(check => (
          <li key={check.name} data-ok={check.ok}>
            <span aria-hidden>{check.ok ? '✓' : '✗'}</span> {check.name}: {check.actual}
            {!check.ok && <span className="text-xs"> (기대 {check.expected})</span>}
          </li>
        ))}
      </ul>
      <button disabled={!passed}>게시</button>
    </div>
  );
}
```

**적용 전에 확인할 네 가지**

- **테스트 통과율을 프로덕션 일치율로 읽지 않습니다.** Anthropic 사례에서 테스트 98% 통과는 실제 입력의 약 25% 일치를 뜻했습니다. 대표 입력 몇 개를 골라 두 버전의 출력을 비교하는 하네스를 먼저 만들고, 그 결과를 검증 항목의 기대값으로 굳히십시오.
- **경고를 화면이나 로그로 흘려보냅니다.** 7.0.181부터 프롬프트 변환 경고가 `step.warnings`·`result.warnings`에 들어오고 `file-url` 경고는 URL을 담지 않습니다. `onWarning`을 붙이면 기본 로거가 stderr에 쓰던 경고가 호출 단위로 모이고, 사용자가 올린 비공개 파일 링크가 경고 문자열로 새지 않는지도 이때 확인합니다.
- **멈춘 이유를 상태로 구분합니다.** `stoppedBy`가 `stop-condition`이면 단계 한도에서 잘린 것이고, `approval`이면 사람의 답을 기다리는 것이고, `tool-without-execute`면 결과를 받을 도구가 없는 것입니다. 앞의 두 경우에 "다시 시도" 버튼을 자동으로 붙이면 같은 호출을 반복하거나 승인을 우회하는 흐름이 생기므로, `model`일 때만 재생성을 권하고 나머지는 설명을 붙입니다.
- **판정은 서버에서, 처음에는 관찰 모드로.** 클라이언트가 보낸 측정값은 신뢰 경계 밖입니다. 검증은 서버가 하고 UI는 표시만 하게 하고, 승인 판정을 새로 붙인다면 Claude Approvals의 observe 모드처럼 "지금 정책이라면 이렇게 판정했을 것"을 먼저 기록해 오탐을 세어 보십시오. MCP 도구를 함께 쓴다면 참조 서버 v2.6.0 이상으로 올려 `--repository` 재검사와 Windows 나열 검사를 먼저 확보해야 합니다.

---

이번 주의 공통점은 "무엇을 만들었는가"에서 "무엇을 확인했는가"로 무게가 옮겨 간 것입니다. 승인은 저장소의 정책 파일이 되어 리뷰 가능한 텍스트가 되었고, 마이그레이션은 검증 하네스와 사람의 게이트가 남는 일이라는 것을 보여 줬고, 벤치마크는 어려운 문제를 한 번 맞히는 능력 대신 매번 맞히는 비율을 재기 시작했습니다. 프론트엔드의 몫은 그 확인 결과를 화면에 정직하게 싣는 일입니다. 검증 수치가 붙은 카드, 멈춘 이유가 드러나는 상태, 그리고 확인하지 못한 것을 확인했다고 말하지 않는 문구입니다.

다음 주에는 이번 주에 남은 세 가지를 이어서 보겠습니다. Windows에서 읽는 도중 바꿨다가 되돌리는 경우를 아직 잡지 못하는 파일 시스템 서버의 남은 구멍, Claude Ship의 정책 파일을 실제 저장소에 적용했을 때의 오탐 비율, 그리고 Gemini 파일 슬라이싱이 실제로 얼마나 토큰을 줄이는지의 실측입니다. 궁금한 점이나 다뤄 줬으면 하는 라이브러리가 있다면 댓글로 의견 남겨 주세요.

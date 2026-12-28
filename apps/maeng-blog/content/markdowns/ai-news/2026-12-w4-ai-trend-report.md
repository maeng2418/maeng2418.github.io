---
title: '[AI News] 이번 주 AI 뉴스 7가지 + 오픈소스 3곳 (12월 4주차): Claude Opus 5.6이 1위 탈환, 754B 루프 모델 공개, +315,950 스타'
date: 2026-12-28 09:00:00
category: 'AI News'
thumbnail: '../../images/ai-news-2026-12-w4.png'
draft: false
---

**2026년 12월 21일 – 12월 28일.** 이번 주는 연말을 앞두고 최상위권 모델 여러 개가 같은 주에 움직였습니다. Anthropic은 12월 21일 Claude Opus 5.6과 Sonnet 5.6을 같은 가격에 내놓고 Artificial Analysis Intelligence Index 65로 1위에 섰고, 같은 날 대화로 3D 모델을 만들고 응력 테스트까지 하는 Claude 3D Builds를 열었습니다. Z.ai는 12월 23일 754B 루프 트랜스포머 GLM-5.4의 가중치를 공개했고, Moonshot은 하루 앞서 1M 문맥의 Kimi K3.2 Flash로 단가를 낮췄습니다. Tencent도 12월 24일 12B 활성 Hy4.1 flash를 오픈 웨이트로 풀었습니다. 도구 쪽에서는 Google Antigravity가 폰으로 내려왔고, Vercel AI SDK가 비동기 클라이언트 도구를 열었습니다. 본문의 날짜는 각 사가 공개한 발표 일자 기준입니다.

> 💡 **이번 주 핵심 요약**
>
> 1. **Claude Opus 5.6·Sonnet 5.6, AA Intelligence Index 65로 1위** — 12월 21일 공개. Terminal-Bench 4.1 73.0%, FrontierCode 2.0 57.6%입니다. 가격은 100만 토큰당 Opus $4/$20, Sonnet $2/$10 그대로이고 1M 문맥입니다. 구조화 출력이 v2로 바뀌어 스키마가 맞지 않으면 `schema_enforcement_failed`로 끝납니다.
> 2. **GLM-5.4 오픈 웨이트, 754B 루프 트랜스포머가 780GB로 풀렸습니다** — 12월 23일 공개. 중간 28층을 두 번 돌리는 Loop Transformer로 1M 문맥과 이미지 입력을 받습니다. 공개 하루 만에 OpenRouter 호스트 16곳이 붙었고, MaaS 사업자는 연매출 10억 달러를 넘으면 Z.AI 보안 심사를 받아야 합니다.
> 3. **Kimi K3.2 Flash, 1M 문맥에 $0.30/$1.20** — 12월 22일 공개. 이미지와 영상을 네이티브로 받고 AA Intelligence Index 43.7로 K3.1 Pro를 앞섭니다. 다만 작업당 출력 토큰이 27만 7천 개로 K3.1 Pro의 3.4배라 단가만 보면 비용을 놓칩니다.
> 4. **Google Antigravity, 안드로이드·iOS 앱으로 나왔습니다** — 12월 21일 공개. 원격 에이전트 실행, 라이브 미리보기, 코드 diff 검토, 터미널 명령 승인을 폰에서 합니다. EEA·영국·스위스는 제외입니다.
> 5. **Vercel AI SDK 7.1.17–7.1.21, 비동기 클라이언트 도구를 열었습니다** — 12월 21일부터 27일. Anthropic의 wait 도구와 `providerOptions.anthropic.async`로 클라이언트 도구 결과를 늦게 받아도 턴이 이어지고, `verifyGatewayWebhook`과 `reset-step` 복구가 추가됐습니다.

---

## 1. 이번 주 소식 7가지

### 1.1 Claude Opus 5.6·Sonnet 5.6: AA 65로 정상, 구조화 출력은 브레이킹 체인지 (12월 21일)

Anthropic이 12월 21일 Claude Opus 5.6과 Claude Sonnet 5.6을 공개했습니다. Opus 5.6은 추론보다 시야와 공간 감각, 자기 검토에서 크게 좋아졌습니다. Anthropic은 시뮬레이션과 시각화, 프런트엔드 웹 작업, 빽빽한 차트와 문서 읽기, 3D 모델 제작, 코드로 이미지와 영상 만들기에서 Opus 5.5보다 확실히 낫다고 설명합니다. 가격은 100만 토큰당 입력 4달러, 출력 20달러로 그대로입니다. Sonnet 5.6도 가격을 유지하면서 claude.ai 무료 플랜의 기본 모델이 됐습니다.

```mermaid
flowchart TD
  R["Claude API 요청"] --> G{"안전 분류기"}
  G -->|"생물 · 암호 · LLM 사전학습 연구"| F["Opus 5.5 · Sonnet 5.5로 우회"]
  G -->|"일반 코딩 · 프런트엔드"| E{"effort 선택"}
  E -->|"Low"| L["Sonnet 5.6: FrontierCode 42% · 작업당 $0.48"]
  E -->|"Medium"| M["Sonnet 5.6: AA 49 · FrontierCode 47%"]
  E -->|"High"| H["Opus 5.6: AA 61 · Astra 최고점과 동률"]
  E -->|"Max"| X["Opus 5.6: AA 65 · Terminal-Bench 73.0%"]
```

**꼭 알아둘 포인트**

- **성적표**: Opus 5.6은 Artificial Analysis Intelligence Index v5.1에서 Max effort 65로 Claude Fable 5.2(62)와 GPT-6.3 Astra(61)를 앞섰습니다. Terminal-Bench 4.1은 73.0%, FrontierCode 2.0 Main은 57.6%입니다. Medium effort에서도 AA 59로 Opus 5.5의 45를 앞서면서 작업당 비용은 더 낮습니다. Sonnet 5.6은 Max에서 AA 59, Terminal-Bench 4.1 67.9%, FrontierCode 2.0 52.1%입니다. Sonnet 5.6은 디자인 버그를 Sonnet 5.5보다 34% 더 고쳤고, 빨간 펜 수정이 들어간 슬라이드 1,048건을 모두 맞혔습니다.
- **가격과 문맥**: 두 모델 모두 1M 문맥이고 가격은 Opus가 입력 100만 토큰당 4달러, 출력 20달러, Sonnet이 2달러와 10달러입니다. 12월 21일부터 1월 3일까지 유료 플랜 사용량 한도가 최대 2배로 늘었습니다. 다만 Sonnet 5.6은 Claude Code 기본 설정에서 도구를 더 많이 컨텍스트에 불러 비용이 약 10% 늘어서, 비용이 민감하면 effort를 Low로 내리라고 Anthropic은 권합니다.
- **옮기기 전에 고칠 세 가지**: 구조화 출력이 Structured Outputs v2로 바뀌어 스키마 일치를 보장하지 않습니다. JSON 출력과 strict 도구 사용 모두에 적용되고, 맞출 수 없으면 `schema_enforcement_failed` 정지 사유로 끝납니다. Amazon Bedrock에서는 지금 400 오류로 오므로 둘 다 처리해야 합니다. thinking 요약은 스트리밍되지 않고 thinking 블록이 끝날 때 한 번에 도착합니다. 생물, 암호·수론, LLM 사전학습 연구로 분류된 요청은 Opus 5.5나 Sonnet 5.5로 우회합니다. 사전학습 분류기는 세션의 0.1% 미만으로 추정됩니다.

**메타 & 시작 순서**

12월 21일 공개. API 모델 ID는 `claude-opus-5-6`과 `claude-sonnet-5-6`입니다. 공식 발표는 [Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), 구조화 출력 변경은 [Structured outputs change on Claude Opus 5.6 and Claude Sonnet 5.6](https://claude.com/changelog/structured-outputs-v2)에 있습니다. Claude Code 2.1.354도 같은 날 나와 Opus 5.6을 대부분 플랜의 기본 Opus로 올렸고, effort 기본값을 medium으로 바꿨습니다. 기본 Opus는 데이터 보존을 요구하므로 조직이 ZDR을 확인받지 않았으면 `ANTHROPIC_DEFAULT_OPUS_MODEL`로 Opus 5.5를 고정하십시오. Enterprise는 관리자가 먼저 켜야 하고, Amazon Bedrock의 EU·일본·호주는 5.6 프로필이 생길 때까지 이전 모델에 머뭅니다.

```ts
// 5.6으로 올리기 전에 세 가지를 먼저 확인하십시오.
// 1) 구조화 출력: 스키마 불일치가 정상 종료로 옵니다.
if (message.stop_reason === 'schema_enforcement_failed') {
  await repairAndRetry(message); // Bedrock에서는 400 오류로 오므로 둘 다 처리합니다.
}
// 2) thinking 요약은 블록이 끝날 때 한 번에 오므로 스트리밍 토큰 수 표시로 바꿉니다.
// 3) effort는 low, medium, high, max 중에서 명시합니다. 기본값은 medium입니다.
```

### 1.2 Claude 3D Builds: 문장 하나로 3D 모델을 만들고 응력 테스트까지 (12월 21일)

Anthropic이 12월 21일 베타로 Claude 3D Builds를 열었습니다. 새 종류의 artifact로, 만들고 싶은 물건을 설명하거나 사진·스케치·CAD 파일을 주면 Claude가 3D 모델을 만들고 대화로 고칩니다. CAD 경험이 없어도 3D 프린터나 종이와 가위로 실제 물건을 만들 수 있는 파일까지 가는 것이 목표입니다. Opus 5.6과 Sonnet 5.6의 시각 추론과 공간 감각 개선이 이 기능의 바탕입니다.

**꼭 알아둘 포인트**

- **만들고 고치고 되돌립니다**: 치수와 제작 방법을 함께 말하면 첫 버전을 만들고, 채팅으로 고치거나 디자인에 직접 주석을 달아 수정합니다. 크기와 사양을 바꾸고 이전 버전으로 되돌릴 수 있습니다.
- **시험하고 뽑습니다**: 물리 시뮬레이션으로 움직임을 확인하고, 응력 테스트로 어느 부위가 휘거나 부러질지 추정합니다. 부품 목록과 조립 방법을 정리해 STL, 3MF, STEP 파일로 내보내 3D 프린터 소프트웨어나 다른 CAD에서 이어서 작업합니다. 무게를 받거나 안전에 영향을 주는 부품은 실물로도 시험하라고 안내합니다.
- **사용 한도와 제한**: 3D Builds 디자인은 플랜 사용 한도에 포함되고, 한 번의 디자인이 일반 채팅보다 사용량을 더 많이 씁니다. 무기와 저작권 캐릭터 요청은 거절되도록 설계되어 있습니다.

**메타 & 시작 순서**

12월 21일 베타 공개. Claude Pro, Max, Ultra 플랜에서 웹, 데스크톱, iOS, Android로 쓸 수 있습니다. 공식 안내는 [Turn ideas into physical objects with Claude 3D Builds](https://claude.com/resources/articles/claude-3d-builds)에 있습니다. 대화에서 "Use 3D Builds"로 요청하거나 artifact 메뉴에서 새 3D Build를 시작하십시오.

```text
Use 3D Builds to design a low bookshelf with two shelves that fits under my window,
48 inches wide and 28 inches tall. I have a saw and a drill, and I want to use wood
from the hardware store. Include a shopping list and assembly steps.
```

처음에는 책장처럼 치수가 정해진 물건부터 맡기고, 출력 전에 벽 두께와 조립 여유를 응력 테스트로 확인하십시오.

### 1.3 GLM-5.4 오픈 웨이트: 754B 루프 트랜스포머, 공개 하루 만에 호스트 16곳 (12월 23일)

Z.ai가 12월 23일 GLM-5.4의 가중치를 Hugging Face에 공개했습니다. 11월 23일 자사 앱과 API로 먼저 낸 모델을 안전 점검 뒤에 풀은 것입니다. GLM-5.4는 Z.ai 첫 Loop Transformer 플래그십이고, 754B 파라미터로 2T에서 3T 파라미터 급 모델의 지능을 노린다고 회사는 말합니다. 1M 문맥과 이미지 입력을 받고, 로컬 배포는 780GB BF16 기준입니다.

**꼭 알아둘 포인트**

- **루프 아키텍처**: GLM-5.4는 GLM-5 기본 모델의 중간 28층을 두 번 반복합니다. 파라미터를 늘리지 않고 같은 층을 다시 돌려 추론을 깊게 하는 방식입니다. 두 번째 루프는 첫 루프가 고른 KV와 어텐션 인덱스를 재사용해, 1M 문맥에서도 추가 루프 비용을 슬라이딩 윈도 하나 수준으로 묶었습니다. 30B 동일 파라미터 비교에서 루프 버전은 출력 토큰을 10%에서 14% 덜 쓰면서 수학과 과학 추론에서 앞섰습니다.
- **라이선스는 조건부**: 이름은 GLM-5.4 License이고 개인과 대부분 기업은 자유롭게 쓸 수 있습니다. 다만 MaaS 사업자이면서 최근 12개월 매출이 10억 달러를 넘으면 상업 사용 전에 Z.AI의 보안 심사를 통과해야 합니다. 다운로드가 약 780GB라 대부분은 Z.ai API나 호스팅으로 쓰게 됩니다.
- **호스트 경쟁**: 공개 하루 만에 OpenRouter에서 16개 제공자가 GLM-5.4를 내놓았습니다. 가장 싼 호스트는 입력 100만 토큰당 1.19달러로 Alibaba의 1.61달러보다 26% 저렴했습니다. 지난주 Mistral 5 Flash가 라이선스 조건 때문에 외부 호스트를 얻지 못한 것과 대조됩니다. 독립 KingBench 4에서는 오픈 웨이트 1위, 전체 7위를 기록했습니다. 다만 Z.ai는 긴 "마라톤 사고" 루프에 빠지는 경향이 아직 남았다고 밝힙니다.

**메타 & 시작 순서**

12월 23일 가중치 공개(모델 자체는 11월 23일 공개). 저장소는 [zai-org/GLM-5.4](https://huggingface.co/zai-org/GLM-5.4), 아키텍처 설명은 [GLM-5.4 기술 블로그](https://z.ai/blog/glm-5.4)에 있습니다. SGLang, vLLM, TokenSpeed, Transformers를 지원하고 day-0 레시피가 올라와 있습니다.

```sh
# 780GB BF16을 통째로 받기 전에 호스팅에서 가격과 도구 호출을 먼저 비교하십시오.
hf download zai-org/GLM-5.4 --local-dir GLM-5.4
# 로컬 서빙은 SGLang cookbook, vLLM recipe, TokenSpeed, Transformers 중 하나를 따릅니다.
```

### 1.4 Kimi K3.2 Flash: 1M 문맥에 $0.30/$1.20, 작업당 출력 토큰은 3.4배 (12월 22일)

Moonshot AI가 12월 22일 첫 Flash 모델 Kimi K3.2 Flash를 공개했습니다. 일상적인 코딩, 추론, 에이전트 작업을 빠르고 싸게 돌리는 데 초점을 맞췄습니다. 1M 문맥에 이미지와 영상 입력을 네이티브로 받습니다. Moonshot은 K3.1 Pro가 여전히 더 어려운 작업에서 강하고 최상위 모델과는 격차가 남아 있다고 솔직하게 씁니다.

**꼭 알아둘 포인트**

- **점수와 가격**: Artificial Analysis Intelligence Index v5.1.1에서 43.7로 Kimi K3.1 Pro(43.2)와 MiniMax-M4(43.4)를 근소하게 앞섰습니다. API 가격은 입력 100만 토큰당 0.30달러, 출력 1.20달러, 캐시 입력 0.006달러입니다. AA-Briefcase는 1,747 Elo로 GPT-6.3 Astra(1,750)와 비슷한 사무 에이전트 점수를 냈습니다. Terminal-Bench 4.1은 58.6%로 K3.1 Pro의 69.2%보다 낮습니다.
- **단가의 함정**: 런칭 당일 측정에서 Intelligence Index 작업 하나에 출력 토큰을 27만 7천 개 썼습니다. K3.1 Pro의 3.4배이고 평가된 모델 중 가장 많은 축입니다. v5.1.1에서는 29만 7천 개로 늘었습니다. 표면 단가가 싸도 작업당 비용은 1.64달러로 밀릴 수 있습니다.
- **알려진 한계와 쓰임**: Moonshot은 과잉 설명, Max effort에서의 과잉 사고, 작업 범위를 넘어서는 디렉터리 탐색을 한계로 꼽았습니다. 일상 작업에는 Low나 High를 권하고, 프롬프트나 `AGENTS.md`에 경계를 적고 샌드박스와 승인 통제를 함께 두라고 말합니다. 가장 잘 맞는 자리는 K3.1 Pro가 계획을 세우고 K3.2 Flash가 서브에이전트로 코드 탐색, 테스트, 검증을 병렬 실행하는 구성입니다.

**메타 & 시작 순서**

12월 22일 Kimi.ai, Kimi 앱, Kimi Work, Kimi Code에 순차 배포됐습니다. 가격과 한계는 [Meet Kimi K3.2 Flash](https://www.kimi.ai/blog/kimi-k3-2-flash)에, 독립 평가는 [Artificial Analysis](https://artificialanalysis.ai/articles/kimi-k3-2-flash)에 있습니다. API는 12월 25일 OpenRouter에 올라왔고(호스트 1곳, 캐시 입력 100만 토큰당 0.006달러), 가중치 공개는 향후 몇 주 안으로 예고되어 있습니다. Huawei Ascend 950DT와 T-Head Zhenwu M890에도 최적화됐습니다.

```sh
# Kimi Code에서는 /model로 K3.2 Flash를 고르고 일상 작업은 high로 둡니다.
/model kimi-k3.2-flash
```

### 1.5 Google Antigravity, 안드로이드·iOS 앱 공개: 폰에서 에이전트를 승인하고 diff를 봅니다 (12월 21일)

Google이 12월 21일 Antigravity의 네이티브 안드로이드·iOS 앱을 공개했습니다. 데스크톱을 떠나 있어도 에이전트를 시작하고, 진행 상황을 보고, 막힌 곳을 풀어 주는 미션 컨트롤입니다. 한 손으로 빠르게 결정하고 리뷰하는 데 맞춘 화면과 알림이 핵심입니다.

**꼭 알아둘 포인트**

- **미션 컨트롤**: 홈 화면 위쪽 전환기에서 페어링한 컴퓨터와 원격 환경을 한곳에 모으고, 고정한 스레드와 함께 입력을 기다리는 Needs you, 실행 중, 백그라운드 완료 상태를 구분해 보여 줍니다. 에이전트가 막히거나 끝났을 때만 네이티브 푸시 알림이 옵니다.
- **원격 에이전트와 원격 제어**: 격리된 Google 관리 환경에서 원격 에이전트를 돌리면 노트북을 덮어도 작업이 이어지고, 앱 안에서 라이브 앱과 브라우저 미리보기를 봅니다. 무거운 빌드는 데스크톱 앱이나 Antigravity CLI에 남겨 두고 암호화 연결로 폰에서 조종할 수도 있습니다. GitHub 저장소를 연결하면 기존 프로젝트 작업을 바로 시작합니다.
- **검토와 승인**: 구문 강조 diff, 파일 편집, 테스트 결과를 보고 데스크톱과 원격 세션의 터미널 명령을 승인하거나 거부합니다. 계획 문서를 전체 화면으로 열어 구절을 표시하고 인라인 코멘트를 남깁니다. 태블릿과 폴드에서는 나란히 놓고 병렬 실행을 추적합니다.

**메타 & 시작 순서**

12월 21일 공개. 개인 Google 계정(`@gmail.com`)이나 자격이 있는 Google Workspace 계정(Gemini Team 플랜, Workspace 사용량 기반 과금)으로 로그인합니다. Gemini Enterprise 계정은 쓸 수 없고, EEA·영국·스위스에서는 모바일 앱이 제공되지 않습니다. 공식 발표는 [Introducing Google Antigravity on Android and iOS](https://antigravity.google/blog/antigravity-mobile/)에 있습니다. 처음에는 폰 알림과 승인 버튼만 켜 두고, 원격 에이전트는 격리 환경이 있는 저장소 하나부터 붙이십시오.

### 1.6 Tencent Hy4.1 flash: 220B에 12B 활성, OSWorld 2.1 74.9%, 프런트엔드 한 방에 (12월 24일)

Tencent Hunyuan이 12월 24일 Hy4.1 flash와 Hy4.1 flash-INT4의 오픈 웨이트를 공개했습니다. 지금까지 Hy 모델 중 가장 비용 효율이 좋은 모델이라고 Tencent는 소개합니다. 총 220B 파라미터(155.5B 본체와 63.5B Engram)에 토큰당 12B(텍스트 11.3B, 비전 0.43B)만 활성화하는 MoE이고, 1M 문맥과 텍스트·이미지 입력을 받습니다. 0.85B DFly2.1 드래프터를 내장해 긴 문맥에서도 투기적 디코딩을 합니다.

**꼭 알아둘 포인트**

- **성적**: WorkBuddy에서 컴퓨터 사용 작업 성공률이 OSWorld 2.1 74.9%로 Hy4 flash보다 6.8포인트 올랐습니다. 한 문장으로 동작하는 프런트엔드를 만드는 작업과 SVG, 2D 애니메이션, Code2Img, 시각 디자인에서 Hy4보다 크게 앞선다고 Tencent는 말합니다. 슬라이드, 문서, 스프레드시트 편집도 좋아졌습니다.
- **구조와 배포**: 42층 언어 백본(1개 dense, 41개 MoE)에 희소 어텐션과 슬라이딩 윈도 어텐션을 교차 배치하고, 512개 전문가 중 16개를 활성화하는 LatentMoE에 n-gram Engram 임베딩을 붙였습니다. vLLM과 SGLang을 day-0로 지원하고 OpenAI 호환 API 서버로 띄울 수 있습니다. 추론은 `reasoning_effort`에 `high`(기본)나 `no_think`를 주고, 권장 샘플링은 `temperature=0.9`, `top_p=1.0`입니다.
- **라이선스**: Tencent Hy License로 배포됩니다. INT4 버전을 함께 풀어 VRAM 부담을 낮췄고, 컴퓨터 사용은 웹 탐색과 폼 입력, 파일 정리처럼 단순한 흐름이 잘 맞으며 여러 앱을 넘나드는 작업과 전문 워크플로는 아직 개선 중이라고 밝힙니다.

**메타 & 시작 순서**

12월 24일 공개. 모델 카드는 [tencent/Hy4.1-flash](https://huggingface.co/tencent/Hy4.1-flash)에 있습니다. 프런트엔드 생성 품질을 재 보고 싶다면 INT4 버전을 사내 GPU에 올려 같은 프롬프트로 Hy4와 비교하십시오.

```sh
pip install "transformers[torch,vision] @ git+https://github.com/huggingface/transformers.git@refs/pull/50903/head"
# 또는 vLLM·SGLang으로 OpenAI 호환 서버를 띄우고 reasoning_effort를 high 또는 no_think로 고릅니다.
```

### 1.7 Vercel AI SDK 7.1.17–7.1.21: 비동기 클라이언트 도구와 AI Gateway 웹훅 검증 (12월 21일–27일)

연말인데도 Vercel AI SDK는 이번 주에 다섯 번 패치됐습니다. 가장 큰 변경은 12월 21일 7.1.17의 비동기 클라이언트 도구입니다. 도구 실행이 클라이언트에서 오래 걸려도 턴을 붙잡아 두고 결과가 오면 이어 붙입니다. 이어서 7.1.18은 AI Gateway 완료 웹훅 검증 헬퍼를 추가했고, 7.1.21은 동적 도구 파트의 입력 스트리밍 복구를 고쳤습니다.

**꼭 알아둘 포인트**

- **비동기 클라이언트 도구(7.1.17, 12월 21일)**: `streamText`와 `ToolLoopAgent`가 비동기 클라이언트 도구를 지원합니다. `generateText`는 선택한 클라이언트 도구를 스텝 너머로 실행하고, wait 호출에 답하고, 준비되면 결과를 전달합니다. Anthropic의 wait 도구와 `providerOptions.anthropic.async`로 켭니다. `toolCallConcurrency`가 비동기 도구와 포그라운드 도구 모두에 지켜지고, 늦게 도착한 결과도 UI 메시지 히스토리에 남습니다.
- **게이트웨이와 스트림 수정(7.1.18–7.1.20, 12월 22일–23일)**: AI Gateway 완료 웹훅을 검증하는 `verifyGatewayWebhook` 헬퍼와 `GatewayWebhookVerificationError`가 추가됐습니다. `reset-step` 이벤트 뒤 `elementStream`이 배열 요소를 건너뛰는 문제와 `reset-step` 처리 누락을 고쳤고, API 응답 파싱은 `response.json()` 대신 안전한 JSON 헬퍼를 쓰도록 바뀌었습니다. 7.1.20은 UI 메시지 검증에서 도구 파트 스키마를 공유해 번들 크기를 줄였습니다.
- **동적 도구 파트 복구(7.1.21, 12월 27일)**: 새 동적 도구 파트에 원시 입력을 남겨 입력 스트리밍을 다시 이어 갈 수 있게 했고, 정적·동적 도구 파트 업데이트를 공유해 번들 크기를 더 줄였습니다.

**메타 & 시작 순서**

릴리스 노트는 [ai@7.1.17](https://github.com/vercel/ai/releases/tag/ai%407.1.17), [ai@7.1.18](https://github.com/vercel/ai/releases/tag/ai%407.1.18), [ai@7.1.21](https://github.com/vercel/ai/releases/tag/ai%407.1.21)에 있습니다. 12월 27일 기준 최신은 `ai@7.1.21`, `@ai-sdk/anthropic@4.0.129`, `@ai-sdk/gateway@4.0.181`입니다.

```sh
npm install ai@7.1.21 @ai-sdk/anthropic@4.0.129 @ai-sdk/gateway@4.0.181
```

```ts
import { streamText } from 'ai';

// 7.1.17부터 클라이언트 도구 결과가 늦게 와도 턴을 유지합니다.
const result = streamText({
  model: 'anthropic/claude-sonnet-5-6',
  providerOptions: { anthropic: { async: true } }, // Anthropic wait 도구와 함께 켭니다.
  // messages, tools ...
});

// 7.1.18: AI Gateway 완료 웹훅은 서명을 검증한 뒤 처리하십시오.
// verifyGatewayWebhook(req, ...)가 던지는 GatewayWebhookVerificationError를 잡습니다.
```

**이번 주 짧은 소식**

- **12월 21일 GPT-6.2 Cyber**: 취약점을 찾고 패치하며 자기 패치를 레드팀하는 사이버 보안 모델입니다. Daybreak Red 고객(Amazon Bedrock 포함)에게 열렸고, ExploitBench Plus에서 임의 코드 실행에 82.7% 성공해 Gemini Titanium(63.5%)과 Mythos 5.2(36.5%)를 앞섰습니다. 같은 날 GPT-6.3 Astra도 Daybreak Red에 거절을 줄여 열렸습니다.
- **12월 21일 GPT-Ada와 GPT-6.3 Astra in Microsoft Foundry**: GPT-6.3 Astra가 Microsoft Foundry에서 일반 사용 가능(GA)이 됐고, 더 큰 모델 GPT-Ada는 일부 고객 대상 비공개 프리뷰로 열렸습니다.
- **12월 21일 Mistral Voxtral 3.1**: 음성 모델 네 개가 Public Preview로 나왔습니다. Voxtral Mini Transcribe 3.1은 54개 언어에 분당 0.0035달러, Realtime 3.1은 500ms 미만 스트리밍에 46개 언어·분당 0.008달러, Small Transcribe 3.1은 분당 0.004달러, Mini TTS 3.1은 39개 언어와 50개 이상 방언을 지원합니다.
- **12월 21일 LangChain 1.7.1·core 1.9.6·LangGraph 1.3.6**: `PIIMiddleware`가 IPv6와 새로 추가·수정된 사용자 메시지를 검사하도록 고쳤고, core는 추적 중인 실행이 끝날 때 입력을 다시 보내지 않도록 개선했습니다. langchain-anthropic 1.9.3은 마지막 텍스트 블록에서 구조화 출력을 파싱하고, LangGraph 1.3.6은 `TranscriptChannel` 항목별 검색 텍스트를 지원합니다. core 1.9.7은 12월 26일 `BaseTool.args` 기본값을 빈 속성으로 고쳤습니다.
- **12월 21일 MCP Python SDK 2.4.1**: Streamable HTTP 본문을 `pydantic_core.from_json()`으로 디코딩해 중첩이 깊은 JSON을 먼저 거부합니다. `ElicitResult` 다중 선택 항목은 1,000개로 제한하고, 로그 메시지는 4,096자에서 잘라 이벤트 루프가 멈추지 않게 했습니다.
- **12월 22일 Anthropic TypeScript SDK 1.25.0**: 응답이 한도에서 멈추면 이어 쓰는 `resumption-2026-10-08` 베타와 `server_timeout_minutes`, 중단된 턴을 자동으로 이어 주는 `betaAutoResumeMiddleware`가 추가됐습니다. 1.24.0(12월 21일)은 `claude-opus-5-6`·`claude-sonnet-5-6` 모델 ID와 `schema_enforcement_failed` 정지 사유를 넣었습니다.
- **12월 22일 Claude Projects끼리 메시지**: Pro, Max, Ultra 플랜에서 베타로 한 프로젝트가 다른 프로젝트에 메시지를 보내고 답을 받습니다. 처음에는 Allow once와 Always allow 중에서 고르고, 프로젝트 설정에서 끌 수 있습니다.
- **12월 22일 NVIDIA Nemotron-Labs Dory2.0 4B**: 공유 블록을 1회에서 4회까지 반복하는 4B 루프 모델입니다. 루프를 1회에서 4회로 올리면 AIME25가 74.8에서 94.6, SWE-bench Verified가 47.1에서 65.5로 오르고 출력 토큰은 44% 줄었다고 NVIDIA는 밝힙니다. 256K 문맥, OpenMDW-1.1 라이선스, BF16·NVFP4·GGUF.
- **12월 22일 Zyphra ZONOS3-Small**: 61B 전체에 3.9B 활성인 오디오 MoE로 TTS, 음성 인식, 오디오 이해를 한 모델에서 합니다. Apache-2.0, 100개 이상 음성 언어, Big Bench Audio 79.4%. 8비트 전문가로도 80GB GPU가 필요합니다.
- **12월 23일 Next.js 16.6.0-canary.32**: `mcpServer` 옵션이 안정화되고 `/_next/mcp`가 로컬 루프백 피어로만 제한됐습니다. 안정 버전은 이번 주에 나오지 않았습니다.
- **12월 23일 SenseNova Decision 4B**: 텍스트·이미지·영상을 받아 선택지 확률이나 경계 상자 같은 구조화 JSON을 내는 4B 결정 모델입니다. 256K 문맥, Apache-2.0, GGUF Q8·Q4는 12월 24일에 나왔습니다.
- **12월 24일 Mistral Vibe 하네스 업데이트**: Mistral 5 출시 일주일 뒤 코딩 에이전트 하네스를 새로 짰습니다. Artificial Analysis Coding Agent Index에서 Mistral 5 Nano가 31에서 42, Flash가 43에서 47로 올랐다고 Mistral은 밝혔습니다.

---

## 2. 이번 주 오픈소스 3곳

GitTrend 주간 집계(2026년 12월 21일 주차)에서 상위 100개 저장소에 이번 주 31만 5,950개의 스타가 새로 붙었습니다. 1위는 `stablyai/orca`(+18,342), 2위는 `ccch1mneyyy/dsh-Go`(+14,419), 4위는 Rust 파일 탐색기 `Ray-lea/Argus`(+10,769), 5위는 출시 영상 스킬 `Leonxlnx/cinetic`(+8,086)입니다. 이번 호에서는 에이전트를 굴리는 세 가지를 골랐습니다. 내 구독으로 여러 봇을 돌리는 작업 환경, 샌드박스에서 컴퓨터를 조작하는 NVIDIA의 연구용 툴킷, 웹사이트를 타입 지정 API 클라이언트로 바꾸는 도구입니다.

### 2.1 stablyai/orca: 내 Claude Code·Codex 구독으로 여러 봇을 굴리는 작업 환경 (이번 주 +18,342)

orca는 Claude Code나 Codex 구독을 그대로 써서 여러 봇을 데스크톱과 폰에서 돌리고 관리하는 오픈소스 에이전트 개발 환경입니다. Slack, Linear, GitHub에서 봇에게 버그 수정을 부탁하면 테스트한 풀 리퀘스트까지 가져옵니다. 작업이 막히면 Needs you 아래에 세워 두고, Orca 탭이나 폰에서 바로 이어 받습니다. 이번 주 1위이고 누적 스타가 21만을 넘었습니다.

**꼭 알아둘 포인트**

- **Bots와 병렬 워크트리**: Bots는 Slack, Linear, GitHub에서 요청을 받아 자기 Claude Code나 Codex로 실행하고, 큰 작업은 코디네이터가 워커 에이전트를 각자의 워크스페이스에 띄워 나눕니다. 대화는 Chat UI와 터미널 사이를 컨텍스트 손실 없이 옮겨 다닙니다. 변경된 diff의 정확한 줄에 메모를 달아 에이전트에게 다시 보낼 수 있습니다.
- **프런트엔드에 맞는 Design Mode**: Orca의 내장 브라우저에서 요소를 클릭하면 HTML, 스타일, 셀렉터를 복사해 에이전트 채팅에 붙여넣습니다. 화면 수정과 디자인 버그를 말로 설명하는 대신 실제 DOM을 그대로 넘기는 방식입니다.
- **어디서든 실행**: 로컬, SSH 호스트, 워크스페이스별 클라우드 VM 중에서 워크트리를 고르고, 노트북이 잠들어도 에이전트는 계속 돕니다. iOS·App Store와 Android(APK 0.0.85) 앱으로 알림을 받고 채팅으로 답합니다. macOS, Windows, Linux 데스크톱을 지원하고 CLI로 워크트리 생성과 자동화를 스크립트할 수 있습니다.

**메타 & 시작 순서**

이번 주 +18,342 스타 · 누적 215,329 스타 · TypeScript · MIT. 12월 27일 v1.4.324와 Android 0.0.85, iOS 심볼 0.0.85가 나왔습니다. 저장소는 [stablyai/orca](https://github.com/stablyai/orca)입니다. Homebrew로 설치한 뒤 GitHub나 Linear 이슈 하나로 워크스페이스를 시작하는 것이 가장 빠릅니다. Homebrew에서는 Plotly의 `orca`와 이름이 겹치므로 전체 이름을 써야 합니다.

```sh
brew install --cask stablyai/orca/orca
# 업그레이드: brew upgrade --cask stablyai/orca/orca
```

### 2.2 NVIDIA/NOCA: 샌드박스에서 컴퓨터를 조작하는 에이전트를 한 터미널로 (이번 주 +12,139)

NOCA(NVIDIA Open Computer Agent)는 AI 에이전트가 사람처럼 데스크톱 애플리케이션, 브라우저, 터미널을 조작하는 연구용 실험 툴킷입니다. 목표를 자연어로 주면 에이전트가 계획을 세우고 도구로 실행합니다. 에이전트는 NVIDIA OpenShell 샌드박스 안에서 돌고, 별도 대상 머신은 인증된 연결로 조작합니다. 모델 제공자의 API 키는 호스트에 남고 샌드박스 안으로 들어가지 않습니다.

**꼭 알아둘 포인트**

- **격리 구조**: 샌드박스 정책과 자격 증명 분리, 도구 승인으로 에이전트의 접근과 행동을 제한하는 연구에 초점을 맞춥니다. 파일과 네트워크 접근을 런타임에 통제하고, 기록된 행동과 결과를 검사합니다. 한 터미널에서 8개 VM, 8개 샌드박스, 8개 작업을 병렬로 돌리는 예제가 README에 있습니다.
- **공개 벤치마크**: Claude Opus 5.5로 OSWorld 1.0 88.1%(부분 점수 포함 90.8%), OSWorld 2.1 44.4%(부분 점수 83.0%), WebArena-Verified 76.4%를 기록했습니다. 여러 모델을 플래닝과 실행, 평가에 나눠 붙여 비교할 수 있습니다.
- **연구용이라는 점**: NVIDIA는 실험적 툴킷이라고 못 박고 모델은 직접 가져오라고 합니다. Go로 만든 CLI가 VM과 에이전트 샌드박스를 만들고 모델 요청을 라우팅하며 작업을 모니터링합니다. 논문은 arXiv 2612.29645에 있습니다.

**메타 & 시작 순서**

이번 주 +12,139 스타 · 누적 13,375 스타 · Python · Apache-2.0. 12월 23일 v0.0.2가 나왔습니다. 저장소는 [NVIDIA/NOCA](https://github.com/NVIDIA/NOCA)입니다. macOS는 Apple silicon에서 Docker, Colima, Cosign, Multipass를 먼저 준비하고, Linux는 Docker Engine과 Multipass가 필요합니다. Windows는 WSL2 안에서 Linux CLI를 돌리고 기존 Ubuntu 데스크톱을 SSH로 붙입니다.

```sh
curl -fsSL "https://github.com/NVIDIA/NOCA/releases/download/v0.0.2/install.sh" | NOCA_INSTALL_VERSION="v0.0.2" sh
noca version
noca credentials configure --backend secret-service
noca gateway start
noca vm create --service-tag "v0.0.2"
```

처음에는 "화면에 보이는 것을 설명해 줘" 같은 짧은 작업으로 기록된 행동을 눈으로 확인한 뒤, 모델 라우팅을 바꿔 가며 비교하십시오.

### 2.3 kalil0321/reverse-api-engineer: 웹사이트를 타입 지정 API 클라이언트로 (이번 주 +6,790)

reverse-api-engineer(rae)는 API가 없는 웹사이트에서 원하는 데이터를 말하면, 페이지 뒤에서 오가는 요청을 기록하고 타입이 지정된 API 클라이언트를 써서 동작을 확인해 주는 도구입니다. 직접 브라우저를 조작해도 되고, Claude Code·Codex·Cursor·OpenCode·Copilot 같은 에이전트가 대신 둘러보게 해도 됩니다. 생성된 클라이언트는 여러분의 코드라서 import하고 커밋하고 고칠 수 있습니다.

```mermaid
flowchart TD
  W["대상 웹사이트"] --> C["rae가 네트워크 트래픽 기록"]
  C --> H["자격 증명은 가림<br/>모델에는 대체 값"]
  H --> M["에이전트가 요청 분석 · 클라이언트 작성"]
  M --> K["타입 지정 클라이언트<br/>CLI · MCP 서버"]
  K --> S["실제 값은 .env에 저장 · 비밀 스캔"]
```

**꼭 알아둘 포인트**

- **자격 증명을 모델에 보내지 않습니다**: rae는 사이트의 쿠키, 토큰, 키, 비밀번호를 이름과 위치로 알아보고 모델에는 대체 값을 줍니다. 실제 값은 클라이언트의 `.env`에 씁니다. 기록과 대화를 지우는 `purge` 명령, 사이트가 바뀌었는지 다시 확인하는 `check`, 여러 사이트를 한 번에 돌리는 `batch` 명령도 있습니다.
- **0.19.0의 격리 실행과 CLI·MCP 생성**: `--isolated`나 `RAE_ISOLATED=1`을 주면 트래픽을 구조만 남기도록 줄이고, 로컬 Ollama 모델이 에이전트와 도구 없이 한 번에 클라이언트를 씁니다. 비밀 스캔을 통과해야 결과를 씁니다. Python, JavaScript, TypeScript 실행에서는 사이트마다 CLI와 MCP 서버도 함께 만들 수 있고, MCP 서버는 쓰기 옵트인을 켜지 않으면 읽기만 합니다.
- **에이전트 연결**: Claude Code 로그인이나 `ANTHROPIC_API_KEY`를 기본으로 쓰고, Codex, Cursor, OpenCode, Copilot, Google Antigravity(`agy` 백엔드와 Antigravity SDK)까지 붙습니다. Antigravity SDK 백엔드의 기본 모델은 `gemini-4-hydrogen`입니다.

**메타 & 시작 순서**

이번 주 +6,790 스타 · 누적 12,974 스타 · Python · MIT. 12월 23일 v0.19.0, 12월 21일 v0.18.0이 나왔습니다. 저장소는 [kalil0321/reverse-api-engineer](https://github.com/kalil0321/reverse-api-engineer), 문서는 [reverseapi.dev](https://reverseapi.dev/docs/quick-start/)입니다. Chrome과 에이전트가 필요하고, 설치 후 첫 실행에서 브라우저를 고르면 됩니다.

```sh
uv tool install reverse-api-engineer
reverse-api-engineer                      # 대화형으로 시작, Shift+Tab으로 직접 브라우징 모드
reverse-api-engineer agent --headless -u https://example.com/jobs \
  -p "All the open jobs, with title, team and location"
reverse-api-engineer run abc123def456     # /history에서 받은 실행 ID로 다시 실행
```

공개 데이터나 본인 계정의 데이터부터 시작하고, 사이트 약관과 요청 빈도를 먼저 확인하십시오.

---

## 3. 실전 팁: 이번 주 모델과 도구를 붙이는 순서

이번 주 자료는 세 방향을 가리킵니다. 모델은 가격을 유지하면서 effort 단계로 비용을 조절하게 됐고(Claude 5.6), 오픈 웨이트는 루프 구조로 크기를 줄이는 대신 호스트 선택이 곧 가격이 됐으며(GLM-5.4, Kimi K3.2 Flash, Hy4.1 flash), 에이전트는 폰과 다른 프로세스로 밖으로 나왔습니다(Antigravity 모바일, AI SDK 비동기 클라이언트 도구). 새 기능을 다 붙이기 전에 모델, 라이선스, 승인 게이트 순서로 정리했습니다.

```mermaid
flowchart TD
  A["1. 모델과 effort 고정<br/>Opus 5.6 High · Sonnet 5.6 Medium"] --> B["2. 라이선스와 호스트 확인<br/>GLM-5.4 호스트 16곳 · 10억 달러 게이트"]
  B --> C["3. 오케스트레이터와 실행 모델 분리<br/>Kimi K3.1 Pro → K3.2 Flash 서브에이전트"]
  C --> D["4. 도구 루프는 SDK로<br/>AI SDK 7.1.17+ 비동기 클라이언트 도구"]
  D --> E["5. 승인과 검증 게이트<br/>Antigravity 모바일 · Orca Needs you"]
  E --> F["6. 비용 상한과 토큰 계측<br/>캐시 입력 · max effort · 출력 토큰"]
```

**적용 전에 확인할 다섯 가지**

- **모델을 바꾸기 전에 브레이킹 체인지부터**: Claude 5.6으로 올리면 구조화 출력이 `schema_enforcement_failed`로 끝날 수 있고 Bedrock에서는 400이 납니다. 응답 파서에 두 경로를 모두 넣고, thinking 요약 UI는 토큰 수 표시로 바꾸고, effort를 프로필별로 명시하십시오. 비용이 민감한 작업은 Sonnet 5.6 Low나 Medium부터 재 보십시오.
- **오픈 웨이트는 단가가 아니라 작업당 비용으로 비교**: Kimi K3.2 Flash는 표면 단가가 낮지만 작업당 출력 토큰이 3.4배였고, GLM-5.4는 호스트마다 입력 단가가 26% 차이 났습니다. 같은 작업 20개를 고정해 작업당 비용과 토큰 수를 함께 기록하십시오. GLM-5.4를 서비스로 팔려면 회사 매출 기준을 먼저 확인해야 합니다.
- **오케스트레이터와 실행 모델을 나누십시오**: 어려운 계획은 Opus 5.6 High나 Kimi K3.1 Pro에 맡기고, 탐색·테스트·검증은 K3.2 Flash 같은 저렴한 모델을 병렬 서브에이전트로 돌리십시오. K3.2 Flash는 범위를 넘어 디렉터리를 탐색할 수 있으므로 샌드박스와 디렉터리 권한, 승인 통제를 함께 두십시오.
- **도구 루프는 비동기 클라이언트 도구로**: AI SDK 7.1.17 이상에서 `providerOptions.anthropic.async`와 wait 도구를 쓰면 클라이언트 도구 결과가 늦게 와도 턴이 끊기지 않습니다. 늦게 온 결과가 UI 히스토리에 남는지, `toolCallConcurrency`가 지켜지는지 확인하고, AI Gateway 웹훅은 `verifyGatewayWebhook`으로 검증한 뒤 처리하십시오.
- **승인 지점을 폰과 다른 프로세스 밖에 두십시오**: Antigravity 모바일과 Orca는 에이전트가 막혔을 때만 알려 주고 diff와 명령을 승인하게 합니다. 터미널 명령 승인, 원격 세션, MCP 쓰기 옵트인처럼 되돌리기 어려운 동작은 기본 거부로 두고, 실제로 필요할 때만 켜십시오.

```ts
// 이번 주 변경을 붙이는 최소 설정.
// ai@7.1.21 + @ai-sdk/anthropic@4.0.129, Claude 5.6은 effort와 stop_reason을 함께 다룹니다.
type AgentRun = {
  model: 'anthropic/claude-opus-5-6' | 'anthropic/claude-sonnet-5-6';
  effort: 'low' | 'medium' | 'high' | 'max';       // 5.6 기본값은 medium
  tools: 'async-client';                            // providerOptions.anthropic.async
  stopReason?: 'end_turn' | 'schema_enforcement_failed';
};

// schema_enforcement_failed는 실패가 아니라 "스키마 불일치"입니다.
// Bedrock 400과 같은 경로로 모아 재시도하거나 스키마를 좁혀 다시 요청합니다.
```

---

이번 주의 공통점은 최상위 모델이 같은 가격에 더 많은 일을 하게 되면서, 무엇을 어디서 실행하고 언제 승인할지가 성능만큼 중요해졌다는 것입니다. Claude Opus 5.6은 effort 단계로 비용을 나눴고, GLM-5.4와 Hy4.1 flash는 루프와 활성 파라미터로 몸집을 줄이며 오픈 웨이트로 풀렸습니다. Kimi K3.2 Flash는 단가보다 토큰 사용량을 봐야 한다는 점을 보여 줬고, Antigravity 모바일과 orca는 에이전트를 실험실 밖으로 꺼내 폰에서 승인하게 했습니다. 그 위에 AI SDK는 비동기 클라이언트 도구로 도구 결과를 기다리는 시간을 턴 밖으로 밀어냈습니다.

다음 주에는 네 가지를 이어서 보겠습니다. Claude 5.6의 effort별 비용과 지연이 실제 워크로드에서 어떻게 나뉘는지, GLM-5.4가 호스트 16곳에서 가격과 속도를 어떻게 벌리는지, Kimi K3.2 Flash의 가중치가 나올 때 라이선스와 호스트가 어떻게 붙는지, 그리고 AI SDK의 비동기 클라이언트 도구가 도구 승인과 취소에서 어떤 안정성을 보이는지입니다. 궁금한 점이나 다뤄 줬으면 하는 라이브러리가 있다면 댓글로 의견 남겨 주세요.

---
title: '[AI News] 이번 주 AI 뉴스 7가지 + 오픈소스 3곳 (12월 3주차): 듣고 말하면서 보는 실시간 모델, 세션을 살리는 에이전트 하네스, +221,734 스타'
date: 2026-12-21 09:00:00
category: 'AI News'
thumbnail: '../../images/ai-news-2026-12-w3.png'
draft: false
---

**2026.12.14 – 2026.12.21.** 이번 주는 모델이 사람의 말을 기다리지 않고, 화면까지 보면서 동시에 말하게 되었습니다. Google은 12월 16일 전이중(full-duplex) 음성·영상 모델 Gemini Live Duplex 1을 열었고, 12월 18일에는 대량 작업용 Gemini Helium을 내놓았습니다. OpenAI도 같은 날 GPT-Live-1.2에 실시간 영상 입력을 붙여 ChatGPT 기본 음성 모델로 올렸습니다. Mistral은 12월 17일 1M 문맥의 Mistral 5 Flash·Nano를 오픈 웨이트로 공개했고, Next.js는 12월 15일 고위험 5건을 포함한 보안 패치를 냈습니다. 에이전트 쪽에서는 Vercel AI SDK의 HarnessAgent v2가 세션을 크래시 너머로 이어 붙였고, MCP 양대 SDK는 이벤트·태스크·스킬을 실험 기능으로 열었습니다.

> 💡 **이번 주 핵심 요약**
>
> 1. **Gemini Helium, 출력 토큰 40%를 덜 쓰고 코딩 턴은 두 배 빠르게** — 12월 18일 공개. 입력 100만 토큰당 1.50달러, 출력 7.50달러에 1M 문맥입니다. Artificial Analysis Intelligence Index v5.1에서 xhigh 55점으로 Hydrogen(50)을 넘었고, minimal thinking 단계도 API에 돌아왔습니다.
> 2. **GPT-Live-1.2, 듣고 말하면서 카메라 영상까지 동시에** — 12월 18일 공개. 전이중 영상 입력과 화면 공유를 ChatGPT Plus 이상 기본 음성 모델에 넣었고, API에는 한국어를 포함한 음성 10개를 추가해 총 40개가 되었습니다.
> 3. **Gemini Live 1·Live Duplex 1, 끼어들기와 동시 발화를 모델 기본 동작으로** — 12월 16일 공개. Live Duplex 1은 Full-Duplex-Bench v1.5 88.4%, Live 1은 Tau-Bench 3.0 Voice 88.0%를 기록했습니다. 두 모델 모두 암시적 컨텍스트 캐시를 95% 할인합니다.
> 4. **Mistral 5 Flash·Nano, 1M 문맥 오픈 웨이트를 선점 가격으로** — 12월 17일 공개. Flash 422B(24.1B 활성), Nano 95.2B(6.7B 활성)이고 Flash는 AA Intelligence Index 40.4입니다. 다만 연 매출 10억 달러 초과 기업과 MaaS 사업자는 별도 계약이 필요합니다.
> 5. **Next.js 16.5.2 보안 패치, 고위험 5건을 먼저 막으십시오** — 12월 15일 공개. Server Action 리다이렉트 체인 자격 증명 노출, unsafe distDir, 스트리밍 Route Handler HEAD DoS, TIFF 이미지 DoS, 자가 호스팅 이미지 최적화 DoS가 고위험입니다. 15.x는 15.5.31로 함께 패치됐습니다.

---

## 1. 이번 주 소식 7가지

### 1.1 Gemini Helium: 출력 토큰 40%를 덜 쓰고, 코딩 턴은 두 배 빠르게 (12월 18일)

Google DeepMind가 12월 18일 Gemini Helium을 공개했습니다. 모델 크기를 키우는 대신 같은 지능을 토큰을 덜 쓰고 빨리 내는 쪽을 택한 모델입니다. 기본 thinking 설정에서 Gemini Hydrogen의 최고 지능 점수와 같으면서 출력 토큰은 40% 이상 덜 씁니다. 개발자가 반복해서 돌리는 버그 수정, UI 수정, 멀티스텝 업무를 겨냥했고, 큰 모델이 계획을 세우는 동안 병렬 서브에이전트로 작은 작업을 나눠 맡는 용도로도 설계되었습니다.

**꼭 알아둘 포인트**

- **비용과 속도의 숫자**: 내부 라이브 코딩 테스트 기준으로 medium thinking에서 추정 비용이 20%에서 30% 내려가고, xhigh에서는 코딩 턴이 최대 2배 빨라집니다. Arena Code Arena WebDev 점수는 1,755로 Hydrogen의 1,699보다 56점 높고 상위 10개 모델 중 가장 빠릅니다. xhigh 기준 Artificial Analysis Intelligence Index v5.1은 55점으로 Hydrogen의 50점에서 올랐습니다.
- **thinking 단계가 다섯 개**: API에서 minimal 단계가 다시 열렸습니다. minimal, low, medium, high(기본), xhigh의 다섯 단계를 고를 수 있어 라우팅이나 단순 추출은 minimal로 내려 비용을 줄이고, 어려운 편집만 xhigh로 올릴 수 있습니다. Google Antigravity에서는 Low, Medium, High, Extra High 네 단계로 고릅니다.
- **기존 코드를 덜 건드립니다**: 내부 평가에서 요청하지 않은 동작이 절반 이하로 줄었고, 근거 없는 주장도 거의 절반으로 줄었습니다. 라이브 코딩 테스트에서 같은 파일을 다시 읽는 횟수가 54% 줄었고, 개발자가 편집을 취소하거나 되돌린 비율도 40% 낮아졌습니다. 저장소 전체 버그 탐색·수정을 재는 SWE-sweep에서는 Antigravity CLI 하네스의 병렬 서브에이전트 구성으로 18.9%를 기록해 Hydrogen의 13.5%를 앞섰습니다.

**메타 & 시작 순서**

12월 18일 공개. Gemini API와 Google AI Studio, Google Antigravity, Gemini for business, Gemini 앱, Search의 AI Mode(Google AI Pro·Ultra)에서 쓸 수 있습니다. 단가는 입력 100만 토큰당 1.50달러, 출력 100만 토큰당 7.50달러이고 문맥은 100만 토큰입니다. Gemini API 모델 ID는 `gemini-helium`입니다. 공식 발표는 [Introducing Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)에 있습니다.

```ts
import { generateText } from 'ai';

// 모델 문자열만 바꿔 같은 작업을 단계별로 비교해 보십시오.
// thinking 단계(minimal, low, medium, high, xhigh)는 제공자 옵션이나 API 요청에서 지정합니다.
const result = await generateText({
  model: 'google/gemini-helium',
  prompt: '이 PR에서 바뀐 결제 흐름의 회귀 테스트를 작성하고, 실패하는 케이스만 요약해 줘.',
});

console.log(result.text);
```

라우팅이나 분류처럼 정답 형식이 정해진 호출은 minimal부터 시작하고, 편집이 어려운 작업만 단계를 올려 비교하는 편이 빠릅니다. xhigh는 출력 토큰이 크게 늘 수 있으므로 비용 상한을 먼저 걸어 두십시오.

### 1.2 GPT-Live-1.2: 듣고 말하면서 카메라 영상까지 동시에 (12월 18일)

OpenAI가 12월 18일 GPT-Live-1.2를 공개했습니다. GPT-Live-1이 듣기와 말하기를 동시에 하던 전이중 음성 구조였다면, 1.2는 여기에 실시간 영상 입력을 더했습니다. 카메라나 공유 화면의 프레임을 말하는 동안에도 계속 처리하므로, 조립 설명을 따라가거나 표지판을 번역하는 대화에서 사용자가 "봤어?"라고 되묻지 않아도 됩니다. 이 모델은 ChatGPT Plus, Pro, Business, Enterprise의 기본 음성 모델이 되었고 Codex의 음성과 dot 통화에도 쓰입니다.

**꼭 알아둘 포인트**

- **한국어가 API 음성에 들어왔습니다**: ChatGPT에는 영어(영국·인도·호주·아일랜드), 이집트 아랍어, 중국어(보통화), 스페인어(스페인), 터키어로 15개 음성이 추가되어 11개 언어 41개 음성이 되었습니다. API에는 터키어, 중국어, 스페인어, 한국어, 이집트 아랍어, 인도 영어로 10개가 추가되어 총 40개입니다. 무료·Go 사용자는 음성 전용 GPT-Live-1.2 Quip을 기본으로 쓰고, Quip은 API에 없습니다.
- **말하는 속도를 조절하는 파라미터**: API에 `speech_eagerness`가 생겼습니다. 값을 올리면 모델이 더 빨리 끼어들어 대화가 빨라지고, 내리면 사용자가 생각할 시간을 더 줍니다. 영상과 음성은 같은 WebRTC 연결로 보냅니다.
- **끼어들어도 백엔드 작업은 계속 됩니다**: 모델은 복잡한 추론이나 도구 사용이 필요하면 별도 백엔드 모델에 위임하고, 프론트 모델 자체는 도구를 직접 부르지 못합니다. 사용자가 말을 끊어도 이미 위임한 작업을 취소할지 계속할지는 개발자가 정해야 합니다. OpenAI는 빠른 움직임을 놓치거나, 작은 글자를 잘못 읽거나, 하지 않은 단계를 했다고 말할 수 있다고 밝힙니다.

**메타 & 시작 순서**

12월 18일부터 ChatGPT와 API에서 쓸 수 있습니다. 라이브 영상과 화면 공유는 iOS·Android의 ChatGPT Plus, Pro, Business, Enterprise에서 먼저 열렸습니다. 공식 발표는 [Introducing GPT-Live-1.2 with full-duplex video](https://openai.com/index/introducing-gpt-live-1-2)입니다. 음성 에이전트를 만든다면 오디오만으로 동작하는 경로와 영상이 켜진 경로를 나누고, 영상 프레임은 카메라가 켜진 동안에만 보내십시오. 결제나 예약처럼 되돌릴 수 없는 작업은 끼어들기와 별개로 서버에서 한 번 더 승인받아야 합니다.

### 1.3 Gemini Live 1과 Gemini Live Duplex 1: 끼어들기와 동시 발화가 기본 동작이 되었습니다 (12월 16일)

Google이 12월 16일 실시간 대화 모델 두 개를 공개했습니다. Gemini Live 1은 기존 Gemini 4 Live를 잇는 운영용 모델이고, Gemini Live Duplex 1은 보고·듣고·말하기를 동시에 하는 첫 전이중 모델입니다. 이제까지 음성 AI는 사용자가 말을 끝내야 답하는 차례 지키기가 기본이었는데, Duplex 1은 사용자가 말하는 중에도 "음", "맞아요" 같은 듣기 신호를 보내고 중간에 끼어들어 고쳐 줍니다. 영상이 켜져 있으면 말하는 동안에도 계속 보고 있습니다.

**꼭 알아둘 포인트**

- **점수와 순위**: Gemini Live Duplex 1은 끼어들기·듣기 신호·배경 소음을 재는 Full-Duplex-Bench v1.5에서 평균 88.4%로 1위입니다. Artificial Analysis Speech-to-Speech Index에서도 Duplex 1이 전체 1위, Live 1이 3위입니다. Live 1은 Tau-Bench 3.0 Voice 작업 완료율이 이전 모델의 79.2%에서 88.0%로 올랐고 70개 이상 언어와 2,000개 이상 음성을 지원합니다.
- **캐시 할인이 95%**: 두 모델 모두 암시적 컨텍스트 캐싱을 지원하고 캐시된 입력 토큰을 95% 할인합니다. 멀티턴 음성 세션이 길어질수록 비용 차이가 커지는 구조입니다. 모든 오디오 스트림에는 SynthID 워터마크가 붙습니다.
- **API 표면이 넓어졌습니다**: Live Duplex 1은 Live Interactions API에서 WebRTC와 WebSocket으로 붙고, 비동기 도구 호출과 Google Search 그라운딩을 지원합니다. 영어에 주로 최적화되어 있고 다른 언어의 품질은 달라질 수 있습니다. Live 1은 Gemini API의 `gemini-live-1`, Duplex 1은 `gemini-live-duplex-1`입니다.

**메타 & 시작 순서**

12월 16일 공개. 두 모델 모두 Google AI Studio와 Gemini API에서 쓸 수 있고, Live 1은 Gemini 앱 모바일의 Gemini Live에도 바로 적용됩니다. 공식 발표는 [Pushing the frontier of natural conversations with Gemini Live 1 and Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)에 있습니다. 음성 에이전트를 운영 중이라면 먼저 Live 1로 갈아타 작업 완료율과 캐시 할인을 확인하고, 끼어들기와 동시 발화가 제품에 필요한 곳에만 Duplex 1을 붙이십시오. Duplex 1은 아직 Gemini 앱에 풀리지 않았습니다.

### 1.4 Mistral 5 Flash·Nano: 1M 문맥 오픈 웨이트를 선점 가격으로 (12월 17일)

Mistral AI가 12월 17일 Mistral 5 Flash와 Nano의 선점(preview) 버전을 공개했습니다. NVIDIA와 Nemotron Coalition을 통해 공동 사전 학습한 두 번째 모델군으로, Mistral은 이들을 NemoChonks라고 부릅니다. Flash는 422B 전체 파라미터 중 24.1B를 활성화하는 MoE로 에이전트와 코딩을 겨냥하고, Nano는 95.2B 중 6.7B를 활성화해 NVIDIA Hopper GPU 한 장에서 돌아갑니다. 둘 다 텍스트와 이미지를 입력으로 받고 문맥은 100만 토큰, 출력은 최대 25만 6천 토큰입니다.

**꼭 알아둘 포인트**

- **가격과 점수**: Mistral 5 Flash는 Artificial Analysis Intelligence Index 40.4로, Mistral에 따르면 DeepSeek·GLM·Qwen 최신 모델과 맞먹으면서 미국에서 나온 오픈 웨이트 모델은 앞섭니다. API 선점 가격은 Flash가 입력 100만 토큰당 0.21달러, 캐시 입력 0.025달러, 출력 0.60달러이고 Nano는 입력 0.105달러, 캐시 입력 0.0125달러, 출력 0.30달러입니다.
- **라이선스에는 조건이 있습니다**: 이름은 Mistral Ecosystem Open-Weight 5이고 수정 MIT 라이선스라고 설명하지만, 연 매출 10억 달러를 넘는 조직이나 모델을 서비스로 파는 MaaS 사업자는 별도 계약이 필요합니다. 테스트와 벤치마킹은 허용됩니다. 내부 테스트 단계라면 무료에 가깝지만, 제품에 넣기 전에 법무 검토가 필요한 이유입니다.
- **어디서 받나**: Hugging Face에 가중치가 올라왔고, Mistral API와 OpenRouter, Mistral의 코딩 도구 Mistral Vibe 유료 사용자에게도 열렸습니다. API 모델 ID는 `mistral-5-flash`와 `mistral-5-nano`입니다.

**메타 & 시작 순서**

12월 17일 공개, 선점 버전입니다. 공식 발표는 [Mistral 5. Nano and Flash](https://mistral.ai/news/mistral-5/)에 있습니다. 프로젝트에 바로 붙이려면 Mistral API나 OpenRouter 모델 이름만 바꿔 비교하고, 1M 문맥을 실제로 쓰는 작업(긴 로그 분석, 저장소 전체 질의)에서 비용을 재 보십시오. Nano는 단일 GPU에서 돌아가므로 사내 서버에 올려 비용 상한을 실험하기 좋습니다.

### 1.5 Next.js 16.5.2·16.5.3 보안 패치: 고위험 5건, 15.x는 15.5.31로 함께 막았습니다 (12월 15일, 12월 17일)

12월 15일 Next.js 16.5.2와 15.5.31이 동시에 나왔습니다. 이번 릴리스는 기능보다 보안 수정이 중심이고, 고위험(High) 5건과 중간(Moderate) 3건이 포함됩니다. App Router와 Server Actions, 미들웨어, 이미지 최적화, Turbopack 폰트 로딩까지 폭넓게 걸쳐 있어 Next.js를 쓰는 프론트엔드 프로젝트라면 이번 주 최우선 업그레이드 대상입니다. 12월 17일에는 16.5.3이 나와 `@next/mcp` 공개 복원 등 버그 수정을 더했습니다.

**꼭 알아둘 포인트**

- **고위험 5건**: App Router Server Action 리다이렉트 체인을 통한 플랫폼 자격 증명 노출(GHSA-4f2j-f7g9-g3gf), unsafe `distDir`가 비공개 빌드 산출물과 Server Action 암호화 키를 노출하는 문제(GHSA-rq6j-fh97-5944), 스트리밍 Route Handler의 자동 HEAD 처리에서 생기는 인증 없는 DoS(GHSA-88fg-wmqf-r2vf), 조작된 TIFF 이미지로 인한 이미지 최적화 DoS(GHSA-8887-pcm3-cj28), 자가 호스팅 이미지 최적화 DoS(GHSA-7v27-pfr2-q832)입니다.
- **중간 위험 3건**: App Router의 교차 출처 링크 프리페치를 통한 XSS(GHSA-v7pf-f7p7-pj9g), 중복 쿼리 파라미터로 미들웨어(proxy) 인가를 우회하는 문제(GHSA-v3w4-h9c5-whmh), Turbopack 폰트 가져오기가 침해된 인증서 기관을 신뢰하는 문제(GHSA-ccxq-p9j9-rxm5)입니다.
- **영향 범위**: 고위험 항목 대부분이 16.0.0부터 16.5.1, 그리고 15.5.29 이하까지 영향을 줍니다. Server Action 리다이렉트 체인 노출은 13.0.0까지 내려갑니다. 패치 버전은 16.5.2(또는 16.5.3)와 15.5.31입니다.

**메타 & 시작 순서**

12월 15일 공개(16.5.2, 15.5.31), 12월 17일 16.5.3 공개. 릴리스 노트는 [v16.5.2](https://github.com/vercel/next.js/releases/tag/v16.5.2), [v16.5.3](https://github.com/vercel/next.js/releases/tag/v16.5.3)에 있습니다. 아래 명령으로 현재 버전을 확인하고 바로 올리십시오. 15.x 프로젝트는 15.5.31이 최소 패치입니다.

```sh
npm ls next
npm install next@16.5.3   # 16.x 프로젝트
npm install next@15.5.31  # 15.x 프로젝트
```

업그레이드 뒤에는 Server Actions에서 외부 URL로 리다이렉트하는 경로, `distDir`을 별도 경로로 바꾼 배포, 미들웨어에서 쿼리 파라미터로 권한을 판단하는 코드를 한 번씩 점검하십시오.

### 1.6 Vercel AI SDK: HarnessAgent v2가 세션을 크래시 너머로 이어 붙였습니다 (12월 16일)

12월 16일 공개된 `HarnessAgent` v2의 핵심은 내구성(durable execution)입니다. 안정적인 `id`와 durable `World`를 넘기면 실행 중 크래시나 일시적 오류가 나도 백엔드에서 상태를 복구하고, 다른 프로세스에서 세션을 이어 갈 수 있습니다. World 구현은 Vercel, 로컬 개발, Postgres 등이 있고, 하네스 어댑터는 Claude Code, Codex, fx, OpenCode, Pi와 `ToolLoopAgent` 위에 만든 AI SDK 자체 하네스를 포함합니다. 이번 주에는 이어서 실시간 연결과 프론트엔드 번들 크기를 손보는 7.1.12부터 7.1.16까지의 패치가 쏟아졌습니다.

```mermaid
flowchart TD
  C["클라이언트 요청"] --> A["HarnessAgent v2"]
  A --> W["World: Vercel · 로컬 · Postgres"]
  A --> H["하네스 어댑터: Claude Code · Codex · fx · OpenCode · Pi"]
  H --> S["샌드박스 세션"]
  S --> T["도구 호출"]
  T --> G{"builtinToolApprovalPolicy"}
  G -->|"allow"| R["실행"]
  G -->|"ask"| U["사용자 승인"]
  G -->|"deny"| X["차단"]
  U --> R
  R --> W
```

**꼭 알아둘 포인트**

- **프로세스를 넘어 세션 제어**: 공유 durable 백엔드를 두면 `agent.prompt()`는 프롬프트를 큐에 넣고, `agent.steer()`는 턴 중간에 지시를 보내고, `agent.cancel()`은 실행 중인 턴을 취소합니다. 멀티테넌시로 세션을 격리하고, `mcpServers`로 MCP 서버를 붙이고, `builtinToolApprovalPolicy`로 경로와 명령 접두사 규칙에 따라 allow, deny, ask를 정할 수 있습니다. `sandboxConfig.trustPolicy`는 작업 폴더의 지침 파일과 스킬을 읽을지 정합니다.
- **이번 주 패치 3가지**: 12월 17일 `ai@7.1.12`에 서버가 소유하는 실시간 WebSocket 연결을 여는 `experimental_connectRealtime`이 추가되어 `send()`, `close()`와 정규화된 서버 이벤트 이터레이터를 돌려줍니다. 같은 날 `ai@7.1.14`는 `DefaultChatTransport`와 `WebSocketChatTransport`의 브라우저 번들을 약 38KiB 줄였고, 12월 18일 `ai@7.1.15`는 클라이언트 UI 유틸리티와 전송을 위한 `ai/ui` 서브패스 익스포트를 열었습니다. 12월 20일 `ai@7.1.16`은 재시도 후 `elementStream` 복구, 중복 finish 이벤트로 도구가 두 번 실행되는 문제, 승인된 도구 실행 전 `abortSignal` 무시 문제를 고쳤습니다.
- **마이그레이션 주의**: v1 하네스 어댑터로 만든 세션은 v2 구현과 호환되지 않습니다. 패키지 이름과 `HarnessAgent` import는 그대로지만 세션은 새로 만들어야 합니다. 월드 없이 돌리면 내구성 없이 동작하므로, durable 백엔드를 붙였는지 먼저 확인하십시오.

**메타 & 시작 순서**

12월 16일 `HarnessAgent` v2, 12월 17일 `ai@7.1.12`·`7.1.14`, 12월 18일 `ai@7.1.15`, 12월 20일 `ai@7.1.16`입니다. 공지와 문서는 [HarnessAgent v2 adds durable execution](https://vercel.com/changelog/harnessagent-v2-durable-execution)과 [HarnessAgent 문서](https://ai-sdk.dev/docs/ai-sdk-harnesses/harness-agent)에 있습니다. `@ai-sdk/harness`와 어댑터는 같은 버전으로 함께 올리십시오.

```ts
import { HarnessAgent } from '@ai-sdk/harness/agent';
import { fx } from '@ai-sdk/harness-fx';
import { createWorld } from '@workflow/world-vercel';

export const agent = new HarnessAgent({
  id: 'fx-basic',            // 안정적인 id가 있어야 재시작 뒤에도 세션을 찾습니다.
  harness: fx,
  reasoning: 'high',
  world: createWorld(),      // 없으면 내구성 없이 동작합니다.
  // builtinToolApprovalPolicy로 경로와 명령 접두사별 승인 정책을 정합니다.
  sandboxConfig: { workDir: '.', trustPolicy: { workDirAgentInstructions: true } },
});
```

### 1.7 MCP TypeScript 2.6.0과 Python 2.4.0: 이벤트·태스크·스킬이 SDK에 들어왔습니다 (12월 17일, 12월 18일)

Model Context Protocol의 양대 SDK가 같은 주에 큰 업데이트를 냈습니다. 12월 17일 TypeScript SDK 2.6.0은 이벤트 구독(SEP-3415), 폴링 가능한 태스크, 스킬 확장을 실험 기능으로 열었고, 12월 18일 Python SDK 2.4.0은 OAuth 클라이언트와 Agent Skills, 확장 지점, 미들웨어를 추가했습니다. 그동안 MCP 서버가 요청에 답하는 구조였다면, 이제 서버가 먼저 이벤트를 보내거나 오래 걸리는 도구가 태스크를 돌려주고 클라이언트가 나중에 결과를 받을 수 있습니다.

**꼭 알아둘 포인트**

- **TypeScript SDK 2.6.0**: Events(SEP-3415)는 서버 이벤트를 폴링, 푸시, 웹훅으로 구독합니다. Tasks는 도구가 태스크를 돌려주고 클라이언트가 폴링하는 구조입니다. Skills는 `extensions: [skills]`로 제공하고 기존 `attach()`는 폐기 예정입니다. 같은 날 Claude Code 2.1.349도 MCP 서버 이벤트 구독을 Pro·Max·Ultra에서 옵트인 베타로 열었고(`CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1`, v2.1.345 이상), 12월 18일 2.1.353에서 MCP 서버의 스킬이 정식 제공으로 바뀌었습니다.
- **Python SDK 2.4.0**: `mcp.client.oauth`에 브라우저 로그인, 토큰 저장·갱신, 스코프 단계 상향을 내장한 OAuth 클라이언트가 들어왔습니다. `BrowserAuth`, `OAuthApp`, `ClientCredentialsAuth`, `BearerAuth`를 `Client(auth=...)`로 넘깁니다. Agent Skills(SEP-2640)는 `mcp[skills]`를 설치해 디스크나 `SkillDefinition`에서 제공하고, `SkillsClientExtension`이 파일 크기와 SHA-256을 검증합니다. 확장 지점(SEP-3371)과 클라이언트·서버 미들웨어도 공개 포인트로 열렸습니다.
- **파이썬 하한이 올라갑니다**: Python SDK 2.4.0은 Python 3.11 이상, 3.15 지원으로 바뀌었고 Python 3.10은 더 이상 지원하지 않습니다. 3.10 환경에서는 pip와 uv가 이전 2.3.0을 설치합니다. 전송 실패도 `RequestTimeoutError`, `ConnectionClosedError`, `SessionNotFoundError`로 나뉘어 잡을 수 있습니다.

**메타 & 시작 순서**

TypeScript SDK 2.6.0은 12월 17일, Python SDK 2.4.0은 12월 18일 공개. 릴리스 노트는 [typescript-sdk v2.6.0](https://github.com/modelcontextprotocol/typescript-sdk/releases/tag/v2.6.0), [python-sdk v2.4.0](https://github.com/modelcontextprotocol/python-sdk/releases/tag/v2.4.0)에 있습니다. 아래처럼 업그레이드하고, 긴 작업은 태스크로, 빌드 완료 같은 알림은 이벤트로 바꾸는 곳부터 적용하십시오.

```sh
npm install @modelcontextprotocol/server@2.6.0
pip install --upgrade mcp==2.4.0
```

**이번 주 짧은 소식**

- **12월 14일 DeepSeek-V4.1-Flash-1214**: MIT 라이선스, 1M 문맥의 오픈 웨이트 업데이트입니다. 병렬 도구 호출로 왕복을 줄여 Terminal-Bench 4.1이 이전 39.2에서 61.1로, SWE-sweep이 4.9에서 13.1로, OSWorld V2.1이 74.9에서 83.3으로 올랐습니다. API 모델 ID는 `deepseek-flash`로 그대로입니다.
- **12월 15일 LangChain 1.7.0·core 1.9.5**: `PIIMiddleware`가 스트리밍이나 저장 전에 출력을 마스킹하도록 고쳤고, 에이전트의 v3 이벤트 스트리밍 훅이 폐기 예정이 되었습니다. core 1.9.5에서는 채팅 모델의 v3 `stream_events` 폐기가 되돌려졌습니다.
- **12월 15일 Gemini Decision 2**: 텍스트를 생성하지 않고 선택지별 확률만 한 번에 돌려주는 결정 모델입니다. 256K 문맥, 입력 100만 토큰당 0.10달러, 출력 토큰 요금은 0원이고 Artificial Analysis Decision Index에서 79점으로 공동 1위입니다. 체크리스트 판정과 라우팅에 쓸 수 있습니다.
- **12월 16일 Anthropic Rust SDK 공개 베타, OpenTelemetry 정식 제공**: `cargo add anthropic`으로 타입 지정 요청·스트리밍·구조화 출력·재시도·페이지네이션·OTel 추적을 쓸 수 있습니다. 같은 주 Claude Code는 MCP 이벤트 구독 베타와 Claude Desktop SSH 세션 정식 제공을 열었습니다.

---

## 2. 이번 주 오픈소스 3곳

GitTrend 주간 집계(2026년 12월 14일 주차)에서 상위 100개 저장소에 이번 주 22만 1,734개의 스타가 새로 붙었습니다. 1위는 `ccch1mneyyy/dsh-Go`(+16,587), 2위는 VS Code를 Rust로 다시 구현한 `rokartur/rscode`(+11,949), 4위는 HeyGen의 오픈소스 AI 영상 편집기 `heygen-com/hyperframes`(+10,281)였습니다. 이번 호에서는 에이전트가 다루는 세 가지를 골랐습니다. HTML로 영상을 만드는 도구, 도구 출력을 컨텍스트 밖으로 빼는 플러그인, AI가 만든 UI의 '슬롭'을 걸러내는 디자인 스킬입니다.

### 2.1 heygen-com/hyperframes: HTML을 작성해 MP4로 렌더링하는 AI 영상 편집기 (이번 주 +10,281)

hyperframes는 HTML·CSS·JavaScript와 미디어, 시킹 가능한 애니메이션을 결정론적인 MP4로 렌더링하는 오픈소스 프레임워크입니다. HeyGen이 만들었고, 위에 얹은 Studio 앱과 에이전트가 편집 가능한 프로젝트를 다룹니다. "제목을 더 크게, 컷을 더 빠르게"처럼 요청하면 전체를 다시 만들지 않고 그 부분만 고친다는 점이 특징입니다. React가 필요 없고, Claude Code·Codex·Cursor 같은 코딩 에이전트에 스킬을 설치해 "10초 제품 소개 영상"을 맡길 수 있습니다. 이번 주 상승 폭 4위이고, 누적 스타가 11만을 넘었습니다.

**꼭 알아둘 포인트**

- **에이전트에 영상 제작 루프를 가르칩니다**: 핵심 스킬 `/hyperframes`가 기획, 유효한 HTML 작성, 시킹 가능한 애니메이션 연결, 미디어 배치, 린트, 미리보기, 렌더까지의 계약을 담고 있습니다. 함께 배포되는 `/hyperframes-registry`에는 전환·오버레이·타이틀·캡션·차트·지도·3D·카메라 무브 같은 약 450개 블록이 편집 가능한 소스로 제공됩니다.
- **네 가지 사용 경로**: 브라우저의 HyperFrames Studio(무료 계정, 가입 시 최대 20,000 크레딧), Mac·Windows·Linux 데스크톱 앱, 코딩 에이전트·CLI(`npx skills add heygen-com/hyperframes`), Claude·ChatGPT·Grok 커넥터(베타)입니다. Pro는 월 25달러이고 상위 영상·음성·음악 모델과 월 25,000 크레딧을 줍니다.
- **CLI와 렌더 조건**: Node.js 22.19 이상과 FFmpeg가 필요합니다. `npx hyperframes init`으로 시작하고 `npx hyperframes preview`로 브라우저에서 미리 보고 `npx hyperframes render`로 MP4를 만듭니다. 클라우드 렌더(`hyperframes cloud render`)와 AWS Lambda 배포도 지원합니다.

**메타 & 시작 순서**

이번 주 +10,281 스타 · 누적 110,694 스타 · TypeScript · Apache-2.0. 12월 20일 v0.10.58까지 릴리스가 이어졌습니다. 저장소는 [heygen-com/hyperframes](https://github.com/heygen-com/hyperframes)입니다. 코딩 에이전트에 붙이는 가장 짧은 순서는 아래와 같습니다.

```sh
npx skills add heygen-com/hyperframes   # 에이전트에 핵심 스킬 설치
npx hyperframes init my-video
cd my-video
npx hyperframes preview
npx hyperframes render
```

처음에는 상품 소개나 PR 워크스루처럼 내용이 정해진 짧은 영상부터 맡기십시오. 렌더는 결정론적이어서 같은 HTML과 미디어가 같은 결과를 내므로, 에이전트가 수정한 부분을 프레임 단위로 비교하기 좋습니다.

### 2.2 mksglu/context-mode: 도구 출력을 에이전트 컨텍스트 밖으로 빼는 로컬 플러그인 (이번 주 +4,905)

context-mode는 코딩 에이전트가 읽은 파일, 명령 출력, 웹 페이지를 에이전트의 컨텍스트 창에 그대로 넣지 않고, 로컬 샌드박스에서 실행해 전체 출력은 SQLite FTS5 색인에 보관하는 플러그인입니다. 에이전트에는 물어본 부분만 돌려줍니다. README 기준으로 원본 출력이 10KB 이상인 36개 벤치마크 행에서 중간값으로 출력 바이트의 99.4%를 컨텍스트 밖에 남겼습니다. Claude Code, Codex, Gemini CLI, Qwen Code, Pi, OMP, OpenCode, Copilot CLI, Kiro, VS Code, ZCode까지 11개 에이전트를 지원하고, 텔레메트리는 없습니다.

**꼭 알아둘 포인트**

- **Code Mode로 스크립트만 돌립니다**: 에이전트가 데이터를 직접 읽는 대신 짧은 스크립트를 써서 `ctx_execute`로 실행하고, 스크립트가 출력한 요약만 컨텍스트에 들어옵니다. 전체 출력은 홈 디렉터리의 `.context-mode` 아래 프로젝트별 `context.db`에 남고 `ctx_search`로 나중에 되찾습니다. 예를 들어 `gh pr list --json` 출력 195,471바이트를 776바이트로 줄인 기록이 README에 있습니다.
- **압축 뒤에도 이어집니다**: 컨텍스트가 압축(compaction)될 때 최대 2,048바이트의 스냅샷을 남기고, 압축 뒤 에이전트가 `ctx_resume`으로 상태를 되찾거나 `ctx_search`로 이전 출력을 키워드로 찾습니다. 40개 도구 출력과 압축 한 번으로 만든 442,893바이트 세션이 2,019바이트 블록으로 복구된 벤치마크가 있습니다.
- **요구 사항과 라이선스**: Node 24.15.0 이상이 필요하고 Windows에서는 Git Bash를 씁니다. 플러그인 자체는 무료이고 소스 공개(ELv2)이며, 별도 호스팅 서비스인 Context Mode Gateway는 계정과 구독이 따로 있습니다. 모든 색인과 사용 데이터는 로컬에 남습니다.

**메타 & 시작 순서**

이번 주 +4,905 스타 · 누적 42,973 스타 · JavaScript · ELv2(소스 공개). 12월 18일 v2.2.22가 나왔습니다. 저장소는 [mksglu/context-mode](https://github.com/mksglu/context-mode)입니다. Claude Code라면 플러그인 두 줄로 설치하고, 설치 뒤 `ctx_stats`로 실제 절감량을 확인하십시오.

```sh
claude plugin marketplace add mksglu/context-mode
claude plugin install context-mode@context-mode
# 에이전트에서: Call ctx_stats and show me the report.
```

큰 로그 읽기와 테스트 전체 실행처럼 출력이 큰 작업부터 맡기십시오. `context.db`는 프로젝트별로 생기므로, 삭제하면 색인만 사라지고 저장소는 그대로 남습니다.

### 2.3 pbakaus/impeccable: AI가 만든 UI의 '슬롭'을 배포 전에 걸러내는 디자인 스킬 (이번 주 +2,899)

impeccable은 코딩 에이전트에 디자인 어휘와 검토 기준을 심는 스킬 모음입니다. "톤을 더 세게", "이 가격표를 더 과감하게" 같은 말을 에이전트가 해석할 수 있도록 24개 명령을 제공하고, `critique`와 `audit`으로 화면을 평가합니다. Inter 폰트 일변도, 보라색에서 파란색으로 가는 그라데이션, 카드 속 카드, 아이콘 타일 위 제목처럼 모델이 습관적으로 만드는 UI를 63개 결정론적 규칙으로 잡아냅니다. LLM도 API 키도 쓰지 않는 검사기라 CI에서도 돕니다.

**꼭 알아둘 포인트**

- **24개 명령**: 조정(`bolder`, `quieter`, `distill`, `colorize`, `typeset`, `layout`, `animate`, `delight`, `overdrive`), 검토(`critique`, `audit`), 마무리(`polish`, `harden`, `clarify`, `adapt`, `optimize`, `onboard`), 실시간 반복(`live`, `generate`), 계획·설정(`shape`, `init`, `document`, `extract`)으로 나뉩니다. `/impeccable init`은 프로젝트를 읽고 `PRODUCT.md`를 쓰고, `/impeccable document`는 기존 시각 시스템을 `DESIGN.md`로 기록합니다.
- **검사기는 CLI·CI·브라우저·에이전트 훅에 붙습니다**: `npx impeccable detect src/`로 디렉터리를, `npx impeccable detect https://example.com`으로 렌더된 페이지를 검사합니다. `--sarif`로 GitHub 코드 스캔에 올리거나 `--github`로 Actions 주석을 달 수 있고, Codex·Claude Code 등의 편집 훅은 UI 파일을 고칠 때마다 결과를 돌려줍니다. 소스 파일은 패턴 규칙만, 렌더 페이지에서는 대비와 작은 글씨까지 검사합니다.
- **라이브 모드**: `/impeccable live`는 실행 중인 개발 서버에 오버레이를 열어 요소를 고르고 변형을 바로 바꿉니다. Vite, Next, SvelteKit, Astro, Nuxt와 일반 HTML에서 돕니다. 로컬 체크아웃만 편집하므로 배포된 사이트에는 넣지 마십시오.

**메타 & 시작 순서**

이번 주 +2,899 스타 · 누적 128,628 스타 · Rust · Apache-2.0. 12월 18일 Extension 1.5.6, 12월 20일 Loop 0.3.2가 나왔습니다. 저장소는 [pbakaus/impeccable](https://github.com/pbakaus/impeccable)입니다. 설치와 첫 검토는 세 줄이면 됩니다.

```sh
npx impeccable install
# 에이전트에서: /impeccable init
# 그다음: /impeccable critique the pricing cards
npx impeccable detect src/
```

처음부터 새 페이지를 만들기보다 이미 있는 화면 한 섹션을 `critique`로 평가해 보십시오. 좁은 대상을 지정할수록 결과가 좋고, `audit` 결과의 P0부터 고치면 됩니다.

---

## 3. 실전 팁: 실시간 모델과 오래 사는 에이전트를 붙이는 순서

이번 주 자료는 두 방향을 가리킵니다. 하나는 모델이 듣고 말하고 보는 것을 동시에 하게 되었다는 것(Gemini Live Duplex 1, GPT-Live-1.2), 다른 하나는 에이전트 세션이 프로세스와 크래시를 넘어 살아남게 되었다는 것(HarnessAgent v2, MCP Tasks·Events)입니다. 기능을 다 붙이기 전에 먼저 정할 것은 상태와 권한입니다. 지금 바로 할 수 있는 네 가지를 정리했습니다.

```mermaid
flowchart TD
  O["도구 출력 10KB+"] --> H["PreToolUse 훅"]
  H --> S["로컬 샌드박스 실행"]
  S --> D["SQLite FTS5 색인 context.db"]
  D --> R["작은 응답만 반환"]
  R --> C["에이전트 컨텍스트 창"]
  C --> Q["ctx_search로 원문 조회"]
  Q --> D
```

**적용 전에 확인할 네 가지**

- **에이전트 세션은 durable World부터**: HarnessAgent v2를 쓰기 전에 안정적인 `id`와 durable `World`를 먼저 정하십시오. World가 없으면 크래시 때 세션이 사라지고, v1 세션은 v2에서 이어받을 수 없으므로 마이그레이션 뒤에는 새 세션을 만들어야 합니다. 그다음 `builtinToolApprovalPolicy`로 위험한 경로·명령을 ask나 deny로 묶고, `sandboxConfig.trustPolicy`로 작업 폴더의 지침 파일과 스킬을 읽을 범위를 정하십시오.
- **실시간 음성·영상은 세 상태를 나눠 화면에 표시**: 마이크·카메라 스트림, 모델의 듣기·말하기, 도구 실행은 서로 다른 속도로 움직입니다. 사용자가 말을 끊어도 백엔드 작업이 자동으로 취소되지 않으므로, 끼어들기가 작업을 멈춰야 하는지 계속 가야 하는지 버튼이나 정책으로 정하십시오. `speech_eagerness`는 통화 유형별로 다르게 두고, 영상은 카메라가 켜진 동안에만 보내 비용과 프라이버시를 줄이십시오.
- **도구 출력은 컨텍스트에 넣지 말고 색인으로**: 로그 조회, 테스트 실행, PR 목록처럼 출력이 큰 작업은 도구가 반환한 것을 그대로 붙이지 말고 샌드박스에서 실행해 요약만 넣으십시오. context-mode 같은 로컬 색인을 쓰면 원문은 `context.db`에 남고 필요할 때 검색할 수 있습니다. 도입 전후로 `ctx_stats`나 토큰 집계로 실제 절감량을 확인하고, 색인 파일이 프로젝트 밖으로 나가지 않는지도 함께 보십시오.
- **프레임워크 보안 패치와 MCP 하한을 먼저**: Next.js는 16.5.3 또는 15.5.31 이상으로 올리고, Server Action 리다이렉트와 미들웨어 쿼리 파라미터 권한 판단을 점검하십시오. MCP Python SDK는 2.4.0부터 Python 3.11 이상이 필요하므로 3.10을 쓰는 서버는 함께 올려야 합니다. MCP 도구 중 오래 걸리는 것은 Tasks로, 서버가 먼저 알려야 하는 것은 Events로 옮기되, 도구 숨김과 권한 통제는 별개라는 점을 기억하십시오.

```ts
// 실시간 세션에서 끼어들기와 도구 작업의 수명을 분리하는 최소 상태입니다.
type LiveTurn = {
  speech: 'listening' | 'speaking' | 'idle';
  video: boolean;
  pendingTaskId?: string;
  toolState: 'running' | 'completed' | 'failed';
};

// 사용자가 말을 끊어도 pendingTaskId가 있으면 서버가 계속 진행할지 결정합니다.
// 화면에는 speech와 toolState를 따로 보여 주어 "멈춘 줄 알았는데 계속 도는" 상태를 막습니다.
```

---

이번 주의 공통점은 모델이 더 작고 빨라지면서 에이전트의 수명이 길어졌다는 것입니다. Gemini Helium과 Mistral 5는 토큰과 비용을 줄였고, Gemini Live와 GPT-Live는 말과 화면을 동시에 처리합니다. 그만큼 오래 도는 세션을 안전하게 붙잡는 일이 중요해졌습니다. HarnessAgent v2는 세션을 World에 묶어 살아남게 했고, MCP의 Tasks와 Events는 도구가 나중에 답하는 길을 열었으며, context-mode와 impeccable은 에이전트가 만든 출력과 화면의 품질을 배포 전에 줄이는 쪽을 맡습니다. 이번 주에 나온 Next.js 보안 패치는 그 모든 것 위에 먼저 올려야 할 한 줄입니다.

다음 주에는 네 가지를 이어서 보겠습니다. Gemini Helium이 병렬 서브에이전트에서 실제 비용을 20%에서 30% 줄이는지, GPT-Live-1.2의 `speech_eagerness`와 끼어들기가 도구 작업 수명에 어떤 영향을 주는지, Mistral 5 Flash·Nano가 선점을 벗어날 때 라이선스 조건이 바뀌는지, 그리고 MCP 이벤트·태스크가 Claude Code와 TypeScript SDK에서 함께 안정되는지입니다. 궁금한 점이나 다뤄 줬으면 하는 라이브러리가 있다면 댓글로 의견 남겨 주세요.

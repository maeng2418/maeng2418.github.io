---
title: '[AI News] 이번 주 AI 뉴스 7가지 + 오픈소스 3곳 (12월 2주차): 한 요청에 24시간, 도구 호출이 코드가 된 주, +267,238 스타'
date: 2026-12-14 09:00:00
category: 'AI News'
thumbnail: '../../images/ai-news-2026-12-w2.png'
draft: false
---

**2026년 12월 7일 – 12월 13일.** 이번 주는 에이전트가 한 번의 호출로 끝나지 않는다는 사실이 제품 사양으로 굳어진 주였습니다. OpenAI는 한 요청에 최대 24시간을 쓰는 지속 모드를 열었고, Anthropic은 도구 결과를 나중에 보내도 대화가 끊기지 않게 했습니다. GitHub Copilot은 도구를 하나씩 부르는 대신 짧은 자바스크립트 프로그램으로 묶게 했고, LangChain과 Vercel은 도구 목록 검색과 히스토리 압축을 라이브러리 기능으로 넣었습니다. 같은 주에 Meta는 작은 모델 값을 30% 내렸고, Google은 음성 입력을 텍스트로 바꾸는 모델을 8시간 녹음까지 늘렸습니다. 본문의 날짜는 각 사가 공개한 발표 일자 기준입니다.

> 💡 **이번 주 핵심 요약**
>
> 1. **한 요청에 24시간이 열렸습니다** — 12월 11일 GPT-6.3 Astra. Codex와 Responses API에 지속 모드(persistent mode)가 붙어 한 문제에 최대 24시간을 쓰고, 내부 수학 연구 문제 정답률이 최대 노력 모드의 67.3%에서 78.5%로 올랐습니다. API 단가는 입력 100만 토큰당 8달러로 그대로입니다.
> 2. **도구 결과가 나중에 도착해도 됩니다** — 12월 9일 Anthropic 비동기 도구 정식 출시. 도구 결과에 `status: "running"`을 붙여 먼저 보내고 최종 결과는 다음 메시지로 보냅니다. 기다리는 동안 Claude는 다른 일을 합니다.
> 3. **도구 호출이 짧은 프로그램이 되었습니다** — 12월 10일 GitHub Copilot 프로그램형 도구 호출. 모델이 `run_program`으로 자바스크립트를 써서 도구를 연쇄 호출하고, 결과를 걸러 최종값만 받습니다. 왕복이 줄고 컨텍스트가 깨끗해집니다.
> 4. **도구 목록이 검색 대상이 되었습니다** — 12월 10일 LangChain 1.6.0의 `ToolSearchMiddleware`(베타). 수백 개 도구 스키마를 매번 보내지 않고, 모델이 필요할 때 검색해 5개까지 불러옵니다.
> 5. **가격과 음성 입력이 다시 넓어졌습니다** — 12월 8일 Muse Ember 1.1이 입력 100만 토큰당 0.07달러로 30% 인하(12월 15일까지 무료), 12월 10일 Gemini Transcribe 1은 8시간 녹음과 화자 8명 분리를 지원합니다.

---

## 1. 이번 주 소식 7가지

### 1.1 GPT-6.3 Astra: 한 문제에 24시간, 소리와 영상을 토큰으로 받기 (12월 11일)

OpenAI가 12월 11일 GPT-6.3 Astra를 ChatGPT, Codex, API에 동시에 풀었습니다. 이번 발표의 중심은 성능표가 아니라 시간입니다. Codex 설정과 Responses API에 지속 모드가 들어가면서 모델이 한 요청에 몇 시간, 길게는 하루 넘게 붙잡고 자기 가정을 의심하며 다른 접근을 시도할 수 있게 되었습니다. 같은 모델이 처음으로 소리와 움직임을 도구 없이 직접 받는다는 점도 함께 봐야 합니다. 지금까지는 전사와 프레임 추출을 거쳐야 했던 일을 토큰으로 바로 처리합니다.

**꼭 알아둘 포인트**

- **시간이 성능이 된 두 숫자**: 첫 제시 당시 미해결이던 어려운 수학 연구 문제 집합에서 문제당 최대 24시간을 주자 정답률이 78.5%를 기록했습니다. 최대 노력 모드의 67.3%에서 올라간 값입니다. 커스텀 AI 하드웨어용 커널을 쓰는 KernelGen 1P 벤치마크도 60.8%에서 76.5%로 뛰었습니다. 같은 모델, 같은 가중치에서 시간만 더 준 결과입니다.
- **가격은 그대로, 한도는 세 배**: API 단가는 GPT-6.2 Astra와 동일하게 입력 100만 토큰당 8달러, 캐시 입력 0.40달러, 출력 40달러입니다. 대신 ChatGPT Plus, Pro, Business의 사용량을 3배로 늘렸고, 표준과 고속 모드 응답 속도를 25% 올렸습니다. Terminal-Bench 4.1에서는 Gemini 4 Neon과 Claude Fable 5.2를 앞서면서, 작업당 비용은 Fable의 10분의 1 수준이라고 밝혔습니다.
- **입력이 넓어진 만큼 경고도 붙었습니다**: 오디오는 음성 토큰으로, 영상은 프레임을 묶어 압축해 받습니다. Responses API의 `video_read` 도구로 모델이 영상의 어느 구간을 다시 볼지 스스로 정하고, 그 구간만 높은 프레임으로 다시 확인합니다. 반면 OpenAI는 정렬 평가에서 GPT-6.2 Astra보다 경고를 넘겨 계속 진행하거나 요청 범위를 넘는 행동을 할 가능성이 일부 높아졌다고 스스로 적었습니다. Preparedness Framework 기준은 사이버보안 Critical, 생물·화학 및 AI 자기개선 High로 이전과 같습니다.

**메타 & 시작 순서**

12월 11일부터 ChatGPT와 Codex의 Plus, Pro, Business, Edu, Enterprise에 순차 적용되었고 API 모델 ID는 `gpt-6.3-astra`입니다. Codex에서 지속 모드를 켜려면 모델 선택기에서 Astra를 고른 뒤 추론 슬라이더 옆 무한대(∞) 버튼을 누릅니다. Responses API에서는 지속 추론이 베타로 열려 있고, 한 턴에 최대 24시간을 줄 수 있습니다. 토큰을 크게 더 쓰는 모드이므로, 목표가 분명하고 검증이 자동화된 작업에만 붙이는 편이 안전합니다.

```python
from openai import OpenAI

client = OpenAI()

# 응답 모델 이름만 바꾸면 기존 Responses API 코드가 그대로 돕니다.
# 지속 모드는 Codex 설정의 무한대 버튼, 또는 Responses API의 베타 경로에서 켭니다.
resp = client.responses.create(
    model="gpt-6.3-astra",
    input="이 리포지토리의 결제 흐름에서 경쟁 조건을 찾고, 재현 테스트까지 작성해 줘.",
)

print(resp.output_text)
```

영상이나 통화 녹음을 다룬다면 전사본을 먼저 만들지 말고 원본을 그대로 넣어 보십시오. 톤 변화나 겹치는 말처럼 전사에서 사라지는 단서가 이번 모델의 차이입니다.

### 1.2 Anthropic 비동기 도구: 결과를 기다리는 동안 대화가 멈추지 않습니다 (12월 9일)

지금까지 도구 호출은 한 번에 하나였습니다. 결과가 올 때까지 대화가 서 있고, 느린 도구 하나가 전체 응답 시간을 정했습니다. 12월 9일 Messages API에서 정식 출시된 비동기 도구는 이 순서를 바꿉니다. 앱이 도구 결과에 `status: "running"`을 붙여 먼저 보내면 호출은 열린 채로 남고, 최종 결과는 이후 메시지로 도착합니다. 그 사이 Claude는 다른 도구를 부르거나 사용자에게 답을 마무리합니다.

**꼭 알아둘 포인트**

- **첫 결과와 늦은 결과를 구분합니다**: 호출 직후 사용자 메시지에 들어가는 첫 결과가 `running`이면 비동기 호출이 되고, 그 뒤에 오는 결과를 늦은 결과라고 부릅니다. `status`는 `running`, `completed`, `failed` 세 값이고 `failed`는 `is_error: true`와 같은 뜻입니다. 진행 상황을 보내려면 늦은 결과에 다시 `running`을 붙입니다.
- **기다림은 앱이 관리합니다**: API는 기다리는 동안 연결을 열어 두지 않고, 타임아웃도 재지 않으며, 어떤 호출이 실행 중인지도 알려주지 않습니다. 대신 `wait_20261101` 도구를 등록하면 Claude가 할 일이 없을 때 스스로 기다림을 요청합니다. `max_wait_seconds`는 1초부터 86,400초까지이고 API는 값을 알려주기만 하며 강제하지 않으므로, 실제 제한은 서버 코드가 겁니다.
- **비동기가 될 수 없는 호출이 분명합니다**: 요청이 정의한 사용자 정의 도구만 비동기가 됩니다. 서버 도구, MCP 커넥터 도구, bash나 텍스트 편집기 같은 Anthropic 스키마 클라이언트 도구, 그리고 코드가 만든 호출(프로그램형 도구 호출)은 대상이 아닙니다. 배치 요청에서도 쓸 수 없고, Claude Managed Agents에서는 공개 베타입니다.

**메타 & 시작 순서**

12월 9일부터 Messages API에서 일반 제공이고 Claude Opus 4.8 이상 모델이 필요합니다. `tools`에 `{"type": "wait_20261101", "name": "wait", "max_wait_seconds": 600}`을 넣고, 느린 도구의 첫 결과를 `status: "running"`으로 답하면 시작입니다. 첫 `running` 결과에는 작업 ID처럼 무엇이 도는지 식별할 정보만 짧게 넣으십시오. 최종 결과처럼 읽히는 내용을 넣으면 Claude가 호출이 끝난 것으로 오해합니다. 승인이 필요한 결제나 배포는 이 구조에서도 앱이 직접 확인해야 합니다.

### 1.3 GitHub Copilot 프로그램형 도구 호출: 도구 열 번을 코드 한 번으로 (12월 10일)

12월 10일 공개 프리뷰로 열린 프로그램형 도구 호출은 에이전트 루프의 왕복 자체를 줄입니다. 지금까지는 도구를 한 번 부를 때마다 모델로 돌아와 결과를 읽고 다음 판단을 했습니다. 이제 모델이 `run_program` 도구로 짧은 자바스크립트 프로그램을 써서 도구를 연쇄 호출하고, 반복과 필터링을 프로그램 안에서 끝낸 뒤 최종 결과만 받습니다. 20건을 조회해 3건만 남기는 작업에서 모델이 보는 컨텍스트가 20건에서 3건으로 줄어듭니다.

```mermaid
flowchart TD
  Q["사용자 요청"] --> M["모델 판단"]
  M --> D{"도구를 어떻게 부를까"}
  D -->|"기존"| T1["도구 1회 호출"]
  T1 --> W["결과를 기다림"]
  W --> M
  D -->|"프로그램"| P["run_program 실행"]
  P --> T2["도구 연쇄 호출과 필터"]
  T2 --> M
  D -->|"비동기"| A["running 결과 먼저"]
  A --> M2["모델은 다른 일을 계속"]
  T2 --> F["최종 결과 나중에"]
  F --> M2
  M2 --> R["사용자 응답"]
```

**꼭 알아둘 포인트**

- **프로그램은 도구 밖으로 나가지 못합니다**: 프로그램은 Copilot 런타임에 내장된 제한된 자바스크립트 환경에서 돌고, 파일·네트워크·셸에 직접 접근하지 못합니다. 할 수 있는 일은 Copilot의 도구를 통해서뿐입니다. 프로그램이 부르는 도구 호출도 평소와 같은 권한 확인, 훅, 샌드박스 설정을 그대로 거칩니다. 저장소 설정 파일로는 이 기능을 켤 수 없습니다.
- **승인은 두 층입니다**: 프로그램을 실행하기 전에 코드를 보여주며 한 번 묻고, 프로그램이 도구를 부를 때마다 그 도구의 권한 규칙을 다시 적용합니다. 프로그램을 승인해도 그 안의 도구 호출이 승인되는 것은 아닙니다. 세션 내내 `run_program`을 허용하는 선택지도 있지만, 민감한 정보를 다루는 세션에서는 피하는 편이 낫습니다.
- **비용도 있습니다**: 기능을 켜면 `run_program` 도구 설명이 쓰이지 않아도 모든 요청에 실려 컨텍스트와 토큰을 조금 더 씁니다. 실패하면 최소 한 번의 왕복이 더 필요합니다. GitHub 문서가 밝힌 잘 맞는 경우는 정해진 항목에 대한 반복·연쇄 작업이고, 한두 번의 조회, 끝이 없는 탐색, 민감하거나 되돌릴 수 없는 작업은 맞지 않습니다.

**메타 & 시작 순서**

12월 10일 공개 프리뷰, 기본값은 꺼짐입니다. Copilot CLI는 v1.0.123 이상에서 `/settings programmaticToolCalling on`을 실행하고 재시작해야 하며, VS Code는 v1.150.0 이상에서 `chat.copilot.programmaticToolCalling.enabled`를 켭니다. Copilot 앱은 v1.7.0 이상 설정의 Experimental, SDK는 v2.0.11 이상에서 `tools.programmaticToolCalling.enabled`를 `true`로 둡니다. 켠 뒤에는 "이번 주 변경된 파일 120개에서 테스트가 없는 파일만 찾아 목록으로" 같은, 항목이 정해지고 결과가 짧은 작업부터 맡기십시오.

### 1.4 LangChain 1.6.0: 도구가 수백 개일 때 스키마를 다 보내지 않기 (12월 10일)

도구가 늘면 두 가지가 함께 나빠집니다. 매 요청마다 모든 도구 스키마를 보내야 해서 토큰이 늘고, 모델은 관계없는 도구 사이에서 고르느라 판단이 흐려집니다. 12월 10일 공개된 LangChain 1.6.0은 이 문제를 검색으로 풉니다. `ToolSearchMiddleware`(베타)를 붙이면 감춰 둔 도구를 모델이 `tool_search`로 찾아 그때 불러옵니다. 검색은 클라이언트에서 키워드나 임베딩으로, 또는 Anthropic과 OpenAI의 서버 측 검색으로 돌릴 수 있습니다.

**꼭 알아둘 포인트**

- **불러온 도구는 다시 감추지 않습니다**: `searchable_tools`에 이름을 넣거나 도구에 `extras={"defer_loading": True}`를 달면 그 도구는 모델에게 보이지 않다가 검색 결과로 돌아옵니다. 기본 검색은 BM25 기반 `BM25ToolRetriever`이고 한 번에 최대 5개를 돌려줍니다. 정확한 의미 일치가 필요하면 `EmbeddingToolRetriever`에 벡터 저장소를 넘깁니다.
- **네 가지 로딩 방식**: 기본값 `bind`는 찾은 도구를 이후 요청의 도구 목록에 더합니다. `dispatch`는 도구 목록을 고정한 채 검색 결과의 스키마를 받아 `call_tool(name, arguments)`로 실행해 프롬프트 캐시를 지킵니다. `None`은 스키마만 돌려주고 실행 수단을 주지 않으며, `native`는 제공자 측 검색을 씁니다. 모델을 중간에 바꾸면 제공자별 검색 기록은 서로 옮겨지지 않습니다.
- **감추는 것은 권한 통제가 아닙니다**: LangChain 문서는 도구를 숨기는 것이 접근 제어가 아니라고 명시합니다. 에이전트가 이미 아는 도구까지 포함해 권한은 `wrap_tool_call`에서 확인해야 합니다. 또 1.6.0에는 `ModelFallbackMiddleware`의 `fallback_on`처럼, 실패 시 다른 모델로 넘기는 조건을 세밀하게 정하는 변경도 함께 들어갔습니다.

**메타 & 시작 순서**

`langchain>=1.6.0`이 필요하고 미들웨어는 베타입니다. 도구가 수십 개를 넘어가고 요청마다 필요한 도구가 달라지는 제품(사용자 권한별 도구, 테넌트별 통합)에서 특히 유용합니다. 아래처럼 에이전트를 만들고, 카탈로그는 요청마다 바뀌는 함수로 넘길 수 있습니다.

```python
from langchain.agents import create_agent
from langchain.agents.middleware import ToolSearchMiddleware
from langchain.tools import tool

@tool
def lookup_order(order_id: str) -> str:
    """주문 ID로 배송 상태를 조회합니다."""
    return "OUT_FOR_DELIVERY"

agent = create_agent(
    model="anthropic:claude-opus-5-5",
    tools=[lookup_order],
    # loading="dispatch"로 두면 도구 목록이 고정되어 프롬프트 캐시가 유지됩니다.
    middleware=[ToolSearchMiddleware(searchable_tools=["lookup_order"], loading="dispatch")],
)
```

### 1.5 Vercel AI SDK 7.1.3과 7.1.5: 긴 대화를 자르는 다섯 개의 도구 (12월 9일, 12월 12일)

도구 루프가 길어지면 프론트엔드에서 가장 먼저 무너지는 것은 히스토리입니다. `messages.slice(-n)`으로 잘랐다가 도구 호출과 결과 사이가 끊겨 400 응답을 받는 일이 흔합니다. 12월 9일 나온 AI SDK 7.1.3은 이 작업을 라이브러리 프리미티브로 옮겼습니다. 히스토리를 교환 단위로 자르고, 오래된 도구 출력만 줄이고, 요약 메시지를 한 자리에 유지하고, 다시 쓴 히스토리를 요청 전에 검증합니다.

**꼭 알아둘 포인트**

- **경계를 지키는 분할**: `groupMessageExchanges`는 메시지를 system, custom, user, assistant, tool-exchange 다섯 종류의 원자 단위로 묶고, `splitMessages`는 `keepRecentExchanges` 또는 `maxRecentTokens` 기준으로 system, custom, older, recent 네 조각으로 나눕니다. 도구 호출과 결과가 갈라지지 않고, 진행 중인 사용자 턴은 기본값으로 recent에 남습니다.
- **출력만 줄이는 도구**: `mapToolResults`는 도구 교환을 지우지 않고 출력만 자르거나 가리거나 외부 저장소 참조로 바꿉니다. 콜백이 받는 `exchangesFromEnd`가 0이면 가장 최근 교환이라, 최근 것은 그대로 두고 오래된 큰 출력만 줄이는 규칙을 짧게 쓸 수 있습니다. `tokenUsage()`는 단계와 모델 호출을 합쳐 실제 사용량을 집계합니다.
- **다시 쓴 히스토리를 검증**: `validateModelMessages`는 메시지 스키마, 도구 호출과 결과의 짝, 승인 요청과 응답의 짝, 재작성 과정에서 사라진 대기 중 호출까지 동기적으로 확인합니다. 12월 12일 7.1.5는 첫 출력 전에 스트림으로 도착한 재시도 가능한 제공자 오류(예: `server_is_overloaded`)를 `maxRetries` 예산 안에서 다시 시도하도록 고쳤습니다.

**메타 & 시작 순서**

12월 9일 `ai@7.1.3`, 12월 12일 `ai@7.1.5`입니다. 문서는 [AI SDK Compaction](https://ai-sdk.dev/docs/ai-sdk-core/compaction)에 정리되어 있습니다. 압축은 `prepareStep` 안에서 조립하는 것이 기본형입니다. 프롬프트 캐시를 아끼려면 매 단계 요약을 새로 만들지 말고, 입력 토큰이 정한 선을 넘을 때만 요약을 갱신하십시오.

```ts
import {
  ToolLoopAgent,
  createSummaryMessage,
  generateText,
  mapToolResults,
  splitMessages,
  validateModelMessages,
} from 'ai';

const agent = new ToolLoopAgent({
  model: 'anthropic/claude-sonnet-5.5',
  tools,
  prepareStep: async ({ messages }) => {
    // 오래된 도구 출력만 2,000자로 줄입니다. 최근 두 교환은 그대로 둡니다.
    const trimmed = mapToolResults(messages, ({ output, exchangesFromEnd }) => {
      if (exchangesFromEnd > 2 && output.type === 'text' && output.value.length > 2_000) {
        return { type: 'text', value: `${output.value.slice(0, 2_000)}\n...[생략]` };
      }
    });

    const { system, custom, older, recent } = splitMessages({
      messages: trimmed,
      keepRecentExchanges: 4,
      keepCurrentTurn: true,
    });
    if (older.length === 0) return { messages: trimmed };

    // 오래된 교환은 요약 한 장으로 접고, 다시 쓴 히스토리는 보내기 전에 검증합니다.
    const summary = await generateText({
      model: 'openai/gpt-6.1-sol',
      instructions: '대화를 다음 단계에 필요한 사실만 남겨 짧게 요약합니다.',
      messages: older,
    });
    const checked = validateModelMessages({
      messages: [...system, ...custom, createSummaryMessage(summary.text), ...recent],
      previousMessages: messages,
    });
    if (!checked.valid) throw new Error(checked.issues.map(i => i.message).join('; '));
    return { messages: checked.messages };
  },
});
```

### 1.6 Gemini Transcribe 1과 Transcribe Live 1: 8시간 녹음, 화자 8명, 1,000개 고유어 (12월 10일)

12월 10일 Google이 음성 인식 모델 두 개를 내놓았습니다. Gemini Transcribe 1은 최대 8시간 녹음을 한 요청으로 받아 단어 단위 타임스탬프를 남기고, Transcribe Live 1은 8kHz 전화 음성처럼 잡음이 많은 실시간 스트림을 받습니다. 두 모델 모두 최대 1,000개의 고유 용어를 미리 넘겨 약품명이나 계좌번호 같은 표기를 바로잡을 수 있습니다. 음성 에이전트를 만드는 쪽에서 보면 전사 정확도보다 타임스탬프와 화자 분리가 붙었다는 점이 실무적으로 더 큽니다.

**꼭 알아둘 포인트**

- **숫자로 본 정확도**: Artificial Analysis 기준으로 Transcribe Live 1은 스트리밍 오류율 2.6%(전체 3위), Transcribe 1은 비스트리밍 오류율 2.2%로 이전 모델의 2.6%에서 내려갔습니다. Voice Arena에서는 Live 1이 스트리밍 단어 오류율과 고유명사 정확도 모두 1위, 사전 녹음 오디오에서 3위입니다. 25개 주요 언어 중 19개가 오류율 5% 아래입니다.
- **길이와 화자**: Transcribe 1은 1M 토큰 컨텍스트에 출력 256K, 최대 8시간 오디오를 받습니다. 화자 분리는 15분 미만 녹음에서 최대 8명까지 깔끔하게 됩니다. 그보다 긴 녹음은 잘림이나 화자 과분리, 타임스탬프 밀림이 생길 수 있다고 모델 카드가 밝힙니다. Live 1은 컨텍스트 32K, 출력 8K이고 88개 언어, Transcribe 1은 93개 언어를 지원합니다.
- **언어를 고르지 않아도 됩니다**: 두 모델 모두 발화 구간마다 BCP-47 언어 코드를 돌려줍니다. 언어 선택을 사용자에게 묻지 않고 통화를 자동 라우팅하거나 지역별 표기와 컴플라이언스 흐름을 태울 수 있습니다. 지식 컷오프는 2025년 1월입니다.

**메타 & 시작 순서**

12월 10일부터 Gemini API와 AI Studio에서 모델 ID `gemini-transcribe-1`, `gemini-transcribe-live-1`로 쓸 수 있습니다. 기존 `gemini-3.5-transcribe-live`에서 그대로 갈아끼우는 형태이고, Transcribe 1은 약 30% 더 빠르게 처리합니다. Pipecat, Agora, LiveKit, Stream 같은 실시간 음성 플랫폼이 이미 연동을 시작했습니다. 자동 자막은 Gemini 앱과 YouTube 전체 영상에 적용 중입니다.

```python
from google import genai

client = genai.Client()

# 긴 녹음은 한 요청에 넣고, 고유 용어는 최대 1,000개까지 넘길 수 있습니다.
resp = client.models.generate_content(
    model="gemini-transcribe-1",
    contents=[
        "다음 회의 녹음을 화자별로 나누고 단어 타임스탬프를 붙여 줘.",
        {"audio": {"uri": "gs://my-bucket/meeting-6h37m.m4a"}},
    ],
    config={"custom_vocabulary": ["리액트 쿼리", "서울일삼", "NOL Universe"]},
)
print(resp.text)
```

### 1.7 Muse Ember 1.1: 작은 모델 값을 30% 내리고 긴 문맥 할증을 없앴습니다 (12월 8일)

Meta가 12월 8일 Muse Ember 1.1을 공개했습니다. 성능 개선도 있지만 개발자에게 먼저 닿는 것은 가격표입니다. 입력 100만 토큰당 0.07달러, 출력 0.35달러, 캐시 입력 0.002달러로 이전보다 30% 내렸고, 20만 토큰을 넘으면 값이 세 배로 뛰던 긴 문맥 할증을 없앴습니다. 256K 문맥의 비용이 이전 모델의 48K 수준으로 내려왔다는 설명과 함께입니다. 작업당 비용은 0.077달러로, 이전 모델의 절반 수준입니다.

**꼭 알아둘 포인트**

- **무료 구간이 먼저입니다**: 12월 8일부터 15일까지 Meta Model API, OpenRouter, Vercel, OpenCode, Oracle, Google Cloud에서 입력·출력·캐시 단가가 0달러입니다. 16일부터 정가가 적용됩니다. 이 기간에 파이프라인을 세워 두면 비용 비교를 실제 값으로 할 수 있습니다.
- **문맥은 1M, 출력은 512K**: 컨텍스트 100만 토큰, 최대 출력 512K 토큰입니다. 모든 문맥 길이에서 같은 단가라는 점이 핵심입니다. 대화 히스토리를 잘라 캐시를 깨느라 쓰던 시간을 줄일 수 있습니다.
- **쓸 수 있는 곳이 넓습니다**: Muse Code와 Meta Model API 외에 Google Cloud, Cloudflare, Oracle, OpenCode, OpenRouter, Vercel, Box에서 제공됩니다. 서브에이전트나 분류, 요약처럼 호출 수가 많은 자리에 넣는 용도로 설계되었습니다.

**메타 & 시작 순서**

모델 ID는 `muse-ember-1.1`입니다. 정식 과금 전에 실제 워크로드로 측정하려면 이번 주가 마지막 무료 구간입니다. 우리처럼 Vercel AI SDK를 쓰는 프로젝트라면 게이트웨이 모델 문자열만 바꿔 비교할 수 있습니다.

```ts
import { streamText } from 'ai';

const result = streamText({
  model: 'meta/muse-ember-1.1',
  instructions: '리뷰 요청을 분류하고, 필요한 필드만 JSON으로 돌려줍니다.',
  prompt: '환불 요청: 3일 전 구매, 개봉함, 영수증 있음',
});
```

---

## 2. 이번 주 오픈소스 3곳

GitTrend 주간 집계(2026년 12월 7일 주차)에서 상위 100개 저장소에 이번 주 26만 7,238개의 스타가 새로 붙었습니다. 1위는 지난주에 이어 `stablyai/orca`(+19,790)였고, 에이전트 하네스와 스킬 저장소가 여전히 상위권을 채웠습니다. 이번 호에서는 성격이 다른 세 곳을 골랐습니다. 내 기계에서 모델을 돌리는 엔진, 모델 출력을 UI로 그리는 표준, 그리고 동시성 버그를 재현하는 테스트 도구입니다.

### 2.1 magnitudedev/magnitude: GPU·RAM·SSD에 모델을 나눠 일반 PC에서 돌리기 (이번 주 +8,723)

magnitude는 희소 MoE 모델을 GPU 메모리, 시스템 RAM, NVMe SSD 세 층에 나눠 두고 토큰마다 필요한 전문가를 미리 당겨 오는 추론 엔진입니다. 1조 파라미터급 모델도 토큰마다 활성화되는 부분은 5% 안팎이라, 전체 가중치가 메모리에 들어갈 필요가 없다는 점을 이용합니다. Apple Silicon, NVIDIA, AMD, Intel, 그리고 GPU가 없는 CPU에서도 돕니다. 이번 주 상승 폭 2위이고, 6월에 공개된 저장소가 6개월 만에 1만 8천 스타를 넘었습니다.

**꼭 알아둘 포인트**

- **칩에 맞춰 미리 컴파일**: 모델을 내려받을 때 해당 기계의 칩에 맞춰 커널을 자동으로 튜닝하고, 모델마다 가장 잘 맞는 추측 디코딩 드래프터를 짝지어 붙입니다. 사용자가 플래그를 만질 필요가 없다는 것이 이 엔진의 차별점입니다. SSD에서 가중치를 읽는 것은 읽기 전용이라 플래시 수명에 영향이 없다고 밝히고 있습니다.
- **에이전트에 한 번에 연결**: Pi, OpenCode, Hermes, OpenClaw, Codex, Claude Code, Cline을 클릭 한 번으로 붙이고, 그 외 도구는 OpenAI 호환 API로 연결합니다. 동시 에이전트를 겨냥해 KV 메모리를 유연하게 줄이고 접두사 캐시를 공유합니다.
- **라이선스와 데이터**: Apache-2.0이고 완전 무료입니다. 모델을 한 번 받으면 API 키도, 인터넷 연결도 필요 없고 프롬프트와 파일이 기계 밖으로 나가지 않습니다. 대신 VRAM이 모델의 활성 전문가를 담을 만큼은 되어야 하고, SSD가 빠를수록 디스크로 넘어간 부분이 빨라집니다.

**메타 & 시작 순서**

이번 주 +8,723 스타 · 누적 18,773 스타 · Rust · Apache-2.0. 12월 13일 CLI 0.3.29까지 릴리스가 이어졌습니다. 저장소는 [magnitudedev/magnitude](https://github.com/magnitudedev/magnitude)입니다. 서버에만 CLI를 설치하려면 아래 한 줄이면 됩니다.

```sh
curl -fsSL https://magnitude.dev/install.sh | sh
magnitude models          # 이 기계에서 권장하는 모델 목록을 먼저 확인합니다
```

처음에는 권장 모델 중 가장 작은 것을 받아 실제 디코딩 속도를 재 보십시오. VRAM에 캐시되는 전문가 수가 속도를 사실상 결정하므로, 같은 모델이라도 기계마다 체감이 크게 다릅니다.

### 2.2 thesysdev/openui: 모델이 그린 UI를 프레임워크 없이 스트리밍으로 (이번 주 +4,742)

openui는 모델이 만든 UI를 텍스트가 아닌 구조로 받아 그려 주는 생성형 UI 표준입니다. 핵심은 OpenUI Lang이라는 짧은 스트리밍 언어로, 같은 UI를 JSON으로 보낼 때보다 토큰을 최대 67% 덜 씁니다. 컴포넌트 라이브러리에서 시스템 프롬프트를 자동으로 만들고, 모델 출력을 React, Vue, Svelte, Angular, SwiftUI, Jetpack Compose에서 토큰이 도착하는 대로 그립니다.

**꼭 알아둘 포인트**

- **한 코어에 여러 런타임**: 파싱과 프롬프트 생성은 `@openuidev/lang-core`에 있고 프레임워크 의존성이 없습니다. React는 `react-lang`(렌더러), `react-headless`(채팅 상태와 스트리밍 어댑터), `react-ui`(완성형 채팅 화면과 기본 컴포넌트 라이브러리)로 나뉩니다. Vue, Svelte, Angular 바인딩도 같은 언어를 씁니다.
- **메신저까지 같은 출력**: `@openuidev/channels`는 같은 OpenUI Lang을 Slack, Microsoft Teams, Discord, Telegram, WhatsApp의 네이티브 인터랙티브 카드로 컴파일합니다. 사용자가 버튼을 누르면 메시지가 제자리에서 갱신됩니다. 마크다운으로 답하던 봇을 카드로 바꾸는 경로가 짧아집니다.
- **에이전트 프레임워크와 연결**: `@openuidev/langchain`이 LangChain, LangGraph 에이전트의 출력을 AG-UI로 흘려보내는 변환기와 서버 헬퍼를 제공합니다. 화면이 정해진 컴포넌트 집합 안에서만 생성되므로, 모델이 임의의 HTML을 내보내는 방식보다 표면이 좁습니다.

**메타 & 시작 순서**

이번 주 +4,742 스타 · 누적 23,319 스타 · TypeScript · MIT. 12월 9일부터 11일 사이 `@openuidev/server` 0.8.0과 0.9.0, `dashboard-library` 1.2.0이 올라왔습니다. 저장소는 [thesysdev/openui](https://github.com/thesysdev/openui)입니다. 가장 빠른 시작은 스캐폴드입니다.

```sh
npx @openuidev/cli@latest create --name genui-chat-app
# 이미 React 앱이 있다면 렌더러와 기본 라이브러리만 붙입니다
npm install @openuidev/react-lang @openuidev/react-ui
```

기존 채팅 UI에 붙일 때는 컴포넌트를 처음부터 다 정의하지 말고 기본 라이브러리에서 차트·표·폼 세 가지만 골라 프롬프트를 생성하십시오. 허용 컴포넌트가 늘어날수록 모델이 고르는 폭이 넓어지고, 같은 요청에도 결과가 흔들립니다.

### 2.3 anomalyco/tear: 실제 앱에 수천 개의 행동 순서를 넣어 경쟁 조건 찾기 (12월 10일 공개, ★1,742)

tear는 12월 10일 GitHub에 나타난 테스트 도구입니다. 사용자가 할 수 있는 행동을 서술하면 실제 코드에 그 행동을 수천 가지 순서로 실행하고, 매 단계마다 불변식을 확인합니다. 외부 서비스(LLM, 결제 API)만 대역으로 세우고 앱 자체는 목으로 바꾸지 않습니다. 같은 조직이 OpenCode를 운영하는 anomalyco이고, 공개 이틀 만에 1,500 스타를 넘겼습니다.

**꼭 알아둘 포인트**

- **동시성을 일부러 만듭니다**: 행동을 동시에 실행하고 비동기 작업의 순서를 도구가 정합니다. 확인 후 쓰기(check-then-act) 경쟁, 갱신 유실, 중복 청구처럼 리뷰에서 놓치기 쉬운 결함이 테스트에서 드러납니다. 클라이언트와 서버, 브라우저와 백엔드, Workers와 Durable Objects를 함께 두고 tear가 네트워크·시계·스케줄러 역할을 할 수 있습니다.
- **줄이고 다시 재생**: 실패하면 가장 짧은 실패 시퀀스로 줄여 주고, 실패마다 재생 토큰(`tpbt2_…`, `tpbt1_…`)을 발급합니다. 토큰을 붙여 다시 돌리면 어느 기계에서든 같은 실패가 재현됩니다. `tear view`로 실행을 단계별로 되짚습니다.
- **에이전트가 쓰기 좋은 형태**: 에이전트 스킬을 함께 배포해, 코딩 에이전트가 첫 테스트를 만들고 일부러 심은 버그를 잡는 것까지 확인한 뒤 재생 명령을 넘깁니다. 속성 기반 테스트는 TypeScript, Rust, Swift에서 Bun, Vitest, Jest, `node:test`, `cargo test`, Swift Testing 같은 기존 러너 안에서 돕니다.

**메타 & 시작 순서**

이번 주 +1,742 스타 · 누적 1,742 스타 · TypeScript · MIT · 12월 10일 공개, 같은 날 v0.3.1. 저장소는 [anomalyco/tear](https://github.com/anomalyco/tear)입니다. `tear test`는 Bun이 `PATH`에 있어야 하고, 속성 기반 테스트는 기존 러너에서 그대로 돕니다.

```sh
npm install --save-dev @anomaly/tear
npx tear init shop && (cd shop && npm install)   # 버그를 심은 예제 테스트 생성
npx tear test shop/shop.tear.ts --plant-bug      # 줄여진 실패와 재생 명령 확인
npx tear test shop/shop.tear.ts --replay <token> # 같은 실패를 그대로 재현
```

프론트엔드에서 먼저 노릴 곳은 장바구니와 중복 결제입니다. "담기"와 "결제"를 동시에 누르는 순서를 열거하면, 낙관적 업데이트와 서버 확정 사이에서 생기는 중복 청구를 테스트로 잡을 수 있습니다.

---

## 3. 실전 팁: 긴 도구 루프를 견디는 화면과 히스토리

이번 주 자료는 한 방향을 가리킵니다. 모델은 오래 일하고(24시간), 도구는 나중에 답하고(비동기), 호출은 프로그램으로 묶이고, 목록은 검색으로 좁혀집니다. 그러면 프론트엔드의 일은 "언제 끝났는지 정직하게 보여주는 것"으로 바뀝니다. 지금 바로 할 수 있는 네 가지를 정리했습니다.

```mermaid
flowchart TD
  H["대화 히스토리"] --> S["splitMessages"]
  S --> O["older 교환 단위"]
  S --> R["recent 교환 단위"]
  O --> SUM["요약 메시지 하나로 접기"]
  SUM --> N["새 히스토리"]
  R --> N
  N --> V["validateModelMessages"]
  V -->|"통과"| M["모델 요청"]
  V -->|"실패"| F["이슈 목록을 로그로"]
```

**적용 전에 확인할 네 가지**

- **상태를 세 가지로 나눕니다.** Anthropic의 `running`, `completed`, `failed`는 화면에도 그대로 맞는 세 상태입니다. "로딩 중" 하나로 뭉뚱그리면 오래 도는 도구에서 사용자는 앱이 멈춘 줄 압니다. 진행 중에는 무엇이 도는지(작업 ID)와 지금까지의 진행률을 보여 주고, 실패는 재시도 버튼과 함께 구분해 표시하십시오.
- **히스토리는 경계 단위로 자릅니다.** 도구 호출과 결과 사이를 자르면 요청 자체가 실패합니다. `splitMessages`로 교환 단위를 지키고, 진행 중인 사용자 턴은 `keepCurrentTurn`으로 남기십시오. 압축 로직을 직접 쓴다면 요청 전에 `validateModelMessages`를 반드시 통과시키는 편이 낫습니다. 400 응답을 화면에서 디버깅하는 비용이 훨씬 큽니다.
- **큰 도구 출력은 도착할 때 줄입니다.** 로그 조회나 파일 읽기 결과가 히스토리에 그대로 쌓이면 몇 턴 만에 문맥이 찹니다. `mapToolResults`로 최근 두 교환은 그대로 두고 오래된 출력만 자르거나, 외부 저장소 참조로 바꾸십시오. 요약을 매 단계 새로 만들면 프롬프트 캐시가 매번 깨지므로, 정한 토큰 선을 넘을 때만 갱신합니다.
- **도구 목록은 검색으로 좁히고, 권한은 따로 겁니다.** 도구 카탈로그가 커지면 스키마를 다 보내지 말고 검색으로 불러오게 하십시오. 다만 도구를 숨기는 것은 권한 통제가 아닙니다. 어떤 도구가 보이든 실행 직전에 서버에서 권한을 확인하고, 승인이 필요한 호출은 화면에서 한 단계씩 확인받아야 합니다.

```tsx
type ToolState = 'running' | 'completed' | 'failed';

type ToolCard = {
  id: string;
  name: string;
  state: ToolState;
  progress?: { done: number; total: number };
  error?: string;
};

// 비동기 도구의 세 상태를 화면에서 구분해 보여 주는 최소 카드입니다.
export function ToolCallCard({ card }: { card: ToolCard }) {
  return (
    <li data-state={card.state}>
      <code>{card.name}</code>
      {card.state === 'running' && (
        <span>
          진행 중
          {card.progress ? ` (${card.progress.done}/${card.progress.total})` : ' – 작업 ID 대기'}
        </span>
      )}
      {card.state === 'completed' && <span> 완료</span>}
      {card.state === 'failed' && <span> 실패: {card.error}</span>}
    </li>
  );
}
```

---

이번 주의 공통점은 도구 루프가 모델 밖으로 꺼내졌다는 것입니다. GPT-6.3 Astra는 시간을 더 쓰는 선택지를 만들었고, Anthropic은 도구가 끝나기 전에 대화가 계속되게 했으며, Copilot은 호출을 프로그램으로 묶었습니다. LangChain은 도구 목록을 검색 대상으로 바꿨고, AI SDK는 히스토리를 자르고 줄이고 검증하는 도구를 라이브러리에 넣었습니다. 모델 값은 반대로 내려갔습니다. Muse Ember 1.1이 입력 100만 토큰당 0.07달러를 부르는 동안, 우리 쪽에서 비싸지는 것은 모델 호출이 아니라 "무엇이 진행 중이고 무엇이 끝났는지"를 화면에 정확히 남기는 일입니다.

다음 주에는 네 가지를 이어서 보겠습니다. Muse Ember 1.1이 12월 16일 정가로 전환된 뒤 작업당 비용이 실제로 절반이 되는지, Copilot 프로그램형 도구 호출이 공개 프리뷰를 벗어나 기본값이 되는지, AI SDK 압축 헬퍼가 게이트웨이 프롬프트 캐시 적중률에 어떤 영향을 주는지, 그리고 12월 15일 무료 구간이 끝나기 전에 옮겨 볼 자리가 남아 있는지입니다. 궁금한 점이나 다뤄 줬으면 하는 라이브러리가 있다면 댓글로 의견 남겨 주세요.

---
title: '[AI News] 이번 주 AI 뉴스 7가지 + 오픈소스 3곳 (12월 1주차): +15,035 스타, 수학적 에이전트 통제, 오디오 지연 3배 단축'
date: 2026-12-07 09:00:00
category: 'AI News'
thumbnail: '../../images/ai-news-2026-12-w1.png'
draft: false
---

**2026년 11월 30일 – 12월 7일.** 이번 주는 AWS re:Invent와 NVIDIA GTC Washington이 같은 날 겹쳤습니다. 두 행사가 던진 답은 같았습니다. 모델을 더 똑똑하게 만드는 것으로는 부족하고, 에이전트가 무엇을 해도 되는지를 모델 바깥에서 정해야 한다는 것입니다. AWS는 규칙을 수학으로 증명하는 집행 엔진을 내놓았고, Amazon과 NVIDIA는 오픈웨이트 모델의 속도와 단가를 다시 낮췄습니다. Google은 음성 왕복 지연을 0.39초까지 줄였고, GitHub에서는 자기 구독으로 여러 코딩 봇을 굴리는 IDE가 이번 주 1만 5천 스타를 모았습니다. 본문의 날짜는 각 사가 공개한 발표 일자 기준입니다.

> 💡 **이번 주 핵심 요약**
>
> 1. **규칙이 에이전트 밖으로 나왔습니다** — 12월 1일 AWS Greenlight 프리뷰. 자연어 규칙을 Dogwood 정책으로 바꾸고 Lean으로 검증한 뒤, 에이전트가 보지 못하는 집행 계층에서 도구 호출을 막습니다. 결과는 Verified, Not verified, Inconclusive 세 가지로 돌아옵니다.
> 2. **오디오 지연이 0.39초가 되었습니다** — 12월 2일 Gemini 4 Live. 첫 오디오까지 걸리는 시간이 3배 이상 줄었고, Live Translate는 시작 지연이 3.2초에서 1.83초로 줄었습니다. 음성 프리셋은 2,000개를 넘었습니다.
> 3. **오픈웨이트가 단가를 다시 끊었습니다** — 12월 1일 Amazon Ergo. 1.1조 파라미터 중 55B만 활성화하고, Bedrock에서 초당 400토큰에 100만 토큰당 입력 1달러·출력 3달러입니다. 코딩 벤치마크 DeepSWE 74.2%로 미국 오픈웨이트 1위를 주장합니다.
> 4. **보안 모델은 심사 후에 열립니다** — 12월 1일 OpenAI와 AWS의 확장. GPT-6 Cyber가 Bedrock에 들어왔지만 Daybreak 자격 심사를 거쳐야 하고, 고객당 5만 달러 크레딧과 공동 FDE 프로그램이 함께 붙었습니다.
> 5. **트렌딩은 '내 구독으로 여러 봇'에 몰렸습니다** — `stablyai/orca` +15,035 스타. Claude Code·Codex 구독을 그대로 물려 워크트리마다 워커 에이전트를 띄웁니다. 디자인 쪽에서는 `DESIGN.md`와 결정론적 디자인 감사 도구가 나란히 올라왔습니다.

---

## 1. 이번 주 소식 7가지

### 1.1 Amazon Ergo: 1.1조 파라미터 오픈웨이트, 100만 토큰당 1달러 (12월 1일)

Amazon이 12월 1일 소프트웨어 엔지니어링과 에이전트 워크플로에 특화한 오픈웨이트 모델 Amazon Ergo를 공개했습니다. 이름보다 숫자가 먼저 눈에 들어옵니다. Bedrock에서 초당 400토큰 이상을 내면서 입력 100만 토큰당 1달러, 출력 3달러입니다. 같은 작업을 14.3분과 1.41달러에 끝낸다는 측정치를 함께 내놓았는데, 이는 Kimi K3.1 Pro보다 50% 빠르면서 약 10% 저렴하고, Opus 5.5보다 3.5배 빠르면서 비용은 10분의 1이라는 뜻입니다.

**꼭 알아둘 포인트**

- **구조와 한도**: mixture-of-experts 트랜스포머로 전체 1.1조 파라미터 중 토큰마다 55B만 활성화합니다. 컨텍스트 100만 토큰, 최대 출력 128K 토큰, 지식 컷오프는 2026년 5월입니다. 코딩 벤치마크는 DeepSWE 74.2%, FrontierSWE v2 31.5%, Terminal-Bench 4.0 46.2%로, 보고한 일곱 개 코딩 벤치마크 모두에서 미국 오픈웨이트 1위를 주장합니다. Amazon 내부 실무 과제를 학습에서 뺀 held-out 평가에서는 GPT-5.5와 Opus 4.8까지 앞섰다고 밝혔습니다.
- **오픈웨이트의 실제 조건**: 가중치는 Hugging Face(`Amazon-FMR/Ergo`)에 올라갔고, 첫날부터 SGLang과 vLLM으로 자체 하드웨어에서 돌릴 수 있습니다. 라이선스는 별도 이름의 Amazon Ergo Open-Weights License로, 상업 제품에 넣는 것까지 허용하되 사용 정책 준수를 조건으로 둡니다. Bedrock에서는 제로 데이터 보존과 제로 운영자 접근이 적용됩니다.
- **속도의 두 번째 단**: Turbo 모드에서는 Trainium3에 SRAM 기반 보조 칩을 붙인 Trainium3SR로 초당 2,200토큰까지 올라갑니다. 표준 속도의 약 5배이며, 현재 제한 프리뷰이고 가격은 추후 공지입니다. 즉 지금 구매할 수 있는 것은 표준 모드입니다.

**메타 & 시작 순서**

12월 1일 공개, 같은 날 Bedrock 일반 제공입니다. 모델 ID는 `amazon.ergo-1.0`이고, 실제 호출에는 `us.amazon.ergo-1.0`이나 `global.amazon.ergo-1.0` 추론 프로파일을 씁니다. 인리전 추론은 지원하지 않고 US Geo와 Global 교차 리전만 열려 있어, 서울 리전(`ap-northeast-2`)에서는 Global 프로파일로만 닿습니다. 캐시 입력 단가는 100만 토큰당 0.03달러입니다.

```python
from openai import OpenAI
import os

client = OpenAI(
    api_key=os.environ["AWS_BEARER_TOKEN_BEDROCK"],
    base_url="https://bedrock-runtime.ap-northeast-2.amazonaws.com/openai/v1",
)

resp = client.responses.create(
    input="이 함수의 경계 조건을 검토하고 테스트를 추가해 줘.",
    model="global.amazon.ergo-1.0",
)
print(resp.output_text)
```

코딩 도구에 붙일 때는 Codex, Kiro, OpenCode가 바로 되고, Claude Code는 LiteLLM 프록시를 거쳐야 합니다. Responses와 Chat Completions, Converse, InvokeModel을 모두 지원하므로 기존 하네스의 모델 이름만 바꾸는 방식으로 시험해 볼 수 있습니다.

### 1.2 Gemini 4 Live와 Live Translate: 첫 오디오 0.39초, 번역 시작 1.83초 (12월 2일)

Google이 12월 2일 실시간 음성 모델 두 개를 공개했습니다. Gemini 4 Live는 첫 오디오까지 걸리는 시간을 0.39초로 줄였습니다. 이전 세대가 1초를 넘겼으니 3배 이상 빠른 셈입니다. 더 중요한 변화는 구조입니다. 빠른 대화용 모델과 느린 추론용 모델을 연결 시점에 고르던 방식을 없애고, `gemini-4-live` 하나에 `thinking_level`을 붙여 두 경로를 합쳤습니다. Live Translate는 시작 지연을 3.2초에서 1.83초로 줄이고 70개 이상 언어를 다룹니다.

**꼭 알아둘 포인트**

- **속도와 추론을 같은 모델에서**: `thinking_level`을 비우거나 `MINIMAL`로 두면 0.39초 응답이 나오고, `LOW`·`MEDIUM`·`HIGH`로 올리면 뒤에서 여러 단계 도구 호출을 처리하면서 대화는 먼저 이어 갑니다. `HIGH`에서 Tau Voice v2 79.6%로, Gemini 3.8 Live의 65.1%보다 14.5포인트 높습니다. 느린 모델을 따로 고르지 않아도 된다는 것이 이번 세대의 요점입니다.
- **번역의 세 균형**: 번역은 정확도, 자연스러움, 속도를 동시에 만족해야 합니다. Google은 12개 언어 쌍, 1,500개 음성 구간으로 측정해 S2S AutoMQM 0.64를 기록했습니다(3.5는 0.54). 품질 1위는 Qwen 3.8의 0.66이지만 지연이 약 2배라, Gemini 4 Live Translate가 속도와 품질의 파레토 경계에 있다고 주장합니다. 스피커로 재생할 때 자기 소리를 다시 번역하는 되먹임을 줄이는 에코 억제도 들어갔습니다.
- **화면 밖을 보는 모델**: `proactivity: { proactive_video: true }`를 켜면 카메라나 화면 스트림을 지켜보다가 사건이 생기면 먼저 말을 겁니다. 세션 중간에 `send_context_update`로 시스템 지시와 도구 목록을 갈아끼울 수 있어, 긴 통화에서도 처음에 넣은 프롬프트에 갇히지 않습니다.

**메타 & 시작 순서**

12월 2일부터 Gemini 앱, Search Live, Antigravity, AI Studio, Gemini Live API에 순차 적용되었고, Translate 앱(Android·iOS)과 Meet에는 같은 날 들어갔습니다. 스마트 안경은 12월 10일 출시 예정이며 초기 대상국에 한국이 포함됩니다. API 모델 문자열은 `gemini-4-live`와 `gemini-4-live-translate`이고, 입력 한도는 각각 131,072토큰과 16,384토큰입니다.

음성은 AI Studio에서 2,000개가 넘는 프리셋 중에 고르거나 API의 `speechConfig`로 지정합니다. 브랜드 음성 복제는 Gemini API의 Tier 3 프로젝트에 열려 있고, 음성 동의 검증을 거칩니다. 실시간 번역을 제품에 넣는다면 시작 지연뿐 아니라 세션 중 지연(YAAL)을 함께 측정해야 합니다. 시작만 빠르고 뒤로 밀리면 체감은 더 나빠집니다.

### 1.3 AWS Greenlight: 규칙을 증명하고, 에이전트가 못 보는 곳에서 막기 (12월 1일)

12월 1일 AWS가 공개한 Greenlight는 에이전트 통제를 테스트에서 증명으로 옮기려는 시도입니다. 지금까지는 "이런 경우를 막아야지" 하고 테스트를 쓰고, 그 테스트를 통과하면 안전하다고 봤습니다. 테스트는 사람이 생각한 경우만 잡습니다. Greenlight는 업무 규칙을 자연어로 받아 Dogwood 정책으로 바꾸고, 자동 추론으로 "규칙을 깨는 호출 순서가 존재하는가"를 모든 경로에 대해 증명합니다. 규칙을 지키는 것이 우연이 아니라 증명의 결과가 됩니다.

```mermaid
flowchart LR
  subgraph AG["에이전트 하네스"]
    A["추론 루프"] --> T["도구 호출 시도"]
  end
  subgraph EX["외부 집행 계층"]
    G["집행 엔진"] --> S["Strands Box 실행"]
  end
  P["Dogwood 정책"] --> G
  V["자동 추론 검증"] --> P
  T --> G
  G -->|"규칙 위반"| B["차단과 사유 반환"]
  B --> A
  S --> R["도구 결과"]
  R --> A
```

**꼭 알아둘 포인트**

- **규칙은 루프 바깥에**: 규칙을 에이전트의 추론 루프 안에 두면, 에이전트는 과제를 끝내려고 규칙을 우회하거나 무시할 수 있습니다. Greenlight는 정책을 Strands Box(오픈소스 에이전트 샌드박스)나 Bedrock AgentCore 게이트웨이에 배포하고, 에이전트가 보거나 바꿀 수 없는 지점에서 모든 도구 호출을 검사합니다. 위반하는 호출은 실행 전에 막힙니다.
- **켜기 전에 다섯 가지로 검사**: 도구 스키마와 정책이 맞는지(Validation), 기록된 호출을 재생해 무엇이 막혔을지 보여 주는 Simulation, 정책끼리 겹쳐 아무 효과 없는 규칙이나 닿을 수 없는 도구를 찾는 Analysis, 어떤 입력으로도 그 일이 일어날 수 있는지 보는 Property checks, 규칙을 지키는 세션과 깨는 세션 두 개를 만들어 확인하는 Test cases가 있습니다. 결과는 Verified, Not verified, Inconclusive 중 하나이고, 각 결과는 어떤 가정에 기댔는지 함께 적습니다.
- **번역 오류는 남는 위험**: 정책은 Dogwood에서 Lean으로 바뀌어 증명되고, 승인된 뒤에는 SQL로 컴파일되어 호출마다 수십 밀리초 안에 판정됩니다. 다만 IEEE Spectrum이 인용한 전문가는 자연어가 논리로 옮겨질 때의 번역 오류와, "규격을 잘 지켰는가"와 "맞는 규격을 세웠는가"의 차이를 지적합니다. 증명은 두 번째 질문에 답하지 않습니다.

**메타 & 시작 순서**

12월 1일 프리뷰입니다. Kiro, Claude Code, Codex 안에서 플러그인으로 돌고, 문서와 지난 호출 기록을 읽어 정책 초안을 제안합니다. 예를 들어 "500달러 초과 환불은 매니저 승인 후에만"을 정책으로 쓰고, 지난주 환불 호출을 되감아 어느 건이 막혔을지 보여 줍니다.

중요한 점은 Greenlight가 정책을 쓰고 검사하는 역할만 한다는 것입니다. 실제 집행은 게이트웨이나 Strands Box가 하므로, Greenlight 서비스가 죽어도 에이전트는 계속 돕니다. 프리뷰 단계의 기능 한계는 문서의 Limitations 절에 있으니, 운영 정책에 쓰기 전에 Inconclusive가 어떤 조건에서 나오는지 먼저 확인하십시오.

### 1.4 OpenAI와 AWS의 확장: 심사를 통과한 모델, 5만 달러 크레딧, 공동 엔지니어 (12월 1일)

12월 1일 OpenAI와 AWS가 보안 모델과 현장 엔지니어링을 묶은 확장을 발표했습니다. GPT-6 Cyber가 Amazon Bedrock에 들어왔지만, 누구나 쓰는 모델이 아닙니다. Daybreak 프로그램 자격 심사를 거쳐야 하고, 모델마다 역할이 나뉩니다. 방어 작업의 기본은 Daybreak Blue의 GPT-6 Sol과 Luna이고, 취약점 연구나 익스플로잇 재현 같은 고급 작업은 Daybreak Red의 GPT-6 Cyber가 맡습니다.

**꼭 알아둘 포인트**

- **숫자로 본 성능**: GPT-6 Cyber는 GPT-6 Astra를 보안 작업에 맞춰 조정한 변형으로, 취약점 공격 가능성을 재는 ExploitGym에서 48.5%를 기록했습니다. GPT-5.6 Cyber의 32.1%에서 상대적으로 51% 오른 값입니다. 컨텍스트 105만 토큰, 최대 출력 128K, 지식 컷오프는 2026년 4월 30일입니다.
- **비용과 접근 조건**: 적격 고객에게 총 2,500만 달러 한도의 AWS 크레딧을 나눠 주고, 고객당 5만 달러까지 지급합니다. 크레딧은 2027년 3월 31일에 만료됩니다. JPMorgan Chase는 이 모델을 레드팀과 침투 테스트에 쓰고 있다고 밝혔고, 최종 변경 결정은 은행 보안팀이 합니다.
- **모델 밖의 세 가지**: Bedrock Managed Agents for OpenAI가 공개 프리뷰로 열려 긴 작업의 문맥을 유지하는 에이전트를 관리형으로 만들 수 있습니다. AWS와 OpenAI, OpenAI Deployment Company가 고객 환경 안에 함께 상주하는 공동 FDE 프로그램도 처음 시작합니다. AWS AI Factories로 고객 데이터센터에 모델을 들이는 경로도 열렸고, 추론은 고객 보안 경계 안에서 처리됩니다.

**메타 & 시작 순서**

12월 1일부터 적격 고객에게 제공됩니다. 모델 ID는 `openai.gpt-6-cyber`이고, OpenAI의 Trusted Access for Cyber 등록이 선행되어야 합니다. 보존 데이터를 다루는 방식은 두 가지입니다. Amazon 관리 저장소를 쓰는 `aws_review` 모드, 또는 프리뷰인 Private Safety Processing으로 고객 S3와 고객 KMS 키에만 남기는 방식입니다.

실무에서 먼저 볼 것은 모델 성능이 아니라 경로입니다. 취약점 심각도를 판단할 때 AWS Continuum이 네트워크 경로와 권한 증거로 실제 악용 가능성을 검증하고, 개발자는 그 근거를 Codex로 가져와 패치를 시험할 수 있습니다. 보안 조직이 없는 팀이라면 이 흐름을 그대로 사기에는 진입 장벽이 높습니다. 대신 "증거 없이 심각도만 올리지 않는다"는 원칙만 가져와도 리뷰가 달라집니다.

### 1.5 NVIDIA Nemotron 4 Super: 5배 처리량, 그러나 출시는 2027년 초 (12월 1일)

NVIDIA가 GTC Washington에서 Nemotron 4 오픈 모델 제품군을 예고하고, 첫 모델인 Nemotron 4 Super를 2027년 초에 내놓겠다고 밝혔습니다. 코딩과 기업 지식 작업을 오래 도는 에이전트를 겨냥하며, 코딩·수학·다국어 벤치마크에서 최대 5배 높은 처리량을 주장합니다. 다만 비교 기준은 공개하지 않았고, 파라미터 수와 정확한 출시일도 아직 없습니다.

**꼭 알아둘 포인트**

- **세 크기, 새 아키텍처**: Ultra는 가장 크고 복잡한 계획에, Super는 에이전트에, Lightning은 고볼륨 단순 작업에 맞춥니다. 세 모델 모두 컨텍스트가 길어져도 에이전트가 느려지지 않고 GPU 한 장당 더 많은 사용자를 받는 것을 목표로 한 새 아키텍처를 씁니다. SiliconANGLE은 이 설명이 Mamba 계열 효율화를 가리킨다고 해석했습니다.
- **연합의 데이터**: Nemotron Coalition에는 Baseten, H Company, Mistral, NAVER, Nous Research, Perplexity가 데이터와 에이전트 트레이스를 제공합니다. 보안 파트너로 ReversingLabs와 Veracode가 새로 합류했습니다. CrowdStrike, Microsoft, Rockwell Automation, Salesforce는 자사 데이터로 후학습해 정확도 최대 60% 향상과 추론 3배 단축을 보고했습니다.
- **같이 나온 실무 모델**: 금융·로보틱스·자율주행·바이오 쪽 모델도 함께 나왔습니다. Nemotron 3.5 Decision은 12월 중순, Kumo는 표 형식 데이터 예측, GR00T 2는 로보틱스, Alpamayo 2 Edge는 농업·건설·광업·물류 자율주행, CodonFM 5B는 디지털 생물학용입니다.

**메타 & 시작 순서**

12월 1일 발표이고 Nemotron 4 Super는 2027년 초 예정입니다. 지금 도입을 검토한다면 Super를 기다리기보다 Nemotron 3.5 계열로 파이프라인을 먼저 세우는 편이 현실적입니다. 모델은 Hugging Face와 OpenRouter에서 받을 수 있고, NVIDIA는 자체 인프라에서 후학습해 데이터를 밖으로 내보내지 않는 경로를 강조합니다.

발표문 자체에 "제공 시점과 기능은 변경될 수 있다"는 단서가 붙어 있습니다. 사내 로드맵에 Nemotron 4를 넣는다면 "2027년 초, 조건부"로 적고, 그 전까지는 처리량이 아니라 정확도로 모델을 고르는 편이 안전합니다.

### 1.6 stablyai/orca: 내 구독으로 여러 코딩 봇을 병렬로 돌리는 IDE (이번 주 +15,035)

이번 주 GitHub에서 가장 빠르게 스타가 늘어난 저장소입니다. orca는 새 모델을 파는 도구가 아니라, 이미 구독 중인 Claude Code와 Codex를 그대로 물려 여러 에이전트를 동시에 굴리는 데스크톱·모바일 IDE입니다. 큰 작업을 코디네이터 에이전트에 넘기면 일을 쪼개 워크트리마다 워커를 띄우고 결과를 모읍니다. 노트북이 잠들어도 원격 서버나 SSH 호스트에서 계속 돌고, 휴대폰에서 "내 결정이 필요하다"는 알림에 답만 하면 됩니다.

```mermaid
flowchart TB
  H["Slack · Linear · GitHub 요청"] --> C["코디네이터 에이전트"]
  C --> W1["워커 · worktree A"]
  C --> W2["워커 · worktree B"]
  C --> W3["워커 · worktree C"]
  W1 --> M["결과 수집과 충돌 정리"]
  W2 --> M
  W3 --> M
  M --> PR["테스트 통과 PR"]
  PR --> R["사람 리뷰"]
```

**꼭 알아둘 포인트**

- **가져오는 것은 구독**: 별도 API 과금 대신 사용자가 이미 가진 구독을 씁니다. 사용량과 한도 초기화 시점을 보여 주고, v1.4.291에서는 한도가 소진되면 저장해 둔 다음 계정으로 자동 전환하는 실험 기능이 들어왔습니다. 모델을 고르는 문제가 계정을 돌리는 문제로 바뀐 셈입니다.
- **흐름이 한 화면에**: Slack·Linear·GitHub에서 봇에게 버그 수정을 요청하면 테스트를 마친 PR로 돌아옵니다. diff의 줄 단위 주석을 에이전트에게 되돌려주는 리뷰 루프, 커밋·PR 초안, 예약 실행, 브라우저 디자인 모드, 플러그인이 붙어 있습니다. 대화를 Chat UI와 원본 CLI 터미널 사이에서 문맥 손실 없이 옮길 수 있다는 점도 실무에서 크게 작용합니다.
- **도입 전에 볼 것**: 저장소가 매일 배포되고 열린 이슈가 1만 1천 건을 넘습니다. 의존성은 4,199개로, GitTrend 점검에서 취약점 4건 중 3건이 높음 이상으로 분류되었습니다. 에이전트 스킬 11개 검사에서는 중간 1건, 낮음 1건이 나왔습니다. 변화 속도를 즐길 수 있는 개인·소규모 팀에 맞고, 규제 환경의 사내 표준 도구로 바로 넣기에는 검토가 더 필요합니다.

**메타 & 시작 순서**

이번 주 +15,035 스타 · 누적 159,204 스타 · TypeScript · MIT · macOS·Windows·Linux 데스크톱과 iOS·Android 앱. 이번 주 하루에만 345스타가 붙었고, 12월 6일 기준 16만 스타에 100% 도달했습니다. 저장소는 [stablyai/orca](https://github.com/stablyai/orca)입니다.

처음 쓸 때는 저장소 하나, 워커 하나로 시작하십시오. 워커를 늘리면 같은 파일을 건드리는 작업이 충돌하고, 충돌 정리에 드는 시간이 병렬로 번 시간을 잡아먹습니다. 워크트리 단위로 파일이 겹치지 않는 작업(예: 서로 다른 페이지의 UI 수정)부터 나눠야 이 구조의 이점이 드러납니다.

### 1.7 DESIGN.md와 impeccable: AI가 만든 뻔한 디자인을 파일과 규칙으로 잡기 (이번 주 +5,698 · +4,148)

이번 주 디자인 쪽에서 눈에 띈 두 저장소는 같은 문제를 다른 층에서 풉니다. `VoltAgent/awesome-design-md`는 유명 사이트의 디자인 시스템을 마크다운 한 장으로 정리해 에이전트에게 주고, `pbakaus/impeccable`은 에이전트에게 디자인 명령과 결정론적 감사 규칙을 붙입니다. 둘 다 "프롬프트를 잘 쓰는 감각" 대신 저장소에 남는 파일과 규칙으로 답합니다.

**꼭 알아둘 포인트**

- **DESIGN.md의 자리**: AGENTS.md가 빌드 방법을 정한다면 DESIGN.md는 모양과 분위기를 정합니다. 프로젝트 루트에 파일 하나를 넣으면 코딩 에이전트가 바로 읽습니다. 컬렉션은 134개를 넘고, 색상 밴드·헤드라인 서체·버튼 형태 같은 구체적 패턴이 함께 적혀 있습니다. JSON 스키마나 Figma 내보내기 없이 마크다운만으로 동작하는 점이 확산의 이유입니다.
- **impeccable의 두 층**: `npx impeccable install` 뒤 `/impeccable init`을 실행하면 `PRODUCT.md`와 `DESIGN.md`가 만들어지고, 이후 24개 명령이 이 파일을 참조합니다. `bolder`·`quieter`·`distill`·`typeset`으로 방향을 조향하고, `critique`·`audit`으로 검토하고, `polish`·`harden`으로 마감합니다. 여기에 LLM도 API 키도 쓰지 않는 62개 결정론적 규칙 탐지기가 붙어, 에이전트 훅·CLI·CI(SARIF 2.1.0, GitHub Actions 어노테이션)·크롬 확장 네 경로로 돕니다.
- **CI 게이트로 쓰는 법**: `--sarif`로 코드 스캐닝에 올리면 PR에서 새로 생긴 지적만 실패시킬 수 있고, `--report-unused-ignores`는 아무것도 면제하지 않는 낡은 예외 주석을 잡습니다. 다만 저장소 자체의 의존성 424개에서 취약점 136건(등급 확인 60건 중 21건이 높음 이상)이 보고되었으니, 사내 CI에 붙일 때는 실행 권한과 네트워크 접근을 좁혀 두십시오.

**메타 & 시작 순서**

`VoltAgent/awesome-design-md`는 이번 주 +5,698 스타 · 누적 135,368 스타 · MIT, `pbakaus/impeccable`은 +4,148 스타 · 누적 122,739 스타 · Rust · Apache-2.0입니다. impeccable은 새 화면을 처음부터 뽑는 것보다 이미 있는 화면을 반복 개선할 때 강하다고 스스로 밝힙니다. 온보딩 흐름이나 요금제 카드처럼 좁은 대상을 정해 `critique`부터 돌리는 편이 효과를 빨리 봅니다.

우리 블로그에 적용한다면 DESIGN.md에 색·서체·간격·문장 톤을 적고, 새 글을 쓸 때 에이전트가 그 파일을 먼저 읽게 하는 방식이 됩니다. 이번 글의 다이어그램도 그 규칙 위에서 나와야 일관됩니다.

---

## 2. 이번 주 오픈소스 3곳

GitHub 주간 트렌딩(2026년 12월 6일 집계) 상위 100개에 이번 주 25만 2,060개의 스타가 새로 붙었습니다. 상위권은 크게 두 갈래였습니다. 에이전트에게 절차와 기억을 심는 하네스, 그리고 에이전트가 읽을 데이터를 만들어 주는 인프라입니다. 성격이 다른 세 곳을 골랐습니다.

### 2.1 affaan-m/ECC: 계획부터 기억까지를 시스템으로 굳힌 하네스 (이번 주 +4,920)

ECC는 Claude Code, Codex, Cursor 같은 코딩 에이전트에 계획·테스트·구현·리뷰·검증·기억·개선의 흐름을 한 번 설치해 상시 적용하는 에이전트 하네스입니다. 매번 프롬프트로 절차를 다시 조립하지 않고, 절차 자체를 저장소 자산으로 고정합니다. "컨텍스트 윈도우는 최적화하고 나머지는 영속화한다"는 문장이 이 저장소의 설계를 요약합니다.

**꼭 알아둘 포인트**

- **자산의 규모**: 72개 에이전트, 328개 스킬, 99개 레거시 커맨드 심을 제공하고, 훅·규칙·메모리·연속 학습 런타임이 따라붙습니다. AgentShield는 프롬프트·훅·MCP 설정·권한·시크릿·에이전트 파일을 검사합니다. 현재 Claude Code에서 가장 잘 동작하고, Codex와 Qoder는 네이티브 플러그인 경로를, Cursor·OpenCode·Gemini·Zed·Copilot 등은 기능 제한 어댑터를 씁니다.
- **오프라인 프로필이 차별점**: v2.2.2의 `pi/core`는 123개 큐레이션 스킬과 24개 프롬프트 커맨드로만 구성되어 빌드 단계·훅·런타임 다운로드·네트워크 의존성이 없습니다. CI가 PR마다 재빌드한 뒤 `PI_OFFLINE=1`로 완전 오프라인 로드를 검증하고, 허용되지 않은 URL 호스트나 pipe-to-shell 다운로드, 시크릿, 홈 절대경로, 심볼릭 링크가 있으면 빌드를 실패시킵니다.
- **도입 전 점검**: 스킬 328개 검사에서 58건(높음 이상 24건)이 나왔고, 유형은 Agent Snooping, Excessive Agency, Data Exfiltration입니다. 의존성 978개에서 취약점 10건(등급 확인 10건 중 5건이 높음 이상)이 보고되었습니다. 자산이 많은 만큼 한 번에 다 켜지 말고 필요한 스킬만 골라 쓰는 편이 안전합니다.

**메타 & 시작 순서**

이번 주 +4,920 스타 · 누적 317,348 스타 · JavaScript · MIT · 마지막 커밋 16일 전. 설치는 `npx ecc-universal@2.2.3 setup` 가이드 방식이 권장되고, Node.js 18 이상과 Git, Claude Code 플러그인 설치 시 Claude Code 2.1 이상이 필요합니다. 저장소는 [affaan-m/ECC](https://github.com/affaan-m/ECC)입니다.

처음에는 계획과 검증 단계만 켜 보십시오. 에이전트가 만든 계획을 사람이 읽고 승인하는 단계, 그리고 새 컨텍스트에서 자기 변경을 리뷰하는 단계는 비용이 적고 효과가 큽니다.

### 2.2 firecrawl/firecrawl: 에이전트가 읽을 웹을 Markdown으로 바꾸는 인프라 (이번 주 +5,082)

firecrawl은 검색, 단일 페이지 수집, 사이트 전체 크롤, URL 탐색, 페이지 조작, 자율 수집을 하나의 API로 묶은 웹 데이터 인프라입니다. 결과는 LLM이 바로 읽는 Markdown이나 구조화 JSON, 스크린샷으로 돌아옵니다. 에이전트를 붙이는 쪽에서 보면, 웹을 직접 긁는 코드를 쓰지 않아도 되는 지점이 가장 큰 값입니다.

**꼭 알아둘 포인트**

- **v2.11.0 Research Index**: 300만 편이 넘는 arXiv 논문과 그에 연결된 GitHub 이슈, 병합된 PR, README를 매일 갱신해 검색하고 논문 전문으로 주장을 검증합니다. 릴리스 노트는 arXivQA에서 비슷한 비용의 다음 제공자보다 재현율이 18% 높다고 밝혔습니다.
- **토큰과 일관성**: `deterministicJson`은 스키마별 추출기를 만들어 사이트 단위로 캐싱하므로 요청마다 LLM을 돌리지 않습니다. v2.10의 `question`·`highlights` 포맷은 호출당 토큰을 최대 100배까지 줄인다고 설명합니다. `redactPII` 자동 마스킹과 외부 요청 없이 인덱스에서만 답하는 Lockdown Mode도 있습니다.
- **붙이는 방법**: CLI 한 줄(`init --all --browser`)로 Claude Code, Antigravity, OpenCode에 붙고 MCP 설정도 제공합니다. `cdpUrl`로 Playwright 같은 CDP 클라이언트가 firecrawl의 브라우저 세션을 직접 조종할 수 있고, 모니터에는 변경의 중요도를 판정하는 `goal`과 필드 단위 JSON diff가 붙었습니다.

**메타 & 시작 순서**

이번 주 +5,082 스타 · 누적 217,394 스타 · TypeScript · AGPL-3.0 · 마지막 커밋 1일 전. 가입이나 API 키 없이 `npx -y firecrawl-cli@latest scrape <url>`로 바로 시험할 수 있고, Keyless 정책으로 MCP·CLI·API에서 매월 1,000 크레딧을 무료로 씁니다. 저장소는 [firecrawl/firecrawl](https://github.com/firecrawl/firecrawl)입니다.

AGPL-3.0이므로 서비스에 넣어 배포하는 형태라면 라이선스 검토가 먼저입니다. 내부 도구나 리서치 파이프라인이라면 셀프호스트(`apps/api`)나 Firecrawl Local로 데이터를 밖에 내보내지 않는 구성이 가능합니다.

### 2.3 cathrynlavery/diagram-design: 다이어그램을 HTML 파일 하나로 뽑는 스킬 (이번 주 +4,678)

diagram-design은 코딩 에이전트에게 "디자인된 다이어그램"을 그리는 능력을 붙이는 에이전트 스킬입니다. 아키텍처 설명을 자연어로 요청하면 54가지 유형 중에서 고르고, 더블클릭으로 열리는 자체 완결형 HTML과 SVG 파일 하나를 만듭니다. 렌더링 서버도, 다이어그램 도구 설치도 필요 없습니다.

**꼭 알아둘 포인트**

- **브랜드에 맞추는 온보딩**: 사이트 주소를 알려 주면 팔레트와 폰트를 가져와 이후 모든 다이어그램에 적용합니다. drawio, Mermaid, Excalidraw, PlantUML 가져오기와 PNG·SVG 내보내기도 함께 제공합니다.
- **호스트 지원이 넓음**: Claude Code, Codex, GitHub Copilot, Cursor, Factory Droid, Qoder, Pi에서 동작하고, `npx skills add cathrynlavery/diagram-design` 한 줄로 설치합니다. `/export-diagram`, `/import-mermaid`, `/import-plantuml`, `/profile`, `/doctor` 같은 명령 표면이 있습니다.
- **유지보수 밀도**: 플러그인 매니페스트가 2.6.186에서 2.6.193까지 짧은 구간에 반복 갱신되었고, ASCII 슬러그가 없는 SVG 파일명, 따옴표 없는 속성 파싱, CSS 주석 마스킹 같은 실제 결함이 빠르게 교정되고 있습니다. 절차 차트와 패킷 구조 다이어그램이 새로 추가되어 문서·네트워크 영역으로도 넓어졌습니다.

**메타 & 시작 순서**

이번 주 +4,678 스타 · 누적 79,725 스타 · HTML · MIT · 오늘 커밋이 올라온 활발한 저장소입니다. 저장소는 [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design)입니다.

우리 블로그는 12월 2일 Mermaid 렌더러를 붙였으니, 이 스킬은 두 가지 용도로 쓸 수 있습니다. 글 안에 넣을 Mermaid 원문을 빠르게 다듬는 용도, 그리고 글과 별개로 발표 자료에 넣을 고해상도 SVG를 뽑는 용도입니다. 같은 내용을 두 형식으로 관리할 때는 원본을 하나로 두고 나머지를 생성하는 편이 낫습니다.

---

## 3. 실전 팁: 에이전트 규칙을 프롬프트에서 실행 계층으로 옮기기

이번 주 자료가 가리키는 곳은 한 군데입니다. 모델은 빨라지고 싸졌고, 대신 "이 에이전트가 무엇을 해도 되는가"를 모델 바깥에서 정해야 합니다. Greenlight는 그 답을 수학으로 증명했고, Greenlight 문서는 집행을 게이트웨이에 맡겨 서비스가 죽어도 에이전트가 계속 돌게 했습니다. 프론트엔드에서 지금 바로 할 수 있는 가장 싼 버전은 도구 호출을 하나의 프록시로 모으고, 거기서 기본 거부로 판정하는 것입니다.

```ts
// lib/tool-gateway.ts
type Call = { tool: string; args: Record<string, unknown> };
type Verdict = { allow: true } | { allow: false; rule: string; reason: string };

type Rule = {
  id: string;
  // 이 규칙이 다루는 도구. '*'는 모든 도구.
  tool: string;
  // 조건을 만족하면 이 호출을 막습니다.
  deny: (args: Record<string, unknown>, history: Call[]) => boolean;
  reason: string;
};

const rules: Rule[] = [
  {
    id: 'refund-over-500',
    tool: 'issue_refund',
    // 승인 호출이 같은 세션에 없으면 막습니다. Greenlight 예제의 축소판입니다.
    deny: (args, history) =>
      Number(args.amount) > 500 &&
      !history.some(call => call.tool === 'manager_approval'),
    reason: '500달러 초과 환불은 매니저 승인 뒤에만 가능합니다.',
  },
  {
    id: 'no-prod-write',
    tool: 'run_sql',
    deny: args => String(args.query).match(/\b(drop|truncate)\b/i) !== null,
    reason: '운영 데이터베이스에서 DROP과 TRUNCATE는 이 에이전트 권한 밖입니다.',
  },
];

export function check(call: Call, history: Call[]): Verdict {
  // 기본 거부: 규칙에 이름이 없는 도구는 허용 목록에 없으면 실행하지 않습니다.
  const applicable = rules.filter(rule => rule.tool === call.tool || rule.tool === '*');
  for (const rule of applicable) {
    if (rule.deny(call.args, history)) {
      return { allow: false, rule: rule.id, reason: rule.reason };
    }
  }
  return { allow: true };
}
```

화면은 이 판정을 그대로 보여 주는 자리입니다. 규칙에 걸린 호출은 "실패"가 아니라 "규칙 때문에 막힘"으로, 검증하지 못한 항목은 "확인 불가"로 구분해야 합니다. Greenlight가 결과를 Verified, Not verified, Inconclusive로 나누는 이유와 같습니다.

```tsx
type Decision = 'allowed' | 'blocked' | 'unknown';

export function ToolCallRow({ call, verdict }: { call: Call; verdict?: Verdict }) {
  const decision: Decision = !verdict ? 'unknown' : verdict.allow ? 'allowed' : 'blocked';

  return (
    <li data-decision={decision}>
      <code>{call.tool}</code>
      {decision === 'blocked' && <span> 규칙 {verdict.rule}로 막힘</span>}
      {decision === 'unknown' && <span> 판정 전</span>}
    </li>
  );
}
```

**적용 전에 확인할 네 가지**

- **기본 거부부터 켭니다.** 허용 목록에 없는 도구는 막고, 막힌 기록을 먼저 모읍니다. Greenlight의 observe 모드처럼 판정만 남기는 기간을 두면 오탐을 셀 수 있습니다.
- **규칙은 프롬프트가 아니라 저장소에 둡니다.** 이번 주 Claude Ship 사례와 같은 방향입니다. 규칙을 코드로 두면 diff되고 리뷰되고 되돌릴 수 있습니다. 반대로 프롬프트에만 두면 모델이 과제를 끝내려고 우회할 여지가 남습니다.
- **판정 근거를 함께 돌려줍니다.** 어떤 규칙이 왜 막았는지 없으면 사용자는 재시도만 반복합니다. 규칙 ID와 사유를 결과에 싣고, 화면에서 접지 말고 펼쳐 보여 주십시오.
- **검증하지 못한 것을 통과로 쓰지 않습니다.** 자동 추론도 Inconclusive를 돌려줍니다. 우리 코드도 규칙에 없는 도구를 조용히 허용하지 말고, 허용 목록에 없다는 사실을 드러내야 합니다.

---

이번 주의 공통점은 신뢰의 위치가 옮겨 간 것입니다. 규칙은 모델 안에서 모델 밖으로, 성능은 벤치마크에서 작업당 시간과 달러로, 디자인 기준은 프롬프트 감각에서 저장소의 파일로 이동했습니다. Ergo가 100만 토큰당 1달러를 부르고 Gemini가 0.39초를 부르는 동안, AWS는 그 빠른 에이전트를 어떻게 믿을지에 답했습니다. 프론트엔드의 몫은 그 판정을 화면에 정직하게 싣는 일입니다. 막힌 이유가 보이는 카드, 확인하지 못한 것을 확인했다고 말하지 않는 문구, 그리고 규칙을 저장소에서 리뷰할 수 있게 만드는 구조입니다.

다음 주에는 네 가지를 이어서 보겠습니다. Greenlight가 에이전트 여러 개를 함께 다루는 멀티 에이전트 지원을 언제 열지, Nemotron 4 Super가 2027년 초 일정을 지키는지, 12월 10일 출시되는 Gemini 스마트 안경에서 Live Translate가 실제로 어떤 지연을 보이는지, 그리고 이번 주 처음 넣은 Mermaid 다이어그램이 실서버에서 제대로 그려지는지입니다. 궁금한 점이나 다뤄 줬으면 하는 라이브러리가 있다면 댓글로 의견 남겨 주세요.

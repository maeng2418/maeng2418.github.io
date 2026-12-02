'use client'

// 본문의 ```mermaid 다이어그램을 mermaid SVG 로 바꾸는 클라이언트 컴포넌트.
//
// 서버(rehypeMermaid)는 figure.mermaid-block + 원문 <pre class="mermaid-source"> 만 내보내고,
// 이 컴포넌트가 마운트된 뒤 mermaid 를 dynamic import 해 SVG 로 교체한다.
//  · mermaid 본체는 다이어그램이 있는 글에서만, 그것도 마운트 후에 내려받는다(지연 로드).
//  · 테마(라이트/다크)가 바뀌면 같은 원문으로 다시 그려 색을 맞춘다.
//  · 실패하면 원문 코드가 그대로 남고 안내 문구만 덧붙는다(빈 상자 방지).
//  · 본문은 dangerouslySetInnerHTML 로 들어오므로 CodeBlocks 와 같은 방식으로 DOM 을 직접 다룬다.
import { useEffect } from 'react'
import { useTranslations } from 'next-intl'
import type { MermaidConfig } from 'mermaid'

const DARK_QUERY = '(prefers-color-scheme: dark)'
// globals.css @theme 의 --font-sans 와 같은 스택 — SVG 안의 한글 라벨이 본문과 같은 서체로 보이도록.
const FONT_STACK =
  "'Pretendard Variable', Pretendard, 'Apple SD Gothic Neo', 'Noto Sans KR', ui-sans-serif, system-ui, sans-serif"

// viewport 보다 넓은 다이어그램은 축소하지 않고 그림 상자 안에서 가로 스크롤한다
// (모바일에서 글자가 뭉개지는 것보다 낫다). 그래서 모든 다이어그램 유형의 useMaxWidth 를 끈다.
const NATURAL_WIDTH = { useMaxWidth: false } as const

const MERMAID_CONFIG: MermaidConfig = {
  startOnLoad: false,
  securityLevel: 'strict',
  theme: 'base',
  fontFamily: FONT_STACK,
  flowchart: { ...NATURAL_WIDTH },
  sequence: { ...NATURAL_WIDTH },
  class: { ...NATURAL_WIDTH },
  state: { ...NATURAL_WIDTH },
  er: { ...NATURAL_WIDTH },
  gantt: { ...NATURAL_WIDTH },
  journey: { ...NATURAL_WIDTH },
  pie: { ...NATURAL_WIDTH },
  quadrantChart: { ...NATURAL_WIDTH },
  mindmap: { ...NATURAL_WIDTH },
  timeline: { ...NATURAL_WIDTH },
  gitGraph: { ...NATURAL_WIDTH },
  requirement: { ...NATURAL_WIDTH },
  sankey: { ...NATURAL_WIDTH },
  xyChart: { ...NATURAL_WIDTH },
  block: { ...NATURAL_WIDTH },
  packet: { ...NATURAL_WIDTH },
  architecture: { ...NATURAL_WIDTH },
  radar: { ...NATURAL_WIDTH },
}

/**
 * 디자인 토큰(globals.css)에 맞춘 mermaid 테마 변수.
 * mermaid 기본 테마는 보라/하늘색 계열이라 웜 페이퍼 + 울트라마린 사이트와 따로 논다.
 */
function themeVariables(dark: boolean): Record<string, string> {
  if (dark) {
    return {
      background: 'transparent',
      fontFamily: FONT_STACK,
      primaryColor: '#1b2040',
      primaryTextColor: '#f2f2f0',
      primaryBorderColor: '#46508f',
      secondaryColor: '#1c1c24',
      secondaryTextColor: '#f2f2f0',
      secondaryBorderColor: '#3a3a46',
      tertiaryColor: '#17171d',
      tertiaryTextColor: '#f2f2f0',
      tertiaryBorderColor: '#3a3a46',
      mainBkg: '#1b2040',
      nodeBorder: '#46508f',
      nodeTextColor: '#f2f2f0',
      lineColor: '#8e8e9c',
      textColor: '#f2f2f0',
      titleColor: '#f2f2f0',
      clusterBkg: '#141419',
      clusterBorder: '#3a3a46',
      edgeLabelBackground: '#101014',
      actorBkg: '#1b2040',
      actorBorder: '#46508f',
      actorTextColor: '#f2f2f0',
      actorLineColor: '#3a3a46',
      signalColor: '#b8b8c2',
      signalTextColor: '#f2f2f0',
      labelBoxBkgColor: '#1c1c24',
      labelBoxBorderColor: '#3a3a46',
      labelTextColor: '#f2f2f0',
      loopTextColor: '#f2f2f0',
      noteBkgColor: '#2c2a17',
      noteTextColor: '#f2f2f0',
      noteBorderColor: '#55502a',
      activationBkgColor: '#1b2040',
      activationBorderColor: '#46508f',
      pie1: '#6b7cff',
      pie2: '#8f9bff',
      pie3: '#4a5cc9',
      pie4: '#b8c0ff',
      pieTitleTextColor: '#f2f2f0',
      pieSectionTextColor: '#101014',
      pieLegendTextColor: '#f2f2f0',
      pieStrokeColor: '#101014',
      pieOuterStrokeColor: '#26262e',
      cScale0: '#6b7cff',
      cScale1: '#8f9bff',
      cScale2: '#4a5cc9',
      cScale3: '#b8c0ff',
      cScale4: '#5a68d8',
      cScale5: '#a3adff',
      cScale6: '#3c4aa8',
      cScale7: '#c9cffa',
    }
  }
  return {
    background: 'transparent',
    fontFamily: FONT_STACK,
    primaryColor: '#edeffe',
    primaryTextColor: '#14141a',
    primaryBorderColor: '#b9c0f5',
    secondaryColor: '#f4f4ef',
    secondaryTextColor: '#14141a',
    secondaryBorderColor: '#e3e3de',
    tertiaryColor: '#fafaf7',
    tertiaryTextColor: '#14141a',
    tertiaryBorderColor: '#e3e3de',
    mainBkg: '#edeffe',
    nodeBorder: '#b9c0f5',
    nodeTextColor: '#14141a',
    lineColor: '#8b8b98',
    textColor: '#14141a',
    titleColor: '#14141a',
    clusterBkg: '#f7f7f2',
    clusterBorder: '#e3e3de',
    edgeLabelBackground: '#fafaf7',
    actorBkg: '#edeffe',
    actorBorder: '#b9c0f5',
    actorTextColor: '#14141a',
    actorLineColor: '#e3e3de',
    signalColor: '#4a4a56',
    signalTextColor: '#14141a',
    labelBoxBkgColor: '#f4f4ef',
    labelBoxBorderColor: '#e3e3de',
    labelTextColor: '#14141a',
    loopTextColor: '#14141a',
    noteBkgColor: '#fff8dd',
    noteTextColor: '#14141a',
    noteBorderColor: '#e8dba1',
    activationBkgColor: '#edeffe',
    activationBorderColor: '#b9c0f5',
    pie1: '#2b3fea',
    pie2: '#5a68d8',
    pie3: '#8f9bff',
    pie4: '#b9c0f5',
    pieTitleTextColor: '#14141a',
    pieSectionTextColor: '#ffffff',
    pieLegendTextColor: '#14141a',
    pieStrokeColor: '#fafaf7',
    pieOuterStrokeColor: '#e3e3de',
    cScale0: '#2b3fea',
    cScale1: '#5a68d8',
    cScale2: '#8f9bff',
    cScale3: '#b9c0f5',
    cScale4: '#3c4aa8',
    cScale5: '#7c88ea',
    cScale6: '#a3adff',
    cScale7: '#c9cffa',
  }
}

/** 저장된 선택 → 없으면 시스템 선호. lib/theme.ts 의 :root[data-theme] 규칙과 같은 우선순위. */
function prefersDark(): boolean {
  const attribute = document.documentElement.dataset.theme
  if (attribute === 'dark') return true
  if (attribute === 'light') return false
  return window.matchMedia(DARK_QUERY).matches
}

interface Diagram {
  figure: HTMLElement
  source: string
  host: HTMLElement
}

/** mermaid.render 의 id 는 호출마다 고유해야 한다(내부 임시 엘리먼트 id 충돌 방지). */
let renderSeq = 0

interface Props {
  /**
   * 글 식별자(슬러그). 클라이언트 내비게이션(next/link)으로 다른 글로 넘어가면
   * 본문 DOM 만 교체되고 이 컴포넌트는 그대로 남으므로, 슬러그를 effect 의존성에 넣어
   * 새 글의 다이어그램을 다시 찾게 한다.
   */
  postSlug: string
}

export default function MermaidDiagram({ postSlug }: Props) {
  const t = useTranslations('post')
  const errorLabel = t('mermaidError')

  useEffect(() => {
    const figures = Array.from(document.querySelectorAll<HTMLElement>('figure.mermaid-block'))
    if (figures.length === 0) return

    const diagrams: Diagram[] = []
    for (const figure of figures) {
      const source = figure.querySelector<HTMLElement>(':scope > .mermaid-source')?.textContent?.trim()
      if (!source) continue
      // React StrictMode 의 effect 재실행에서도 상자(host)를 중복 생성하지 않는다.
      let host = figure.querySelector<HTMLElement>(':scope > .mermaid-svg')
      if (!host) {
        host = document.createElement('div')
        host.className = 'mermaid-svg'
        figure.append(host)
      }
      diagrams.push({ figure, source, host })
    }
    if (diagrams.length === 0) return

    // 테마가 연달아 바뀌면 이전 렌더 결과가 늦게 도착해 덮어쓸 수 있다 — 세대 번호로 무시한다.
    let generation = 0

    const paint = async (): Promise<void> => {
      const mine = ++generation
      const dark = prefersDark()
      let mermaid: typeof import('mermaid').default
      try {
        mermaid = (await import('mermaid')).default
      } catch {
        return // 청크 로드 실패 — 원문 코드가 그대로 남는다
      }
      if (mine !== generation) return
      mermaid.initialize({ ...MERMAID_CONFIG, themeVariables: themeVariables(dark) })

      for (const diagram of diagrams) {
        if (mine !== generation) return
        const id = `mermaidDiagram${++renderSeq}`
        try {
          const { svg } = await mermaid.render(id, diagram.source)
          if (mine !== generation) return
          diagram.host.innerHTML = svg
          diagram.figure.dataset.rendered = 'true'
          diagram.figure.classList.remove('is-error')
          diagram.figure.querySelector(':scope > .mermaid-error')?.remove()
        } catch {
          // 파싱 실패(문법 오류) — 원문을 보여주고 안내만 덧붙인다. mermaid 가 남긴 임시 노드도 치운다.
          document.getElementById(id)?.remove()
          document.getElementById(`d${id}`)?.remove()
          if (mine !== generation) return
          diagram.host.replaceChildren()
          delete diagram.figure.dataset.rendered
          diagram.figure.classList.add('is-error')
          let note = diagram.figure.querySelector<HTMLElement>(':scope > .mermaid-error')
          if (!note) {
            note = document.createElement('figcaption')
            note.className = 'mermaid-error'
            diagram.figure.append(note)
          }
          note.textContent = errorLabel
        }
      }
    }

    void paint()

    // 테마 변경 감지: 수동 토글(data-theme)과 시스템 선호 변경 둘 다.
    const query = window.matchMedia(DARK_QUERY)
    const onSystemTheme = () => void paint()
    query.addEventListener('change', onSystemTheme)
    const observer = new MutationObserver((records) => {
      if (records.some((record) => record.attributeName === 'data-theme')) void paint()
    })
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      generation += 1 // 진행 중인 렌더 결과 무효화
      query.removeEventListener('change', onSystemTheme)
      observer.disconnect()
    }
  }, [errorLabel, postSlug])

  return null
}

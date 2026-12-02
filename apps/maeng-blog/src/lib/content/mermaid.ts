// Mermaid 다이어그램 펜스(```mermaid)를 클라이언트 렌더용 figure 로 바꾸는 rehype 플러그인.
//
// 왜 빌드타임 SVG 가 아닌가 — 배포는 GitHub Pages 정적 export(next build)이고 빌드 러너에는
// 헤드리스 브라우저가 없다. mermaid-cli/playwright 로 빌드 시점에 SVG 를 만들려면 CI 에
// Chromium 을 들여와야 하므로, 원문을 HTML 에 그대로 남겨 두고 브라우저에서만 mermaid 를
// 지연 로드해 SVG 로 교체한다(components/post/MermaidDiagram.tsx).
//
// @MX:NOTE: [AUTO] 이 플러그인은 rehype-pretty-code(shiki)보다 **먼저** 실행돼야 한다.
// 그렇지 않으면 ```mermaid 소스가 plaintext 코드 블록으로 하이라이트되어 figure 를
// 찾기도 전에 shiki span 마크업으로 감싸진다. render.ts 파이프라인 순서를 유지할 것.
//
// 기존 산출물 무변경(REQ-REG-001): language-mermaid 코드 펜스만 figure 로 치환하고
// 나머지 노드는 그대로 둔다. 다이어그램이 없는 문서의 HTML 은 이전과 바이트 단위로 같다.
import type { Element, ElementContent, Root, RootContent } from 'hast'

const MERMAID_LANGUAGE = 'mermaid'

/** 코드 펜스의 언어 클래스(language-xxx)를 소문자로 돌려준다. 없으면 null. */
function fenceLanguage(pre: Element): string | null {
  const code = pre.children.find(
    (child): child is Element => child.type === 'element' && child.tagName === 'code'
  )
  if (!code) return null
  const className: unknown = code.properties?.className
  const classes = typeof className === 'string' ? className.split(/\s+/) : Array.isArray(className) ? className : []
  for (const name of classes) {
    if (typeof name === 'string' && name.startsWith('language-')) {
      return name.slice('language-'.length).toLowerCase()
    }
  }
  return null
}

/** 노드 안의 순수 텍스트 — 다이어그램 원문 추출용(headings.ts 의 textOf 와 같은 규칙). */
function textOf(nodes: Array<RootContent | ElementContent>): string {
  let text = ''
  for (const node of nodes) {
    if (node.type === 'text') text += node.value
    else if (node.type === 'element') text += textOf(node.children)
  }
  return text
}

/**
 * 서버 산출물 — figure 안에 원문을 남긴다.
 * JS 가 없거나 mermaid 로딩·파싱에 실패하면 이 원문이 그대로 보이므로 빈 상자가 남지 않는다.
 * 성공하면 클라이언트가 [data-rendered="true"] 를 붙여 원문을 숨기고 SVG 를 보여준다.
 *
 * @MX:NOTE: [AUTO] 폴백을 <pre><code> 가 아니라 <div> 로 두는 이유 — 이 플러그인 뒤에 실행되는
 * rehype-pretty-code 는 `pre > code` 는 shiki figure 로 다시 감싸고, `pre` 밖의 모든 `code` 는
 * 인라인 코드로 보고 span 으로 치환한다(둘 다 실제로 figure 중첩·plaintext 하이라이트를 만들었다).
 * div 는 그 선택자를 타지 않는다 — 공백 보존은 globals.css 의 white-space: pre 가 맡는다.
 */
function toMermaidFigure(source: string): Element {
  return {
    type: 'element',
    tagName: 'figure',
    properties: { className: ['mermaid-block'] },
    children: [
      {
        type: 'element',
        tagName: 'div',
        properties: { className: ['mermaid-source'] },
        children: [{ type: 'text', value: source }],
      },
    ],
  }
}

export function rehypeMermaid() {
  return (tree: Root) => {
    const walk = (nodes: RootContent[]) => {
      for (let index = 0; index < nodes.length; index++) {
        const node = nodes[index]
        if (node.type !== 'element') continue
        if (node.tagName === 'pre' && fenceLanguage(node) === MERMAID_LANGUAGE) {
          // 코드 펜스 본문은 마지막 개행을 포함한다 — 다이어그램 파서에 불필요하므로 제거.
          const source = textOf([node]).replace(/\n$/, '')
          if (source.trim()) nodes[index] = toMermaidFigure(source)
          continue
        }
        walk(node.children)
      }
    }
    walk(tree.children)
  }
}

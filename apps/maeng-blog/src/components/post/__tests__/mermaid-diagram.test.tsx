// @vitest-environment jsdom
// MermaidDiagram — 본문의 figure.mermaid-block 을 mermaid SVG 로 교체하는 클라이언트 동작.
// mermaid 본체는 mock 으로 대체해(네트워크·WASM 없이) DOM 조작 계약만 검증한다.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { NextIntlClientProvider } from 'next-intl'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import MermaidDiagram from '@/components/post/MermaidDiagram'
import ko from '../../../../messages/ko.json'

const initialize = vi.fn()
const render = vi.fn(async (id: string, text: string) => ({
  svg: `<svg data-id="${id}"><text>${text}</text></svg>`,
  diagramType: 'flowchart',
}))

vi.mock('mermaid', () => ({ default: { initialize, render } }))

// React 19 act 환경 플래그
;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true

// 본문(dangerouslySetInnerHTML 로 들어온 HTML)은 React 트리 밖에 두고, 컴포넌트만 별도 컨테이너에
// 마운트한다. createRoot 는 마운트 시 컨테이너의 기존 자식을 지우므로 같은 노드에 둘 수 없다.
function mountArticle(content = `
    <figure class="mermaid-block">
      <div class="mermaid-source">graph TD;
  A --&gt; B;</div>
    </figure>`): Root {
  const article = document.createElement('article')
  article.innerHTML = content
  document.body.append(article)
  const host = document.createElement('div')
  document.body.append(host)
  return createRoot(host)
}

function flush(): Promise<void> {
  return act(async () => {
    await Promise.resolve()
    await Promise.resolve()
  })
}

describe('MermaidDiagram', () => {
  let root: Root | null = null

  beforeEach(() => {
    initialize.mockClear()
    render.mockClear()
    document.documentElement.removeAttribute('data-theme')
    // jsdom 에는 matchMedia 가 없다 — 시스템 선호 조회 경로만 스텁
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (query: string) => ({
        matches: false,
        media: query,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    })
  })

  afterEach(() => {
    act(() => root?.unmount())
    root = null
    document.body.innerHTML = ''
  })

  const renderComponent = () => {
    root = mountArticle()
    act(() =>
      root!.render(
        <NextIntlClientProvider locale="ko" messages={ko} timeZone="Asia/Seoul">
          <MermaidDiagram postSlug="development/temp-doc" />
        </NextIntlClientProvider>
      )
    )
  }

  it('원문을 mermaid 로 렌더해 SVG 를 넣고 원문 폴백을 감춘다', async () => {
    renderComponent()
    await flush()

    const figure = document.querySelector<HTMLElement>('figure.mermaid-block')!
    const host = figure.querySelector<HTMLElement>('.mermaid-svg')!
    expect(render).toHaveBeenCalledTimes(1)
    expect(render.mock.calls[0][1]).toContain('graph TD')
    expect(host.querySelector('svg')).not.toBeNull()
    expect(figure.dataset.rendered).toBe('true')
  })

  it('테마에 맞춰 mermaid 를 초기화한다 (라이트/다크)', async () => {
    renderComponent()
    await flush()
    expect(initialize).toHaveBeenCalled()
    const light = initialize.mock.calls.at(-1)![0] as { theme: string; themeVariables: Record<string, string> }
    expect(light.theme).toBe('base')
    expect(light.themeVariables.primaryColor).toBe('#edeffe')

    document.documentElement.dataset.theme = 'dark'
    // MutationObserver 콜백 대기
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0))
      await Promise.resolve()
    })
    const dark = initialize.mock.calls.at(-1)![0] as { themeVariables: Record<string, string> }
    expect(dark.themeVariables.primaryColor).toBe('#1b2040')
  })

  it('파싱 실패 시 원문을 남기고 안내 문구를 붙인다', async () => {
    render.mockRejectedValueOnce(new Error('Parse error'))
    renderComponent()
    await flush()

    const figure = document.querySelector<HTMLElement>('figure.mermaid-block')!
    expect(figure.dataset.rendered).toBeUndefined()
    expect(figure.classList.contains('is-error')).toBe(true)
    expect(figure.querySelector('.mermaid-error')?.textContent).toBe(ko.post.mermaidError)
    // 원문 폴백은 DOM 에 그대로 남아 화면에 보인다
    expect(figure.querySelector('.mermaid-source')?.textContent).toContain('graph TD')
  })

  it('mermaid 블록이 없는 글에서는 아무 것도 하지 않는다', async () => {
    root = mountArticle('<p>다이어그램 없음</p>')
    act(() =>
      root!.render(
        <NextIntlClientProvider locale="ko" messages={ko} timeZone="Asia/Seoul">
          <MermaidDiagram postSlug="development/temp-doc" />
        </NextIntlClientProvider>
      )
    )
    await flush()
    expect(render).not.toHaveBeenCalled()
  })
})

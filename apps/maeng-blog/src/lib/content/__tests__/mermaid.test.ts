// Mermaid 코드 펜스 → 클라이언트 렌더용 figure 변환 (rehypeMermaid)
// 서버 산출물은 "원문을 남긴 figure" 까지만 책임진다 — SVG 생성은 브라우저(MermaidDiagram) 몫이다.
import { describe, expect, it } from 'vitest'
import { renderMarkdownToHtml } from '@/lib/content/render'

const MERMAID = '```mermaid\ngraph TD;\n  A[빌드] --> B[배포];\n```'

describe('rehypeMermaid (```mermaid 펜스)', () => {
  it('figure.mermaid-block + 원문 폴백으로 변환한다', async () => {
    const html = await renderMarkdownToHtml(MERMAID)
    expect(html).toContain('class="mermaid-block"')
    expect(html).toContain('class="mermaid-source"')
    expect(html).toContain('graph TD')
    expect(html).toContain('A[빌드] --> B[배포];')
  })

  it('원문의 HTML 은 이스케이프된 텍스트로 남는다 (라벨의 <br/> 등)', async () => {
    const html = await renderMarkdownToHtml('```mermaid\nflowchart LR\n  A[줄1<br/>줄2] --> B\n```')
    expect(html).toContain('&#x3C;br/>')
    expect(html).not.toContain('<br/>')
  })

  it('원문은 shiki 하이라이트 대상에서 빠진다 (rehype-pretty-code figure 없음)', async () => {
    const html = await renderMarkdownToHtml(MERMAID)
    expect(html).not.toContain('data-rehype-pretty-code-figure')
    expect(html).not.toContain('--shiki')
  })

  it('일반 코드 펜스는 기존 shiki 경로를 그대로 유지한다', async () => {
    const html = await renderMarkdownToHtml('```ts\nconst x: number = 1\n```')
    expect(html).toContain('data-rehype-pretty-code-figure')
    expect(html).not.toContain('mermaid-block')
  })

  it('다른 코드와 함께 있어도 mermaid 펜스만 변환한다', async () => {
    const html = await renderMarkdownToHtml(`${MERMAID}\n\n\`\`\`bash\nnpm run build\n\`\`\``)
    expect(html).toContain('class="mermaid-block"')
    expect(html).toContain('data-rehype-pretty-code-figure')
  })

  it('인용문 안에 중첩된 펜스도 변환한다', async () => {
    const html = await renderMarkdownToHtml('> ```mermaid\n> graph TD;\n>   A --> B;\n> ```')
    expect(html).toContain('class="mermaid-block"')
    expect(html).toContain('graph TD')
  })

  it('언어 표기가 대문자여도 변환한다 (대소문자 무시)', async () => {
    const html = await renderMarkdownToHtml('```Mermaid\ngraph TD;\n  A --> B;\n```')
    expect(html).toContain('class="mermaid-block"')
  })

  it('다이어그램이 없는 문서는 이전과 같은 출력을 낸다', async () => {
    const html = await renderMarkdownToHtml('# 제목\n\n본문 **강조** 와 `인라인` 코드.')
    expect(html).not.toContain('mermaid')
    expect(html).toContain('<h1 id="제목">제목</h1>')
  })
})

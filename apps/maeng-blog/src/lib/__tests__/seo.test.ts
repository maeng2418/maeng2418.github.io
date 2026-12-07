// Open Graph / Twitter 미리보기 메타 — REQ-BLOG-011 확장 계약
// layout 이 사이트 기본 카드를 정의하고, 포스트·포트폴리오는 페이지별 카드로 덮어쓴다.
import { describe, expect, it } from 'vitest'
import { SITE_URL } from '@/lib/site'
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  OG_IMAGE,
  OG_LOCALE,
  SITE_NAME,
  postOpenGraph,
  siteOpenGraph,
  siteTwitter,
} from '@/lib/seo'

describe('siteOpenGraph — 사이트 기본 카드', () => {
  it('og:type=website 에 siteName·locale·대표 이미지·루트 URL 을 담는다', () => {
    const og = siteOpenGraph()
    expect(og).toMatchObject({
      type: 'website',
      siteName: SITE_NAME,
      locale: OG_LOCALE,
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      url: '/',
    })
    expect(og.images).toEqual([OG_IMAGE])
  })

  it('상대 URL 은 metadataBase(SITE_URL) 기준 절대 URL 로 해석된다', () => {
    const og = siteOpenGraph({ url: '/' })
    expect(new URL(String(og.url), SITE_URL).href).toBe(`${SITE_URL}/`)
    expect(new URL(OG_IMAGE.url, SITE_URL).href).toBe(`${SITE_URL}/og/home.png`)
  })

  it('페이지별 제목·설명·URL 을 넘기면 그 값으로 대체된다', () => {
    const og = siteOpenGraph({ title: 'Portfolio — 김명성', description: '설명', url: '/portfolio/' })
    expect(og.title).toBe('Portfolio — 김명성')
    expect(og.description).toBe('설명')
    expect(new URL(String(og.url), SITE_URL).href).toBe(`${SITE_URL}/portfolio/`)
  })
})

describe('postOpenGraph — 게시글 카드', () => {
  it('og:type=article 과 발행 시각을 담고 사이트 공통 필드를 유지한다', () => {
    const og = postOpenGraph({
      title: 'Node.js 디버깅',
      description: '요약',
      url: '/posts/nodejs/debugging/',
      publishedTime: '2024-01-01T00:00:00.000Z',
    })
    expect(og).toMatchObject({
      type: 'article',
      siteName: SITE_NAME,
      locale: OG_LOCALE,
      title: 'Node.js 디버깅',
      description: '요약',
      url: '/posts/nodejs/debugging/',
      publishedTime: '2024-01-01T00:00:00.000Z',
    })
    // 썸네일이 없는 글은 사이트 대표 카드로 폴백한다
    expect(og.images).toEqual([OG_IMAGE])
  })

  it('썸네일이 있으면 페이지 고유 이미지를 쓴다', () => {
    const og = postOpenGraph({
      title: 't',
      description: 'd',
      url: '/posts/a/b/',
      publishedTime: '2024-01-01T00:00:00.000Z',
      images: [{ url: '/content-images/NodeJS.png' }],
    })
    expect(og.images).toEqual([{ url: '/content-images/NodeJS.png' }])
  })
})

describe('siteTwitter — X 카드', () => {
  it('summary_large_image 카드와 1200×630 대표 이미지를 지정한다', () => {
    const tw = siteTwitter()
    expect(tw).toMatchObject({
      card: 'summary_large_image',
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      images: [OG_IMAGE.url],
    })
  })
})

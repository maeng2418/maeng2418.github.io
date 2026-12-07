// Open Graph / Twitter 미리보기 메타 — REQ-BLOG-011 (SEO 기본기) 확장
// Next.js metadata 는 필드 단위로 상속되지만, 하위 페이지가 openGraph 객체를 정의하면
// 그 객체가 통째로 교체된다. 그래서 사이트 공통 필드(siteName·locale·대표 이미지)를
// 페이지마다 다시 채우지 않도록 이 헬퍼로 한곳에서 만든다.
// URL 은 metadataBase(SITE_URL) 기준 상대 경로로 넘긴다 — 절대 URL 해석은 Next 가 담당한다.
import type { Metadata } from 'next'

export const SITE_NAME = 'MAENG'
export const OG_LOCALE = 'ko_KR'

/** 대표 OG 카드 — public/og/home.png (1200×630, 화이트 그리드 + Pretendard 헤드라인) */
export const OG_IMAGE = {
  url: '/og/home.png',
  width: 1200,
  height: 630,
  type: 'image/png',
  alt: 'MAENG — 김명성의 개발 노트',
}

export const DEFAULT_TITLE = 'MAENG — 기록은 미래의 나를 돕는다'
export const DEFAULT_DESCRIPTION = '김명성의 개발 블로그 — 프론트엔드, 자바스크립트, 웹 기술 기록.'

type OgImage = { url: string; width?: number; height?: number; type?: string; alt?: string }

type PageOgInput = {
  /** og:title — 생략하면 사이트 기본 타이틀 */
  title?: string
  /** og:description — 생략하면 사이트 기본 설명 */
  description?: string
  /** metadataBase 기준 상대 경로 (예: '/', '/portfolio/') */
  url?: string
  images?: OgImage[]
}

/** 사이트 기본/정적 페이지용 openGraph (og:type=website) */
export function siteOpenGraph(input: PageOgInput = {}): NonNullable<Metadata['openGraph']> {
  return {
    type: 'website',
    siteName: SITE_NAME,
    locale: OG_LOCALE,
    title: input.title ?? DEFAULT_TITLE,
    description: input.description ?? DEFAULT_DESCRIPTION,
    url: input.url ?? '/',
    images: input.images ?? [OG_IMAGE],
  }
}

/** 게시글 상세용 openGraph (og:type=article + 발행 시각) */
export function postOpenGraph(
  input: Required<Pick<PageOgInput, 'title' | 'description' | 'url'>> & {
    publishedTime: string
    images?: OgImage[]
  },
): NonNullable<Metadata['openGraph']> {
  return {
    type: 'article',
    siteName: SITE_NAME,
    locale: OG_LOCALE,
    title: input.title,
    description: input.description,
    url: input.url,
    publishedTime: input.publishedTime,
    images: input.images ?? [OG_IMAGE],
  }
}

/** X(Twitter) 카드 — 1200×630 대표 이미지를 크게 보여주는 summary_large_image */
export function siteTwitter(
  input: Pick<PageOgInput, 'title' | 'description'> & { images?: string[] } = {},
): NonNullable<Metadata['twitter']> {
  return {
    card: 'summary_large_image',
    title: input.title ?? DEFAULT_TITLE,
    description: input.description ?? DEFAULT_DESCRIPTION,
    images: input.images ?? [OG_IMAGE.url],
  }
}

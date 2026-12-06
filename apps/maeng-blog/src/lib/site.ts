// 사이트 전역 상수 — REQ-BLOG-011 (SEO 기본기)
// 커스텀 도메인 배포(blog.maeng.dev) — sitemap/robots/canonical/RSS 가 모두 이 단일 상수를 소비한다.
// 배포처는 NEXT_PUBLIC_SITE_URL 로 바꿀 수 있고, 지정하지 않으면 커스텀 도메인을 기본값으로 쓴다.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://blog.maeng.dev'

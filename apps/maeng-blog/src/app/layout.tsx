import type { Metadata } from 'next'
import LocaleProvider from '@/components/i18n/LocaleProvider'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import { THEME_INIT_SCRIPT } from '@/lib/theme'
import { SITE_URL } from '@/lib/site'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, siteOpenGraph, siteTwitter } from '@/lib/seo'
import './globals.css'

// metadataBase — 각 라우트의 alternates.canonical 상대 경로가 SITE_URL 기준 절대 URL 로 해석된다 (REQ-BLOG-011).
// openGraph·twitter 는 사이트 기본값(SITE_URL 기준 og:url '/') — 이 값을 정의하지 않는 라우트(홈 등)가
// 그대로 상속하고, 포스트·포트폴리오처럼 페이지별 카드가 필요한 라우트는 lib/seo 헬퍼로 덮어쓴다.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: '%s | MAENG',
  },
  description: DEFAULT_DESCRIPTION,
  openGraph: siteOpenGraph(),
  twitter: siteTwitter(),
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        {/* 저장 테마를 첫 페인트 전에 반영 — 깜빡임 방지 (lib/theme.ts 계약) */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
      </head>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <LocaleProvider>
          <SiteHeader />
          <main className="mx-auto max-w-[1080px] px-6">{children}</main>
          <SiteFooter />
        </LocaleProvider>
      </body>
    </html>
  )
}

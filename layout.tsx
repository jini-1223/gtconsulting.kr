import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bean Site Starter',
  description: 'A minimal landing + blog + forms starter built with Next.js App Router and Tailwind.',
  metadataBase: new URL('http://localhost:3000'),
  openGraph: {
    title: 'Bean Site Starter',
    description: 'Minimal landing + blog + forms',
    images: ['/og.png']
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <header className="border-b">
          <div className="container flex h-16 items-center justify-between">
            <a href="/" className="font-bold">Bean</a>
            <nav className="flex items-center gap-4 text-sm">
              <a href="/club">클럽 가입</a>
              <a href="/blog">블로그</a>
              <a href="/policy">이용약관</a>
              <a href="/privacy">개인정보처리방침</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="border-t">
          <div className="container section grid gap-6 md:grid-cols-2">
            <div className="space-y-2 text-sm text-gray-600">
              <div><strong>상호</strong> 아이헤이트플라잉버그스(IHFB) (예시)</div>
              <div><strong>대표</strong> 홍길동 · <strong>사업자등록번호</strong> 000-00-00000</div>
              <div><strong>주소</strong> 서울특별시 어딘가 123</div>
              <div><strong>연락</strong> hello@example.com · 02-000-0000</div>
            </div>
            <div className="text-sm text-gray-600">
              © {new Date().getFullYear()} Bean. All rights reserved. <br/>
              <a href="/policy">이용약관</a> · <a href="/privacy">개인정보처리방침</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}

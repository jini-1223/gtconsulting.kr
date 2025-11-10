# Bean Site Starter (Next.js + Tailwind)

랜딩(히어로+CTA) + 가입/문의 폼 + 파일 기반 블로그 + 약관/개인정보 페이지가 포함된 스타터입니다.

## 빠른 시작

```bash
pnpm i        # 또는 npm i / yarn
pnpm dev      # http://localhost:3000
```

## 환경변수

`.env.local` 생성 후 값 입력:

```
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY= # https://resend.com
FORM_TO=you@your-domain.com
```

## 배포 (Vercel 권장)

1. 이 저장소를 GitHub에 올립니다.
2. Vercel 대시보드에서 New Project → 해당 리포 선택 → Framework: Next.js 자동 감지
3. Environment Variables에 위 `.env` 값 입력
4. Deploy 클릭 → 도메인 연결

## 블로그 글 작성

`/content/blog/*.md` 파일을 추가하면 자동으로 목록/상세에 반영됩니다.

Front Matter 예시:

```md
---
title: 글 제목
date: 2025-11-10
excerpt: 요약문 1~2문장
---

본문은 마크다운으로 작성합니다.
```

## 폼(문의/가입)

- `/api/contact` 서버리스 라우트에서 **Resend**로 이메일 발송
- 환경변수 `RESEND_API_KEY`, `FORM_TO` 필요
- `from: 'noreply@your-domain.com'`은 Resend에 연결된 발신 도메인으로 교체

## TODO (선택)

- Pretendard 웹폰트 적용
- GA4/서치콘솔/네이버 서치 연동
- 이미지/OG 꾸미기
- reCAPTCHA/Honeypot 강화
```

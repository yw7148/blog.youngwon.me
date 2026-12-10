# Youngwon Tech Blog

완료 기준과 반드시 지켜야 할 조건을 스스로 세우고, 설계부터 운영까지 어떻게 검증했는지 기록하는 백엔드 기술 블로그입니다.
Astro, TypeScript, Live Content Collections로 만들었습니다.

## 로컬 실행

필요한 Node.js 버전은 `package.json`의 `engines`를 따릅니다.

```sh
npm install
npm run dev
```

Cloudflare Web Analytics를 로컬 또는 Vercel에서 켜려면 다음 환경 변수를 설정합니다.

```sh
PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN=your_token
```

프로덕션 빌드는 다음 명령으로 확인합니다.

```sh
npm run build
npm run preview
```

## 글 추가 방법

글은 [`yw7148/blog.youngwon.me-content`](https://github.com/yw7148/blog.youngwon.me-content)의
`posts` 아래에 Markdown 파일로 추가합니다. 블로그는 요청 시 GitHub에서 발행 글을 가져오며,
Vercel CDN 캐시가 갱신되는 최대 약 1분 뒤 재배포 없이 반영됩니다.

```text
posts/my-post-slug.md
```

파일명이 URL slug가 됩니다. 예를 들어 `my-post-slug.md`는 `/posts/my-post-slug/`로 생성됩니다.

새 글은 다음 구조를 기본으로 작성합니다.

```markdown
---
title: "글 제목"
description: "검색 결과와 공유 카드에 표시될 설명"
publishedAt: 2026-08-01
updatedAt: 2026-08-02
tags:
  - Problem Solving
  - System Design
series: "선택 시리즈명"
---

## 한 줄 요약

## 상황

## 완료 기준과 반드시 지켜야 할 조건

## 처음 생각했던 해결책

## 문제가 된 부분

## 검토한 선택지

## 최종 결정

## 적용 코드

## 검증 방법과 결과

## 확인하지 못한 부분과 남은 한계

## 정리

## 참고 자료
```

## 각주

본문에서는 `LearningHub[^learninghub]`처럼 표시하고, 글 끝에 설명을 정의합니다.

```markdown
추천 결과를 저장하는 LearningHub[^learninghub]와 연동했다.

[^learninghub]: 추천 서버와 연동해 추천 결과를 저장하고 사용자 서비스에 제공하는 백엔드 서비스.
```

각주 번호에 마우스를 올리거나 키보드 포커스를 두면 설명이 표시됩니다. 클릭·터치로
설명을 열어둘 수 있으며, 다시 누르거나 닫기 버튼·바깥 영역·Escape로 닫습니다.
글 끝의 각주와 본문으로 돌아가는 링크도 제공해 JavaScript 없이 읽을 수 있습니다.

## Frontmatter

| 필드 | 필수 | 설명 |
| --- | --- | --- |
| `title` | 예 | 다른 글과 구분되는 제목을 작성합니다. 글 제목과 Open Graph 제목에 사용합니다. |
| `description` | 예 | 해당 글의 문제와 결론을 요약합니다. 검색, RSS, 공유 메타 설명에 사용하며 글마다 다르게 작성합니다. |
| `publishedAt` | 예 | 발행일입니다. |
| `updatedAt` | 아니오 | 본문을 실질적으로 수정한 날짜만 입력합니다. 발행일보다 빠를 수 없습니다. |
| `draft` | 아니오 | `true`이면 블로그 목록, 상세 페이지, RSS에서 제외합니다. |
| `tags` | 예 | 태그 페이지와 글 목록에 사용합니다. |
| `series` | 아니오 | 연재 글을 묶기 위한 메타데이터입니다. |
| `canonicalUrl` | 아니오 | 외부 원문이 있을 때 canonical URL로 사용합니다. |
| `ogImage` | 아니오 | 글별 공유 이미지의 HTTP(S) URL 또는 `/`로 시작하는 사이트 내 경로입니다. PNG·JPEG·WebP 같은 래스터 이미지를 사용합니다. |
| `ogImageAlt` | 아니오 | `ogImage`를 설명하는 대체 텍스트입니다. 생략하면 글 제목을 사용합니다. |

원본 글에는 `canonicalUrl`을 입력하지 않습니다. 기본 canonical은 해당 글의 블로그 URL이며,
다른 URL을 canonical로 지정한 재발행 글은 sitemap에서 제외합니다.

공유 이미지는 `ogImage` → 본문의 첫 번째 사용 가능한 Markdown 이미지 → 공통 기본 이미지 순으로
선택합니다. 본문 이미지 자동 선택은 HTTP(S) URL 또는 사이트 내 `/` 경로의 인라인 Markdown
이미지를 대상으로 하며, 코드 블록과 SVG는 제외합니다. 상대 경로나 참조형 Markdown 이미지를
공유하려면 `ogImage`에 공개 이미지 URL을 명시합니다. 선택한 이미지는 OG와 Twitter에 동일한
절대 URL로 제공하고, 글 대표 이미지가 있으면 Article 구조화 데이터에도 포함합니다.
이미지는 로그인 없이 접근 가능해야 하며, 별도로 제작할 때는 1200×630 크기를 권장합니다.

홈·전체 글·태그 목록에서는 같은 대표 이미지를 글 오른쪽에 옅은 배경으로 표시합니다.
이미지는 제목 쪽으로 서서히 사라지며, 대표 이미지가 없는 글은 텍스트만 표시합니다.

```yaml
ogImage: "https://example.com/images/my-post.png"
ogImageAlt: "중복 요청이 하나의 처리 결과로 모이는 흐름"
```

글에는 어떤 결과가 충족되어야 완료인지, 실패나 재시도 상황에서도 어떤 조건을 지켜야 하는지 먼저 적습니다.
검증 방법과 실제로 확인한 결과를 연결하고, 확인하지 못한 부분과 남은 한계를 구분해 남깁니다.
코드 예제에는 사용한 언어·라이브러리 버전, 실행 조건, 예상 결과를 필요한 만큼 설명합니다.
외부 주장이나 구현을 참고했다면 `참고 자료`에 공식 문서 또는 원문 링크를 남기고,
직접 관찰한 결과와 외부 자료의 내용을 구분합니다.

## 배포

Vercel에서 GitHub 저장소를 import합니다.

- Framework Preset: `Astro`
- Build Command: `npm run build`
- Install Command: `npm install`
- Production Domain: `blog.youngwon.me`

`astro.config.mjs`와 `src/lib/site.ts`의 사이트 URL은 `https://blog.youngwon.me`로 설정되어 있습니다. 도메인을 바꾸면 두 값을 함께 바꿔야 canonical URL, RSS, sitemap이 맞게 생성됩니다.

Cloudflare Web Analytics 토큰은 Vercel Project Settings의 Environment Variables에 `PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN`으로 추가합니다.

글별 조회수와 좋아요는 Vercel Marketplace에서 Upstash Redis를 연결한 뒤 활성화됩니다.
Marketplace가 제공하는 REST URL과 쓰기 가능한 REST 토큰을 다음 서버 전용 환경 변수에 설정합니다.
로컬에서도 같은 이름을 사용합니다.

```sh
UPSTASH_REDIS_REST_URL=your_rest_url
UPSTASH_REDIS_REST_TOKEN=your_rest_token
COMMENT_HMAC_SECRET=generate_a_random_secret_of_at_least_32_bytes
```

기존 Redis의 데이터를 별도 데이터베이스로 복원해 전환할 때는 기존 환경 변수를 보존하고
`BLOG_REDIS_REST_URL`, `BLOG_REDIS_REST_TOKEN`을 동일한 환경에 함께 설정한 후 재배포할 수
있습니다. 두 변수가 기존 `UPSTASH_REDIS_REST_*` 설정보다 우선하며, 하나만 설정하면 연결을
거부합니다. 전환 전 기존 배포를 유지하면 롤백 시 기존 설정을 그대로 사용할 수 있습니다.
전환 후 `GET /api/posts/<slug>/metrics`로 조회수·좋아요를 증가시키지 않고 읽고,
`GET /api/posts/<slug>/comments`로 댓글 목록을 확인할 수 있습니다.

조회와 좋아요는 브라우저에 저장된 익명 식별자를 기준으로 글마다 한국 날짜 기준 하루 한 번만
집계합니다. 브라우저 저장소를 삭제하거나 시크릿 모드를 사용하면 새 방문자로 처리됩니다.

`COMMENT_HMAC_SECRET`은 댓글 작성 빈도 제한에 사용할 요청자 식별자를 HMAC 처리하는 서버 전용
비밀값입니다. 32바이트 이상의 무작위 값 사용을 권장하며 `PUBLIC_` 접두사를 붙이지 않습니다.
댓글은 동일 식별자 기준 1분에 한 번 작성할 수 있고, 원본 IP는 Redis에 저장하지 않습니다.

### 댓글 데이터와 운영

댓글은 같은 Upstash Redis에 다음 구조로 저장됩니다.

| 키 | Redis 타입 | 값 | TTL |
| --- | --- | --- | --- |
| `blog:post:<slug>:comments` | Sorted Set | 댓글 ID, score는 작성 시각(ms) | 없음 |
| `blog:comment:<comment-id>` | String(JSON) | ID, 작성자, 내용, 작성 시각 | 없음 |
| `blog:comment-rate:<hmac>` | String | 작성 빈도 제한 표시 | 60초 |

댓글과 게시글별 목록에는 TTL을 설정하지 않습니다. Upstash 데이터베이스도 eviction을 사용하지
않도록 설정해 오래된 댓글이 임의로 제거되지 않게 합니다. `COMMENT_HMAC_SECRET`을 바꾸면 기존
댓글에는 영향이 없으며 작성 빈도 제한 식별자만 새로 만들어집니다.

부적절한 댓글은 Upstash 콘솔에서 댓글 ID를 확인한 뒤 다음 두 명령으로 제거합니다. `<slug>`와
`<comment-id>`는 실제 값으로 바꿉니다.

```redis
ZREM blog:post:<slug>:comments <comment-id>
DEL blog:comment:<comment-id>
```

댓글 ID는 `ZRANGE blog:post:<slug>:comments 0 -1 REV`로 조회하고, 각 본문은
`GET blog:comment:<comment-id>`로 확인할 수 있습니다. 목록과 본문 키를 항상 함께 제거해야 빈
항목이 남지 않습니다. 댓글에는 사용자 입력 HTML을 렌더링하지 않고 일반 텍스트만 표시합니다.

콘텐츠 설정은 Vercel Project Settings의 Environment Variables에서 관리합니다.

| 변수 | 필수 | 기본값 | 설명 |
| --- | --- | --- | --- |
| `CONTENT_REPOSITORY` | 아니오 | `yw7148/blog.youngwon.me-content` | `owner/repository` 형식의 콘텐츠 저장소 |
| `CONTENT_REF` | 아니오 | `main` | 읽을 브랜치 또는 Git ref |
| `GITHUB_TOKEN` | 아니오 | 없음 | GitHub API 호출 한도를 높이기 위한 서버 전용 토큰 |

콘텐츠 저장소가 public이므로 토큰 없이도 동작합니다. 다만 비인증 GitHub API 호출 한도에
영향받지 않도록 읽기 전용 fine-grained token을 `GITHUB_TOKEN`으로 설정하는 것을 권장합니다.
이 값은 브라우저에 노출되는 `PUBLIC_` 접두사를 사용하지 않습니다. 로컬 설정 예시는
`.env.example`을 `.env`로 복사해 사용합니다.

### Portfolio · DevHub 연결

Portfolio(`https://youngwon.me/ko`)는 공통 메뉴와 푸터에서 항상 이동할 수 있습니다.
DevHub(`https://devhub.youngwon.me/`)는 기본적으로 메뉴와 푸터에 표시하지 않습니다.
DevHub 운영 배포 및 DNS 연결을 마치고 HTTPS 접속과 실제 페이지 이동을 확인한 뒤,
Vercel의 해당 환경(Preview 또는 Production)에 `PUBLIC_DEVHUB_ENABLED=true`를 설정하고
블로그를 다시 배포합니다. DevHub 이용이 중단되면 이 값을 제거하거나 `false`로 바꾸고
다시 배포해 링크를 숨깁니다. 이 설정은 비밀값이 아니며, 로컬에서도 동일하게 검증할 수 있습니다.

## Cloudflare DNS 연결

Cloudflare에서 `youngwon.me` zone에 다음 레코드를 추가합니다.

```text
Type: CNAME
Name: blog
Target: cname.vercel-dns.com
Proxy status: DNS only
```

Vercel 프로젝트의 Domains 화면에서 `blog.youngwon.me`를 추가하고, Vercel이 제시하는 DNS 검증 상태가 정상인지 확인합니다.

## Google Search Console 확인 항목

도메인 연결 후 Search Console에 `https://blog.youngwon.me` 속성을 등록합니다.

- `https://blog.youngwon.me/sitemap.xml` 제출
- `robots.txt` 접근 확인
- 대표 글 URL 검사
- 원본 글의 canonical URL이 self-referencing으로 인식되는지 확인
- 모바일 사용성 오류 확인

## 구현된 기능

- Astro Live Content Collections 기반 GitHub Markdown 실시간 조회
- Vercel SSR 및 60초 CDN 캐시
- `/`, `/posts`, `/posts/[slug]`, `/tags/[tag]`, `/about`
- RSS, Sitemap, `robots.txt`
- canonical URL, Open Graph, Twitter Card, Article JSON-LD
- 글 대표 이미지 기반 공유 카드, 작성자 소개 및 ProfilePage JSON-LD
- Cloudflare Web Analytics 환경 변수 지원
- 작성일, 수정일, 예상 읽기 시간, 태그, 이전/다음 글
- heading anchor, 목차, 코드 복사 버튼, hover·포커스·터치로 읽는 각주
- 글별 조회수, 하루 한 번 좋아요, Web Share 및 링크 복사
- 게시글별 최신순 댓글, 20개 단위 더 보기, HMAC 기반 작성 빈도 제한
- 반응형 레이아웃과 다크 모드

### Production static assets (OCI)

Vercel production builds publish the generated `.vercel/output/static` tree, including Astro JS/CSS and embedded fonts, public icons, OG image, and robots.txt, under `https://assets.youngwon.me/releases/blog/<deployment-id>/`. SSR pages, live RSS/sitemap, API responses, and server function files are excluded. The build is blocked until the CDN returns every file with matching SHA-256, length, MIME, CORS, and immutable cache headers; the release receipt is `_manifest.json`. Stable public metadata paths use same-origin rewrites with revalidation; old hashed assets remain available for rollback. Local and preview builds upload nothing. WIF credentials live only in the production build environment.

Post media are updated independently by the content repository on main after verification. App markup restores canonical owned CDN image URLs from GitHub Camo without touching third-party URLs.

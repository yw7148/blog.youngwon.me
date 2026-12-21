# Youngwon Tech Blog

> [!IMPORTANT]
> 블로그 앱을 [youngwon-frontend의 `apps/blog`](https://github.com/yw7148/youngwon-frontend/tree/main/apps/blog)로 옮겼습니다. 이 저장소는 이전 버전과 개발 이력을 보관합니다.
> 앞으로 블로그 앱 관련 이슈와 변경 제안은 [모노레포](https://github.com/yw7148/youngwon-frontend/issues)에 남겨 주세요.

[블로그](https://blog.youngwon.me/) · [RSS](https://blog.youngwon.me/rss.xml) · [Markdown 원고](https://github.com/yw7148/blog.youngwon.me-content) · [이전 기록](https://github.com/yw7148/youngwon-frontend/pull/79)

## 이전 버전

아래 화면과 실행 방법은 이전 당시의 기록입니다. 현재 개발 및 배포 방법은 [블로그 README](https://github.com/yw7148/youngwon-frontend/blob/main/apps/blog/README.md)를 참고하세요.

홈에서는 글을 최신순으로 보고, 공개 원고의 태그를 바탕으로 멱등성, 결제, 마이그레이션, 트랜잭션, 랭킹을 골라 읽을 수 있습니다.

[![Youngwon Tech Blog 홈의 소개와 최신 글 두 편의 제목, 읽기 시간, 태그](docs/images/blog-home.webp)](https://blog.youngwon.me/)

## 로컬 실행

Node.js는 [`package.json`](package.json) 기준 22.12 이상이며, Vercel 런타임에 맞춰 24를 권장합니다.

```sh
npm ci
npm run dev
```

터미널에 표시되는 주소(기본 `http://localhost:4321`)를 엽니다. 기본 공개 원고는 환경 변수 없이 읽을 수 있습니다.

```sh
npm run check
npm test
npm run build
```

`npm run build`는 Vercel용 서버 빌드를 확인합니다. 이 어댑터는 `npm run preview`를 지원하지 않으므로 페이지 동작은 개발 서버에서 확인합니다.

<details>
<summary>환경 변수와 문제 해결</summary>

[환경 변수 예시](.env.example)를 `.env`로 복사해 필요한 값만 설정합니다.

- **원고가 표시되지 않을 때** `CONTENT_REPOSITORY`(`owner/repository`)와 `CONTENT_REF`를 확인합니다. 기본값은 `yw7148/blog.youngwon.me-content`와 `main`입니다. GitHub API 호출 한도에 걸리면 읽기 전용 토큰을 `GITHUB_TOKEN`에 설정합니다.
- **조회수·좋아요·댓글이 필요할 때** `UPSTASH_REDIS_REST_URL`과 `UPSTASH_REDIS_REST_TOKEN`을 함께 설정합니다. 댓글 작성에는 `COMMENT_HMAC_SECRET`도 필요하며 32바이트 이상의 무작위 값을 권장합니다.
- **선택 기능을 켤 때** Cloudflare Web Analytics에는 `PUBLIC_CLOUDFLARE_WEB_ANALYTICS_TOKEN`을 사용합니다. DevHub 링크는 공개 DNS와 HTTPS 접속을 확인한 뒤 `PUBLIC_DEVHUB_ENABLED=true`로 표시합니다.

GitHub 토큰, Redis 자격 증명, 댓글 비밀값은 서버 전용입니다. `PUBLIC_` 접두사는 브라우저에 공개되는 변수에만 사용하고 `.env`는 커밋에서 제외합니다.

</details>

## 글 발행

[원고 템플릿](https://github.com/yw7148/blog.youngwon.me-content/blob/main/templates/post.md)을 복사해 원고 저장소에 `posts/my-post.md`를 만듭니다. `title`, `description`, `publishedAt`을 채우고 발행할 때 `draft: false`로 설정합니다. Astro Live Content Collections가 요청 시 원고 저장소의 `main`을 읽어 `/posts/my-post/`에 글을 제공합니다.

원고가 `main`에 반영되면 Vercel CDN의 캐시 갱신을 거쳐 사이트 재배포 없이 공개됩니다. CDN 캐시는 60초 동안 유효하며 재검증 중 이전 응답이 표시될 수 있습니다. `draft: true`인 글은 사이트의 목록, 본문, RSS에서 제외됩니다.

- [Frontmatter 스키마](https://github.com/yw7148/blog.youngwon.me-content/blob/main/SCHEMA.md)에서 날짜, 태그, 외부 원문 URL 등 지원 항목을 확인합니다.
- [공개 이미지 발행](https://github.com/yw7148/blog.youngwon.me-content#공개-정적-미디어-자동-발행)은 원고 저장소에서 검증한 이미지를 OCI CDN에 올리는 흐름입니다.

<details>
<summary>본문과 공유 이미지</summary>

- 본문에 `용어[^term]`을 쓰고 아래에 `[^term]: 용어 설명`을 작성하면 각주가 연결됩니다. 각주는 마우스, 키보드, 터치로 열 수 있으며 글 끝에서도 읽을 수 있습니다.
- 공유 카드는 `ogImage`, 본문의 첫 사용 가능한 인라인 Markdown 이미지, 기본 이미지 순으로 선택합니다. `ogImage`에는 공개 HTTP(S) URL 또는 사이트의 루트 상대 경로를 쓰고 `ogImageAlt`로 이미지를 설명할 수 있습니다. 새 공유 이미지는 1200×630 래스터 이미지를 권장합니다.
- 원본 글의 canonical URL은 자체 블로그 주소입니다. `canonicalUrl`에 외부 원문을 지정한 글은 사이트맵에서 제외됩니다. `updatedAt`은 본문을 실질적으로 수정한 날짜로, 발행일과 같거나 이후여야 합니다.

</details>

## 코드 탐색

- [`src/live.config.ts`](src/live.config.ts)와 [GitHub 로더](src/lib/github-posts-loader.ts)에서 원고 검증과 Markdown 조회·렌더링을 담당합니다.
- [`src/pages/`](src/pages/)에 홈, 글 목록과 본문, 태그, RSS, 사이트맵, 댓글·조회수 API가 있습니다.

<details>
<summary>배포와 운영</summary>

Vercel에서 Astro 프리셋으로 GitHub 저장소를 연결하고 필요한 환경 변수를 프로젝트 설정에 추가합니다. [`vercel.json`](vercel.json)은 `npm run build` 후 이전 정적 파일의 호환 경로를 추가합니다. Vercel은 앱의 JS·CSS·폰트·아이콘과 기본 공유 이미지를 제공하고, 게시글 이미지는 OCI CDN에서 제공합니다. 기존 공유 경로 `/og-default.png`는 새 기본 공유 이미지로 리디렉션합니다.

- **도메인** Vercel에 `blog.youngwon.me`를 추가하고 Cloudflare의 `blog` CNAME을 Vercel이 안내하는 대상으로 연결합니다. 프록시는 DNS only로 설정합니다. 도메인 변경 시 [`astro.config.mjs`](astro.config.mjs)와 [`src/lib/site.ts`](src/lib/site.ts)의 사이트 URL을 함께 갱신합니다.
- **검색 노출** Search Console에 [사이트맵](https://blog.youngwon.me/sitemap.xml)을 제출하고 [`robots.txt`](https://blog.youngwon.me/robots.txt), 대표 글의 canonical URL과 모바일 표시를 확인합니다.
- **Redis 전환** `BLOG_REDIS_REST_URL`과 `BLOG_REDIS_REST_TOKEN`을 함께 설정하면 기존 `UPSTASH_REDIS_REST_*` 쌍보다 우선합니다. 롤백을 위해 기존 값을 보존합니다. 전환 뒤 `GET /api/posts/<slug>/metrics`와 `GET /api/posts/<slug>/comments`로 집계값과 댓글을 읽을 수 있습니다.

</details>

<details>
<summary>댓글 데이터와 관리</summary>

조회수와 좋아요는 브라우저의 익명 식별자를 기준으로 글마다 한국 날짜 기준 하루 한 번씩 집계합니다. 댓글은 일반 텍스트로 표시합니다. 작성 빈도는 HMAC 처리한 식별자로 분당 한 번 제한하며 원본 IP는 Redis에 저장하지 않습니다. `COMMENT_HMAC_SECRET`을 교체하면 빈도 제한 식별자가 바뀝니다.

댓글 본문과 목록에는 TTL이 없습니다. 댓글을 보존하려면 Upstash의 eviction을 끕니다. `ZRANGE blog:post:<slug>:comments 0 -1 REV`와 `GET blog:comment:<comment-id>`로 삭제할 댓글을 확인하고 목록과 본문에서 함께 제거합니다.

```redis
ZREM blog:post:<slug>:comments <comment-id>
DEL blog:comment:<comment-id>
```

</details>

## 라이선스

사이트 코드는 [MIT 라이선스](LICENSE)를 따릅니다.

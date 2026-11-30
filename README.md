# kimbbob-home — kimbbob.xyz 안내 페이지

개발 중인 서비스들의 바로가기 · 사용 방법 · 시연 계정을 모은 정적 사이트. Cloudflare Workers(정적 파일 + 작은 Worker)로 올린다.
PC 가 꺼져 있어도 안내 페이지는 열리고, 각 서비스가 지금 열리는지는 `/api/status` 로 30초마다 확인해 카드에 표시한다.

| 경로 | 내용 |
| --- | --- |
| `public/index.html` | 첫 화면 (서비스 카드, 상태, 시연 계정) |
| `public/guides/*.html` | 서비스별 상세 사용 방법 |
| `public/assets/` | 공통 CSS·JS (상태 표시, 계정 복사 버튼, 목차 자동 생성) |
| `src/index.js` | `/api/status` (서비스 확인 주소는 맨 위 `CHECKS`) |
| `wrangler.jsonc` | Worker 설정. 사용자 지정 도메인 `kimbbob.xyz` |

## 올리기

`deploy.bat` 더블클릭. 처음 한 번은 이 폴더에 wrangler 를 설치(`npm ci`)하고, 이후에는 바로 `wrangler deploy` 한다. 바꾼 뒤 다시 실행하면 바로 반영된다.

wrangler 는 `package.json` 에 버전을 고정해 이 폴더에만 설치한다 (다른 프로젝트 폴더에 기대지 않음). 작업 규칙은 `CLAUDE.md` 참고.

## 시연 계정 관리

| 서비스 | 계정 | 되돌리는 법 |
| --- | --- | --- |
| 재고관리 | DEMO / viewer / Demo-2026-View (조회 전용) | 관리 화면(svc)의 "재고관리 시연 데이터 (DEMO)" 시작 → 비밀번호·잠금이 되돌아간다 |
| 술장터 | *@test.local / test1234 | 서버를 끄고 `alcohal-shop-01\db\reset-db.sql` 실행, `server\data\` 삭제 → 다시 켜면 시범 데이터가 새로 들어간다 |
| 채용정보 | 각자 이메일 | — |

계정이나 비밀번호를 바꾸면 `public/index.html` 과 해당 `guides/*.html` 을 같이 고친다.

## 공개 목록에 넣지 않은 것

- 관리 화면 `svc.kimbbob.xyz` (Cloudflare Access 로 잠김)
- 술장터 API 서버(soolb) — 화면(sool)이 `/api` 로 대신 부른다
- 영수증 SaaS(rcpts) — 공개 전 `.env` 의 `DEV_LOGIN=0`, `BASE_URL=https://…`, 구글 OAuth 설정 필요

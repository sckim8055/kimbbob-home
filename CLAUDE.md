# kimbbob-home — 작업 안내 (전용 세션용)

kimbbob.xyz 안내 페이지. 개발 중인 서비스들의 바로가기·사용 방법·시연 계정을 모은 정적 사이트를 Cloudflare Worker(`kimbbob-home`)로 올린다.
처음에는 서비스 관리(svc) 세션에서 만들었고, 2026-11-30부터 이 폴더 전용 세션에서 관리한다.

## 구조
| 경로 | 내용 |
| --- | --- |
| `public/index.html` | 첫 화면 (서비스 카드, 상태 표시, 시연 계정) |
| `public/guides/*.html` | 서비스별 상세 사용 방법 (tsp, stck, sool, recruit, receipt, sca) |
| `public/assets/site.css`, `site.js` | 공통 스타일, 상태 표시·계정 복사·목차 자동 생성 |
| `public/404.html` | 없는 주소 |
| `src/index.js` | Worker. `/api/status` 가 `CHECKS` 의 주소를 확인해 30초 캐시로 돌려줌. 나머지는 정적 파일 |
| `wrangler.jsonc` | Worker 설정. 사용자 지정 도메인 `kimbbob.xyz` |
| `package.json` / `package-lock.json` | wrangler 를 이 폴더에 직접 설치 (다른 프로젝트에 기대지 않음) |
| `deploy.bat` | 배포. 처음 실행 때 `npm ci` 로 wrangler 설치 후 `wrangler deploy` |

## 배포
- 사용자가 PC 에서 `deploy.bat` 을 더블클릭한다 (Cloudflare 로그인은 wrangler 가 브라우저로 처리).
- node 는 `F:\works\node-v26.13.1-win-x64` 를 쓴다. `deploy.bat` 은 ASCII + CRLF 로 유지할 것 (UTF-8/LF 면 cmd 에서 깨짐).

## 지켜야 할 것
- **이 페이지는 공개된다.** 시연 계정만 싣는다. 실제 고객 데이터(VOLVOL·SOLSOL 등), TSP 쓰기 비밀번호, `.env` 값은 절대 싣지 않는다.
- **각 서비스의 코드는 고치지 않는다.** 서비스 주소·계정·기능 설명이 바뀌면 그 프로젝트 세션이나 svc 세션에서 확인한 내용을 반영만 한다.
- 계정·비밀번호를 바꾸면 `public/index.html` 과 해당 `guides/*.html` 을 같이 고친다.
- 카드의 배지는 고정 표시(예: "PC에서 실행")와 실시간 상태(`/api/status`)를 구분한다. 고정 표시가 실시간 상태처럼 보이면 안 된다.
- 공개 목록에 넣지 않는 것: 관리 화면 `svc.kimbbob.xyz`, 술장터 API(soolb), 영수증 SaaS(rcpts, 공개 준비 전).
- 사용자는 문제·오류를 그대로, 안 되는 것은 안 된다고 명확히 듣기를 원한다. 답변은 한국어.

## Git (F: 드라이브는 exFAT)
- GitHub `sckim8055/kimbbob-home` (비공개) 가 기준본.
- 소유권이 없어 `git -c safe.directory=*` 를 붙여야 한다.
- 원격 작업 도구(device VM)에서는 `.git/*.lock` 을 지울 수 없어 커밋 후 git 이 멈출 수 있다 → 삭제 권한을 받거나 lock 을 다른 이름으로 옮긴다. push 는 Windows 쪽 git 으로 한다.

## 관련 상태 (2026-11-30)
- `CHECKS.recruit` 의 recruit.kimbbob.xyz 는 아직 Cloudflare Worker(recruit-test). Recruit 가 T-19 로 PC(Node + PostgreSQL)에서 돌게 바뀌어 도메인을 터널로 옮길지 결정 대기 중. 옮기면 주석과 `recruit-dev` 항목, `guides/recruit.html` 을 정리한다.
- 계획 중인 작업 (사용자 승인 대기): ① 카드마다 화면 미리보기(시연 계정으로 찍은 스크린샷, 슬라이드) ② 짧은 동작 영상(술장터부터) ③ 첫 화면 재구성(큰 카드 + "30초 체험" 3단계). 그림·영상은 `public/assets/` 아래에 두고 용량은 영상 1~2MB 이내.

# easy-shop-app

가게 사장님을 위한 초간단 업무 도구(웹 앱 · PWA)를 모아 둔 공간입니다.

- 스토어 설치 없이 홈 화면에 추가해 앱처럼 사용
- 월 이용료 없음
- 입력한 데이터는 서버로 보내지 않고 사용자 폰 안에만 저장

## 주소

| 페이지 | 주소 |
| --- | --- |
| 맞춤 앱 소개 (무료 체험 3종 안내) | https://easy-shop-app.github.io/ |
| 시장말 계산기 | https://easy-shop-app.github.io/market-calc/ |
| 말로 쓰는 거래 장부 | https://easy-shop-app.github.io/ledger/ |
| 에어컨 간이세무 도우미 | https://easy-shop-app.github.io/ac-tax/ |
| 엄반장 에어컨 플러스 (대구·구미·경산 에어컨 출장 소개·견적) | https://easy-shop-app.github.io/eom-ac/ |

## 폴더 구성

- `index.html` — 소개 페이지 (무료 체험 3종 링크·가격 예시·FAQ·문의 문구 복사)
- `market-calc/` — 시장말 계산기 PWA (`index.html`, `manifest.webmanifest`, `sw.js`, 아이콘)
- `ledger/` — 말로 쓰는 거래 장부 PWA (`index.html`, `manifest.webmanifest`, `sw.js`, 아이콘)
- `ac-tax/` — 에어컨 간이세무 도우미 PWA (`index.html`, `manifest.webmanifest`, `sw.js`, 아이콘)
- `eom-ac/` — 엄반장 에어컨 플러스 소개·견적 페이지 (`index.html`, `llms.txt`, `og-image.png`) — AI 검색·검색엔진 최적화(JSON-LD, FAQ, 평균 참고 기준가)
- `robots.txt`, `sitemap.xml` — 검색·AI 크롤러 허용 및 전체 페이지 주소 안내

각 앱은 폴더별로 서비스 워커 범위(`/market-calc/`, `/ledger/`, `/ac-tax/`)와 오프라인 캐시를 따로 가집니다.

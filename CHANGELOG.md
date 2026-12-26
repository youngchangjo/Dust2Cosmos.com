## 2026-12-26 — 우주먼지 키즈 소개 페이지

- /kids/에 키즈 앱 소개 페이지를 준비했습니다. 이야기 17편과 과학 놀이터 10곳, 무료 범위, 보호자 안내, 자주 묻는 질문, 출처를 담았고 실제 앱 화면 네 장을 씁니다. 원본은 키즈 저장소의 website/이며 export.cjs로 만듭니다.
- 호스팅이 /kids에서도 같은 페이지를 보여 주므로 모든 경로를 맨 위 주소부터 적었습니다. 방문 분석 도구는 넣지 않았고, 그림 기록 파일은 공개하지 않습니다.
- 처리방침 페이지 머리의 이름을 누르면 소개 페이지로 갑니다.
- 앱이 아직 공개 전이라 다운로드 단추와 가격은 없고, 첫 화면과 사이트맵에도 연결하지 않았습니다.

## 2026-12-25 — 3.5 소개와 기기 화면 겹침 수정

- 첫 화면과 새 구역 "곧 만날 3.5"에 우주먼지가 되는 순간, 우주에서 땅까지 내려가기, 실제 지형 비행, 우주 질주, 하늘 달력과 일식, 오늘·태어난 날·쉬는 우주·위젯을 넣었습니다. 이미지는 3.5 빌드가 직접 렌더한 화면이고 지도 출처(Copernicus, EOxCloudless)를 함께 적었습니다.
- 3.5는 아직 판매 전이라 "출시 예정"으로 적고, 검색 엔진용 정보(제목·설명·정형 데이터)는 지금 공개된 버전 기준으로 두었습니다. 출시되면 content/site.mjs의 release.status를 "available"로, current를 "3.5"로 바꾸고 다시 빌드하면 문구가 한 번에 바뀝니다.
- "지금 앱에서" 구역에 3.3의 「그 장면, 진짜라면」 열두 편과 아폴로 13을 더해 우주 체험 32가지로 정리했습니다. 태양계 직접 비행 소개는 3.5에서 대신하는 우주 질주로 바꿨습니다.
- 수정: 9월 24일부터 iPhone 화면이 구역 전체를 덮어 iPad 화면과 아래 글을 가리던 오류를 고치고, 기기 화면을 새로 찍었습니다. 공유 카드의 "3.0" 표기와 지원 페이지의 "3.0 출시 준비 중" 안내도 지웠습니다.
- /assets/app-notices-v1.json과 /assets/spaceflight-access-v1.json을 앱 3.5의 파일과 같게 했습니다. 3.5 공지는 앱 3.5부터만 보이고, 이전 앱은 모르는 항목을 무시합니다.

## 2026-12-25 — 우주먼지 키즈 처리방침에 탐험 수첩 추가

- 앱에 새로 들어간 탐험 수첩을 기기에만 저장되는 항목과 지울 수 있는 항목에 적었습니다. 본문은 앱 안 처리방침 화면과 같습니다. 정적 검사 330/330.

## 2026-12-24 — 우주먼지 키즈 개인정보 처리방침

- /kids/privacy/에 출시 준비 중인 우주먼지 키즈의 처리방침을 올렸습니다. 본문은 앱 안 처리방침 화면과 같습니다. 이 페이지에는 Vercel·Google 방문 분석을 넣지 않았습니다.
- 배포 목록(scripts/build-deploy.mjs)에 kids 폴더를 더했습니다. 앱이 공개되기 전이라 첫 화면과 사이트맵에는 연결하지 않았습니다.

## 2026-12-24 — 개인정보 안내에 3.5 사용 통계 추가

- /privacy/의 앱 사용 통계 항목에 3.5부터 더해지는 내용을 영어와 한국어로 적었습니다: 체험을 본 시간과 완주 여부, 메뉴에서 연 기능, 오늘의 우주, 하늘 알림, 위젯, 마친 공유의 종류. 정해진 이름과 숫자만 담기며 설정에서 끌 수 있다고 밝혔습니다.
- 앱 저장소(codex/3.5-descent)의 AppTelemetry.swift 이벤트 목록과 대조했습니다. 3.5는 아직 공개 전이라 "3.5부터"로 적었습니다. 정적 검사 330/330.

## 2026-12-13 — 3.3 공지와 새 장면 무료 범위 (게시)

- /assets/app-notices-v1.json에 3.3 공지(scenes-33-2026-11, '그 장면, 진짜라면')를 더했습니다. 앱 3.3 이상에서만 보이고(minimumAppVersion 3.3), 3.2·3.2.1 사용자는 지금처럼 3.2 공지를 봅니다. 무료 본문은 '다른 장면은 10초씩 무료로 맛볼 수 있어요', 머리 영상은 소행성 진로 바꾸기·아폴로 13·블랙홀·태양 폭풍, 9개 언어. 기존 3.2 공지 두 개는 그대로입니다.
- /assets/spaceflight-access-v1.json에 3.3 장면 열두 편을 더했습니다(소행성 진로 바꾸기 무료, 나머지 Pro). 3.2.x 앱은 모르는 이름을 무시합니다.
- 두 파일은 앱 저장소(codex/3.3)의 Resources/Data 파일과 바이트 단위로 같습니다.

## 2026-11-16 — 3.2 출시 상태 반영

- 한국·미국 App Store 공개 상태에 맞춰 한국어·영어 첫 화면, FAQ, 하단 안내를 출시 완료로 갱신했습니다.
- 현재 버전, llms.txt, 사이트맵 갱신일과 정적 검사를 일치시켰습니다. 레이아웃·가격·앱 원격 설정은 변경하지 않았습니다.

## 2026-11-09 — 3.2 우주 체험 소개와 SEO 갱신

- 첫 화면과 메타데이터를 3.2 중심으로 바꿨습니다. 제목은 영문 "Dust to Cosmos: 3D Space App — Moon Landing, ISS & Mars", 한국어 "우주먼지 — 달 착륙·ISS·화성을 직접 체험하는 3D 우주 앱"입니다. H1은 앱 이름, 설명문은 달 착륙·ISS·화성과 무료 시작·한 번 구매 Pro를 담습니다.
- 새 섹션 "New in 3.2 · Be there"를 맨 앞에 넣었습니다. 아폴로 11호와 달, 새턴 V, ISS·허블·크루 드래곤, 화성 4개 카드에 3.2 빌드가 직접 렌더한 화면(예고편 프레임, WebP 640/1280)을 씁니다. 무료 미리보기와 하루 1회 직접 착륙 규칙을 함께 적었습니다.
- 3.0 "출시 예정" 문구를 정리하고 3.1 다큐·사진 체험, 가족 공유, 무료 범위(아폴로 11호 착륙·다큐 1편·지구돋이·창백한 푸른 점)를 반영했습니다. FAQ에 "아폴로 11호 착륙은 무료인가요?"를 더하고 앱 이름(Space Explorer)과 App Store 주소를 고쳤습니다.
- 정형 데이터: SoftwareApplication에 다른 이름·기능 목록·스크린샷을 더했습니다. 기존 원칙대로 가격·버전·FAQPage는 넣지 않았습니다. llms.txt에 3.2 섹션을 생성하고 사이트맵 lastmod를 11/09로 갱신했습니다.
- 앱 3.2가 읽는 원격 파일 게시: /assets/app-notices-v1.json(할인 없는 사과·3.2 소개 공지, 앱 번들과 같은 파일), /assets/spaceflight-access-v1.json(아폴로 11호 무료, 나머지 Pro). no-store 캐시 헤더. 할인 파일(pro-campaign-v2.json)은 올리지 않았습니다.
- 정적 검사 330/330(버전 확인 항목을 3.0→3.2로 수정). headless Chrome으로 영문·한국어 1440px, 한국어 500px를 캡처해 확인했습니다.

## 2026-09-25 — 3.0 출시 혜택 종료일 확정

- 2026-10-12 00:00 UTC (한국 09:00) 종료를 공개 캠페인 설정에 반영. 기간 한정 문구와 출시 준비 중 안내를 유지합니다.
- ASC 175개 지역, 현재/예정 가격 350개 구간 조회값과 일치하는 금액을 사용합니다. 한국 9,900→14,900원 / 미국 $6.99→$9.99. Apple 지역별 전환 때문에 실제 정상가 적용은 홍보 종료 이후 가장 가까운 일정입니다.
- 네이티브 결제가는 StoreKit 기준이며 이 JSON은 마케팅 표시용입니다. 4개 캠페인 검사 및 정적 검사 290/290 통과.

## 2026-09-25 — Editorial laurel artwork

- Replace the stretched laurel drawing with an ImageGen botanical silhouette, reused by the nine-language App Store first screenshot. Preserve Gmarket Sans and the existing editorial-selection wording.
- Keep branch proportions and full stem tips on mobile and desktop. Korean/English at 375/768/1440px verified; static checks 288/288. Production deployment 6651066126 succeeded; English/Korean HTML, CSS and artwork hashes match the deployed files.

## 2026-09-24 · 운영 홈페이지 글꼴 및 선정 영역

- 모든 페이지에 Gmarket Sans Medium/Bold 자체 호스팅. 본문·제목·버튼·캐나다 Hot This Week 선정 영역을 통일하고 두 월계관 크기와 정렬 개선.
- 한·영 390/768/1440px 6개 조합 글꼴·넘침 검사, 정적 276/276 통과. 실제 도메인 모바일 한글/데스크톱 영어 시각 확인 및 HTML/CSS/폰트 8개 파일 대조.
- 기존 main 배포 이력을 병합하여 네이버 인증·웹 통계·매니페스트·404 유지. Vercel public 출력 경로 오류를 dist 명시와 공개 파일 allowlist로 수정. Production 배포 6634678546 성공.
- 홈페이지는 예정된 3.0 소개이며 앱 심사 제출/공개 출시는 별도.

# Changelog

## 2026-09-24 — Gmarket Sans and balanced editorial laurels

- Self-host Gmarket Sans Medium and Bold across both homepages and shared support/privacy styles.
- Give US and Canada editorial placements equal columns, readable links and a consistent bold title; remove inherited narrow/flex wrapping.
- Verified six language/viewport combinations at 390, 768 and 1440px, font loading, no horizontal overflow and representative native browser captures.
- User authorized production website and App Store 3.0 metadata/screenshot updates; publishing verification is in progress.

## 2026-09-08 — first arrival and visual refinement

Status: `verified_local`; no deployment, release or push.

- Keep the same Earth at first entry: capture the production shader's first frame and share its CSS geometry with WebGL instead of replacing a different generated planet.
- Remove the line above the hero title, raise small copy to 14px and body text to 16–17px, and make the July 2026 Best New Apps and Updates selection prominent.
- Replace CSS device frames with a generated photographic iPad/iPhone composition; remove decorative exploration SVGs and replace the line-art globe with labeled generated lunar artwork.
- Preserve replaceable media, prompts, source credits, both languages and upcoming release status.
- Verify 248 static checks, 38 browser checks, 9 Earth behavior checks, and 11 arrival/type/layout checks; automated accessibility has no known violations.

## 2026-09-08 — featuring month recovered

Status: local follow-up; no deployment or push.

- Recover the original July 4, 2026 investigation output through Codex session metadata and preserve a byte-identical copy with provenance.
- Add July 2026 and distinguish US Best New Apps and Updates from Canada Hot This Week, both on iPhone/iPad. July 4 is a verification date, not a proven first day.
- Synchronize English/Korean recognition and FAQ, the factual machine summary and evidence documents.
- Recheck 234 static assertions and six localized recognition/FAQ/layout/accessibility cases; refresh the relevant captures. Renderer code is unchanged.

## 2026-09-08 — 3.0 landing refresh

Status: `verified_local`; user visual review pending. No deployment, release, App Store write or push.

- Replace the former 2.0 landing with a dark-only upcoming 3.0 presentation in independently crawlable English and Korean pages.
- Add an actual slowly rotating WebGL Earth, surface/cloud/night/ocean/normal maps, atmosphere and cloud shadows; pause, visibility and reduced-motion handling; generated-image fallback.
- Add generated, labeled and replaceable iPad/iPhone UI previews, a virtual Voyage image and localized sharing cards. Preserve prompts, hashes and map licensing.
- Expand iPad, single Pro, current combined 3.0 journeys, scientific provenance and FAQ content. Include historical US/Canada App Store editorial recognition without an unverified month.
- Add canonical/hreflang, entity JSON-LD, sitemap, social metadata, image optimization and an optional factual `llms.txt`.
- Local validation: 234 static checks, 38 browser checks and 9 hardware-rendered 3D behavior checks pass. Automated accessibility reports contain no known violations; full physical-device/VoiceOver and field search/performance results are separate.

Evidence: `docs/phase_reports/phase_landing_3_0_validation_report.md` and `phase_landing_3_0_visual_report.html`. Existing unrelated files are outside the website change set.

## 2026-09-25 — Pro launch campaign preparation

- Added a shared, initially disabled JSON campaign endpoint and server-time-bound offer display in the existing Pro section. The site names the applicable storefront and directs customers to the app for actual StoreKit pricing.
- No launch dates, active discount or App Store price changes are published. The configuration disables caching; expiry, unavailable data and background return are covered.
- Preserved Gmarket Sans and neutral page styling; updated the existing Earth/Sun preview copy to one minute.
- Validation: campaign/DOM tests 4/4 and static page/resource checks 290/290. Uses the existing GitHub to Vercel deployment; no new project, account or credentials.

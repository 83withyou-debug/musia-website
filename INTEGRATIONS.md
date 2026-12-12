# MUSIA — 실제 배포를 위한 외부 연동 체크리스트

현재 사이트는 **화면·주문 흐름·유효성 검사·플레이어 UI까지 완성**된 상태입니다.
아래 항목은 외부 서비스가 필요해서 아직 연결하지 않았고, 화면에서도 "연동 전"으로 표시됩니다.
(`src/config/site.ts` 의 `showDevNotices: true` 상태에서 점선 안내 박스로 보임)

## 🔴 오픈 전 필수

| # | 항목 | 현재 상태 | 해야 할 일 | 수정 위치 |
|---|------|----------|-----------|-----------|
| 1 | **주문 데이터 저장** | 제출해도 저장·전송 안 됨. "아직 접수되지 않았습니다" 화면 + 주문서 복사 제공 | 백엔드 API 또는 노코드(Google Sheets+Apps Script, Airtable, Supabase, Formspree 등) 준비 → POST 받아 `{ orderId }` 반환 | `site.ts` → `integrations.orderApi = true`, `orderApiEndpoint` / `src/lib/order.ts` → `submitOrder` |
| 2 | **주문 알림** | 없음 | 주문 접수 시 운영자에게 이메일/카카오 알림톡/슬랙 발송 (백엔드에서 처리) | 백엔드 |
| 3 | **결제** | "결제 연동 전" 표시만 | PG 가입(토스페이먼츠·포트원·나이스페이 등) → 확인 단계 뒤 결제창 호출 → 결제 승인은 반드시 서버에서 검증 | `src/pages/Order.tsx` 5단계, `site.ts` → `integrations.payment` |
| 4 | **연락처** | ✅ 인스타그램 DM만 사용 (@musiaofficialpro). 이메일·카카오톡은 운영자 결정으로 미표시 | 필요해지면 값만 입력하면 자동 표시 | `site.ts` → `contact` |
| 5 | **사업자 정보** | 운영자 결정으로 표시하지 않음 (값이 비어 있으면 푸터에 나오지 않음) | 온라인 판매 시 전자상거래법상 표기 의무가 있으니 필요해지면 입력 | `site.ts` → `business` |
| 6 | **이용약관 · 개인정보처리방침** | 주문서 안 요약 문구만 있음 | 실제 문서 작성 후 별도 페이지/링크 추가, 주문서 동의 문구 교체 (보유기간 등) | `Order.tsx` 개인정보 안내 |
| 7 | **가격 정책** | ✅ VAT 별도, 상품별 사용 범위 확정 | — | `site.ts` → `pricing`, `src/data/pricing.ts` |
| 8 | **FAQ 확정** | ✅ 10개 모두 확정 | — | `src/data/content.ts` |
| 9 | **샘플 음원** | ✅ 6곡 등록 완료 | 곡 추가 시 `public/audio/` + `portfolio.ts` | `src/data/portfolio.ts` |
| 10 | **도메인 · SEO** | canonical/og:url/og:image 주석 처리 | 도메인 연결 후 `index.html` 주석 해제, OG 이미지(1200×630) 제작, `robots.txt` Sitemap 경로 | `index.html`, `public/robots.txt` |

배포 직전 `site.ts` 의 `showDevNotices` 를 `false` 로 바꾸세요. (배포 절차: `HANDOVER.md`)

## 🟡 있으면 좋은 것

- **문의 폼 전송 API** — 현재 기업 문의는 메일 앱 열기(mailto) 또는 복사. Resend/EmailJS/Formspree 연동 시 `integrations.contactForm = true` 후 `Contact.tsx` 의 `onSubmit` 수정
- **파일 첨부** — 참고 음원·사진 업로드 (S3/Cloudflare R2/Supabase Storage). 현재는 링크 입력으로 대체
- **분석 도구** — GA4, 네이버 애널리틱스, 메타 픽셀 (`index.html` 에 스크립트 추가)
- **네이버 서치어드바이저 / 구글 서치콘솔** 사이트 등록
- **주문 관리자 화면** — 접수 목록, 진행 상태, 결과물 전달
- **카카오톡 채널 버튼** — 현재 링크 방식. 필요 시 카카오 SDK 채팅 버튼으로 교체

## 라우팅 & SEO 참고

현재는 해시 라우팅(`/#price`)이라 어떤 정적 호스팅에서도 새로고침·공유가 안전합니다.
검색 노출을 더 강화하려면:
1. `src/lib/router.tsx` 를 History API(`/price`) 방식으로 바꾸고, 호스팅에 SPA fallback(모든 경로 → index.html) 설정
2. 또는 Next.js / vite-plugin-ssg 등으로 페이지별 사전 렌더링

## 주문 API 요청 형식 (참고)

`POST {orderApiEndpoint}` · `Content-Type: application/json`

```json
{
  "name": "", "phone": "", "email": "",
  "customerType": "personal | business",
  "productId": "my-song | love-memory | special-moment | signature | brand-song | content-music | brand-signature",
  "purpose": "", "genres": [], "moods": [], "length": "",
  "lyrics": "create | own | none", "story": "", "mustInclude": "", "reference": "",
  "commercial": "no | sns | yes | unsure", "dueDate": "YYYY-MM-DD",
  "privacyAgree": true, "submittedAt": "ISO 8601"
}
```
응답: `200 { "orderId": "MUSIA-0001" }` → 접수 완료 화면 표시. 그 외 → 오류 화면(주문서 복사 제공).
**서버에서 반드시 다시 검증**하세요 (클라이언트 검증은 우회 가능).

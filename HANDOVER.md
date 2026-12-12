# MUSIA 홈페이지 인수인계서

최종 정리: 2026-12-12 · **Vercel 배포 완료** → https://musia-website.vercel.app

---

## 1. 한눈에 보기

| 항목 | 상태 |
|---|---|
| 홈페이지 9개 페이지 | ✅ 완성 (HOME · ABOUT · PERSONAL · BUSINESS · PORTFOLIO · PRICE · ORDER · FAQ · CONTACT) |
| 샘플 음원 6곡 | ✅ 등록·재생 확인 |
| 가격 · VAT · 사용 범위 | ✅ 확정 (VAT 별도) |
| FAQ 10개 | ✅ 모두 확정 |
| 문의 창구 | ✅ 인스타그램 DM만 (@musiaofficialpro) |
| 주문 접수 | ⚠️ 자동 접수 미연결 — 고객이 주문서 복사 후 DM 전송 |
| 결제 | ⚠️ 미연결 |
| Vercel 배포 | ✅ https://musia-website.vercel.app (GitHub `main`에 올리면 자동 재배포) |

## 2. 결과물 위치

- **실제 사이트:** https://musia-website.vercel.app
- **GitHub 저장소:** https://github.com/83withyou-debug/musia-website (Vercel 프로젝트 `musia-website`, 팀 meme)

- **소스 코드:** `musia-website.zip` (이 채팅에서 받은 최신본) — 압축 풀면 `musia/` 폴더
- **최신 미리보기 (비공개):** https://claude.ai/artifact/JCeBotaQ5Vdr93kvJc2zkU
- **예전 미리보기 (공개 중 · 옛 버전, 러브송 1곡만):** https://claude.ai/artifact/V8t6Ab6i3xpQM3YgCq47KB → 비공개로 돌리거나 삭제 권장
- **인스타 프로필 시안 A·B·C:** https://claude.ai/artifact/CUh8yFcUFpXboLYMx5m1L4 (아직 선택 전, A 추천)
- **인스타 피드 이미지 캔버스:** https://claude.ai/artifact/E6sV19Ygd88qW8AfdBJZ9c (6장 중 2장 완성 — 브랜드 소개, 서비스)
- **외부 연동 체크리스트:** 프로젝트 문서 `claude/MUSIA-외부연동-체크리스트.md` / 소스의 `INTEGRATIONS.md`

## 3. 기술 구조

- Vite 7 · React 19 · TypeScript · Tailwind CSS v4 (런타임 의존성은 react, react-dom뿐)
- 해시 라우팅(`/#price` 등) → 서버 설정 없이 어떤 정적 호스팅에서도 새로고침·공유 가능
- 고칠 곳:
  - `src/config/site.ts` — 연락처, VAT, 연동 스위치, 안내 배지(`showDevNotices`)
  - `src/data/` — 서비스, 가격, 포트폴리오(음원), FAQ, 주문서 선택지
  - `public/audio/` — 음원 파일

## 4. 확정된 운영 결정 (바꾸지 말 것)

- 가격 **VAT 별도** · 제공 파일 **MP3만**
- 환불: 제작 전 100% · 착수 후 초안 전달 전 50% · 초안 전달 후 불가
- 추가 수정: 회당 1만~3만 원 · 전면 변경은 신규 제작
- 사용 범위: 개인 상품은 유튜브·인스타 업로드 가능(비독점), 수익화는 별도 문의/추가 옵션 · 기업은 계약 시 협의
- **사업자 정보 · 이메일 · 카카오톡 채널은 사이트에 넣지 않음** (운영자 결정)
- 인스타그램: https://www.instagram.com/musiaofficialpro/

## 5. 샘플 음원 6곡

| 카테고리 | 제목 | 파일 | 길이 |
|---|---|---|---|
| LOVE SONG | 첫 번째 봄 (감성적인 R&B/발라드 스타일의 러브송) | first-spring.mp3 | 2:42 |
| POP | Hello, New Me | hello-new-me.mp3 | 3:01 |
| BALLAD | 엄마의 계절 | moms-season.mp3 | 2:46 |
| R&B | Late Night Talk | late-night-talk.mp3 | 3:01 |
| BRAND SONG | Morning Roast | brand-song.mp3 | 1:02 |
| BACKGROUND MUSIC | Before the City Wakes | before-the-city-wakes.mp3 | 2:59 |

모두 Gemini로 제작한 샘플 곡이며 사이트에 "(샘플 곡)"으로 표시됨. R&B·브랜드송의 제목/장르는 예시값 — 실제와 다르면 `src/data/portfolio.ts`에서 수정.

## 6. Vercel 배포 순서

### 배포 전 (1분)
1. `src/config/site.ts`에서 `showDevNotices: true` → **`false`** (점선 "연동 필요" 안내가 방문자에게 안 보이게. 꺼도 주문 화면은 "아직 접수되지 않음"을 정직하게 안내함)

### 방법 A — GitHub 연결 (추천: 이후 수정이 자동 배포됨)
1. GitHub에 새 저장소를 만들고 `musia/` 폴더 내용을 올림 (`node_modules`, `dist`는 제외 — `.gitignore` 포함됨)
2. vercel.com → Add New → Project → 저장소 Import
3. 설정은 자동 인식됨: Framework **Vite** · Build `npm run build` · Output `dist`
4. Deploy

### 방법 B — Vercel CLI
```bash
cd musia
npm install
npm run build      # 로컬에서 먼저 확인
npx vercel         # 첫 배포 (미리보기)
npx vercel --prod  # 실제 배포
```

### ⚠️ 첫 빌드 주의
작업 환경이 오프라인이라 `npm install` / `vite build`는 아직 실제로 돌려보지 못함 (같은 소스를 다른 도구로 묶어 미리보기·재생·주문 흐름은 검증 완료). **첫 빌드가 실패하면 Vercel 빌드 로그를 다음 창에 붙여 넣으면 바로 수정 가능.**

### 배포 후
1. 사이트 주소 확인 → 인스타그램 프로필 링크에 등록
2. 도메인 연결 시 `index.html`의 canonical / og:url / og:image 주석 해제, `public/robots.txt` Sitemap 경로 입력
3. OG 이미지(1200×630) 제작해 `public/`에 추가 (카톡·인스타 링크 미리보기용)
4. 휴대폰으로 메뉴 · 음원 재생 · 주문서 끝까지 한 번 눌러보기

## 7. 남은 작업 (우선순위)

1. ~~Vercel 배포~~ ✅ 완료 (안내 배지 `showDevNotices: false` 적용됨)
2. **주문 자동 접수** — 구글 시트 연동 추천(서버 없이 가능). `site.ts`의 `integrations.orderApi`, `orderApiEndpoint` + `src/lib/order.ts`의 `submitOrder`
3. 인스타 프로필 시안 선택 (A·B·C)
4. 인스타 피드 이미지 나머지 4장 (제작 과정 · 가격 · 샘플 곡 · 주문 안내) — 또는 GPT 프롬프트 12장 세트 사용
5. 결제(PG) 연동 — 전자상거래법상 온라인 결제 시 사업자 정보 표시 의무가 생기므로 그때 다시 결정
6. 이용약관 · 개인정보처리방침 전문 (현재 주문서에 요약만 있음)

## 8. 새 창에서 시작할 때 붙여 넣을 문장

```
MUSIA 홈페이지 이어서 작업할게. 프로젝트 문서 'MUSIA-인수인계서'를 먼저 읽어 줘.
첨부한 musia-website.zip이 최신 소스야. 사이트는 https://musia-website.vercel.app 에 배포되어 있어.
```

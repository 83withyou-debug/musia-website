# MUSIA 공식 홈페이지

YOUR STORY, YOUR SOUND. — AI 맞춤 음악 제작 스튜디오 MUSIA(뮤지아)의 상업용 웹사이트

**Vite · React 19 · TypeScript · Tailwind CSS v4** / 외부 UI·라우터 라이브러리 없음

## 실행

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 생성 → Vercel, Netlify, Cloudflare Pages 등에 업로드
```

## 폴더 구조

```
src/
├─ config/site.ts        ★ 연락처 · SNS · 사업자 정보 · VAT · 연동 스위치 (운영자 설정)
├─ data/                 ★ 교체하기 쉬운 콘텐츠
│  ├─ services.ts          서비스 카드, PERSONAL/BUSINESS 상세 내용
│  ├─ pricing.ts           상품·가격·구성·상업적 이용 범위
│  ├─ portfolio.ts         샘플 음원 목록 (audioSrc 비면 '음원 준비 중')
│  ├─ content.ts           제작 과정, FAQ, ABOUT 문구
│  └─ orderOptions.ts      주문서 선택지 (목적·장르·분위기·길이…)
├─ lib/
│  ├─ router.tsx           해시 라우터 (#about, #order …)
│  ├─ order.ts             주문 타입 · 단계별 유효성 검사 · 요약 · 전송(submitOrder)
│  └─ utils.ts             가격 포맷, SEO 훅, 안전한 저장소, 복사
├─ components/
│  ├─ layout/Layout.tsx    헤더(스크롤 고정 · 모바일 햄버거) · 푸터 · 본문 바로가기
│  ├─ ui/index.tsx         Button, SectionHeading, Reveal, SoundWave, Aurora, CoverArt, Accordion, DevNotice, PageHero
│  └─ music/TrackCard.tsx  실제 <audio> 기반 플레이어 (재생/일시정지 · 진행바 탐색 · 시간 · 동시재생 방지)
├─ pages/                HOME · ABOUT · PERSONAL · BUSINESS · PORTFOLIO · PRICE · ORDER · FAQ · CONTACT
└─ styles/index.css      디자인 토큰(@theme) · 애니메이션
```

## 이미지 교체

현재 이미지는 코드로 그린 생성형 아트(그라데이션 + 사운드웨이브)입니다. 실제 사진/커버로 바꾸려면
- 서비스 카드: `data/services.ts` 의 `image: '/images/xxx.jpg'`
- 앨범 커버: `data/portfolio.ts` 의 `coverSrc: '/covers/xxx.jpg'`
파일은 `public/` 아래에 넣으면 됩니다. 값이 없으면 자동으로 생성형 아트가 표시됩니다.

## 정직성 원칙 (구현됨)

- 음원이 없는 곡은 재생 버튼 비활성 + "음원 준비 중" — 가짜 재생 없음
- 주문 API 미연결 시 제출해도 "아직 접수되지 않았습니다"로 안내, 주문서 복사만 제공
- 연락처가 비어 있으면 버튼은 "채널 준비 중" — 임의 주소/번호 없음
- FAQ·가격 조건은 확정 전 문구, 운영자 확인 배지 표시

## 외부 연동

배포 전 필요한 항목은 **[INTEGRATIONS.md](./INTEGRATIONS.md)** 에 정리되어 있습니다.

## 접근성 · 성능

- 본문 바로가기, 키보드 포커스 표시, aria-expanded/aria-current/aria-invalid, 오류 메시지 role=alert
- 플레이어 진행바 키보드 탐색(←/→ 5초), `prefers-reduced-motion` 시 모든 애니메이션 정지
- 이미지 0장(SVG 생성), 런타임 의존성은 react/react-dom 뿐

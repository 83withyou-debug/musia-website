/** 주문서 선택지 — 자유롭게 추가/수정하세요. */
export const purposeOptions = {
  personal: ['나를 위한 노래', '연인 고백 · 기념일', '프러포즈', '생일 축하', '부모님 · 가족 헌정', '결혼식 · 축가', '친구 · 동료 선물', '추모 · 기억', '기타'],
  business: ['브랜드 시그니처송', '매장 · 공간 음악', '광고 · 홍보 영상', '유튜브 · SNS 콘텐츠', '제품 · 서비스 테마송', '사내 행사', '기타'],
};

export const genreOptions = ['발라드', '팝', 'R&B', '어쿠스틱', '시티팝', '재즈', '록 · 밴드', '힙합', '시네마틱 · 오케스트라', '로파이 · 앰비언트', '잘 모르겠어요 (추천 받기)'];

export const moodOptions = ['따뜻한', '설레는', '감동적인', '밝고 경쾌한', '잔잔한', '몽환적인', '웅장한', '세련된', '그리운', '힘이 나는'];

export const lengthOptions = ['1분 내외 (숏폼 · 인트로)', '2분 내외', '3분 내외 (일반 노래 길이)', '4분 이상', '상담 후 결정'];

export const lyricsOptions = [
  { value: 'create', label: 'MUSIA가 가사를 제작' },
  { value: 'own', label: '직접 작성한 가사 사용' },
  { value: 'none', label: '가사 없는 연주곡' },
] as const;

export const commercialOptions = [
  { value: 'no', label: '개인 소장 · 선물용 (비상업)' },
  { value: 'sns', label: '개인 SNS · 유튜브 업로드' },
  { value: 'yes', label: '상업적 이용 (광고 · 매장 · 수익화 등)' },
  { value: 'unsure', label: '잘 모르겠어요 (상담 필요)' },
] as const;

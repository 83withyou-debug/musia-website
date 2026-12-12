/**
 * ─────────────────────────────────────────────────────────────
 *  MUSIA 사이트 설정 — 운영자가 수정하는 곳은 대부분 이 파일입니다.
 *  빈 문자열('')인 항목은 "아직 정해지지 않음"으로 취급되어
 *  화면에서 버튼이 '준비 중' 상태로 표시됩니다. (임의 값 금지)
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  brand: {
    name: 'MUSIA',
    nameKo: '뮤지아',
    type: 'AI MUSIC CREATION STUDIO',
    sloganEn: 'YOUR STORY, YOUR SOUND.',
    sloganKo: '당신의 이야기가 음악이 되는 곳.',
  },

  /** 실제 연락처가 확정되면 입력하세요. 비어 있으면 '준비 중'으로 표시됩니다. */
  contact: {
    email: '', // 예: hello@도메인
    businessEmail: '', // 기업 제휴 문의 전용 메일 (비우면 email 사용)
    instagramUrl: 'https://www.instagram.com/musiaofficialpro/',
    instagramHandle: '@musiaofficialpro',
    kakaoChannelUrl: '', // 카카오톡 채널 채팅 URL (예: https://pf.kakao.com/_xxxx/chat)
    phone: '',
  },

  /** 사업자 정보 — 통신판매업 표기에 필요. 확정 후 입력. */
  business: {
    companyName: '',
    ceo: '',
    registrationNumber: '',
    mailOrderNumber: '',
    address: '',
  },

  /** 가격 정책 — 확정 전에는 null 로 두면 '확정 예정' 문구가 표시됩니다. */
  pricing: {
    /** true: VAT 포함 / false: VAT 별도 / null: 미정 */
    vatIncluded: false as boolean | null,
    currency: 'KRW',
  },

  /**
   * 외부 연동 스위치. 실제 연동을 마친 항목만 true 로 바꾸세요.
   * false 인 기능은 화면에서 "연동 전"임을 명확히 표시합니다.
   */
  integrations: {
    orderApi: true, // 주문 데이터 저장 (백엔드 / Google Sheets / Airtable 등)
    payment: false, // 결제 (토스페이먼츠, 포트원 등)
    contactForm: false, // 문의 폼 전송 (이메일 발송 API 등)
    fileUpload: false, // 참고 음원/이미지 첨부
    analytics: false,
  },

  /** 주문 API 주소 — orderApi 를 true 로 바꿀 때 함께 입력 */
  orderApiEndpoint: 'https://script.google.com/macros/s/AKfycbwjUl32KQHd-0YmjCwmkUH5uveozZ1S3UcHGP-PUPAho90KoBwln3nWb3_hMR7zfaSaIA/exec',

  /**
   * 개발·준비 단계 표시. true 이면 '연동 필요', '운영자 확인 필요' 같은
   * 안내 배지가 화면에 보입니다. 정식 오픈 시 false 로 바꾸세요.
   * (false 여도 미연동 기능이 작동하는 척하지는 않습니다.)
   */
  showDevNotices: false,
};

export type Site = typeof site;

export const hasValue = (v: string | null | undefined): v is string => typeof v === 'string' && v.trim().length > 0;

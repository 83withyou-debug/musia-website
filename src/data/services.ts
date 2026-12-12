import type { RouteName } from '../lib/router';

/** 이미지 교체: image 에 실제 이미지 경로(/images/xxx.jpg)를 넣으면 생성형 아트 대신 표시됩니다. */
export interface Service {
  id: string;
  title: string;
  titleKo: string;
  tagline: string;
  description: string;
  route: RouteName;
  palette: [string, string, string];
  image?: string;
}

export const services: Service[] = [
  {
    id: 'personal',
    title: 'PERSONAL MUSIC',
    titleKo: '개인 맞춤 음악',
    tagline: '나만의 이야기로 만드는 세상에 하나뿐인 노래.',
    description: '나의 꿈, 지나온 시간, 오늘의 마음까지. 당신의 이야기를 가사와 멜로디로 옮깁니다.',
    route: 'personal',
    palette: ['#B9A5E8', '#F2C9D7', '#FAF8F5'],
  },
  {
    id: 'love',
    title: 'LOVE & MEMORY',
    titleKo: '연인·가족·친구에게',
    tagline: '연인, 가족, 친구에게 전하는 특별한 음악.',
    description: '고백, 기념일, 생일, 감사의 순간. 말로 다 하지 못한 마음을 한 곡의 노래로 전하세요.',
    route: 'personal',
    palette: ['#F2C9D7', '#E19AB4', '#B9A5E8'],
  },
  {
    id: 'brand',
    title: 'BRAND MUSIC',
    titleKo: '브랜드송·시그니처송',
    tagline: '기업, 매장, 제품의 정체성을 담은 브랜드송.',
    description: '브랜드가 가진 철학과 분위기를 기억에 남는 사운드로. 매장 음악부터 시그니처송까지.',
    route: 'business',
    palette: ['#292438', '#8F78D1', '#B9A5E8'],
  },
  {
    id: 'bgm',
    title: 'CONTENT BGM',
    titleKo: '영상 배경음악',
    tagline: '유튜브, 인스타그램, 광고 영상에 어울리는 배경음악.',
    description: '영상의 리듬과 감정선에 맞춘 배경음악. 채널의 색깔을 만드는 사운드를 제작합니다.',
    route: 'business',
    palette: ['#8F78D1', '#F2C9D7', '#292438'],
  },
];

/** PERSONAL MUSIC 상세 페이지 */
export const personalOccasions = [
  { title: '나에게 선물하는 노래', text: '나의 이야기, 다짐, 지나온 시간을 담은 단 하나의 테마곡.' },
  { title: '연인을 위한 고백 & 기념일', text: '처음 만난 날, 함께한 계절, 프러포즈의 순간을 노래로.' },
  { title: '가족을 위한 헌정곡', text: '부모님의 결혼기념일, 칠순·팔순, 아이의 탄생과 성장을 기록하는 음악.' },
  { title: '친구·동료에게 전하는 마음', text: '생일, 졸업, 결혼, 이별과 응원의 메시지를 담은 특별한 선물.' },
  { title: '추모와 기억', text: '잊고 싶지 않은 사람과 시간을 따뜻하게 기억하는 노래.' },
  { title: '이벤트 & 축가', text: '결혼식, 파티, 기념식에서 함께 듣는 우리만의 노래.' },
];

/** BUSINESS MUSIC 상세 페이지 */
export const businessUseCases = [
  { title: '브랜드 시그니처송', text: '브랜드의 철학과 메시지를 담아 고객이 기억하는 대표 사운드를 만듭니다.' },
  { title: '매장 · 공간 음악', text: '카페, 쇼룸, 호텔 등 공간의 분위기와 체류 경험을 설계하는 음악.' },
  { title: '광고 · 홍보 음악', text: '광고 영상, 캠페인, 런칭 행사를 위한 짧고 강렬한 음악.' },
  { title: '유튜브 · 인스타그램 BGM', text: '채널 인트로, 브이로그, 숏폼에 어울리는 맞춤 배경음악.' },
  { title: '제품 · 서비스 테마송', text: '신제품과 서비스의 특징을 쉽게 기억하게 만드는 테마송.' },
  { title: '사내 행사 · 기념 음악', text: '창립 기념, 시상식, 워크숍 등 조직의 순간을 위한 음악.' },
];

export const businessProcess = [
  '상담 및 브랜드 분석',
  '음악 방향·용도·사용 범위 협의',
  '견적 및 계약',
  '시안 제작 및 피드백',
  '최종 음원 및 라이선스 문서 전달',
];

/**
 * 가격표 데이터. 가격·구성 변경은 이 파일만 수정하면 됩니다.
 * commercialUse: 상업적 이용 범위. 확정 전에는 null → '확정 예정' 표시.
 */
export type CustomerType = 'personal' | 'business';

export interface Product {
  id: string;
  name: string;
  type: CustomerType;
  price: number;
  priceFrom?: boolean; // true 이면 "원부터"
  summary: string;
  features: string[];
  commercialUse: string | null;
  highlight?: boolean;
  quoteOnly?: boolean; // 기업 상품: 별도 견적 문의
}

export const products: Product[] = [
  {
    id: 'my-song',
    name: 'MY SONG',
    type: 'personal',
    price: 59000,
    summary: '나만의 이야기를 담은 첫 번째 노래',
    features: ['개인 맞춤형 음악 1곡', '기본 가사 제작', 'MP3 파일 제공'],
    commercialUse: '유튜브·인스타 업로드 가능 (비독점) · 수익화는 별도 문의/추가 옵션',
  },
  {
    id: 'love-memory',
    name: 'LOVE & MEMORY',
    type: 'personal',
    price: 79000,
    summary: '연인과 기념일을 위한 우리만의 노래',
    features: ['연인 및 기념일 음악', '스토리 기반 가사', '맞춤형 음악 제작', '앨범 커버 제공'],
    commercialUse: '유튜브·인스타 업로드 가능 (비독점) · 수익화는 별도 문의/추가 옵션',
    highlight: true,
  },
  {
    id: 'special-moment',
    name: 'SPECIAL MOMENT',
    type: 'personal',
    price: 99000,
    summary: '가족과 특별한 순간을 위한 헌정곡',
    features: ['가족 및 특별한 순간을 위한 음악', '스토리 기반 가사', '음악 제작 및 검수', '수정 1회', '앨범 커버 제공'],
    commercialUse: '유튜브·인스타 업로드 가능 (비독점) · 수익화는 별도 문의/추가 옵션',
  },
  {
    id: 'signature',
    name: 'SIGNATURE',
    type: 'personal',
    price: 149000,
    summary: '가장 세밀하게 설계하는 프리미엄 맞춤곡',
    features: ['세밀한 스토리 기획', '고급 맞춤 음악 제작', '다양한 버전', '수정 2회', '앨범 커버 제공'],
    commercialUse: '유튜브·인스타 업로드 가능 (비독점) · 수익화는 별도 문의/추가 옵션',
  },
  {
    id: 'brand-song',
    name: 'BRAND SONG',
    type: 'business',
    price: 299000,
    priceFrom: true,
    summary: '기업·매장·제품의 정체성을 담은 브랜드송',
    features: ['브랜드 스토리 기반 기획', '브랜드 맞춤 가사', '용도별 사용 범위 협의'],
    commercialUse: '사용 매체·기간·독점 여부는 계약 시 협의',
    quoteOnly: true,
  },
  {
    id: 'content-music',
    name: 'CONTENT MUSIC',
    type: 'business',
    price: 199000,
    priceFrom: true,
    summary: '유튜브·SNS·광고 영상을 위한 맞춤 음악',
    features: ['영상 길이·분위기 맞춤 제작', '채널/캠페인 톤 반영', '용도별 사용 범위 협의'],
    commercialUse: '사용 매체·기간·독점 여부는 계약 시 협의',
    quoteOnly: true,
  },
  {
    id: 'brand-signature',
    name: 'BRAND SIGNATURE',
    type: 'business',
    price: 590000,
    priceFrom: true,
    summary: '브랜드를 대표하는 시그니처 사운드 패키지',
    features: ['심층 브랜드 분석 및 기획', '시그니처송 + 활용 버전', '사용 범위·기간 개별 계약'],
    commercialUse: '사용 매체·기간·독점 여부는 계약 시 협의',
    highlight: true,
    quoteOnly: true,
  },
];

export const findProduct = (id: string) => products.find((p) => p.id === id);

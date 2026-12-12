import { site, hasValue } from '../config/site';
import { findProduct, type CustomerType } from '../data/pricing';
import { commercialOptions, lyricsOptions } from '../data/orderOptions';
import { formatPrice, storage } from './utils';

export interface OrderForm {
  name: string;
  phone: string;
  email: string;
  customerType: CustomerType;
  productId: string;
  purpose: string;
  genres: string[];
  moods: string[];
  length: string;
  lyrics: '' | (typeof lyricsOptions)[number]['value'];
  story: string;
  mustInclude: string;
  reference: string;
  commercial: '' | (typeof commercialOptions)[number]['value'];
  dueDate: string;
  privacyAgree: boolean;
}

export const emptyOrder: OrderForm = {
  name: '',
  phone: '',
  email: '',
  customerType: 'personal',
  productId: '',
  purpose: '',
  genres: [],
  moods: [],
  length: '',
  lyrics: '',
  story: '',
  mustInclude: '',
  reference: '',
  commercial: '',
  dueDate: '',
  privacyAgree: false,
};

export type OrderErrors = Partial<Record<keyof OrderForm, string>>;

/** 주문 마법사 단계별 필드 */
export const orderSteps: { title: string; caption: string; fields: (keyof OrderForm)[] }[] = [
  { title: '기본 정보', caption: '연락드릴 정보를 알려 주세요', fields: ['name', 'phone', 'email', 'customerType'] },
  { title: '상품 · 목적', caption: '어떤 음악이 필요하신가요', fields: ['productId', 'purpose', 'commercial'] },
  { title: '음악 스타일', caption: '원하는 소리를 골라 주세요', fields: ['genres', 'moods', 'length', 'lyrics', 'reference'] },
  { title: '스토리', caption: '음악에 담을 이야기', fields: ['story', 'mustInclude', 'dueDate'] },
  { title: '확인 · 동의', caption: '마지막으로 확인해 주세요', fields: ['privacyAgree'] },
];

const PHONE_RE = /^0\d{1,2}-?\d{3,4}-?\d{4}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateField(key: keyof OrderForm, f: OrderForm): string | undefined {
  switch (key) {
    case 'name':
      return f.name.trim().length < 2 ? '이름을 2자 이상 입력해 주세요.' : undefined;
    case 'phone':
      return !PHONE_RE.test(f.phone.trim()) ? '연락처를 정확히 입력해 주세요. (예: 010-1234-5678)' : undefined;
    case 'email':
      return !EMAIL_RE.test(f.email.trim()) ? '올바른 이메일 주소를 입력해 주세요.' : undefined;
    case 'productId': {
      const p = findProduct(f.productId);
      if (!p) return '제작 상품을 선택해 주세요.';
      return undefined;
    }
    case 'purpose':
      return !f.purpose ? '음악 제작 목적을 선택해 주세요.' : undefined;
    case 'commercial':
      return !f.commercial ? '상업적 이용 여부를 선택해 주세요.' : undefined;
    case 'genres':
      return f.genres.length === 0 ? '장르를 1개 이상 선택해 주세요.' : undefined;
    case 'moods':
      return f.moods.length === 0 ? '분위기를 1개 이상 선택해 주세요.' : undefined;
    case 'length':
      return !f.length ? '원하는 음악 길이를 선택해 주세요.' : undefined;
    case 'lyrics':
      return !f.lyrics ? '가사 제작 여부를 선택해 주세요.' : undefined;
    case 'story':
      return f.story.trim().length < 20 ? '음악에 담을 이야기를 20자 이상 들려주세요.' : undefined;
    case 'dueDate': {
      if (!f.dueDate) return '희망 납기일을 선택해 주세요.';
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return new Date(f.dueDate) < today ? '오늘 이후 날짜를 선택해 주세요.' : undefined;
    }
    case 'privacyAgree':
      return !f.privacyAgree ? '개인정보 수집 및 이용에 동의해 주세요.' : undefined;
    default:
      return undefined;
  }
}

export function validateStep(step: number, f: OrderForm): OrderErrors {
  const errors: OrderErrors = {};
  for (const key of orderSteps[step].fields) {
    const msg = validateField(key, f);
    if (msg) errors[key] = msg;
  }
  return errors;
}

const labelOf = <T extends { value: string; label: string }>(list: readonly T[], v: string) => list.find((o) => o.value === v)?.label ?? '-';

/** 확인 화면 & 복사용 요약 */
export function summarize(f: OrderForm): { label: string; value: string }[] {
  const p = findProduct(f.productId);
  return [
    { label: '고객 이름', value: f.name },
    { label: '연락처', value: f.phone },
    { label: '이메일', value: f.email },
    { label: '고객 유형', value: f.customerType === 'personal' ? '개인' : '기업' },
    { label: '제작 상품', value: p ? `${p.name} · ${formatPrice(p.price)}${p.priceFrom ? '부터' : ''}` : '-' },
    { label: '제작 목적', value: f.purpose || '-' },
    { label: '장르', value: f.genres.join(', ') || '-' },
    { label: '분위기', value: f.moods.join(', ') || '-' },
    { label: '음악 길이', value: f.length || '-' },
    { label: '가사', value: labelOf(lyricsOptions, f.lyrics) },
    { label: '스토리', value: f.story || '-' },
    { label: '꼭 넣을 이름·문구', value: f.mustInclude || '-' },
    { label: '참고 음악', value: f.reference || '-' },
    { label: '상업적 이용', value: labelOf(commercialOptions, f.commercial) },
    { label: '희망 납기일', value: f.dueDate || '-' },
  ];
}

export const summaryText = (f: OrderForm) =>
  ['[MUSIA 음악 제작 신청서]', ...summarize(f).map((r) => `■ ${r.label}: ${r.value}`), `■ 개인정보 수집·이용 동의: ${f.privacyAgree ? '동의' : '미동의'}`].join('\n');

/* ───────── 주문 전송 ───────── */
export type SubmitResult =
  | { status: 'success'; orderId: string }
  | { status: 'not_connected' }
  | { status: 'error'; message: string };

/**
 * 주문 데이터 전송 — Google Apps Script 웹 앱(구글 스프레드시트)으로 보냅니다.
 * site.integrations.orderApi 가 false 이거나 주소가 비어 있으면 어떤 데이터도
 * 전송·저장하지 않고 'not_connected' 를 돌려줍니다. (주문 완료로 표시하지 않음)
 *
 * Content-Type 을 text/plain 으로 보내는 이유: Apps Script 는 CORS 사전 요청(OPTIONS)을
 * 처리하지 못하므로, 사전 요청이 생기지 않는 단순 요청으로 보내야 합니다.
 * 받는 쪽 스크립트: docs/google-apps-script.gs
 */
export async function submitOrder(f: OrderForm): Promise<SubmitResult> {
  if (!site.integrations.orderApi || !hasValue(site.orderApiEndpoint)) {
    return { status: 'not_connected' };
  }
  const p = findProduct(f.productId);
  const payload = {
    ...f,
    productName: p ? p.name : '',
    productPrice: p ? `${formatPrice(p.price)}${p.priceFrom ? '부터' : ''}` : '',
    customerTypeLabel: f.customerType === 'personal' ? '개인' : '기업',
    lyricsLabel: labelOf(lyricsOptions, f.lyrics),
    commercialLabel: labelOf(commercialOptions, f.commercial),
    submittedAt: new Date().toISOString(),
    website: '', // 스팸 방지용 빈 칸 (봇이 채우면 서버에서 무시)
  };
  try {
    const res = await fetch(site.orderApiEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
      redirect: 'follow',
    });
    if (!res.ok) return { status: 'error', message: `서버 응답 오류 (${res.status})` };
    const data = (await res.json()) as { ok?: boolean; orderId?: string; error?: string };
    if (!data.ok || !data.orderId) return { status: 'error', message: data.error || '주문 번호를 받지 못했습니다.' };
    return { status: 'success', orderId: data.orderId };
  } catch {
    return { status: 'error', message: '네트워크 오류로 전송하지 못했습니다.' };
  }
}

/* ───────── 가격표 → 주문서 상품 미리 선택 ───────── */
const PREFILL_KEY = 'musia:order-prefill';
const DRAFT_KEY = 'musia:order-draft';

export const setOrderPrefill = (productId: string) => storage.set(PREFILL_KEY, productId);
export const takeOrderPrefill = (): string => {
  const v = storage.get<string>(PREFILL_KEY, '');
  storage.remove(PREFILL_KEY);
  return v;
};
export const loadDraft = (): OrderForm => ({ ...emptyOrder, ...storage.get<Partial<OrderForm>>(DRAFT_KEY, {}), privacyAgree: false });
export const saveDraft = (f: OrderForm) => storage.set(DRAFT_KEY, { ...f, privacyAgree: false });
export const clearDraft = () => storage.remove(DRAFT_KEY);

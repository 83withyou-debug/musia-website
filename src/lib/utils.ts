import { useEffect } from 'react';
import { site } from '../config/site';

export const cx = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(' ');

export const formatPrice = (n: number) => `${n.toLocaleString('ko-KR')}원`;

export function vatLabel() {
  const v = site.pricing.vatIncluded;
  if (v === true) return 'VAT 포함';
  if (v === false) return 'VAT 별도';
  return 'VAT 포함 여부 확정 예정';
}

export const formatTime = (sec: number) => {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

/** 페이지별 title / description (SEO 기본) */
export function useSeo(title: string, description: string) {
  useEffect(() => {
    document.title = title ? `${title} | MUSIA 뮤지아` : 'MUSIA 뮤지아 | YOUR STORY, YOUR SOUND.';
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'description';
      document.head.appendChild(meta);
    }
    meta.content = description;
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute('content', document.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute('content', description);
  }, [title, description]);
}

/** 브라우저 저장소 — 사용 불가 환경에서도 오류 없이 동작 */
export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* 저장 불가 환경 무시 */
    }
  },
  remove(key: string) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* noop */
    }
  },
};

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

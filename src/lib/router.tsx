import { useSyncExternalStore, type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';

/**
 * 의존성 없는 해시 라우터 (#about, #order …)
 * 정적 호스팅 어디서나 새로고침/공유가 동작합니다.
 * SEO 강화를 위해 경로 기반(/about)으로 바꾸려면 INTEGRATIONS.md 의 "라우팅" 항목을 참고하세요.
 */
export const routes = [
  { name: 'home', label: 'HOME' },
  { name: 'about', label: 'ABOUT' },
  { name: 'personal', label: 'PERSONAL MUSIC' },
  { name: 'business', label: 'BUSINESS MUSIC' },
  { name: 'portfolio', label: 'PORTFOLIO' },
  { name: 'price', label: 'PRICE' },
  { name: 'order', label: 'ORDER' },
  { name: 'faq', label: 'FAQ' },
  { name: 'contact', label: 'CONTACT' },
] as const;

export type RouteName = (typeof routes)[number]['name'];

const names = new Set<string>(routes.map((r) => r.name));

function readRoute(): RouteName | 'not-found' {
  const raw = window.location.hash.replace(/^#\/?/, '').split(/[?/]/)[0];
  if (!raw) return 'home';
  return names.has(raw) ? (raw as RouteName) : 'not-found';
}

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}

export function useRoute() {
  return useSyncExternalStore(subscribe, readRoute, () => 'home' as const);
}

export const hrefFor = (name: RouteName) => (name === 'home' ? '#home' : `#${name}`);

export function navigate(name: RouteName) {
  const target = hrefFor(name);
  if (window.location.hash === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = target;
}

interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: RouteName;
  children: ReactNode;
  onNavigate?: () => void;
}

export function Link({ to, children, onClick, onNavigate, ...rest }: LinkProps) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(to);
    onNavigate?.();
  };
  return (
    <a href={hrefFor(to)} onClick={handle} {...rest}>
      {children}
    </a>
  );
}

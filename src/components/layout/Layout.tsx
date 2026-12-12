import { useEffect, useState, type ReactNode } from 'react';
import { hasValue, site } from '../../config/site';
import { Link, routes, useRoute, type RouteName } from '../../lib/router';
import { cx } from '../../lib/utils';
import { LinkButton } from '../ui';

const short: Partial<Record<RouteName, string>> = { personal: 'PERSONAL', business: 'BUSINESS' };

export function Logo({ light }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="size-8" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#B9A5E8" />
            <stop offset="1" stopColor="#F2C9D7" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill={light ? '#FAF8F5' : '#292438'} />
        <g fill="url(#logo-g)">
          <rect x="14" y="26" width="5" height="12" rx="2.5" />
          <rect x="23" y="18" width="5" height="28" rx="2.5" />
          <rect x="32" y="12" width="5" height="40" rx="2.5" />
          <rect x="41" y="20" width="5" height="24" rx="2.5" />
          <rect x="50" y="28" width="3" height="8" rx="1.5" />
        </g>
      </svg>
      <span className={cx('display text-[26px] font-semibold tracking-[0.12em]', light ? 'text-cream' : 'text-violet')}>MUSIA</span>
    </span>
  );
}

function Header() {
  const route = useRoute();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  useEffect(() => setOpen(false), [route]);

  return (
    <header className={cx('fixed inset-x-0 top-0 z-50 transition duration-500', scrolled || open ? 'glass shadow-[0_10px_30px_-20px_rgba(41,36,56,0.4)]' : 'bg-transparent')}>
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link to="home" aria-label="MUSIA 홈으로">
          <Logo />
        </Link>

        <nav aria-label="주요 메뉴" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {routes.map((r) => (
              <li key={r.name}>
                <Link
                  to={r.name}
                  aria-current={route === r.name ? 'page' : undefined}
                  className={cx(
                    'relative rounded-full px-3 py-2 text-[12.5px] font-medium tracking-[0.12em] transition',
                    route === r.name ? 'text-violet' : 'text-violet/55 hover:text-violet',
                  )}
                >
                  {short[r.name] ?? r.label}
                  {route === r.name && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-lavender to-pink-deep" />}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LinkButton to="order" className="min-h-11 px-5 text-[14px] max-sm:hidden">
            나만의 음악 만들기
          </LinkButton>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-violet/15 bg-white/60 xl:hidden"
            aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={cx('absolute left-0 h-[1.5px] w-5 rounded bg-violet transition duration-300', open ? 'top-1.5 rotate-45' : 'top-0')} />
              <span className={cx('absolute left-0 top-1.5 h-[1.5px] w-5 rounded bg-violet transition', open && 'opacity-0')} />
              <span className={cx('absolute left-0 h-[1.5px] w-5 rounded bg-violet transition duration-300', open ? 'top-1.5 -rotate-45' : 'top-3')} />
            </span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="bg-cream xl:hidden">
        <nav aria-label="모바일 메뉴" className="container-page h-[calc(100dvh-72px)] overflow-y-auto pb-10 pt-4">
          <ul className="divide-y divide-violet/10">
            {routes.map((r, i) => (
              <li key={r.name} className="animate-fade-up" style={{ animationDelay: `${i * 35}ms` }}>
                <Link
                  to={r.name}
                  onNavigate={() => setOpen(false)}
                  aria-current={route === r.name ? 'page' : undefined}
                  className={cx('flex items-center justify-between py-4 display text-[28px]', route === r.name ? 'text-lavender-deep' : 'text-violet')}
                >
                  {r.label}
                  <span className="text-[13px] font-sans text-violet/35">0{i + 1}</span>
                </Link>
              </li>
            ))}
          </ul>
          <LinkButton to="order" className="mt-8 w-full" onNavigate={() => setOpen(false)}>
            나만의 음악 만들기
          </LinkButton>
        </nav>
      </div>
    </header>
  );
}

function Footer() {
  const c = site.contact;
  const b = site.business;
  const bizRows = [
    ['상호', b.companyName],
    ['대표', b.ceo],
    ['사업자등록번호', b.registrationNumber],
    ['통신판매업 신고', b.mailOrderNumber],
    ['주소', b.address],
  ].filter(([, v]) => hasValue(v));

  return (
    <footer className="relative overflow-hidden bg-violet text-cream">
      <div className="pointer-events-none absolute -right-40 -top-40 size-[520px] rounded-full bg-lavender-deep/25 blur-3xl" aria-hidden="true" />
      <div className="container-page relative grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="display mt-6 text-[28px] italic text-cream/90">{site.brand.sloganEn}</p>
          <p className="mt-2 text-[14px] text-cream/60">{site.brand.sloganKo}</p>
        </div>
        <nav aria-label="푸터 메뉴">
          <p className="mb-4 text-[12px] tracking-[0.2em] text-pink">MENU</p>
          <ul className="grid grid-cols-2 gap-y-2 text-[14px] text-cream/70">
            {routes.map((r) => (
              <li key={r.name}>
                <Link to={r.name} className="transition hover:text-cream">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-[14px] text-cream/70">
          <p className="mb-4 text-[12px] tracking-[0.2em] text-pink">CONTACT</p>
          {hasValue(c.email) && <p>이메일 · <a className="hover:text-cream" href={`mailto:${c.email}`}>{c.email}</a></p>}
          {hasValue(c.instagramUrl) && <p>인스타그램 · <a className="hover:text-cream" href={c.instagramUrl} target="_blank" rel="noopener noreferrer">{c.instagramHandle || '바로가기'}</a></p>}
          {hasValue(c.kakaoChannelUrl) && <p>카카오톡 상담 · <a className="hover:text-cream" href={c.kakaoChannelUrl} target="_blank" rel="noopener noreferrer">채널 바로가기</a></p>}
        </div>
      </div>
      <div className="container-page relative flex flex-col gap-3 border-t border-cream/10 py-6 text-[12.5px] text-cream/45 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {bizRows.length ? bizRows.map(([k, v]) => <span key={k}>{k} {v}</span>) : null}
        </div>
        <p>© {new Date().getFullYear()} MUSIA. All rights reserved.</p>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-violet focus:px-5 focus:py-3 focus:text-cream">
        본문 바로가기
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer />
    </>
  );
}

import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { site } from '../../config/site';
import { Link, type RouteName } from '../../lib/router';
import { cx } from '../../lib/utils';

/* ───────── Button ───────── */
type Variant = 'primary' | 'secondary' | 'ghost' | 'light';
const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-medium transition duration-300 disabled:opacity-45 disabled:pointer-events-none';
const variants: Record<Variant, string> = {
  primary: 'bg-violet text-cream hover:bg-violet-2 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-12px_rgba(41,36,56,0.55)]',
  secondary: 'border border-violet/20 bg-white/70 text-violet backdrop-blur hover:border-violet/50 hover:bg-white',
  ghost: 'text-violet hover:bg-violet/5',
  light: 'bg-cream text-violet hover:bg-white hover:-translate-y-0.5',
};

export const buttonClass = (variant: Variant = 'primary', extra?: string) => cx(base, variants[variant], extra);

interface BtnProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
}
export function Button({ variant = 'primary', className, type = 'button', ...rest }: BtnProps) {
  return <button type={type} className={buttonClass(variant, className)} {...rest} />;
}

export function LinkButton({ to, variant = 'primary', className, children, onNavigate }: { to: RouteName; variant?: Variant; className?: string; children: ReactNode; onNavigate?: () => void }) {
  return (
    <Link to={to} className={buttonClass(variant, className)} onNavigate={onNavigate}>
      {children}
    </Link>
  );
}

export const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={cx('size-4', className)}>
    <path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* ───────── Section heading ───────── */
export function SectionHeading({ eyebrow, title, desc, align = 'left', light }: { eyebrow?: string; title: ReactNode; desc?: ReactNode; align?: 'left' | 'center'; light?: boolean }) {
  return (
    <div className={cx('max-w-2xl', align === 'center' && 'mx-auto text-center')}>
      {eyebrow && <p className={cx('eyebrow mb-4', light && 'text-pink')}>{eyebrow}</p>}
      <h2 className={cx('display text-[clamp(2.1rem,4.6vw,3.4rem)]', light ? 'text-cream' : 'text-violet')}>{title}</h2>
      {desc && <p className={cx('mt-5 text-[16.5px]', light ? 'text-cream/70' : 'text-ink-soft')}>{desc}</p>}
    </div>
  );
}

/* ───────── Scroll reveal ───────── */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={cx('reveal', visible && 'is-visible', className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/* ───────── Sound wave (animated bars) ───────── */
export function SoundWave({ bars = 48, className, playing = true }: { bars?: number; className?: string; playing?: boolean }) {
  const heights = Array.from({ length: bars }, (_, i) => {
    const t = i / (bars - 1);
    const env = Math.sin(Math.PI * t) ** 0.8;
    return 0.18 + env * (0.55 + 0.27 * Math.sin(i * 1.7) * Math.cos(i * 0.6));
  });
  return (
    <div className={cx('flex h-full w-full items-center justify-between gap-[3px]', className)} aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={cx('wave-bar block w-full max-w-[6px] rounded-full bg-gradient-to-b from-lavender via-pink to-lavender-deep', !playing && '[animation-play-state:paused]')}
          style={{ height: `${Math.min(1, h) * 100}%`, animationDelay: `${(i % 12) * -0.13}s`, animationDuration: `${1.3 + (i % 5) * 0.18}s` }}
        />
      ))}
    </div>
  );
}

/* ───────── Aurora background ───────── */
export function Aurora({ className, dark }: { className?: string; dark?: boolean }) {
  return (
    <div className={cx('pointer-events-none absolute inset-0 overflow-hidden', !dark && '[mask-image:linear-gradient(to_bottom,black_55%,transparent)]', className)} aria-hidden="true">
      <div className={cx('animate-float absolute -left-[10%] -top-[20%] size-[60vmax] rounded-full blur-3xl', dark ? 'bg-lavender-deep/35' : 'bg-lavender/45')} />
      <div className={cx('animate-float absolute -right-[15%] top-[10%] size-[50vmax] rounded-full blur-3xl [animation-delay:-4s]', dark ? 'bg-pink-deep/25' : 'bg-pink/55')} />
      <div className={cx('animate-float absolute bottom-[-30%] left-[30%] size-[45vmax] rounded-full blur-3xl [animation-delay:-7s]', dark ? 'bg-lavender/15' : 'bg-cream-2/80')} />
    </div>
  );
}

/* ───────── Generative cover art (교체용 이미지가 없을 때) ───────── */
function seeded(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export function CoverArt({ seed, palette, image, alt = '', className, label }: { seed: string; palette: [string, string, string]; image?: string; alt?: string; className?: string; label?: string }) {
  const uid = useId().replace(/:/g, '');
  if (image) return <img src={image} alt={alt} loading="lazy" className={cx('h-full w-full object-cover', className)} />;
  const r = seeded(seed);
  const [a, b, c] = palette;
  const blobs = Array.from({ length: 4 }, (_, i) => ({ cx: 20 + r() * 160, cy: 20 + r() * 160, rr: 50 + r() * 70, fill: [a, b, c, b][i] }));
  const rings = Array.from({ length: 7 }, (_, i) => 30 + i * 14 + r() * 4);
  const waveY = 120 + r() * 40;
  const wave = Array.from({ length: 41 }, (_, i) => `${i * 5},${waveY + Math.sin(i * 0.5 + r() * 2) * (8 + r() * 10)}`).join(' ');
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className={cx('h-full w-full', className)} role={alt ? 'img' : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      <defs>
        <filter id={`b${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
        <linearGradient id={`g${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c} />
          <stop offset="1" stopColor={a} />
        </linearGradient>
      </defs>
      <rect width="200" height="200" fill={`url(#g${uid})`} />
      <g filter={`url(#b${uid})`} opacity="0.9">
        {blobs.map((bl, i) => (
          <circle key={i} cx={bl.cx} cy={bl.cy} r={bl.rr} fill={bl.fill} />
        ))}
      </g>
      <g fill="none" stroke="#fff" strokeOpacity="0.35" strokeWidth="0.6">
        {rings.map((rr, i) => (
          <circle key={i} cx="100" cy="100" r={rr} />
        ))}
      </g>
      <polyline points={wave} fill="none" stroke="#fff" strokeOpacity="0.85" strokeWidth="1.2" strokeLinecap="round" />
      {label && (
        <text x="14" y="186" fill="#fff" fillOpacity="0.9" fontSize="11" letterSpacing="2" fontFamily="Cormorant Garamond, serif">
          {label}
        </text>
      )}
    </svg>
  );
}

/* ───────── Dev notice (연동 필요/확인 필요) ───────── */
export function DevNotice({ children, inline }: { children: ReactNode; inline?: boolean }) {
  if (!site.showDevNotices) return null;
  return inline ? (
    <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-lavender-deep/50 bg-lavender/10 px-2.5 py-0.5 text-[12px] font-medium text-lavender-deep">
      {children}
    </span>
  ) : (
    <div role="note" className="flex gap-3 rounded-2xl border border-dashed border-lavender-deep/45 bg-lavender/10 px-4 py-3 text-[13.5px] text-violet/80">
      <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-lavender-deep" />
      <div>{children}</div>
    </div>
  );
}

/* ───────── Accordion ───────── */
export function AccordionItem({ title, children, badge }: { title: string; children: ReactNode; badge?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-violet/10">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-6 py-6 text-left text-[17px] font-medium text-violet transition hover:text-lavender-deep"
        >
          <span>{title}</span>
          <span className={cx('grid size-9 shrink-0 place-items-center rounded-full border border-violet/15 transition duration-300', open && 'rotate-45 border-lavender-deep bg-lavender/20')} aria-hidden="true">
            <svg viewBox="0 0 16 16" className="size-3.5">
              <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} className={cx('grid transition-[grid-template-rows] duration-500', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="overflow-hidden">
          <div className="pb-6 pr-12 text-[15.5px] text-ink-soft">
            {children}
            {badge && <div className="mt-3">{badge}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────── Page hero (sub pages) ───────── */
export function PageHero({ eyebrow, title, desc, children }: { eyebrow: string; title: ReactNode; desc?: ReactNode; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pb-20 sm:pt-44">
      <Aurora />
      <div className="container-page relative">
        <p className="eyebrow mb-5 animate-fade-up">{eyebrow}</p>
        <h1 className="display max-w-4xl animate-fade-up text-[clamp(2.6rem,6.5vw,5rem)] [animation-delay:80ms]">{title}</h1>
        {desc && <p className="mt-6 max-w-2xl animate-fade-up text-[17px] text-ink-soft [animation-delay:160ms]">{desc}</p>}
        {children && <div className="mt-9 animate-fade-up [animation-delay:240ms]">{children}</div>}
      </div>
    </section>
  );
}

import { useState } from 'react';
import { site } from '../config/site';
import { products, type CustomerType, type Product } from '../data/pricing';
import { setOrderPrefill } from '../lib/order';
import { navigate } from '../lib/router';
import { cx, formatPrice, useSeo, vatLabel } from '../lib/utils';
import { Arrow, Button, DevNotice, PageHero, Reveal } from '../components/ui';

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-1 size-4 shrink-0 text-lavender-deep" aria-hidden="true">
      <path d="m4.5 10.5 3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PriceCard({ p }: { p: Product }) {
  const order = () => {
    setOrderPrefill(p.id);
    navigate('order');
  };
  return (
    <div className={cx('flex h-full flex-col rounded-[var(--radius-card)] p-8', p.highlight ? 'bg-violet text-cream shadow-[0_40px_80px_-40px_rgba(41,36,56,0.8)]' : 'card')}>
      {p.highlight && <span className="mb-4 w-fit rounded-full bg-gradient-to-r from-lavender to-pink px-3 py-1 text-[11px] font-medium tracking-wider text-violet">RECOMMENDED</span>}
      <p className="display text-[28px]">{p.name}</p>
      <p className={cx('mt-1 text-[14px]', p.highlight ? 'text-cream/65' : 'text-ink-soft')}>{p.summary}</p>
      <p className="mt-8 flex items-baseline gap-1">
        <span className="text-[36px] font-medium tabular-nums tracking-tight">{formatPrice(p.price)}</span>
        {p.priceFrom && <span className={cx('text-[15px]', p.highlight ? 'text-cream/60' : 'text-ink-soft')}>부터</span>}
      </p>
      <ul className="mt-7 flex-1 space-y-2.5 text-[15px]">
        {p.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <Check />
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <p className={cx('mt-6 border-t pt-4 text-[12.5px]', p.highlight ? 'border-cream/15 text-cream/55' : 'border-violet/10 text-violet/45')}>
        상업적 이용 범위 · {p.commercialUse ?? '확정 후 안내'}
      </p>
      {p.quoteOnly ? (
        <div className="mt-5 grid gap-2">
          <Button variant={p.highlight ? 'light' : 'primary'} onClick={() => navigate('contact')}>
            별도 견적 문의 <Arrow />
          </Button>
          <Button variant="ghost" className={p.highlight ? 'text-cream hover:bg-cream/10' : ''} onClick={order}>
            주문서로 상담 신청
          </Button>
        </div>
      ) : (
        <Button variant={p.highlight ? 'light' : 'primary'} className="mt-5" onClick={order}>
          이 상품으로 주문하기 <Arrow />
        </Button>
      )}
    </div>
  );
}

export default function Price() {
  useSeo('PRICE', 'MUSIA 맞춤 음악 가격 안내. MY SONG 59,000원부터, 기업 브랜드송·콘텐츠 음악 별도 견적.');
  const [tab, setTab] = useState<CustomerType>('personal');
  const list = products.filter((p) => p.type === tab);

  return (
    <>
      <PageHero eyebrow="PRICE" title={<>당신의 이야기에 맞는<br />상품을 골라 보세요.</>} desc="개인 고객은 바로 주문하실 수 있고, 기업 고객은 용도와 사용 범위에 맞춰 별도 견적으로 안내해 드립니다." />

      <section className="pb-24 sm:pb-32">
        <div className="container-page">
          <div role="tablist" aria-label="고객 유형" className="mx-auto flex w-fit rounded-full border border-violet/10 bg-white/70 p-1.5 backdrop-blur">
            {(
              [
                ['personal', 'B2C 개인 고객'],
                ['business', 'B2B 기업 고객'],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                role="tab"
                type="button"
                aria-selected={tab === k}
                onClick={() => setTab(k)}
                className={cx('min-h-11 rounded-full px-6 text-[14px] font-medium transition', tab === k ? 'bg-violet text-cream' : 'text-violet/60 hover:text-violet')}
              >
                {label}
              </button>
            ))}
          </div>

          <div key={tab} role="tabpanel" className={cx('mt-12 grid animate-page gap-5', tab === 'personal' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'md:grid-cols-3')}>
            {list.map((p) => (
              <PriceCard key={p.id} p={p} />
            ))}
          </div>

          <Reveal className="mx-auto mt-12 max-w-3xl space-y-2 text-center text-[13.5px] text-ink-soft">
            <p>모든 가격 · {vatLabel()}</p>
            <p>기업 상품 가격은 시작가이며 사용 매체·기간·독점 여부에 따라 달라질 수 있습니다.</p>
            <p>상품별 상업적 이용 범위와 수정·환불 기준은 이용약관 확정 후 안내됩니다.</p>
          </Reveal>
          {(site.pricing.vatIncluded === null || products.some((p) => p.commercialUse === null)) && (
            <div className="mx-auto mt-6 max-w-3xl">
              <DevNotice>
                <strong className="font-medium">운영자 설정 필요</strong> — VAT 포함 여부는 <code>src/config/site.ts</code>의 <code>pricing.vatIncluded</code>, 상품별 상업적 이용 범위는 <code>src/data/pricing.ts</code>의 <code>commercialUse</code>에서 설정합니다.
              </DevNotice>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

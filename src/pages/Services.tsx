import { products, type Product } from '../data/pricing';
import { businessProcess, businessUseCases, personalOccasions, services } from '../data/services';
import { setOrderPrefill } from '../lib/order';
import { navigate } from '../lib/router';
import { formatPrice, useSeo, vatLabel } from '../lib/utils';
import { Arrow, Button, CoverArt, LinkButton, PageHero, Reveal, SectionHeading } from '../components/ui';

function UseCaseGrid({ items, seedPrefix, palette }: { items: { title: string; text: string }[]; seedPrefix: string; palette: [string, string, string] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <Reveal key={it.title} delay={(i % 3) * 90}>
          <div className="card flex h-full gap-5 p-5">
            <div className="size-20 shrink-0 overflow-hidden rounded-2xl">
              <CoverArt seed={seedPrefix + i} palette={palette} />
            </div>
            <div>
              <h3 className="text-[17px] font-medium">{it.title}</h3>
              <p className="mt-1.5 text-[14.5px] text-ink-soft">{it.text}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function MiniPrice({ p }: { p: Product }) {
  const go = () => {
    setOrderPrefill(p.id);
    navigate('order');
  };
  return (
    <div className="card flex flex-col p-7">
      <p className="display text-[24px]">{p.name}</p>
      <p className="mt-1 text-[14px] text-ink-soft">{p.summary}</p>
      <p className="mt-6 text-[26px] font-medium tabular-nums">
        {formatPrice(p.price)}
        {p.priceFrom && <span className="text-[15px] font-normal text-ink-soft">부터</span>}
      </p>
      <Button variant="secondary" className="mt-6" onClick={go}>
        {p.quoteOnly ? '견적 문의하기' : '이 상품으로 주문'}
      </Button>
    </div>
  );
}

export function PersonalMusic() {
  useSeo('PERSONAL MUSIC', '나만의 이야기, 연인·가족·친구를 위한 세상에 하나뿐인 맞춤 노래. 기념일, 프러포즈, 헌정곡 제작.');
  const [personal, love] = services;
  return (
    <>
      <PageHero eyebrow="PERSONAL MUSIC · LOVE & MEMORY" title={<>말로 다 하지 못한 마음,<br />노래로 전하세요.</>} desc="나를 위한 테마곡부터 사랑하는 사람에게 건네는 선물까지. 당신의 이야기 한 줄이 한 곡의 노래가 됩니다.">
        <div className="flex flex-wrap gap-3">
          <LinkButton to="order">나만의 음악 만들기 <Arrow /></LinkButton>
          <LinkButton to="portfolio" variant="secondary">음원 샘플 듣기</LinkButton>
        </div>
      </PageHero>

      <section className="pb-24">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {[personal, love].map((s, i) => (
            <Reveal key={s.id} delay={i * 100}>
              <div className="card grid h-full overflow-hidden sm:grid-cols-[0.9fr_1fr]">
                <div className="aspect-square sm:aspect-auto">
                  <CoverArt seed={s.id} palette={s.palette} image={s.image} alt={`${s.title} 이미지`} />
                </div>
                <div className="p-7">
                  <p className="text-[12px] tracking-[0.16em] text-lavender-deep">{s.titleKo}</p>
                  <h2 className="display mt-1 text-[30px]">{s.title}</h2>
                  <p className="mt-2 font-medium">{s.tagline}</p>
                  <p className="mt-3 text-[15px] text-ink-soft">{s.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-2/60 py-24 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="FOR EVERY MOMENT" title="이런 순간을 위해 만듭니다" />
          </Reveal>
          <div className="mt-12">
            <UseCaseGrid items={personalOccasions} seedPrefix="po" palette={['#F2C9D7', '#B9A5E8', '#FAF8F5']} />
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container-page">
          <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading eyebrow="PRICE" title="개인 상품" desc={`모든 가격 · ${vatLabel()}`} />
            <LinkButton to="price" variant="ghost">상세 구성 비교 <Arrow /></LinkButton>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.filter((p) => p.type === 'personal').map((p) => (
              <MiniPrice key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function BusinessMusic() {
  useSeo('BUSINESS MUSIC', '기업·매장·제품의 정체성을 담은 브랜드송, 시그니처송, 광고 음악, 유튜브·인스타그램 영상 BGM 제작.');
  const [, , brand, bgm] = services;
  return (
    <>
      <PageHero eyebrow="BUSINESS MUSIC · BRAND & CONTENT" title={<>브랜드를 기억하게 만드는<br />단 하나의 사운드.</>} desc="브랜드의 철학, 공간의 분위기, 콘텐츠의 감정선을 음악으로 설계합니다. 용도와 사용 범위에 맞춘 맞춤 견적으로 진행됩니다.">
        <div className="flex flex-wrap gap-3">
          <LinkButton to="contact">기업 견적 문의 <Arrow /></LinkButton>
          <LinkButton to="portfolio" variant="secondary">브랜드송 샘플 듣기</LinkButton>
        </div>
      </PageHero>

      <section className="pb-24">
        <div className="container-page grid gap-5 md:grid-cols-2">
          {[brand, bgm].map((s, i) => (
            <Reveal key={s.id} delay={i * 100}>
              <div className="card grid h-full overflow-hidden sm:grid-cols-[0.9fr_1fr]">
                <div className="aspect-square sm:aspect-auto">
                  <CoverArt seed={s.id} palette={s.palette} image={s.image} alt={`${s.title} 이미지`} />
                </div>
                <div className="p-7">
                  <p className="text-[12px] tracking-[0.16em] text-lavender-deep">{s.titleKo}</p>
                  <h2 className="display mt-1 text-[30px]">{s.title}</h2>
                  <p className="mt-2 font-medium">{s.tagline}</p>
                  <p className="mt-3 text-[15px] text-ink-soft">{s.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream-2/60 py-24 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="USE CASES" title="비즈니스를 위한 음악" />
          </Reveal>
          <div className="mt-12">
            <UseCaseGrid items={businessUseCases} seedPrefix="bu" palette={['#292438', '#B9A5E8', '#F2C9D7']} />
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <SectionHeading eyebrow="B2B PROCESS" title="기업 프로젝트 진행 방식" desc="사용 매체·기간·독점 여부 등 라이선스 조건은 프로젝트별 계약으로 정합니다." />
          </Reveal>
          <ol className="space-y-3">
            {businessProcess.map((t, i) => (
              <Reveal key={t} delay={i * 70}>
                <li className="card flex items-center gap-5 px-6 py-5">
                  <span className="display text-[26px] italic text-lavender-deep">0{i + 1}</span>
                  <span className="font-medium">{t}</span>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-cream-2/60 py-24 sm:py-28">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="PRICE" title="기업 상품" desc={`표시 가격은 시작가이며, 최종 금액은 견적 후 확정됩니다. · ${vatLabel()}`} />
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {products.filter((p) => p.type === 'business').map((p) => (
              <MiniPrice key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

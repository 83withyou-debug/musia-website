import { aboutCopy, processSteps } from '../data/content';
import { products } from '../data/pricing';
import { tracks } from '../data/portfolio';
import { services } from '../data/services';
import { Link } from '../lib/router';
import { formatPrice, useSeo } from '../lib/utils';
import { TrackCard } from '../components/music/TrackCard';
import { Arrow, Aurora, CoverArt, LinkButton, Reveal, SectionHeading, SoundWave } from '../components/ui';

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden="true">
      <div className="absolute inset-[6%] rounded-full bg-gradient-to-br from-lavender via-pink to-cream shadow-[0_40px_120px_-40px_rgba(143,120,209,0.8)]" />
      <div className="animate-float absolute inset-[6%] overflow-hidden rounded-full opacity-90">
        <CoverArt seed="musia-hero" palette={['#B9A5E8', '#F2C9D7', '#FAF8F5']} />
      </div>
      {[0, 1, 2].map((i) => (
        <div key={i} className="absolute rounded-full border border-violet/10" style={{ inset: `${-2 + i * -5}%` }} />
      ))}
      <div className="absolute inset-[38%] rounded-full bg-cream/85 backdrop-blur-md shadow-inner">
        <div className="absolute inset-[38%] rounded-full bg-violet" />
      </div>
      <div className="glass absolute -left-[4%] bottom-[10%] flex h-20 w-[64%] items-center rounded-3xl px-5 shadow-[0_20px_50px_-25px_rgba(41,36,56,0.45)]">
        <SoundWave bars={30} />
      </div>
      <div className="glass absolute -right-[2%] top-[12%] rounded-2xl px-4 py-3 text-left shadow-[0_20px_50px_-25px_rgba(41,36,56,0.45)]">
        <p className="text-[11px] tracking-[0.18em] text-lavender-deep">NOW CREATING</p>
        <p className="display text-[20px] italic text-violet">Your Story</p>
      </div>
    </div>
  );
}

export default function Home() {
  useSeo('', 'MUSIA(뮤지아)는 당신의 이야기와 감정을 음악으로 만드는 AI 음악 제작 스튜디오입니다. 맞춤 노래, 기념일 음악, 브랜드송, 영상 BGM.');
  const featured = tracks.slice(0, 3);
  const personal = products.filter((p) => p.type === 'personal');

  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
        <Aurora />
        <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <p className="eyebrow animate-fade-up">AI MUSIC CREATION STUDIO</p>
            <h1 className="display mt-6 animate-fade-up text-[clamp(3rem,7.4vw,5.6rem)] [animation-delay:80ms]">
              YOUR STORY,
              <br />
              <em className="bg-gradient-to-r from-lavender-deep via-pink-deep to-lavender-deep bg-clip-text text-transparent">YOUR SOUND.</em>
            </h1>
            <p className="mt-7 animate-fade-up text-[clamp(1.25rem,2.2vw,1.6rem)] font-medium text-violet [animation-delay:160ms]">당신의 이야기가 음악이 되는 순간.</p>
            <div className="mt-5 max-w-xl animate-fade-up space-y-3 text-[16px] text-ink-soft [animation-delay:240ms]">
              <p>세상에 하나뿐인 당신의 이야기. 그 안에 담긴 감정과 추억을 음악으로 만들어 드립니다.</p>
              <p className="hidden sm:block">사랑하는 사람에게 전하는 마음부터 브랜드를 대표하는 특별한 사운드까지. MUSIA는 AI 기술과 창작자의 감성을 결합해 당신만의 음악을 완성합니다.</p>
            </div>
            <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:320ms]">
              <LinkButton to="order">
                나만의 음악 만들기 <Arrow />
              </LinkButton>
              <LinkButton to="portfolio" variant="secondary">
                <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true"><path d="M6 4.2v11.6a.8.8 0 0 0 1.2.7l9.3-5.8a.8.8 0 0 0 0-1.4L7.2 3.5A.8.8 0 0 0 6 4.2Z" fill="currentColor" /></svg>
                음원 샘플 듣기
              </LinkButton>
            </div>
          </div>
          <div className="animate-fade-up [animation-delay:200ms]">
            <HeroVisual />
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 sm:py-32" aria-labelledby="services-title">
        <div className="container-page">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="OUR SERVICES" title={<span id="services-title">어떤 이야기든,<br />음악이 됩니다.</span>} />
            <p className="max-w-sm text-ink-soft">개인의 소중한 순간부터 브랜드의 목소리까지. 목적에 맞는 음악을 기획하고 완성합니다.</p>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={i * 90}>
                <Link to={s.route} className="card group flex h-full flex-col overflow-hidden p-3 transition duration-500 hover:-translate-y-1.5">
                  <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                    <CoverArt seed={s.id} palette={s.palette} image={s.image} alt={`${s.title} 대표 이미지`} className="transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-3 pt-6">
                    <p className="text-[11.5px] tracking-[0.16em] text-lavender-deep">{s.titleKo}</p>
                    <h3 className="display mt-1 text-[26px]">{s.title}</h3>
                    <p className="mt-3 flex-1 text-[14.5px] text-ink-soft">{s.tagline}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[14px] font-medium text-violet">
                      자세히 보기 <Arrow className="transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative overflow-hidden bg-violet py-24 text-cream sm:py-32" aria-labelledby="process-title">
        <Aurora dark />
        <div className="container-page relative">
          <Reveal>
            <SectionHeading light eyebrow="HOW IT WORKS" title={<span id="process-title">다섯 걸음이면,<br />당신의 노래가 완성됩니다.</span>} desc="복잡한 기술은 MUSIA가 맡습니다. 당신은 이야기만 들려주세요." />
          </Reveal>
          <ol className="mt-16 grid gap-4 md:grid-cols-5">
            {processSteps.map((s, i) => (
              <Reveal key={s.no} delay={i * 100}>
                <li className="relative h-full rounded-3xl border border-cream/10 bg-cream/[0.04] p-6 backdrop-blur transition hover:bg-cream/[0.08]">
                  <p className="display text-[44px] italic text-pink/90">{s.no}</p>
                  <p className="mt-6 text-[13px] tracking-[0.2em] text-lavender">STEP {s.no}</p>
                  <h3 className="display mt-1 text-[26px]">{s.title}</h3>
                  <p className="mt-3 text-[14.5px] text-cream/65">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* PORTFOLIO TEASER */}
      <section className="py-24 sm:py-32" aria-labelledby="pf-title">
        <div className="container-page">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="PORTFOLIO" title={<span id="pf-title">먼저 들어 보세요.</span>} desc="장르와 목적별로 MUSIA의 음악을 미리 만나 보세요." />
            <LinkButton to="portfolio" variant="secondary">
              전체 포트폴리오 <Arrow />
            </LinkButton>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((t, i) => (
              <Reveal key={t.id} delay={i * 90}>
                <TrackCard track={t} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRICE TEASER */}
      <section className="bg-cream-2/60 py-24 sm:py-32" aria-labelledby="price-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading align="center" eyebrow="PRICE" title={<span id="price-title">마음을 담는 가장 특별한 선물.</span>} />
          </Reveal>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {personal.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <Link to="price" className="card group block h-full p-7 transition hover:-translate-y-1">
                  <p className="display text-[24px]">{p.name}</p>
                  <p className="mt-1 text-[14px] text-ink-soft">{p.summary}</p>
                  <p className="mt-8 text-[28px] font-medium tabular-nums text-violet">{formatPrice(p.price)}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-[13.5px] text-lavender-deep">구성 보기 <Arrow className="transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link to="business" className="inline-flex items-center gap-2 text-[15px] font-medium text-violet underline decoration-lavender decoration-2 underline-offset-8 hover:decoration-pink-deep">
              기업·브랜드 음악은 별도 견적으로 안내해 드립니다 <Arrow />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="relative overflow-hidden py-28 sm:py-36">
        <Aurora />
        <Reveal className="container-page relative text-center">
          <p className="display mx-auto max-w-3xl text-[clamp(1.9rem,4vw,3rem)] italic">“{aboutCopy.lead}”</p>
          <p className="mx-auto mt-6 max-w-xl text-ink-soft">{aboutCopy.closing.join(' ')}</p>
          <div className="mx-auto mt-10 h-14 max-w-md">
            <SoundWave bars={40} />
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <LinkButton to="order">
              지금 음악 제작 신청하기 <Arrow />
            </LinkButton>
            <LinkButton to="about" variant="secondary">
              MUSIA 이야기
            </LinkButton>
          </div>
        </Reveal>
      </section>
    </>
  );
}

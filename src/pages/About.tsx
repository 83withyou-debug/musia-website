import { aboutCopy, brandValues, processSteps } from '../data/content';
import { useSeo } from '../lib/utils';
import { Arrow, Aurora, CoverArt, LinkButton, PageHero, Reveal, SectionHeading, SoundWave } from '../components/ui';

export default function About() {
  useSeo('ABOUT', 'MUSIA는 음악이 가진 감정과 이야기를 믿습니다. AI 기술과 창작자의 감성을 결합해 당신만의 음악을 만듭니다.');
  return (
    <>
      <PageHero eyebrow="ABOUT MUSIA" title={<>음악이 가진 감정과<br />이야기를 믿습니다.</>} />

      <section className="pb-24 sm:pb-32">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <CoverArt seed="about-musia" palette={['#B9A5E8', '#F2C9D7', '#FAF8F5']} alt="MUSIA 브랜드 이미지" />
              <div className="glass absolute inset-x-6 bottom-6 h-16 rounded-2xl px-5 py-3">
                <SoundWave bars={36} />
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="display text-[clamp(1.7rem,3vw,2.3rem)] leading-snug">{aboutCopy.lead}</p>
            <div className="mt-8 space-y-1.5 text-[17px] text-violet/85">
              {aboutCopy.lines.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
            <div className="mt-8 space-y-1.5 text-[17px] text-ink-soft">
              {aboutCopy.body.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
            <div className="mt-8 space-y-1 text-[19px] font-medium">
              {aboutCopy.closing.map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
            <p className="display mt-10 text-[34px] italic text-lavender-deep">YOUR STORY, YOUR SOUND.</p>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-violet py-24 text-cream sm:py-32">
        <Aurora dark />
        <div className="container-page relative">
          <Reveal>
            <SectionHeading light eyebrow="OUR VALUES" title="MUSIA가 음악을 만드는 방식" />
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {brandValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 100}>
                <div className="h-full rounded-3xl border border-cream/10 bg-cream/[0.04] p-8">
                  <p className="display text-[32px] italic text-pink">{v.title}</p>
                  <p className="mt-4 text-cream/70">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-32">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="PROCESS" title="이야기에서 음악까지" />
          </Reveal>
          <ol className="mt-12 divide-y divide-violet/10 border-y border-violet/10">
            {processSteps.map((s) => (
              <Reveal key={s.no}>
                <li className="grid gap-2 py-7 sm:grid-cols-[120px_200px_1fr] sm:items-baseline">
                  <span className="display text-[30px] italic text-lavender-deep">{s.no}</span>
                  <span className="display text-[26px]">{s.title}</span>
                  <span className="text-ink-soft">{s.text}</span>
                </li>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-12 flex flex-wrap gap-3">
            <LinkButton to="order">
              나만의 음악 만들기 <Arrow />
            </LinkButton>
            <LinkButton to="portfolio" variant="secondary">
              음원 샘플 듣기
            </LinkButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { trackCategories, tracks, type TrackCategory } from '../data/portfolio';
import { cx, useSeo } from '../lib/utils';
import { TrackCard } from '../components/music/TrackCard';
import { Arrow, DevNotice, LinkButton, PageHero, Reveal } from '../components/ui';

type Filter = 'ALL' | TrackCategory;

export default function Portfolio() {
  useSeo('PORTFOLIO', 'MUSIA가 제작한 러브송, 팝, 발라드, R&B, 브랜드송, 배경음악 샘플을 미리 들어 보세요.');
  const [filter, setFilter] = useState<Filter>('ALL');
  const list = filter === 'ALL' ? tracks : tracks.filter((t) => t.category === filter);
  const readyCount = tracks.filter((t) => t.audioSrc).length;

  return (
    <>
      <PageHero eyebrow="PORTFOLIO" title={<>귀로 먼저 만나는<br />MUSIA의 음악.</>} desc="장르와 목적별 샘플을 들어 보고, 내 이야기에 어울리는 분위기를 찾아보세요." />

      <section className="pb-24 sm:pb-32">
        <div className="container-page">
          {readyCount === 0 && (
            <div className="mb-8">
              <DevNotice>
                <strong className="font-medium">샘플 음원 등록 필요</strong> — 현재 등록된 음원이 없어 모든 플레이어가 ‘음원 준비 중’으로 표시됩니다. <code className="rounded bg-white/70 px-1">public/audio/</code>에 파일을 넣고 <code className="rounded bg-white/70 px-1">src/data/portfolio.ts</code>의 audioSrc를 채우면 바로 재생됩니다.
              </DevNotice>
            </div>
          )}

          <div role="tablist" aria-label="장르 필터" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {(['ALL', ...trackCategories] as Filter[]).map((c) => (
              <button
                key={c}
                role="tab"
                type="button"
                aria-selected={filter === c}
                onClick={() => setFilter(c)}
                className={cx(
                  'min-h-11 shrink-0 rounded-full border px-5 text-[13px] font-medium tracking-wider transition',
                  filter === c ? 'border-violet bg-violet text-cream' : 'border-violet/15 bg-white/70 text-violet/70 hover:border-violet/40',
                )}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="tabpanel">
            {list.map((t) => (
              <TrackCard key={t.id} track={t} />
            ))}
            {/* 샘플 등록 영역 */}
            <div className="flex min-h-[320px] flex-col items-center justify-center rounded-[var(--radius-card)] border-2 border-dashed border-violet/15 p-8 text-center">
              <div className="grid size-14 place-items-center rounded-full bg-lavender/20 text-lavender-deep" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="size-6"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              </div>
              <p className="mt-5 font-medium">새로운 음악이 곧 추가됩니다</p>
              <p className="mt-2 max-w-[240px] text-[14px] text-ink-soft">더 많은 장르와 이야기의 샘플을 준비하고 있어요.</p>
            </div>
          </div>

          <Reveal className="card mt-16 flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
            <div>
              <p className="display text-[30px]">마음에 드는 분위기를 찾으셨나요?</p>
              <p className="mt-2 text-ink-soft">주문서에 참고하고 싶은 샘플 이름을 남겨 주시면 방향을 함께 잡아 드립니다.</p>
            </div>
            <LinkButton to="order">
              음악 제작 신청 <Arrow />
            </LinkButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}

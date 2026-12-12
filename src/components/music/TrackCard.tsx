import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { Track } from '../../data/portfolio';
import { cx, formatTime } from '../../lib/utils';
import { CoverArt, SoundWave } from '../ui';

const PLAY_EVENT = 'musia:play';

const palettes: Record<Track['category'], [string, string, string]> = {
  'LOVE SONG': ['#F2C9D7', '#E19AB4', '#B9A5E8'],
  POP: ['#B9A5E8', '#F2C9D7', '#FAF8F5'],
  BALLAD: ['#8F78D1', '#B9A5E8', '#F2C9D7'],
  'R&B': ['#292438', '#8F78D1', '#E19AB4'],
  'BRAND SONG': ['#292438', '#B9A5E8', '#F2C9D7'],
  'BACKGROUND MUSIC': ['#F2C9D7', '#B9A5E8', '#292438'],
};

/**
 * 실제 <audio> 기반 플레이어.
 * audioSrc 가 없으면 재생 UI 는 그대로 두고 비활성화 + '음원 준비 중' 표시 (가짜 재생 없음)
 */
export function TrackCard({ track }: { track: Track }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState(false);
  const available = Boolean(track.audioSrc) && !error;

  useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== track.id) audioRef.current?.pause();
    };
    window.addEventListener(PLAY_EVENT, onOther);
    return () => window.removeEventListener(PLAY_EVENT, onOther);
  }, [track.id]);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a || !available) return;
    if (a.paused) {
      window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: track.id }));
      try {
        await a.play();
      } catch {
        setError(true);
      }
    } else a.pause();
  };

  const seekTo = (ratio: number) => {
    const a = audioRef.current;
    if (!a || !duration) return;
    a.currentTime = Math.max(0, Math.min(1, ratio)) * duration;
  };
  const onBarPointer = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    seekTo((e.clientX - rect.left) / rect.width);
  };
  const onBarKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !duration) return;
    if (e.key === 'ArrowRight') a.currentTime = Math.min(duration, a.currentTime + 5);
    else if (e.key === 'ArrowLeft') a.currentTime = Math.max(0, a.currentTime - 5);
    else return;
    e.preventDefault();
  };

  const pct = duration ? (current / duration) * 100 : 0;

  return (
    <article className="card group overflow-hidden p-3 transition duration-500 hover:-translate-y-1">
      <div className="relative aspect-square overflow-hidden rounded-[1.25rem]">
        <CoverArt seed={track.id + track.title} palette={palettes[track.category]} image={track.coverSrc} alt={`${track.title} 앨범 커버`} label="MUSIA" className="transition duration-700 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium tracking-wider text-violet backdrop-blur">{track.category}</span>
        {!available && (
          <span className="absolute right-3 top-3 rounded-full bg-violet/75 px-3 py-1 text-[11px] font-medium text-cream backdrop-blur">{error ? '재생 오류' : '음원 준비 중'}</span>
        )}
        {playing && (
          <div className="absolute inset-x-6 bottom-5 h-10 opacity-90">
            <SoundWave bars={28} />
          </div>
        )}
      </div>

      <div className="px-2 pb-2 pt-5">
        <h3 className="text-[18px] font-medium text-violet">{track.title}</h3>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-[13.5px]">
          <dt className="text-violet/45">장르</dt>
          <dd className="text-ink-soft">{track.genre}</dd>
          <dt className="text-violet/45">목적</dt>
          <dd className="text-ink-soft">{track.purpose}</dd>
        </dl>
        {track.placeholder && <p className="mt-2 text-[12px] text-violet/40">예시 항목 · 실제 샘플 등록 예정</p>}

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={toggle}
            disabled={!available}
            aria-label={available ? (playing ? `${track.title} 일시정지` : `${track.title} 재생`) : `${track.title} — 음원 준비 중`}
            className={cx('grid size-12 shrink-0 place-items-center rounded-full transition', available ? 'bg-violet text-cream hover:scale-105' : 'bg-violet/10 text-violet/35')}
          >
            {playing ? (
              <svg viewBox="0 0 20 20" className="size-4" aria-hidden="true"><rect x="5" y="4" width="3.2" height="12" rx="1" fill="currentColor" /><rect x="11.8" y="4" width="3.2" height="12" rx="1" fill="currentColor" /></svg>
            ) : (
              <svg viewBox="0 0 20 20" className="ml-0.5 size-4" aria-hidden="true"><path d="M6 4.2v11.6a.8.8 0 0 0 1.2.7l9.3-5.8a.8.8 0 0 0 0-1.4L7.2 3.5A.8.8 0 0 0 6 4.2Z" fill="currentColor" /></svg>
            )}
          </button>
          <div className="flex-1">
            <div
              role="slider"
              tabIndex={available && duration ? 0 : -1}
              aria-label="재생 위치"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(current)}
              aria-valuetext={`${formatTime(current)} / ${formatTime(duration)}`}
              aria-disabled={!available}
              onPointerDown={available ? onBarPointer : undefined}
              onKeyDown={onBarKey}
              className={cx('relative flex h-6 items-center', available ? 'cursor-pointer' : 'cursor-not-allowed')}
            >
              <div className="h-1 w-full overflow-hidden rounded-full bg-violet/10">
                <div className="h-full rounded-full bg-gradient-to-r from-lavender to-pink-deep" style={{ width: `${pct}%` }} />
              </div>
            </div>
            <div className="flex justify-between text-[12px] tabular-nums text-violet/45">
              <span>{formatTime(current)}</span>
              <span>{available && duration ? formatTime(duration) : '--:--'}</span>
            </div>
          </div>
        </div>
      </div>

      {track.audioSrc && (
        <audio
          ref={audioRef}
          src={track.audioSrc}
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
          onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onError={() => setError(true)}
        />
      )}
    </article>
  );
}

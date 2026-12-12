/**
 * 포트폴리오(샘플 음원) 데이터
 * ─────────────────────────────────────────────
 * 샘플 등록 방법
 *  1) 음원 파일을 public/audio/ 에 넣습니다.  예) public/audio/first-spring.mp3
 *  2) 커버 이미지를 public/covers/ 에 넣습니다. (선택 — 없으면 생성형 커버 표시)
 *  3) 아래 배열에 항목을 추가하거나, 기존 항목의 audioSrc 를 채우고 placeholder 를 false 로 바꿉니다.
 *
 * audioSrc 가 비어 있으면 플레이어는 '음원 준비 중' 상태로 비활성화됩니다.
 * (가짜 재생/임의 음원은 사용하지 않습니다.)
 */
export type TrackCategory = 'LOVE SONG' | 'POP' | 'BALLAD' | 'R&B' | 'BRAND SONG' | 'BACKGROUND MUSIC';

export const trackCategories: TrackCategory[] = ['LOVE SONG', 'POP', 'BALLAD', 'R&B', 'BRAND SONG', 'BACKGROUND MUSIC'];

export interface Track {
  id: string;
  title: string;
  category: TrackCategory;
  genre: string;
  purpose: string;
  audioSrc: string; // 예: 'audio/first-spring.mp3' (public/ 기준 상대 경로)
  coverSrc?: string; // 예: '/covers/first-spring.jpg'
  /** true: 아직 실제 작업물이 아닌 자리 표시 항목 */
  placeholder: boolean;
}

export const tracks: Track[] = [
  { id: 'love-01', title: '첫 번째 봄', category: 'LOVE SONG', genre: '감성적인 R&B/발라드 스타일의 러브송', purpose: '연애 1주년 기념 (샘플 곡)', audioSrc: 'audio/first-spring.mp3', placeholder: false },
  { id: 'pop-01', title: 'Hello, New Me', category: 'POP', genre: '시티팝', purpose: '나를 위한 응원가 (샘플 곡)', audioSrc: 'audio/hello-new-me.mp3', placeholder: false },
  { id: 'ballad-01', title: '엄마의 계절', category: 'BALLAD', genre: '피아노 발라드', purpose: '부모님 결혼기념일 헌정곡 (샘플 곡)', audioSrc: 'audio/moms-season.mp3', placeholder: false },
  { id: 'rnb-01', title: 'Late Night Talk', category: 'R&B', genre: '얼반 R&B', purpose: '프러포즈 이벤트 (샘플 곡)', audioSrc: 'audio/late-night-talk.mp3', placeholder: false },
  { id: 'brand-01', title: 'Morning Roast', category: 'BRAND SONG', genre: '로파이 재즈', purpose: '카페 브랜드 시그니처송 (샘플 곡)', audioSrc: 'audio/brand-song.mp3', placeholder: false },
  { id: 'bgm-01', title: 'Before the City Wakes', category: 'BACKGROUND MUSIC', genre: '앰비언트', purpose: '브이로그 배경음악 (샘플 곡)', audioSrc: 'audio/before-the-city-wakes.mp3', placeholder: false },
];

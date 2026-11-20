'use client';

import { useEffect, useRef, useState, type MouseEvent, type TouchEvent } from 'react';
import { FaChevronLeft, FaChevronRight, FaPause, FaPlay, FaVolumeHigh, FaVolumeXmark } from 'react-icons/fa6';
import type { VideoSource } from '@/components/paid/VideoFrame';

/**
 * Stacked 9:16 video carousel: one large card in front, the previous and next
 * cards tilted behind it, arrow buttons on either side. Only the front card
 * plays; switching cards pauses it. Swipe works on touch screens.
 */

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

export function VideoStack({ videos }: { videos: VideoSource[] }) {
  const n = videos.length;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  const current = () => refs.current[active];

  // Pause and rewind everything that is not in front.
  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (v && i !== active) {
        v.pause();
        v.currentTime = 0;
      }
    });
    const v = refs.current[active];
    setPlaying(false);
    setTime(v?.currentTime ?? 0);
    setDuration(v && Number.isFinite(v.duration) ? v.duration : 0);
  }, [active]);

  const go = (dir: number) => setActive((a) => (a + dir + n) % n);

  function togglePlay() {
    const v = current();
    if (!v) return;
    if (v.paused) {
      v.muted = muted;
      void v.play().catch(() => setPlaying(false));
    } else {
      v.pause();
    }
  }

  function toggleMute() {
    const v = current();
    const next = !muted;
    setMuted(next);
    if (v) v.muted = next;
  }

  function seek(e: MouseEvent<HTMLDivElement>) {
    const v = current();
    if (!v || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * duration;
    setTime(v.currentTime);
  }

  const onTouchStart = (e: TouchEvent) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
  };

  /** -1 = left/behind, 0 = front, 1 = right/behind, anything else hidden. */
  const slot = (i: number) => {
    let d = (i - active + n) % n;
    if (d > n / 2) d -= n;
    return d;
  };

  const pct = duration ? (time / duration) * 100 : 0;

  return (
    <div className="relative mx-auto w-full max-w-[760px] select-none" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      {/* Stage is sized by the front card; the side cards hang off it. */}
      <div className="relative mx-auto aspect-[9/16] w-[64%] max-w-[375px] sm:w-[50%]">
        {videos.map((video, i) => {
          const s = slot(i);
          const front = s === 0;
          const visible = Math.abs(s) <= 1;
          const transform = front
            ? 'translateX(0) scale(1) rotate(0deg)'
            : s < 0
              ? 'translateX(-42%) translateY(3%) scale(0.84) rotate(-6deg)'
              : 'translateX(42%) translateY(3%) scale(0.84) rotate(6deg)';

          return (
            <div
              key={video.videoUrl || video.title}
              className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-[#2A2D17] shadow-[0_30px_70px_-25px_rgba(30,33,21,0.55)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(.22,.8,.3,1)]"
              style={{ transform, zIndex: front ? 30 : 20, opacity: visible ? 1 : 0, pointerEvents: visible ? 'auto' : 'none' }}
              aria-hidden={!front}
            >
              <video
                ref={(el) => {
                  refs.current[i] = el;
                }}
                src={video.videoUrl}
                poster={video.poster}
                preload={front ? 'metadata' : 'none'}
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
                onClick={front ? togglePlay : undefined}
                onPlay={() => front && setPlaying(true)}
                onPause={() => front && setPlaying(false)}
                onEnded={() => front && setPlaying(false)}
                onTimeUpdate={(e) => front && setTime(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => front && setDuration(e.currentTarget.duration)}
                onDurationChange={(e) => front && setDuration(e.currentTarget.duration)}
              />

              {!front && (
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => go(s)}
                  aria-label={`Show ${video.title}`}
                  className="absolute inset-0 bg-white/30 backdrop-blur-[1px]"
                />
              )}

              {front && (
                <>
                  {/* Centre play button with pulse ring */}
                  {!playing && (
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={`Play ${video.title}`}
                      className="absolute left-1/2 top-1/2 z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center"
                    >
                      <span className="absolute inline-flex h-24 w-24 animate-ping rounded-full bg-[#4E5426]/30" />
                      <span className="absolute h-[92px] w-[92px] rounded-full bg-[#4E5426]/25" />
                      <span className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full bg-[#4E5426] text-white shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform hover:scale-105">
                        <FaPlay className="ml-1 text-[24px]" aria-hidden="true" />
                      </span>
                    </button>
                  )}

                  {/* Bottom controls */}
                  <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/70 via-black/30 to-transparent px-4 pb-4 pt-12">
                    <div
                      role="slider"
                      tabIndex={0}
                      aria-label="Seek"
                      aria-valuemin={0}
                      aria-valuemax={Math.round(duration)}
                      aria-valuenow={Math.round(time)}
                      onClick={seek}
                      onKeyDown={(e) => {
                        const v = current();
                        if (!v) return;
                        if (e.key === 'ArrowRight') v.currentTime = Math.min(duration, v.currentTime + 5);
                        if (e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 5);
                      }}
                      className="group relative flex h-4 cursor-pointer items-center"
                    >
                      <div className="h-[3px] w-full rounded-full bg-white/80" />
                      <div className="absolute left-0 h-[3px] rounded-full bg-[#E3CC9D]" style={{ width: `${pct}%` }} />
                      <div
                        className="absolute h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[#E3CC9D] shadow ring-2 ring-[#4E5426]/40"
                        style={{ left: `${pct}%` }}
                      />
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={togglePlay}
                          aria-label={playing ? 'Pause' : 'Play'}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                        >
                          {playing ? <FaPause className="text-[14px]" /> : <FaPlay className="ml-0.5 text-[14px]" />}
                        </button>
                        <span className="font-body text-[13px] font-semibold tabular-nums text-white">
                          {fmt(time)} / {fmt(duration)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={toggleMute}
                        aria-label={muted ? 'Unmute' : 'Mute'}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                      >
                        {muted ? <FaVolumeXmark className="text-[15px]" /> : <FaVolumeHigh className="text-[15px]" />}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* Arrows sit over the edges of the side cards */}
      {n > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous video"
            className="absolute left-1 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1E2115] shadow-[0_6px_20px_rgba(0,0,0,0.15)] transition-transform hover:scale-105 sm:left-[9%] sm:h-12 sm:w-12"
          >
            <FaChevronLeft className="text-[15px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next video"
            className="absolute right-1 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#1E2115] shadow-[0_6px_20px_rgba(0,0,0,0.15)] transition-transform hover:scale-105 sm:right-[9%] sm:h-12 sm:w-12"
          >
            <FaChevronRight className="text-[15px]" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}

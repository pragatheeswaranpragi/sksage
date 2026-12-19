import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import BrandWordmark from './BrandWordmark';
import ResilientImage from './ResilientImage';
import { EDITORIAL_EASE } from './SectionReveal';

interface HomeReelsGalleryProps {
  onNavigate: (path: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

interface ReelItem {
  id: string;
  indexLabel: string;
  title: string;
  caption: string;
  subtitle: string;
  duration: string;
  category: 'Skin & Hair Clinic' | 'Hair Studio';
  src: string;
  poster: string;
  route: string;
}

const HOME_REELS: ReelItem[] = [
  {
    id: 'clinic-consultation',
    indexLabel: '01',
    title: 'Doctor-Led Consultation',
    caption: 'Private one-on-one clinical assessment',
    subtitle: 'Skin & Hair Clinic',
    duration: '0:08',
    category: 'Skin & Hair Clinic',
    src: '/assets/videos/clinic-consultation.mp4',
    poster: '/assets/videos/clinic-consultation-poster.jpg',
    route: '/skin-clinic',
  },
  {
    id: 'clinic-skin-scan',
    indexLabel: '02',
    title: '3D Skin Diagnostics',
    caption: 'High-resolution dermal & pigment mapping',
    subtitle: 'Skin & Hair Clinic',
    duration: '0:06',
    category: 'Skin & Hair Clinic',
    src: '/assets/videos/clinic-skin-scan.mp4',
    poster: '/assets/videos/clinic-skin-scan-poster.jpg',
    route: '/services/skin-aesthetic',
  },
  {
    id: 'studio-scalp-precision',
    indexLabel: '03',
    title: 'Follicular Restoration',
    caption: 'Precision GFC & scalp micro-infusion',
    subtitle: 'Hair Studio & Clinic',
    duration: '0:07',
    category: 'Hair Studio',
    src: '/assets/videos/studio-scalp-precision.mp4',
    poster: '/assets/videos/studio-scalp-precision-poster.jpg',
    route: '/services/hair-aesthetic',
  },
  {
    id: 'clinic-light-probe',
    indexLabel: '04',
    title: 'Clinical Light Therapy',
    caption: 'US-FDA calibrated follicular imaging',
    subtitle: 'Skin & Hair Clinic',
    duration: '0:08',
    category: 'Skin & Hair Clinic',
    src: '/assets/videos/clinic-light-probe.mp4',
    poster: '/assets/videos/clinic-light-probe-poster.jpg',
    route: '/services/skin-aesthetic/laser-toning-pigmentation',
  },
  {
    id: 'studio-crimson-led',
    indexLabel: '05',
    title: 'Phototherapy Sanctuary',
    caption: 'Calming cellular LED light renewal',
    subtitle: 'Hair Studio & Clinic',
    duration: '0:06',
    category: 'Hair Studio',
    src: '/assets/videos/studio-crimson-led.mp4',
    poster: '/assets/videos/studio-crimson-led-poster.jpg',
    route: '/services/hair-system',
  },
  {
    id: 'studio-treatment-plan',
    indexLabel: '06',
    title: 'Bespoke Care Planning',
    caption: 'Tailored protocols inside private suites',
    subtitle: 'Hair Studio',
    duration: '0:09',
    category: 'Hair Studio',
    src: '/assets/videos/studio-treatment-plan.mp4',
    poster: '/assets/videos/studio-treatment-plan-poster.jpg',
    route: '/hair-studio',
  },
];

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

interface StoryReelCardProps {
  reel: ReelItem;
  totalCount: number;
  offset: number;
  isPaused: boolean;
  onSelect: () => void;
  onTogglePause: () => void;
  onVideoEnded: () => void;
  onNavigate: (path: string) => void;
}

function StoryReelCard({
  reel,
  totalCount,
  offset,
  isPaused,
  onSelect,
  onTogglePause,
  onVideoEnded,
  onNavigate,
}: StoryReelCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevCenterRef = useRef<boolean>(false);
  const [progress, setProgress] = useState(0);
  const isCenter = offset === 0;
  const absOffset = Math.abs(offset);

  useEffect(() => {
    const video = videoRef.current;
    const justEnteredCenter = isCenter && !prevCenterRef.current;
    prevCenterRef.current = isCenter;

    if (!video) return;
    if (isCenter) {
      if (justEnteredCenter || video.ended) {
        video.currentTime = 0;
        setProgress(0);
      }
      if (!isPaused) {
        const p = video.play();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      } else {
        video.pause();
      }
    } else {
      video.pause();
      setProgress(0);
    }
  }, [isCenter, isPaused]);

  const scale = isCenter ? 1 : absOffset === 1 ? 0.85 : absOffset === 2 ? 0.72 : 0.6;
  const opacity = isCenter ? 1 : absOffset === 1 ? 0.92 : absOffset === 2 ? 0.72 : 0.32;
  const zIndex = 30 - absOffset * 8;
  const translateXPercent =
    offset === 0
      ? 0
      : offset === 1
        ? 108
        : offset === -1
          ? -108
          : offset === 2
            ? 198
            : offset === -2
              ? -198
              : offset > 0
                ? 278
                : -278;

  const totalFormatted = String(totalCount).padStart(2, '0');

  return (
    <motion.div
      initial={false}
      animate={{
        x: `${translateXPercent}%`,
        scale,
        opacity,
        zIndex,
      }}
      transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
      onClick={() => {
        if (isCenter) {
          onTogglePause();
        } else {
          onSelect();
        }
      }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[232px] sm:w-[254px] lg:w-[266px] select-none cursor-pointer"
      style={{ willChange: 'transform, opacity' }}
    >
      {/* Clean Card Shell — Center Active Ring Is Rendered Fixed & Sticky Above the Stage */}
      <article
        className={`relative aspect-[9/15] rounded-[26px] bg-[#181A22] overflow-hidden transition-shadow duration-500 ${
          isCenter
            ? 'shadow-[0_24px_56px_rgba(48,30,44,0.22)]'
            : 'border border-[#E5DCE4] shadow-[0_14px_30px_rgba(47,49,54,0.10)] hover:border-[#D9BDCB]'
        }`}
      >
        {/* Poster Fallback */}
        <ResilientImage
          src={reel.poster}
          alt={reel.title}
          fallbackLabel={reel.title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Full-Bleed Vertical Reel Video — Auto-Advances to Next Video on Ended */}
        <video
          ref={videoRef}
          src={reel.src}
          poster={reel.poster}
          muted
          playsInline
          preload={absOffset <= 1 ? 'auto' : 'metadata'}
          onTimeUpdate={(e) => {
            if (!isCenter) return;
            const v = e.currentTarget;
            if (v.duration > 0) {
              setProgress((v.currentTime / v.duration) * 100);
            }
          }}
          onEnded={() => {
            if (isCenter && !isPaused) {
              setProgress(100);
              onVideoEnded();
            }
          }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Top & Bottom Silky Cinematic Gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#121318]/72 via-[#121318]/28 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#121318]/88 via-[#121318]/44 to-transparent"
        />

        {/* Live Reel Playback Progress Track Across Top Edge */}
        <div className="absolute top-2.5 inset-x-3.5 z-20 h-[2.5px] rounded-full bg-white/25 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#FEDA75] via-[#F1D4DF] to-white transition-[width] duration-150 ease-linear"
            style={{ width: isCenter ? `${Math.max(progress, 3)}%` : '0%' }}
          />
        </div>

        {/* Top Floating Reel Identity Chrome */}
        <div className="absolute top-5 inset-x-3.5 z-20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <div className="min-w-0 leading-tight drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]">
              <BrandWordmark size="xs" tone="light" />
              <p className="text-[9.5px] text-white/80 truncate mt-0.5">{reel.subtitle}</p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/35 backdrop-blur-md border border-white/20 text-[9.5px] font-semibold text-white/95 tabular-nums shrink-0">
            {isCenter && !isPaused && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#FEDA75] animate-pulse" />
            )}
            <span>
              {reel.indexLabel}/{totalFormatted}
            </span>
          </span>
        </div>

        {/* Center Tap-to-Play Indicator When Paused */}
        {isCenter && isPaused && (
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <span className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md text-[#23202A] shadow-lg inline-flex items-center justify-center">
              <Play className="w-5 h-5 ml-0.5" />
            </span>
          </div>
        )}

        {/* Bottom Floating Reel Story Caption + Controls */}
        <div className="absolute bottom-0 inset-x-0 z-20 p-4 flex flex-col gap-2">
          <div className="flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F1D4DF] tabular-nums">
                REEL / {reel.indexLabel} · {reel.duration}
              </p>
              <h3 className="mt-0.5 font-display text-[1.35rem] font-semibold text-white leading-tight truncate">
                {reel.title}
              </h3>
              <p className="mt-0.5 text-[11px] text-white/80 truncate">{reel.caption}</p>
            </div>

            {isCenter && (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onTogglePause();
                  }}
                  aria-label={isPaused ? `Play ${reel.title}` : `Pause ${reel.title}`}
                  className="w-8 h-8 rounded-full bg-white/18 hover:bg-white/32 backdrop-blur-md border border-white/28 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  {isPaused ? (
                    <Play className="w-3.5 h-3.5 ml-0.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                </button>
                <a
                  href={reel.route}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onNavigate(reel.route);
                  }}
                  aria-label={`Explore ${reel.title}`}
                  className="w-8 h-8 rounded-full bg-white hover:bg-[#F1D4DF] text-[#23202A] inline-flex items-center justify-center shadow-sm transition-colors"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </article>
    </motion.div>
  );
}

export default function HomeReelsGallery({ onNavigate }: HomeReelsGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(2);
  const [isPaused, setIsPaused] = useState(false);

  const total = HOME_REELS.length;

  const goTo = useCallback(
    (next: number) => {
      setActiveIdx(((next % total) + total) % total);
      setIsPaused(false);
    },
    [total]
  );

  const advanceNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % total);
  }, [total]);

  return (
    <section
      aria-label="SK Sage Reels Gallery"
      className="relative py-12 sm:py-16 bg-[#FCF9FB] border-b border-[#EAE5EC] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-8 lg:px-10">
        {/* Centered Editorial Title */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <h2 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold tracking-tight leading-[1.08] text-[#2A2228]">
            <span>Good work </span>
            <span className="font-display italic font-medium text-[#9A4E70]">
              Great moments
            </span>
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B646C]">
            Private consultations, clinical sessions, and real moments inside SK Sage.
          </p>
        </div>

        {/* Soft Rounded Pastel Showcase Stage */}
        <div className="relative rounded-[32px] border border-[#EFE6EC] bg-gradient-to-b from-white via-[#FCF8FA] to-[#F7F0F5] shadow-[0_14px_48px_rgba(47,49,54,0.04)] overflow-hidden pt-5 pb-6 sm:pt-7 sm:pb-7">
          {/* Subtle Ambient Soft Glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-1/2 -translate-x-1/2 w-[520px] h-[200px] rounded-full bg-[#F1D4DF]/32 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-8 left-[11%] text-[#C9A8CE]/75 text-base select-none"
          >
            ✦
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 right-[12%] text-[#D8A58C]/75 text-lg select-none"
          >
            ✦
          </div>

          {/* Smooth Left & Right Edge Curtains */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-20 lg:w-28 z-30 bg-gradient-to-r from-[#FCF8FA] via-[#FCF8FA]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-20 lg:w-28 z-30 bg-gradient-to-l from-[#FCF8FA] via-[#FCF8FA]/70 to-transparent"
          />

          {/* 3D Depth-Stepped Reel Carousel Stage with FIXED Sticky Center Insta-Gradient Frame */}
          <div className="relative h-[450px] sm:h-[480px] lg:h-[500px] w-full">
            {/* Sliding Reel Cards Passing Smoothly Through the Fixed Center Frame */}
            {HOME_REELS.map((reel, idx) => (
              <StoryReelCard
                key={reel.id}
                reel={reel}
                totalCount={total}
                offset={getCircularOffset(idx, activeIdx, total)}
                isPaused={isPaused}
                onSelect={() => goTo(idx)}
                onTogglePause={() => setIsPaused((prev) => !prev)}
                onVideoEnded={advanceNext}
                onNavigate={onNavigate}
              />
            ))}

            {/* FIXED, STICKY Center Hollow 4px Instagram-Style Gradient Outline + Soft Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[232px] sm:w-[254px] lg:w-[266px] aspect-[9/15] z-[38]"
            >
              {/* Soft Ambient Outer Glow */}
              <div
                className="absolute -inset-2.5 rounded-[34px] opacity-35 blur-md"
                style={{
                  background:
                    'linear-gradient(135deg, #feda75 0%, #fa7e1e 25%, #d62976 55%, #962fbf 80%, #635bff 100%)',
                }}
              />
              {/* Crisp Stationary 4px Hollow Gradient Frame Hugging All 4 Edges Concentrically */}
              <div className="absolute -inset-[4px] reel-sticky-insta-frame" />
            </div>
          </div>

          {/* Clean Prev / Progress Dots / Next Controls */}
          <div className="relative z-40 mt-3 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              aria-label="Previous reel"
              className="w-9 h-9 rounded-full bg-white hover:bg-[#FCF3F7] border border-[#E9DFE7] text-[#2F3136] inline-flex items-center justify-center shadow-[0_2px_10px_rgba(47,49,54,0.05)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Select reel">
              {HOME_REELS.map((reel, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={`Show ${reel.title}`}
                    onClick={() => goTo(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      active
                        ? 'w-7 bg-gradient-to-r from-[#FA7E1E] via-[#D62976] to-[#962FBF]'
                        : 'w-1.5 bg-[#D8C6D0] hover:bg-[#B89AA9]'
                    }`}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              aria-label="Next reel"
              className="w-9 h-9 rounded-full bg-white hover:bg-[#FCF3F7] border border-[#E9DFE7] text-[#2F3136] inline-flex items-center justify-center shadow-[0_2px_10px_rgba(47,49,54,0.05)] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

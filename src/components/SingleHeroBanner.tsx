import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Phone,
  Play,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import type { DivisionId } from '../data/divisionsData';
import { BRAND_IDENTITY } from '../data/skSageCollections';
import BrandWordmark from './BrandWordmark';
import { CINEMATIC_FILTER_PRESETS } from './CinematicBannerVideo';
import ResilientImage from './ResilientImage';
import { EDITORIAL_EASE } from './SectionReveal';

interface TriptychClip {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
  objectPosition: string;
  variant: 'clinic' | 'studio';
}

interface TriptychPanelConfig {
  panelId: string;
  staggerOffsetMs: number;
  intervalMs: number;
  clips: TriptychClip[];
}

// 3-panel vertical cinema triptych (matching reference 3-up composition:
// Left = consultation portrait | Center = macro gloved clinical/scalp instrument | Right = diagnostic/LED treatment)
const TRIPTYCH_PANELS: TriptychPanelConfig[] = [
  {
    panelId: 'left-consultation',
    staggerOffsetMs: 0,
    intervalMs: 7800,
    clips: [
      {
        id: 'clinic-consultation',
        title: 'Doctor-Led Consultation',
        subtitle: 'Private Clinical Suite',
        src: '/assets/videos/clinic-consultation.mp4',
        poster: '/assets/videos/clinic-consultation-poster.jpg',
        objectPosition: 'object-[50%_24%]',
        variant: 'clinic',
      },
      {
        id: 'studio-treatment-plan',
        title: 'Bespoke Care Planning',
        subtitle: 'Personalised Protocols',
        src: '/assets/videos/studio-treatment-plan.mp4',
        poster: '/assets/videos/studio-treatment-plan-poster.jpg',
        objectPosition: 'object-[50%_26%]',
        variant: 'clinic',
      },
    ],
  },
  {
    panelId: 'center-precision',
    staggerOffsetMs: 2600,
    intervalMs: 7400,
    clips: [
      {
        id: 'clinic-light-probe',
        title: 'Clinical Light Therapy',
        subtitle: 'US-FDA Precision',
        src: '/assets/videos/clinic-light-probe.mp4',
        poster: '/assets/videos/clinic-light-probe-poster.jpg',
        objectPosition: 'object-[50%_48%]',
        variant: 'clinic',
      },
      {
        id: 'studio-scalp-precision',
        title: 'Follicular Restoration',
        subtitle: 'Micro-Precision Care',
        src: '/assets/videos/studio-scalp-precision.mp4',
        poster: '/assets/videos/studio-scalp-precision-poster.jpg',
        objectPosition: 'object-[50%_42%]',
        variant: 'studio',
      },
    ],
  },
  {
    panelId: 'right-sanctuary',
    staggerOffsetMs: 5200,
    intervalMs: 8000,
    clips: [
      {
        id: 'clinic-skin-scan',
        title: '3D Skin Diagnostics',
        subtitle: 'Evidence-Led Analysis',
        src: '/assets/videos/clinic-skin-scan.mp4',
        poster: '/assets/videos/clinic-skin-scan-poster.jpg',
        objectPosition: 'object-[50%_42%]',
        variant: 'clinic',
      },
      {
        id: 'studio-crimson-led',
        title: 'Phototherapy Sanctuary',
        subtitle: 'Cellular LED Renewal',
        src: '/assets/videos/studio-crimson-led.mp4',
        poster: '/assets/videos/studio-crimson-led-poster.jpg',
        objectPosition: 'object-[50%_56%]',
        variant: 'studio',
      },
    ],
  },
];

const ALL_MOBILE_CLIPS: TriptychClip[] = [
  TRIPTYCH_PANELS[0].clips[0],
  TRIPTYCH_PANELS[1].clips[0],
  TRIPTYCH_PANELS[2].clips[0],
  TRIPTYCH_PANELS[1].clips[1],
  TRIPTYCH_PANELS[2].clips[1],
  TRIPTYCH_PANELS[0].clips[1],
];

interface TriptychPanelProps {
  panel: TriptychPanelConfig;
  isPaused: boolean;
  prefersReducedMotion: boolean;
}

function TriptychVideoPanel({
  panel,
  isPaused,
  prefersReducedMotion,
}: TriptychPanelProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const prevIdxRef = useRef(0);

  const validClips = panel.clips.filter((c) => !failedIds[c.id]);
  const safeIdx = validClips.length > 0 ? activeIdx % validClips.length : 0;
  const activeClip = validClips[safeIdx] ?? panel.clips[0];

  // Staggered smooth continuous loop transitions across all 3 panels
  useEffect(() => {
    if (prefersReducedMotion || isPaused || validClips.length <= 1) return;

    let intervalId: number | undefined;
    const initialTimeout = window.setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % validClips.length);
      intervalId = window.setInterval(() => {
        setActiveIdx((prev) => (prev + 1) % validClips.length);
      }, panel.intervalMs);
    }, panel.intervalMs + panel.staggerOffsetMs);

    return () => {
      window.clearTimeout(initialTimeout);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [prefersReducedMotion, isPaused, validClips.length, panel.intervalMs, panel.staggerOffsetMs]);

  useEffect(() => {
    if (prefersReducedMotion || validClips.length === 0) return;
    const switched = prevIdxRef.current !== safeIdx;
    prevIdxRef.current = safeIdx;

    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === safeIdx) {
        if (isPaused) {
          video.pause();
        } else {
          if (switched || video.ended) {
            video.currentTime = 0;
          }
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [safeIdx, isPaused, prefersReducedMotion, validClips.length]);

  const preset = CINEMATIC_FILTER_PRESETS.editorial;
  // Use the exact same unified warm editorial filter across all 3 panels
  const unifiedCssFilter = preset.clinicFilter;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#2A2C32] select-none">
      {/* Underlying Poster for Zero-Flash Render */}
      <ResilientImage
        src={activeClip.poster}
        alt={activeClip.title}
        fallbackLabel={activeClip.title}
        className={`w-full h-full object-cover ${activeClip.objectPosition}`}
      />

      {/* Smooth Crossfading Endless-Loop Cinema Videos */}
      {!prefersReducedMotion &&
        validClips.map((clip, idx) => {
          const isActive = idx === safeIdx;
          return (
            <video
              key={clip.id}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={clip.src}
              poster={clip.poster}
              muted
              playsInline
              loop
              autoPlay={!isPaused}
              preload="auto"
              aria-hidden="true"
              onEnded={(e) => {
                if (!isPaused) {
                  e.currentTarget.currentTime = 0;
                  void e.currentTarget.play().catch(() => {});
                }
              }}
              onError={() => {
                setFailedIds((prev) => ({ ...prev, [clip.id]: true }));
              }}
              style={{ filter: unifiedCssFilter }}
              className={`absolute inset-0 w-full h-full object-cover ${clip.objectPosition} transition-[opacity,transform,filter] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? 'opacity-100 scale-[1.01]' : 'opacity-0 scale-[1.05] pointer-events-none'
              }`}
            />
          );
        })}
    </div>
  );
}

interface SingleHeroBannerProps {
  onSelectDivision: (divisionId: DivisionId) => void;
  onOpenQuickBooking?: (service?: string) => void;
  onNavigate: (path: string) => void;
}

export default function SingleHeroBanner({
  onSelectDivision,
  onOpenQuickBooking,
  onNavigate,
}: SingleHeroBannerProps) {
  const [isPaused, setIsPaused] = useState(false);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const mobileVideoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const prevMobileIdxRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  const goMobile = useCallback((next: number) => {
    setMobileIdx(((next % ALL_MOBILE_CLIPS.length) + ALL_MOBILE_CLIPS.length) % ALL_MOBILE_CLIPS.length);
  }, []);

  // Mobile smooth video sync
  useEffect(() => {
    if (prefersReducedMotion) return;
    const switched = prevMobileIdxRef.current !== mobileIdx;
    prevMobileIdxRef.current = mobileIdx;

    mobileVideoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === mobileIdx) {
        if (isPaused) {
          video.pause();
        } else {
          if (switched || video.ended) video.currentTime = 0;
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        }
      } else {
        video.pause();
      }
    });
  }, [mobileIdx, isPaused, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setMobileIdx((prev) => (prev + 1) % ALL_MOBILE_CLIPS.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const activeMobileClip = ALL_MOBILE_CLIPS[mobileIdx];
  const preset = CINEMATIC_FILTER_PRESETS.editorial;

  return (
    <section
      aria-label="SK Sage Cinematic Sanctuary Banner"
      className="relative bg-white border-b border-[#E8E7EB] overflow-hidden"
    >
      {/* Full-Bleed Zero-Gap Continuous 3-Video Cinema Row */}
      <div className="relative w-full h-[76svh] sm:h-[82vh] lg:h-[86vh] min-h-[520px] max-h-[860px] bg-[#2A2C32] overflow-hidden">
        {/* Desktop & Tablet: Zero-Gap Flush 3-Column Video Row Playing as One Seamless Film */}
        <div className="hidden md:grid md:grid-cols-3 w-full h-full gap-0">
          {TRIPTYCH_PANELS.map((panel) => (
            <TriptychVideoPanel
              key={panel.panelId}
              panel={panel}
              isPaused={isPaused}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Mobile: Single Full-Bleed Looping Vertical Cinema Frame Cycling All 6 Videos */}
        <div className="md:hidden relative w-full h-full overflow-hidden bg-[#2A2C32]">
          <ResilientImage
            src={activeMobileClip.poster}
            alt={activeMobileClip.title}
            fallbackLabel={activeMobileClip.title}
            className={`w-full h-full object-cover ${activeMobileClip.objectPosition}`}
          />
          {!prefersReducedMotion &&
            ALL_MOBILE_CLIPS.map((clip, idx) => {
              const isActive = idx === mobileIdx;
              return (
                <video
                  key={`mobile-${clip.id}`}
                  ref={(el) => {
                    mobileVideoRefs.current[idx] = el;
                  }}
                  src={clip.src}
                  poster={clip.poster}
                  muted
                  playsInline
                  loop
                  autoPlay={!isPaused}
                  preload="auto"
                  aria-hidden="true"
                  onEnded={(e) => {
                    if (!isPaused) {
                      e.currentTarget.currentTime = 0;
                      void e.currentTarget.play().catch(() => {});
                    }
                  }}
                  style={{ filter: preset.clinicFilter }}
                  className={`absolute inset-0 w-full h-full object-cover ${clip.objectPosition} transition-[opacity,transform,filter] duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? 'opacity-100 scale-[1.01]' : 'opacity-0 scale-[1.05] pointer-events-none'
                  }`}
                />
              );
            })}

          {/* Mobile Prev/Next Subtle Arrows */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => goMobile(mobileIdx - 1)}
              aria-label="Previous video"
              className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md text-[#2F3136] inline-flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => goMobile(mobileIdx + 1)}
              aria-label="Next video"
              className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md text-[#2F3136] inline-flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Permanent Transparent Warm Editorial Filter Layer Over the Video Row */}
        <div
          aria-hidden="true"
          style={{ background: preset.clinicToneOverlay }}
          className="pointer-events-none absolute inset-0 z-10 mix-blend-multiply"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 cinematic-vignette opacity-70"
        />
        <div
          aria-hidden="true"
          style={{ opacity: preset.grainOpacity }}
          className="pointer-events-none absolute -inset-4 z-10 cinematic-grain"
        />

        {/* Gentle Bottom Fade Only for Clean Text Readability (No Milky Veil Over Video) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[#1E2025]/18"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-52 sm:h-56 bg-gradient-to-t from-[#1A1614]/70 via-[#1A1614]/24 to-transparent"
        />

        {/* Refined Floating Editorial Text & Actions Directly Over Banner (No Text Box Background) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
          <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 pb-6 sm:pb-8 lg:pb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 md:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="min-w-0"
            >
              <p className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-[#F8E2EC] drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)]">
                <span>{BRAND_IDENTITY.heritage}</span>
                <span aria-hidden="true" className="text-white/45">
                  ·
                </span>
                <span>Skin &amp; Hair Clinic</span>
                <span aria-hidden="true" className="text-white/45">
                  ·
                </span>
                <span>Hair Studio</span>
              </p>
              <h1 className="mt-1.5 font-display text-xl sm:text-2xl lg:text-[1.8rem] font-normal leading-snug tracking-[0.015em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.38)] flex flex-wrap items-center">
                <BrandWordmark size="md" tone="light" className="translate-y-[1px]" />
                <span aria-hidden="true" className="mx-2.5 text-[#F1D4DF]/80 font-light">
                  —
                </span>
                <span className="italic font-light text-[#FCEBF2]">
                  Where Expertise Meets Elegance
                </span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="pointer-events-auto flex flex-wrap items-center gap-2 shrink-0"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenQuickBooking ? onOpenQuickBooking() : onNavigate('/contact')
                }
                className="min-h-[38px] inline-flex items-center justify-center gap-1.5 px-4.5 py-2 rounded-full bg-white/95 hover:bg-[#FCF6F8] text-[#2F3136] text-xs font-medium tracking-[0.02em] shadow-[0_4px_16px_rgba(24,26,30,0.20)] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{BRAND_IDENTITY.ctaPrimary}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#7A4F60]" />
              </button>

              <button
                type="button"
                onClick={() => onSelectDivision('hair-clinic')}
                className="min-h-[38px] inline-flex items-center px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/28 text-white text-xs font-normal tracking-[0.02em] transition-colors cursor-pointer whitespace-nowrap"
              >
                Skin &amp; Hair Clinic
              </button>

              <button
                type="button"
                onClick={() => onSelectDivision('non-surgical-hair-studio')}
                className="min-h-[38px] inline-flex items-center px-3.5 py-2 rounded-full bg-[#F1D4DF]/22 hover:bg-[#F1D4DF]/35 backdrop-blur-sm border border-[#F1D4DF]/45 text-white text-xs font-normal tracking-[0.02em] transition-colors cursor-pointer whitespace-nowrap"
              >
                Hair Studio
              </button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Clean Sanctuary Info & Playback Strip Beneath Banner */}
      <div className="bg-gradient-to-r from-white via-[#FCF7F9] to-white border-t border-[#ECEAEF]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 py-3.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-xs">
          <p className="text-[#5D6068] inline-flex items-center flex-wrap">
            <BrandWordmark size="sm" tone="dark" />
            <span aria-hidden="true" className="mx-2.5 text-[#D5CFD7]">
              ·
            </span>
            <span className="italic text-[#7A4F60]">{CLINIC_INFO.branchesLine}</span>
          </p>

          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Play banner videos' : 'Pause banner videos'}
              title={isPaused ? 'Play banner videos' : 'Pause banner videos'}
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#F6F6F8] hover:bg-[#F1D4DF]/55 border border-[#E6E7EB] text-[#2F3136] transition-colors cursor-pointer"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>

            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#2F3136] hover:text-[#7A4F60] transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#7A4F60]" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

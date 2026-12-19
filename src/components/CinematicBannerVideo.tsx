import { useEffect, useRef, useState } from 'react';
import type { BannerVideoClip } from '../data/divisionsData';
import ResilientImage from './ResilientImage';

export type CinematicFilterPresetId =
  | 'house-signature'
  | 'warm-35mm'
  | 'velvet-noir'
  | 'editorial';

export interface CinematicFilterPreset {
  id: CinematicFilterPresetId;
  label: string;
  shortLabel: string;
  grainOpacity: number;
  clinicFilter: string;
  clinicHoverFilter: string;
  studioFilter: string;
  studioHoverFilter: string;
  clinicToneOverlay: string;
  studioToneOverlay: string;
}

export const CINEMATIC_FILTER_PRESETS: Record<CinematicFilterPresetId, CinematicFilterPreset> = {
  'house-signature': {
    id: 'house-signature',
    label: 'Soft Rose Cinema',
    shortLabel: 'Cinema',
    grainOpacity: 0.08,
    clinicFilter: 'contrast(1.04) saturate(0.88) brightness(0.98) sepia(0.08) hue-rotate(-6deg)',
    clinicHoverFilter: 'contrast(1.06) saturate(0.96) brightness(1.03) sepia(0.05) hue-rotate(-4deg)',
    studioFilter: 'contrast(1.08) saturate(0.84) brightness(0.95) sepia(0.06)',
    studioHoverFilter: 'contrast(1.10) saturate(0.94) brightness(1.01) sepia(0.04)',
    clinicToneOverlay:
      'linear-gradient(155deg, rgba(241,212,223,0.28) 0%, rgba(255,255,255,0.10) 48%, rgba(56,58,64,0.20) 100%)',
    studioToneOverlay:
      'linear-gradient(155deg, rgba(241,212,223,0.22) 0%, rgba(120,124,134,0.14) 50%, rgba(47,49,54,0.26) 100%)',
  },
  'warm-35mm': {
    id: 'warm-35mm',
    label: '35mm Blush Film',
    shortLabel: '35mm',
    grainOpacity: 0.13,
    clinicFilter: 'contrast(1.03) saturate(0.90) brightness(0.99) sepia(0.18) hue-rotate(-10deg)',
    clinicHoverFilter: 'contrast(1.06) saturate(0.98) brightness(1.04) sepia(0.14) hue-rotate(-8deg)',
    studioFilter: 'contrast(1.06) saturate(0.86) brightness(0.96) sepia(0.16) hue-rotate(-8deg)',
    studioHoverFilter: 'contrast(1.09) saturate(0.96) brightness(1.02) sepia(0.12) hue-rotate(-6deg)',
    clinicToneOverlay:
      'linear-gradient(145deg, rgba(241,212,223,0.34) 0%, rgba(226,204,212,0.16) 54%, rgba(62,58,64,0.22) 100%)',
    studioToneOverlay:
      'linear-gradient(145deg, rgba(241,212,223,0.26) 0%, rgba(154,132,140,0.16) 55%, rgba(54,52,58,0.26) 100%)',
  },
  'velvet-noir': {
    id: 'velvet-noir',
    label: 'Soft Charcoal',
    shortLabel: 'Charcoal',
    grainOpacity: 0.11,
    clinicFilter: 'contrast(1.14) saturate(0.58) brightness(0.92) sepia(0.06)',
    clinicHoverFilter: 'contrast(1.16) saturate(0.70) brightness(0.98) sepia(0.04)',
    studioFilter: 'contrast(1.16) saturate(0.54) brightness(0.90)',
    studioHoverFilter: 'contrast(1.18) saturate(0.68) brightness(0.96)',
    clinicToneOverlay:
      'linear-gradient(160deg, rgba(241,212,223,0.16) 0%, rgba(74,77,85,0.22) 52%, rgba(44,46,52,0.36) 100%)',
    studioToneOverlay:
      'linear-gradient(160deg, rgba(241,212,223,0.14) 0%, rgba(64,67,74,0.24) 52%, rgba(42,44,50,0.38) 100%)',
  },
  editorial: {
    id: 'editorial',
    label: 'Warm Editorial',
    shortLabel: 'Editorial',
    grainOpacity: 0.05,
    clinicFilter: 'contrast(1.06) saturate(1.10) brightness(0.98) sepia(0.24) hue-rotate(-10deg)',
    clinicHoverFilter: 'contrast(1.08) saturate(1.14) brightness(1.01) sepia(0.20) hue-rotate(-8deg)',
    studioFilter: 'contrast(1.07) saturate(1.06) brightness(0.97) sepia(0.22) hue-rotate(-8deg)',
    studioHoverFilter: 'contrast(1.09) saturate(1.12) brightness(1.00) sepia(0.18) hue-rotate(-6deg)',
    clinicToneOverlay:
      'linear-gradient(155deg, rgba(255,214,162,0.28) 0%, rgba(242,190,138,0.22) 52%, rgba(208,148,104,0.26) 100%)',
    studioToneOverlay:
      'linear-gradient(155deg, rgba(255,210,158,0.26) 0%, rgba(236,184,132,0.20) 52%, rgba(198,140,98,0.28) 100%)',
  },
};

export const CINEMATIC_FILTER_LIST: CinematicFilterPreset[] = [
  CINEMATIC_FILTER_PRESETS['house-signature'],
  CINEMATIC_FILTER_PRESETS['warm-35mm'],
  CINEMATIC_FILTER_PRESETS['velvet-noir'],
  CINEMATIC_FILTER_PRESETS['editorial'],
];

interface CinematicBannerVideoProps {
  clips: BannerVideoClip[];
  fallbackImage: string;
  fallbackAlt: string;
  fallbackLabel?: string;
  fallbackObjectPosition?: string;
  variant: 'clinic' | 'studio';
  filterPreset?: CinematicFilterPresetId;
  isHovered?: boolean;
  isPaused?: boolean;
  onActiveClipChange?: (index: number, clip: BannerVideoClip) => void;
}

export default function CinematicBannerVideo({
  clips,
  fallbackImage,
  fallbackAlt,
  fallbackLabel,
  fallbackObjectPosition = 'object-center',
  variant,
  filterPreset = 'editorial',
  isHovered = false,
  isPaused = false,
  onActiveClipChange,
}: CinematicBannerVideoProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedClipIds, setFailedClipIds] = useState<Record<string, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const prevActiveIndexRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setPrefersReducedMotion(mediaQuery.matches);
    updateMotion();
    mediaQuery.addEventListener?.('change', updateMotion);
    return () => mediaQuery.removeEventListener?.('change', updateMotion);
  }, []);

  const validClips = clips.filter((clip) => !failedClipIds[clip.id]);
  const safeActiveIndex = validClips.length > 0 ? activeIndex % validClips.length : 0;

  useEffect(() => {
    const activeClip = validClips[safeActiveIndex];
    if (activeClip && onActiveClipChange) {
      onActiveClipChange(safeActiveIndex, activeClip);
    }
  }, [safeActiveIndex, validClips.length]);

  useEffect(() => {
    if (prefersReducedMotion || validClips.length === 0) return;
    const switchedClip = prevActiveIndexRef.current !== safeActiveIndex;
    prevActiveIndexRef.current = safeActiveIndex;

    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (idx === safeActiveIndex) {
        if (isPaused) {
          video.pause();
        } else {
          if (switchedClip || video.ended) {
            video.currentTime = 0;
          }
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {
              // Autoplay fallback handled by poster & resilient image underneath
            });
          }
        }
      } else {
        video.pause();
      }
    });
  }, [safeActiveIndex, isPaused, prefersReducedMotion, validClips.length]);

  // Safety crossfade timer in case a clip stalls or has only 1 clip
  useEffect(() => {
    if (prefersReducedMotion || isPaused || validClips.length <= 1) return;
    const fallbackTimer = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % validClips.length);
    }, 9500);
    return () => window.clearTimeout(fallbackTimer);
  }, [safeActiveIndex, isPaused, prefersReducedMotion, validClips.length]);

  const preset = CINEMATIC_FILTER_PRESETS[filterPreset];
  const cssFilter =
    variant === 'clinic'
      ? isHovered
        ? preset.clinicHoverFilter
        : preset.clinicFilter
      : isHovered
        ? preset.studioHoverFilter
        : preset.studioFilter;

  const toneOverlay = variant === 'clinic' ? preset.clinicToneOverlay : preset.studioToneOverlay;
  const shouldShowVideos = !prefersReducedMotion && validClips.length > 0;

  return (
    <div
      className={`absolute inset-0 overflow-hidden ${
        variant === 'clinic' ? 'bg-[#EFE9EC]' : 'bg-[#E9EAED]'
      }`}
    >
      {/* Underlying Poster / Fallback Image for instant zero-flash render */}
      <ResilientImage
        src={fallbackImage}
        alt={fallbackAlt}
        fallbackLabel={fallbackLabel}
        className={`w-full h-full object-cover ${fallbackObjectPosition} transition-transform duration-1000 ease-out ${
          isHovered ? 'scale-[1.045]' : 'scale-100'
        }`}
      />

      {/* Crossfading Cinema Video Reel */}
      {shouldShowVideos &&
        validClips.map((clip, idx) => {
          const isActive = idx === safeActiveIndex;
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
              autoPlay={isActive && !isPaused}
              loop={validClips.length === 1}
              preload={idx === 0 || isActive ? 'auto' : 'metadata'}
              aria-hidden="true"
              onEnded={() => {
                if (validClips.length > 1 && isActive && !isPaused) {
                  setActiveIndex((prev) => (prev + 1) % validClips.length);
                }
              }}
              onError={() => {
                setFailedClipIds((prev) => ({ ...prev, [clip.id]: true }));
              }}
              style={{
                filter: cssFilter,
              }}
              className={`absolute inset-0 w-full h-full object-cover ${clip.objectPosition} transition-[opacity,transform,filter] duration-[1100ms] ease-out ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              } ${isHovered ? 'scale-[1.045]' : 'scale-[1.01]'}`}
            />
          );
        })}

      {/* Layer 1: Split-Tone Color Grade LUT Overlay */}
      <div
        aria-hidden="true"
        style={{ background: toneOverlay }}
        className="absolute inset-0 mix-blend-soft-light pointer-events-none transition-opacity duration-500"
      />

      {/* Layer 2: Subtle Anamorphic Edge Light Sheen */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none transition-opacity duration-700 ${
          variant === 'clinic' ? 'cinematic-anamorphic-clinic' : 'cinematic-anamorphic-studio'
        } ${isHovered ? 'opacity-100' : 'opacity-75'}`}
      />

      {/* Layer 3: Optical Cinema Lens Vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 cinematic-vignette pointer-events-none"
      />

      {/* Layer 4: 35mm Fine Film Grain */}
      <div
        aria-hidden="true"
        style={{ opacity: preset.grainOpacity }}
        className="absolute -inset-4 cinematic-grain pointer-events-none"
      />
    </div>
  );
}

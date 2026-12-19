import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { motion } from 'motion/react';
import ResilientImage from './ResilientImage';
import { EDITORIAL_EASE } from './SectionReveal';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface ServiceHeroTemplateProps {
  title: string;
  bullets: string[];
  ctaLabel?: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  breadcrumbs?: BreadcrumbItem[];
  onNavigate?: (path: string) => void;
  onBookClick: () => void;
}

export default function ServiceHeroTemplate({
  title,
  bullets,
  ctaLabel = 'Book Your Appointment',
  image,
  imageAlt,
  imagePosition = 'object-center',
  breadcrumbs,
  onNavigate,
  onBookClick,
}: ServiceHeroTemplateProps) {
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    setIsPortrait(false);
  }, [image]);

  return (
    <section
      aria-label={title}
      className="relative w-full min-h-[360px] sm:min-h-[405px] lg:min-h-[445px] overflow-hidden bg-[#F7F3F6] border-b border-[#E9E2E8] flex items-center"
    >
      {/* Layer 1: Airy Minimal Porcelain-Blush Ambient Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 58% 74% at 14% 18%, rgba(241, 212, 223, 0.36) 0%, rgba(241, 212, 223, 0.08) 54%, transparent 80%), radial-gradient(ellipse 46% 64% at 42% 92%, rgba(235, 226, 236, 0.38) 0%, transparent 74%), linear-gradient(118deg, #FCFAFB 0%, #F7F3F6 48%, #F2EDF2 100%)',
        }}
      />

      {/* Layer 2: Ultra-Minimal Whisper Muffled Grid (Barely-There Architectural Depth) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-full md:w-[62%] muffled-grid-light opacity-55"
      />

      {/* Layer 3: Minimal Hairline Silk Arcs (Soft, Uncluttered, Peaceful) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 920 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMinYMid slice"
        className="pointer-events-none absolute inset-0 w-full md:w-[68%] h-full z-[5]"
      >
        {/* Two Whisper-Soft Upper-Left Open Arcs */}
        <circle
          cx="86"
          cy="44"
          r="190"
          stroke="#DFB9C9"
          strokeOpacity="0.24"
          strokeWidth="0.9"
        />
        <circle
          cx="86"
          cy="44"
          r="285"
          stroke="#FFFFFF"
          strokeOpacity="0.65"
          strokeWidth="1"
        />

        {/* Four Wide-Spaced Flowing Minimal Silk Lines Along Bottom-Left */}
        <path
          d="M -40 310 C 125 288, 250 368, 410 535"
          stroke="#DFB9C9"
          strokeOpacity="0.32"
          strokeWidth="0.95"
        />
        <path
          d="M -40 356 C 115 338, 228 408, 360 540"
          stroke="#FFFFFF"
          strokeOpacity="0.72"
          strokeWidth="1"
        />
        <path
          d="M -40 402 C 102 388, 202 446, 308 545"
          stroke="#E4C2D0"
          strokeOpacity="0.26"
          strokeWidth="0.9"
        />
        <path
          d="M -40 448 C 88 438, 174 482, 256 548"
          stroke="#FFFFFF"
          strokeOpacity="0.58"
          strokeWidth="0.9"
        />
      </svg>

      {/* Layer 4A: Soft Ambient Photo Halo Behind Portrait Shots (Seamless Atmospheric Extension) */}
      {isPortrait && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-y-0 right-0 md:w-[60%] lg:w-[56%] overflow-hidden z-[8] service-hero-photo-mask"
        >
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className={`w-full h-full object-cover ${imagePosition} scale-110 blur-2xl opacity-45 saturate-90`}
          />
        </div>
      )}

      {/* Layer 4B: Right-Side Real Clinic Photograph with Portrait-Aware Framing & True Optical Mask */}
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 overflow-hidden z-[10] transition-[width] duration-300 ${
          isPortrait
            ? 'w-full md:w-[44%] lg:w-[40%] xl:w-[37%] max-w-[490px] service-hero-portrait-mask'
            : 'w-full md:w-[62%] lg:w-[58%] xl:w-[56%] service-hero-photo-mask'
        }`}
      >
        <ResilientImage
          src={image}
          alt={imageAlt}
          fallbackLabel={title}
          onLoad={(e) => {
            const img = e.currentTarget;
            if (img.naturalWidth > 0 && img.naturalHeight > 0) {
              setIsPortrait(img.naturalHeight > img.naturalWidth);
            }
          }}
          className={`w-full h-full object-cover ${imagePosition} service-hero-image-tone`}
        />
        {/* Soft Blush-Pearl Color Harmony Veil (Softens Harsh Dark/Saturated Photo Tones) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 mix-blend-soft-light bg-gradient-to-br from-[#FBF3F7]/48 via-[#F6EEF2]/16 to-[#F1D4DF]/20"
        />
        {/* Whisper-Soft Atmospheric Top & Bottom Edge Feathering */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F7F3F6]/36 via-[#F7F3F6]/10 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F4EEF2]/36 via-[#F4EEF2]/10 to-transparent"
        />
      </div>

      {/* Delicate Pearl-Blush Top Hairline Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] z-[15] bg-gradient-to-r from-[#F1D4DF]/90 via-white/80 to-transparent"
      />

      {/* Layer 5: Left Editorial Content Column */}
      <div className="relative z-20 w-full max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12 py-9 sm:py-11 lg:py-12">
        <div className="max-w-[540px]">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs text-[#6B6D76] mb-5"
            >
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <span key={crumb.label} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true" className="text-[#A5A7B0]">/</span>}
                    {crumb.path && !isLast && onNavigate ? (
                      <a
                        href={crumb.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(crumb.path!);
                        }}
                        className="hover:text-[#2F3136] transition-colors"
                      >
                        {crumb.label}
                      </a>
                    ) : (
                      <span className={isLast ? 'font-medium text-[#7A4F60]' : ''}>
                        {crumb.label}
                      </span>
                    )}
                  </span>
                );
              })}
            </nav>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
            className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-[#23252A] leading-[1.1] tracking-tight text-balance"
          >
            {title}
          </motion.h1>

          <motion.ul
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: EDITORIAL_EASE }}
            className="mt-6 space-y-3"
          >
            {bullets.slice(0, 3).map((bullet) => (
              <li
                key={bullet}
                className="flex items-center gap-3 text-sm sm:text-[15.5px] font-medium text-[#2F3136]"
              >
                <span className="w-[18px] h-[18px] rounded-[4px] bg-[#2F3136] text-white inline-flex items-center justify-center shrink-0 shadow-[0_1px_4px_rgba(47,49,54,0.18)]">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: EDITORIAL_EASE }}
            className="mt-8"
          >
            <button
              type="button"
              onClick={onBookClick}
              className="min-h-[46px] inline-flex items-center justify-center px-7 py-3 rounded-lg bg-[#2F3136] hover:bg-[#444750] text-white text-sm font-semibold tracking-[0.01em] shadow-[0_6px_20px_rgba(47,49,54,0.16)] transition-colors cursor-pointer whitespace-nowrap"
            >
              {ctaLabel}
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

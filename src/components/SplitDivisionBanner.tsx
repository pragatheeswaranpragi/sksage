import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import { BANNER_DIVISION_LIST, DivisionId } from '../data/divisionsData';
import { BRAND_IDENTITY } from '../data/skSageCollections';
import ResilientImage from './ResilientImage';
import { EDITORIAL_EASE } from './SectionReveal';

interface DivisionImageOverride {
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

interface SplitDivisionBannerProps {
  onSelectDivision: (divisionId: DivisionId) => void;
  imageOverrides?: Partial<Record<DivisionId, DivisionImageOverride>>;
  versionSwitch?: {
    label: string;
    path: string;
    onNavigate: (path: string) => void;
  };
}

export default function SplitDivisionBanner({
  onSelectDivision,
  imageOverrides,
  versionSwitch,
}: SplitDivisionBannerProps) {
  const [hoveredId, setHoveredId] = useState<DivisionId | null>(null);

  return (
    <section
      aria-label="Choose between SK Sage Skin & Hair Clinic and SK Sage Hair Studio"
      className="relative bg-[#110F10] border-b border-black/[0.08] overflow-hidden"
    >
      <h1 className="sr-only">
        {BRAND_IDENTITY.name} — {BRAND_IDENTITY.tagline} Select SK Sage Skin &amp; Hair Clinic or SK
        Sage Hair Studio
      </h1>

      {/* 12-Column Architectural Split Banner: 6 Grid (Blush & Gold Clinic) + 6 Grid (Red & Black Hair Studio) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100svh-3.5rem)] lg:min-h-[82vh] max-h-[960px]">
        {BANNER_DIVISION_LIST.map((division, idx) => {
          const isClinic = division.id === 'hair-clinic';
          const isHovered = hoveredId === division.id;
          const isOtherHovered = hoveredId !== null && hoveredId !== division.id;
          const override = imageOverrides?.[division.id];
          const activeImage = override?.image ?? division.image;
          const activeAlt = override?.imageAlt ?? division.imageAlt;
          const activePosition = override?.objectPosition ?? division.objectPosition;

          return (
            <button
              key={division.id}
              type="button"
              onClick={() => onSelectDivision(division.id)}
              onMouseEnter={() => setHoveredId(division.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(division.id)}
              onBlur={() => setHoveredId(null)}
              aria-label={`Open ${division.title} full view`}
              className={`group relative lg:col-span-6 min-h-[46svh] sm:min-h-[50svh] lg:min-h-full text-left flex flex-col justify-between overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white transition-opacity duration-300 ${
                idx === 0 ? 'border-b lg:border-b-0 lg:border-r border-white/15' : ''
              } ${isOtherHovered ? 'lg:opacity-82' : 'opacity-100'}`}
            >
              {/* Full-Bleed Division Backdrop */}
              <div
                className={`absolute inset-0 overflow-hidden ${
                  isClinic ? 'bg-[#2A1F1D]' : 'bg-[#0E0D0F]'
                }`}
              >
                <ResilientImage
                  src={activeImage}
                  alt={activeAlt}
                  fallbackLabel={division.title}
                  className={`w-full h-full object-cover ${activePosition} transition-transform duration-700 ease-out ${
                    isHovered ? 'scale-[1.05]' : 'scale-100'
                  }`}
                />
                {/* Division-specific Luxury Scrim: Blush/Espresso+Gold vs Obsidian Noir+Crimson */}
                {isClinic ? (
                  <>
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-300 ${
                        isHovered ? 'opacity-86' : 'opacity-94'
                      } bg-gradient-to-t from-[#211715]/94 via-[#2E201D]/52 to-[#211715]/38`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-[#211715]/48 via-transparent to-[#211715]/22"
                    />
                  </>
                ) : (
                  <>
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 transition-opacity duration-300 ${
                        isHovered ? 'opacity-86' : 'opacity-95'
                      } bg-gradient-to-t from-[#0A090B]/95 via-[#141114]/56 to-[#0A090B]/42`}
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-[#0A090B]/54 via-transparent to-[#2A090C]/25"
                    />
                  </>
                )}
              </div>

              {/* Subtle Top House Signature Hairline */}
              <div
                aria-hidden="true"
                className={`relative z-10 h-[3px] w-full ${
                  isClinic
                    ? 'bg-gradient-to-r from-[#C5A059] via-[#E3C992] to-[#C5A059]/40'
                    : 'bg-gradient-to-r from-[#B91C24] via-[#DC2626] to-[#B91C24]/40'
                }`}
              />

              {/* Top Editorial Index Row */}
              <div className="relative z-10 flex items-center justify-between gap-4 px-6 pt-5 sm:px-10 sm:pt-8 lg:px-12 lg:pt-10">
                <span
                  className={`text-xs font-semibold tracking-[0.14em] uppercase tabular-nums ${
                    isClinic ? 'text-[#E8CFA0]' : 'text-[#F3B6B9]'
                  }`}
                >
                  {division.number} · {division.eyebrow}
                </span>
                <span className="hidden sm:inline-block text-xs font-medium text-white/75 whitespace-nowrap">
                  {division.paletteLabel}
                </span>
              </div>

              {/* Bottom Focal Anchor Content */}
              <div className="relative z-10 px-6 pb-7 pt-14 sm:px-10 sm:pb-10 lg:px-12 lg:pb-12 max-w-xl">
                <motion.h2
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EDITORIAL_EASE }}
                  className="font-display text-[clamp(2.1rem,3.6vw,3.65rem)] font-semibold leading-[1.04] tracking-tight text-white text-balance"
                >
                  {division.title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.08 + idx * 0.08, ease: EDITORIAL_EASE }}
                  className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-white/88 max-w-lg"
                >
                  {division.bannerSubtitle}
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.14 + idx * 0.08, ease: EDITORIAL_EASE }}
                  className={`mt-4 text-xs font-medium tracking-wide ${
                    isClinic ? 'text-[#E8CFA0]/90' : 'text-white/78'
                  }`}
                >
                  {division.highlightsLine}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.2 + idx * 0.08, ease: EDITORIAL_EASE }}
                  className={`mt-6 sm:mt-7 pt-5 border-t flex items-center justify-between gap-4 ${
                    isClinic ? 'border-[#C5A059]/35' : 'border-white/20'
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      isClinic
                        ? 'bg-[#FAF4F1] text-[#261E1C] group-hover:bg-[#F3E5DE]'
                        : 'bg-[#B91C24] text-white group-hover:bg-[#9E161D]'
                    }`}
                  >
                    <span>{division.ctaLabel}</span>
                    <ArrowRight
                      className={`w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 ${
                        isClinic ? 'text-[#8A682A]' : 'text-white'
                      }`}
                    />
                  </span>

                  <span className="hidden sm:inline-block text-xs text-white/80 group-hover:text-white transition-colors whitespace-nowrap">
                    Open full view →
                  </span>
                </motion.div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Quiet Architectural Brand Line Beneath Split Grid */}
      <div className="bg-[#110F10] text-white/80 border-t border-white/12">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs">
          <p className="text-white/82">
            <span className="font-display text-sm font-semibold text-white tracking-wide">
              {BRAND_IDENTITY.name}
            </span>
            <span aria-hidden="true" className="mx-2 text-white/40">
              ·
            </span>
            <span className="italic text-[#E8CFA0]">{BRAND_IDENTITY.tagline}</span>
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {versionSwitch && (
              <a
                href={versionSwitch.path}
                onClick={(e) => {
                  e.preventDefault();
                  versionSwitch.onNavigate(versionSwitch.path);
                }}
                className="font-semibold text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors whitespace-nowrap"
              >
                {versionSwitch.label}
              </a>
            )}
            <span className="text-white/70">
              {BRAND_IDENTITY.heritage} · {CLINIC_INFO.branchesLine}
            </span>
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#E8CFA0] transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

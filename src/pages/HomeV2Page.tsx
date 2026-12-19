import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  Phone,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CLINIC_INFO, FAQ_ITEMS } from '../data/clinicData';
import type { DivisionId } from '../data/divisionsData';
import {
  V2_ARCHITECTURE_SPACES,
  V2_BRANCH_DESKS,
  V2_DOCUMENTARY_REEL,
  V2_EXTERIOR_DISCIPLINES,
  V2_MEDIA,
  V2_SANCTUARY_SPACES,
  type V2ReelCategory,
} from '../data/homeV2Data';
import ClinicLocationsMap from '../components/ClinicLocationsMap';
import FAQAccordion from '../components/FAQAccordion';
import ResilientImage from '../components/ResilientImage';
import SectionReveal, {
  EDITORIAL_EASE,
  SECTION_VIEWPORT,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
} from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import SplitDivisionBanner from '../components/SplitDivisionBanner';
import TestimonialCarousel from '../components/TestimonialCarousel';
import WigTransformationShowcase from '../components/WigTransformationShowcase';

interface HomeV2PageProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onSelectDivision: (divisionId: DivisionId, origin?: 'split' | 'switch') => void;
  onOpenQuickBooking?: (service?: string) => void;
}

const REEL_TABS: V2ReelCategory[] = ['All', 'Hair Studio', 'Hair Clinic', 'Skin & Laser'];

const V2_METRICS = [
  { value: 'Since 2009', label: 'Chennai & Coimbatore heritage', tabular: true },
  { value: '10,000+ Clients', label: 'Real daylight restorations', tabular: true },
  { value: '4 Private Suites', label: 'Kotturpuram · Anna Nagar · OMR · CBE', tabular: true },
  { value: 'Two Houses', label: 'Hair Studio & Skin & Hair Clinic', tabular: false },
];

export default function HomeV2Page({
  onNavigate,
  onSelectDivision,
  onOpenQuickBooking,
}: HomeV2PageProps) {
  const [activeSpaceIdx, setActiveSpaceIdx] = useState(0);
  const [reelCategory, setReelCategory] = useState<V2ReelCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeBranch, setActiveBranch] = useState<string>('ALL');

  const activeSpace = V2_SANCTUARY_SPACES[activeSpaceIdx];

  const filteredReel = useMemo(() => {
    if (reelCategory === 'All') return V2_DOCUMENTARY_REEL;
    return V2_DOCUMENTARY_REEL.filter((item) => item.category === reelCategory);
  }, [reelCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredReel.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredReel.length) % filteredReel.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredReel.length]);

  const activeLightboxShot =
    lightboxIndex !== null && filteredReel[lightboxIndex]
      ? filteredReel[lightboxIndex]
      : null;

  return (
    <div className="bg-[#F6F4F0] text-[#1C1917]">
      <SEOHead
        title="SK Sage — Home Version 2 | Where Expertise Meets Elegance"
        description="Explore SK Sage Version 2: real studio photography from our Chennai & Coimbatore locations, featuring 6+6 split navigation into SK Sage Skin & Hair Clinic and SK Sage Hair Studio."
        canonicalPath="/home-v2"
      />

      {/* 1. 6-Grid / 6-Grid Split Banner Powered by Real SK SAGE Clinic & Studio Photography */}
      <SplitDivisionBanner
        onSelectDivision={(divisionId) => onSelectDivision(divisionId, 'split')}
        imageOverrides={{
          'hair-clinic': {
            image: V2_MEDIA.clinicalRecoverySuite,
            imageAlt:
              'SK SAGE Hair Clinic clinical procedure chair, LED phototherapy dome, and patient recovery suite',
            objectPosition: 'object-center',
          },
          'non-surgical-hair-studio': {
            image: V2_MEDIA.studioConsultationLounge,
            imageAlt:
              'SK SAGE Non-Surgical Hair Studio consultation lounge with walnut slatted mirrors and display busts',
            objectPosition: 'object-center',
          },
        }}
        versionSwitch={{
          label: 'View Home V1',
          path: '/',
          onNavigate,
        }}
      />

      {/* 2. Studio Proof Bar */}
      <section className="bg-white border-b border-black/[0.07]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-black/[0.07]">
          {V2_METRICS.map((item, idx) => (
            <div key={item.value} className={idx === 0 ? 'lg:pr-6' : 'lg:px-6'}>
              <p
                className={`font-display text-xl sm:text-2xl font-semibold text-[#1C1917] leading-tight ${
                  item.tabular ? 'tabular-nums' : ''
                }`}
              >
                {item.value}
              </p>
              <p className="mt-0.5 text-xs text-[#57534E]">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Real Flagship Arrival & Reception Sanctuary */}
      <section className="py-12 sm:py-16 bg-[#F6F4F0] border-b border-black/[0.07]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Real Sanctuary Photo Stage */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[420px] rounded-[24px] overflow-hidden border border-black/[0.08] bg-[#E7E3DC]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSpace.id}
                    initial={{ opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="absolute inset-0"
                  >
                    <ResilientImage
                      src={activeSpace.image}
                      alt={activeSpace.alt}
                      fallbackLabel={activeSpace.title}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                  <p className="text-xs font-medium text-white/80">
                    Real Studio Photography · SK SAGE Flagship
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold leading-tight">
                    {activeSpace.title}
                  </p>
                </div>
              </div>

              {/* Interactive Sanctuary Space Switcher */}
              <div
                role="tablist"
                aria-label="Inspect SK SAGE flagship spaces"
                className="mt-4 flex flex-wrap items-center gap-2"
              >
                {V2_SANCTUARY_SPACES.map((space, idx) => {
                  const active = idx === activeSpaceIdx;
                  return (
                    <button
                      key={space.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSpaceIdx(idx)}
                      className={`min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#1C1917] text-white border-[#1C1917]'
                          : 'bg-white text-[#44403C] border-black/[0.09] hover:border-[#1C1917]/40'
                      }`}
                    >
                      {space.tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Editorial Narrative + 5 Flagship Disciplines */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-white rounded-[24px] border border-black/[0.07] p-6 sm:p-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A]">
                  SK Sage · Where Expertise Meets Elegance.
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-[1.08] tracking-tight text-balance">
                  Two Distinct Houses of Hair Artistry &amp; Clinical Care
                </h2>
                <p className="mt-3 text-sm text-[#57534E] leading-relaxed">
                  {activeSpace.caption}
                </p>

                <div className="mt-6 pt-5 border-t border-black/[0.07] divide-y divide-black/[0.06]">
                  {V2_EXTERIOR_DISCIPLINES.map((wing) => (
                    <button
                      key={wing.title}
                      type="button"
                      onClick={() =>
                        wing.divisionId
                          ? onSelectDivision(wing.divisionId, 'split')
                          : onNavigate(wing.route)
                      }
                      className="group w-full py-3 flex items-start justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1C1917] group-hover:text-[#B8533E] transition-colors">
                          <span className="text-[#78716C] mr-2 tabular-nums">{wing.number}.</span>
                          {wing.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#57534E] leading-relaxed line-clamp-1">
                          {wing.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#78716C] group-hover:text-[#1C1917] shrink-0 mt-0.5 transition-colors" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-black/[0.07] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuickBooking ? onOpenQuickBooking() : onNavigate('/contact')
                  }
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#292524] text-white text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Book Your Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Home V1</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Inside SK SAGE — Filterable Real Documentary Treatment Gallery */}
      <section className="py-12 sm:py-16 bg-white border-b border-black/[0.07]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5D4E] mb-1">
                  Documentary Clinical Archive
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight text-balance">
                  Inside Our Live Treatments &amp; Fittings
                </h2>
              </div>

              {/* Interactive Category Filter Control */}
              <div
                role="tablist"
                aria-label="Filter clinic gallery by specialty"
                className="flex items-center gap-1 p-1 bg-[#F6F4F0] border border-black/[0.07] rounded-xl w-fit overflow-x-auto no-scrollbar"
              >
                {REEL_TABS.map((tab) => {
                  const active = reelCategory === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setReelCategory(tab);
                        setLightboxIndex(null);
                      }}
                      className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-white text-[#1C1917] shadow-xs font-semibold'
                          : 'text-[#57534E] hover:text-[#1C1917]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </SectionReveal>

          <motion.div
            key={reelCategory}
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredReel.map((shot, idx) => (
              <motion.article
                key={shot.id}
                variants={STAGGER_ITEM_VARIANTS}
                className="group flex flex-col rounded-[22px] bg-[#F6F4F0] border border-black/[0.07] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Inspect ${shot.title} full screen`}
                  className="relative aspect-[4/5] bg-[#E7E3DC] overflow-hidden block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1C1917]"
                >
                  <ResilientImage
                    src={shot.image}
                    alt={shot.alt}
                    fallbackLabel={shot.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                  />
                  <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/45 backdrop-blur-sm text-white flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                  <span className="absolute bottom-3 left-4 text-xs font-medium text-white/90">
                    {shot.category} · Real Clinic Capture
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#1C1917] leading-snug">
                      {shot.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                      {shot.caption}
                    </p>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-black/[0.07] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuickBooking
                          ? onOpenQuickBooking(shot.bookingService)
                          : onNavigate('/contact', shot.bookingService)
                      }
                      className="min-h-[38px] text-xs font-semibold text-[#A61C24] hover:text-[#1C1917] transition-colors cursor-pointer"
                    >
                      Book Your Consultation
                    </button>
                    <a
                      href={shot.route}
                      onClick={(e) => {
                        e.preventDefault();
                        if (shot.route === '/hair-clinic') {
                          onSelectDivision('hair-clinic', 'split');
                        } else if (shot.route === '/non-surgical-hair-studio') {
                          onSelectDivision('non-surgical-hair-studio', 'split');
                        } else {
                          onNavigate(shot.route);
                        }
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1C1917] hover:text-[#57534E] transition-colors"
                    >
                      <span>Explore Division</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. Daylight Before & After Transformations */}
      <section className="py-12 sm:py-16 bg-[#F6F4F0] border-b border-black/[0.07]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5D4E] mb-1">
                  Verified Outcomes
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight text-balance">
                  Daylight Before &amp; After Comparisons
                </h2>
              </div>
              <a
                href="/results"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/results');
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1C1917] hover:text-[#57534E] transition-colors whitespace-nowrap"
              >
                <span>All Case Studies</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </SectionReveal>

          <WigTransformationShowcase
            onNavigate={onNavigate}
            onOpenQuickBooking={onOpenQuickBooking}
          />
        </div>
      </section>

      {/* 6. Private Architecture & Aftercare Experience */}
      <section className="py-12 sm:py-16 bg-white border-b border-black/[0.07]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#B8533E] mb-1">
                  Privacy-First Architecture
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight text-balance">
                  Enclosed Suites, Diagnostics &amp; Aftercare
                </h2>
              </div>
              <span className="text-xs text-[#57534E]">
                Zero open-floor fittings · Complete discretion
              </span>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {V2_ARCHITECTURE_SPACES.map((space) => (
              <figure
                key={space.id}
                className="rounded-[22px] overflow-hidden bg-[#F6F4F0] border border-black/[0.07]"
              >
                <div className="aspect-[4/5] bg-[#E7E3DC] overflow-hidden">
                  <ResilientImage
                    src={space.image}
                    alt={space.alt}
                    fallbackLabel={space.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <h3 className="font-display text-2xl font-semibold text-[#1C1917] leading-snug">
                    {space.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#57534E] leading-relaxed">
                    {space.subtitle}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Four Tamil Nadu Studios with Direct Branch Desk Numbers + Map */}
      <section className="py-12 sm:py-16 bg-[#F6F4F0] border-b border-black/[0.07]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4A5D4E] mb-1">
                  Direct Branch Concierge
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight">
                  Kotturpuram · Anna Nagar · OMR · Coimbatore
                </h2>
              </div>
              <span className="text-xs text-[#57534E] tabular-nums">{CLINIC_INFO.hours}</span>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {V2_BRANCH_DESKS.map((branch) => {
              const isSelected = activeBranch === branch.name;
              return (
                <div
                  key={branch.name}
                  className={`p-5 rounded-[20px] border transition-colors flex flex-col justify-between ${
                    isSelected
                      ? 'bg-white border-[#1C1917] ring-1 ring-[#1C1917]/15'
                      : 'bg-white/85 border-black/[0.07] hover:bg-white hover:border-black/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveBranch(branch.name)}
                    className="text-left w-full cursor-pointer"
                  >
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4A5D4E]">
                      <MapPin className="w-3.5 h-3.5 text-[#B8533E]" />
                      <span>{branch.city}</span>
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-[#1C1917]">
                      {branch.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#57534E]">{branch.note}</p>
                  </button>

                  <div className="mt-4 pt-3.5 border-t border-black/[0.07] flex items-center justify-between gap-2">
                    <a
                      href={branch.phoneHref}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1917] hover:text-[#B8533E] transition-colors tabular-nums"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{branch.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuickBooking
                          ? onOpenQuickBooking(`service:${branch.name} Private Consultation`)
                          : onNavigate('/contact')
                      }
                      className="text-xs font-semibold text-[#4A5D4E] hover:text-[#1C1917] transition-colors cursor-pointer"
                    >
                      Book →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <ClinicLocationsMap
            selectedBranch={activeBranch}
            onSelectBranch={setActiveBranch}
            heightClassName="h-[340px] sm:h-[400px]"
            className="mt-6"
          />
        </div>
      </section>

      {/* 8. Client Stories + FAQ */}
      <section className="py-12 sm:py-16 bg-white border-b border-black/[0.07]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <TestimonialCarousel
            onNavigate={onNavigate}
            onOpenQuickBooking={onOpenQuickBooking}
          />
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F6F4F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#B8533E] mb-1.5">
                Quick Answers
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1917] tracking-tight text-balance">
                Before Your First Visit
              </h2>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuickBooking ? onOpenQuickBooking() : onNavigate('/contact')
                  }
                  className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#1C1917] hover:text-[#B8533E] transition-colors cursor-pointer"
                >
                  <span>Request My Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Documentary Lightbox Modal */}
      <AnimatePresence>
        {activeLightboxShot && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxShot.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#1C1917] rounded-[24px] overflow-hidden border border-white/15 grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo preview"
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:col-span-7 bg-black flex items-center justify-center max-h-[75vh] overflow-hidden">
                <ResilientImage
                  src={activeLightboxShot.image}
                  alt={activeLightboxShot.alt}
                  className="w-full h-full max-h-[75vh] object-contain"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-7 text-white flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/70 tabular-nums">
                    {lightboxIndex + 1} / {filteredReel.length} · {activeLightboxShot.category}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold leading-tight">
                    {activeLightboxShot.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/80 leading-relaxed">
                    {activeLightboxShot.caption}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15 space-y-4">
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxIndex(null);
                      if (onOpenQuickBooking) {
                        onOpenQuickBooking(activeLightboxShot.bookingService);
                      } else {
                        onNavigate('/contact', activeLightboxShot.bookingService);
                      }
                    }}
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1C1917] hover:bg-[#F6F4F0] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Book This Protocol</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {filteredReel.length > 1 && (
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex(
                            (lightboxIndex - 1 + filteredReel.length) % filteredReel.length
                          )
                        }
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Previous</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setLightboxIndex((lightboxIndex + 1) % filteredReel.length)
                        }
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors cursor-pointer"
                      >
                        <span>Next</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

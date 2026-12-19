import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { AnimatePresence, motion, PanInfo } from 'motion/react';
import { PillarType, TREATMENTS, Treatment } from '../data/clinicData';
import ResilientImage from './ResilientImage';
import { EDITORIAL_EASE, MOBILE_SPRING } from './SectionReveal';

interface SignatureTreatmentsShowcaseProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

const FILTER_OPTIONS: ('All' | PillarType)[] = ['All', 'Hair Studio', 'Skin Clinic'];

export default function SignatureTreatmentsShowcase({
  onNavigate,
  onOpenQuickBooking,
}: SignatureTreatmentsShowcaseProps) {
  const [filter, setFilter] = useState<'All' | PillarType>('All');
  const [activeSlug, setActiveSlug] = useState<string>(() => {
    const first = TREATMENTS.find((t) => t.featured);
    return first ? first.slug : TREATMENTS[0].slug;
  });
  const [direction, setDirection] = useState<number>(1);

  const items: Treatment[] = useMemo(() => {
    return TREATMENTS.filter((item) => item.featured).filter((item) =>
      filter === 'All' ? true : item.pillar === filter
    );
  }, [filter]);

  useEffect(() => {
    if (items.length > 0 && !items.some((t) => t.slug === activeSlug)) {
      setDirection(1);
      setActiveSlug(items[0].slug);
    }
  }, [items, activeSlug]);

  const activeIndex = Math.max(
    0,
    items.findIndex((item) => item.slug === activeSlug)
  );
  const activeTreatment = items[activeIndex] || items[0];

  const selectByIndex = (nextIdx: number) => {
    if (items.length === 0) return;
    const wrapped = (nextIdx + items.length) % items.length;
    setDirection(nextIdx >= activeIndex ? 1 : -1);
    setActiveSlug(items[wrapped].slug);
  };

  const handleSelectItem = (slug: string, idx: number) => {
    setDirection(idx >= activeIndex ? 1 : -1);
    setActiveSlug(slug);
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      selectByIndex(activeIndex + 1);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      selectByIndex(activeIndex - 1);
    }
  };

  if (!activeTreatment) return null;

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header + Filter Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
        <div className="max-w-xl">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-1.5">
            Signature Protocols · {items.length} Treatments
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#1F2937] tracking-tight text-balance">
            Hair &amp; Skin Treatments
          </h2>
        </div>

        {/* Discipline Segmented Tabs */}
        <div
          role="group"
          aria-label="Filter signature treatments by discipline"
          className="relative grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#ECECF0] border border-black/[0.06] rounded-2xl w-full sm:w-auto"
        >
          {FILTER_OPTIONS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`relative z-10 min-h-[40px] px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap text-center cursor-pointer ${
                  active ? 'text-[#1D1D1F] font-semibold' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="signature-filter-pill"
                    transition={MOBILE_SPRING}
                    className="absolute inset-0 rounded-xl bg-white border border-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.08)] -z-10"
                  />
                )}
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Visual Thumbnail Quick-Select Strip */}
      <div className="lg:hidden flex overflow-x-auto no-scrollbar snap-x items-center gap-2.5 pb-1 -mx-4 px-4">
        {items.map((item, idx) => {
          const isActive = item.slug === activeTreatment.slug;
          return (
            <motion.button
              key={item.slug}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => handleSelectItem(item.slug, idx)}
              className={`snap-start relative min-h-[46px] pl-1.5 pr-3.5 py-1.5 text-xs font-medium rounded-xl border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2.5 ${
                isActive
                  ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                  : 'bg-white text-[#1D1D1F] border-black/[0.08]'
              }`}
            >
              <span className="w-8 h-8 rounded-lg overflow-hidden bg-[#ECECF0] shrink-0">
                <ResilientImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </span>
              <span>{item.name}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Main Visual-First Interactive Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-stretch">
        {/* Desktop Thumbnail-Backed Protocol Selector (lg+) */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between bg-[#ECECF0]/75 border border-black/[0.07] rounded-[22px] p-3">
          <div className="space-y-1.5" role="listbox" aria-label="Signature treatment list">
            {items.map((item, idx) => {
              const isSelected = item.slug === activeTreatment.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelectItem(item.slug, idx)}
                  className={`relative w-full text-left p-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                    isSelected ? 'text-[#1D1D1F]' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="signature-active-row"
                      transition={MOBILE_SPRING}
                      className="absolute inset-0 rounded-xl bg-white border border-[#4B5563]/35 shadow-[0_2px_10px_rgba(0,0,0,0.05)]"
                    />
                  )}
                  <div className="relative z-10 flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#EAECEF] border border-black/[0.06] shrink-0">
                      <ResilientImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-[11px] font-medium tabular-nums">
                        <span className={isSelected ? 'text-[#4B5563] font-semibold' : ''}>
                          {item.pillar}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.duration}</span>
                      </div>
                      <p
                        className={`mt-0.5 text-sm font-semibold truncate ${
                          isSelected ? 'text-[#1F2937]' : 'text-[#1F2937]/80'
                        }`}
                      >
                        {item.name}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`relative z-10 text-xs font-medium tabular-nums whitespace-nowrap shrink-0 pr-1 ${
                      isSelected ? 'text-[#1F2937] font-semibold' : 'text-[#6B7280]'
                    }`}
                  >
                    {item.sessions}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 pt-3 px-2 border-t border-black/[0.07] flex items-center justify-between text-xs text-[#6E6E73]">
            <span className="tabular-nums font-medium">
              {activeIndex + 1} of {items.length} protocols
            </span>
            <div className="flex items-center gap-1.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => selectByIndex(activeIndex - 1)}
                aria-label="Previous signature treatment"
                className="w-8 h-8 rounded-full bg-white border border-black/[0.08] hover:border-[#4B5563]/45 flex items-center justify-center text-[#1F2937] cursor-pointer shadow-xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </motion.button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.9 }}
                onClick={() => selectByIndex(activeIndex + 1)}
                aria-label="Next signature treatment"
                className="w-8 h-8 rounded-full bg-white border border-black/[0.08] hover:border-[#4B5563]/45 flex items-center justify-center text-[#1F2937] cursor-pointer shadow-xs"
              >
                <ChevronRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>

        {/* Active Protocol Visual Stage */}
        <div className="lg:col-span-7 relative overflow-hidden rounded-[24px] bg-white border border-black/[0.07] shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={activeTreatment.slug}
              custom={direction}
              initial={{ opacity: 0, x: direction * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -16 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.18}
              onDragEnd={handleDragEnd}
              className="h-full flex flex-col cursor-grab active:cursor-grabbing lg:cursor-default touch-pan-y"
            >
              {/* Dominant Spotlight Photography */}
              <div className="relative aspect-[16/10] bg-[#ECECF0] overflow-hidden">
                <ResilientImage
                  src={activeTreatment.image}
                  alt={activeTreatment.imageAlt}
                  fallbackLabel={activeTreatment.name}
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-[11px] font-medium text-white/80 tracking-wide">
                      {activeTreatment.pillar} · {activeTreatment.category}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl sm:text-3xl font-semibold text-white leading-tight text-balance">
                      {activeTreatment.name}
                    </h3>
                  </div>
                </div>
              </div>

              {/* Clean Compact Spec Row + Actions */}
              <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="grid grid-cols-3 gap-3 pb-4 border-b border-black/[0.07] text-xs">
                    <div>
                      <span className="text-[#6E6E73] block">Duration</span>
                      <span className="font-semibold text-[#1D1D1F] tabular-nums">
                        {activeTreatment.duration}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6E6E73] block">Downtime</span>
                      <span className="font-semibold text-[#1D1D1F]">
                        {activeTreatment.downtime}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6B7280] block">Cadence</span>
                      <span className="font-semibold text-[#1F2937] tabular-nums">
                        {activeTreatment.sessions}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm sm:text-base text-[#1F2937] leading-relaxed">
                    {activeTreatment.summary}
                  </p>
                </div>

                {/* Actions + Mobile Prev/Next */}
                <div className="mt-5 pt-4 border-t border-black/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() =>
                        onOpenQuickBooking
                          ? onOpenQuickBooking(activeTreatment.slug)
                          : onNavigate('/contact', activeTreatment.slug)
                      }
                      className="min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center px-4 py-2.5 text-xs sm:text-sm text-white font-semibold bg-[#1F2937] hover:bg-[#374151] rounded-xl shadow-[0_2px_10px_rgba(31,41,55,0.14)] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Book Your Consultation
                    </motion.button>
                    <motion.a
                      whileTap={{ scale: 0.96 }}
                      href={`/treatments/${activeTreatment.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/treatments/${activeTreatment.slug}`);
                      }}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1 px-3.5 py-2 text-xs sm:text-sm font-medium text-[#1F2937] bg-[#F4F5F7] border border-black/[0.08] hover:border-[#4B5563]/45 rounded-xl transition-colors whitespace-nowrap"
                    >
                      <span>Protocol</span>
                      <ArrowUpRight className="w-4 h-4 text-[#4B5563]" />
                    </motion.a>
                  </div>

                  {/* Mobile Prev/Next Step Controls */}
                  <div className="flex lg:hidden items-center justify-between sm:justify-end gap-2 pt-1 sm:pt-0">
                    <span className="text-xs text-[#6E6E73] tabular-nums">
                      {activeIndex + 1} / {items.length}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => selectByIndex(activeIndex - 1)}
                        aria-label="Previous protocol"
                        className="w-10 h-10 rounded-full bg-[#F5F5F7] border border-black/[0.08] flex items-center justify-center text-[#1D1D1F] cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.9 }}
                        onClick={() => selectByIndex(activeIndex + 1)}
                        aria-label="Next protocol"
                        className="w-10 h-10 rounded-full bg-[#F5F5F7] border border-black/[0.08] flex items-center justify-center text-[#1D1D1F] cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Link to Full Menu */}
      <div className="flex justify-center">
        <motion.a
          whileTap={{ scale: 0.97 }}
          href="/treatments"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/treatments');
          }}
          className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-[#1F2937] bg-white border border-black/[0.09] hover:border-[#4B5563]/45 rounded-full shadow-[0_1px_6px_rgba(0,0,0,0.04)] transition-colors"
        >
          <span>Full 21-Category Menu</span>
          <ArrowRight className="w-4 h-4 text-[#4B5563]" />
        </motion.a>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BEFORE_AFTER_SHOWCASES } from '../data/clinicData';
import BeforeAfterSlider from './BeforeAfterSlider';
import ResilientImage from './ResilientImage';
import { MOBILE_SPRING } from './SectionReveal';

interface WigTransformationShowcaseProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
  defaultCaseId?: string;
}

export default function WigTransformationShowcase({
  onNavigate,
  onOpenQuickBooking,
  defaultCaseId = BEFORE_AFTER_SHOWCASES[0].id,
}: WigTransformationShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(defaultCaseId);

  const activeCase =
    BEFORE_AFTER_SHOWCASES.find((c) => c.id === activeId) || BEFORE_AFTER_SHOWCASES[0];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Visual Thumbnail Case Selector Strip */}
      <div
        role="tablist"
        aria-label="Select transformation comparison"
        className="flex overflow-x-auto no-scrollbar snap-x items-center gap-2 p-1.5 bg-[#ECECF0] border border-black/[0.06] rounded-2xl w-full sm:w-fit"
      >
        {BEFORE_AFTER_SHOWCASES.map((item) => {
          const isActive = item.id === activeCase.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(item.id)}
              className={`relative z-10 snap-start min-h-[44px] pl-1.5 pr-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2.5 ${
                isActive ? 'text-[#1D1D1F] font-semibold' : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="showcase-case-tab"
                  transition={MOBILE_SPRING}
                  className="absolute inset-0 rounded-xl bg-white border border-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.08)] -z-10"
                />
              )}
              <span className="w-8 h-8 rounded-lg overflow-hidden bg-white shrink-0 border border-black/[0.08]">
                <ResilientImage
                  src={item.afterImage}
                  alt={item.label}
                  className="w-full h-full object-cover"
                />
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Split Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCase.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-10 items-center"
        >
          <div className="lg:col-span-7">
            <BeforeAfterSlider
              beforeImage={activeCase.beforeImage}
              beforeAlt={activeCase.beforeAlt}
              afterImage={activeCase.afterImage}
              afterAlt={activeCase.afterAlt}
            />
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73] tabular-nums">
              <span className="font-semibold text-[#4B5563]">{activeCase.pillar}</span>
              <span aria-hidden="true">·</span>
              <span>{activeCase.timeframe}</span>
            </div>

            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#1D1D1F] leading-tight text-balance">
              {activeCase.title}
            </h3>

            <dl className="mt-4 grid grid-cols-2 sm:grid-cols-1 gap-3 py-3.5 border-y border-black/[0.07] text-xs sm:text-sm">
              <div>
                <dt className="text-[11px] text-[#6E6E73]">Base / Pulse</dt>
                <dd className="mt-0.5 font-medium text-[#1D1D1F]">{activeCase.baseType}</dd>
              </div>
              <div>
                <dt className="text-[11px] text-[#6E6E73]">Material / Protocol</dt>
                <dd className="mt-0.5 font-medium text-[#1D1D1F]">{activeCase.hairType}</dd>
              </div>
            </dl>

            <blockquote className="mt-4 text-sm text-[#1D1D1F] italic leading-relaxed">
              “{activeCase.quote}”
            </blockquote>
            <p className="mt-1.5 text-xs font-medium text-[#6E6E73]">
              {activeCase.clientAttribution}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenQuickBooking
                    ? onOpenQuickBooking(activeCase.treatmentSlug)
                    : onNavigate('/contact', activeCase.treatmentSlug)
                }
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 text-sm text-white font-semibold bg-[#36383E] hover:bg-[#494C54] rounded-full shadow-[0_3px_12px_rgba(47,49,54,0.12)] transition-colors cursor-pointer whitespace-nowrap"
              >
                Book Private Fitting
              </button>
              <a
                href={`/treatments/${activeCase.treatmentSlug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/treatments/${activeCase.treatmentSlug}`);
                }}
                className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-1.5 text-sm font-medium text-[#2F3136] hover:text-[#7A4F60] transition-colors whitespace-nowrap"
              >
                <span>View Protocol</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

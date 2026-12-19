import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO, PillarType, TREATMENTS } from '../data/clinicData';
import SectionReveal, {
  MOBILE_SPRING,
  SECTION_VIEWPORT,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
} from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import ServiceDirectorySection from '../components/ServiceDirectorySection';
import TreatmentCard from '../components/TreatmentCard';
import TreatmentComparisonChart, {
  COMPARISON_PRESETS,
} from '../components/TreatmentComparisonChart';

interface TreatmentsCatalogPageProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function TreatmentsCatalogPage({
  onNavigate,
  onOpenQuickBooking,
}: TreatmentsCatalogPageProps) {
  const [filter, setFilter] = useState<'All' | PillarType>('All');
  const [comparedSlugs, setComparedSlugs] = useState<string[]>([
    ...COMPARISON_PRESETS[0].slugs,
  ]);

  const visibleTreatments = TREATMENTS.filter((item) =>
    filter === 'All' ? true : item.pillar === filter
  );

  const handleToggleCompare = (slug: string) => {
    setComparedSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev;
      }
      return [prev[1], prev[2], slug];
    });
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <SEOHead
        title={`Hair & Skin Treatments in ${CLINIC_INFO.city} | SKSage`}
        description={`Browse dermatologist-guided skin clinic protocols and Sage hair studio treatments at SKSage in ${CLINIC_INFO.city}.`}
        canonicalPath="/treatments"
      />

      {/* Hero Header with Staggered Entrance */}
      <section className="bg-[#F4F5F7] border-b border-black/[0.06] py-9 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6"
          >
            <div className="max-w-2xl">
              <motion.p
                variants={STAGGER_ITEM_VARIANTS}
                className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-2.5 sm:mb-3"
              >
                Clinical &amp; Studio Directory
              </motion.p>
              <motion.h1
                variants={STAGGER_ITEM_VARIANTS}
                className="font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-[#1F2937] text-balance"
              >
                Hair &amp; Skin Treatments
              </motion.h1>
              <motion.p
                variants={STAGGER_ITEM_VARIANTS}
                className="mt-2.5 text-sm sm:text-base text-[#6B7280]"
              >
                Signature protocols, 21-category official menu, and side-by-side comparison.
              </motion.p>
            </div>

            <motion.div
              variants={STAGGER_ITEM_VARIANTS}
              className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 w-full md:w-auto"
            >
              <div
                role="group"
                aria-label="Filter treatments by discipline"
                className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#EAECEF] border border-black/[0.06] rounded-2xl"
              >
                {(['All', 'Hair Studio', 'Skin Clinic'] as const).map((tab) => {
                  const active = filter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilter(tab)}
                      className={`relative z-10 min-h-[40px] px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap text-center cursor-pointer ${
                        active ? 'text-[#1F2937] font-semibold' : 'text-[#6B7280] hover:text-[#1F2937]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="catalog-filter-tab"
                          transition={MOBILE_SPRING}
                          className="absolute inset-0 rounded-xl bg-white border border-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.08)] -z-10"
                        />
                      )}
                      {tab === 'All' ? `All (${TREATMENTS.length})` : tab}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 sm:flex items-center gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => scrollToElement('complete-service-menu')}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#1F2937] hover:bg-[#374151] rounded-full shadow-[0_2px_10px_rgba(29,29,31,0.14)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Service Menu</span>
                  <ArrowDown className="w-3.5 h-3.5" />
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => scrollToElement('protocol-comparison-chart')}
                  className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium text-[#1F2937] bg-white border border-black/[0.09] hover:border-[#4B5563]/45 hover:text-[#4B5563] rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.04)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Compare Chart</span>
                  <ArrowDown className="w-3.5 h-3.5 text-[#4B5563]" />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Staggered Treatment Cards Grid */}
      <section className="py-10 sm:py-16 bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            key={filter}
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {visibleTreatments.map((treatment) => (
              <motion.div key={treatment.slug} variants={STAGGER_ITEM_VARIANTS}>
                <TreatmentCard
                  treatment={treatment}
                  onNavigate={onNavigate}
                  isCompared={comparedSlugs.includes(treatment.slug)}
                  onToggleCompare={(slug) => {
                    if (comparedSlugs.includes(slug)) {
                      scrollToElement('protocol-comparison-chart');
                    } else {
                      handleToggleCompare(slug);
                    }
                  }}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Complete 21-Category SKSage Official Service Directory */}
      <section className="py-12 sm:py-20 bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceDirectorySection
            onNavigate={onNavigate}
            onOpenQuickBooking={onOpenQuickBooking}
          />
        </div>
      </section>

      {/* Side-by-Side Protocol Comparison Chart */}
      <section className="py-12 sm:py-20 bg-[#F4F5F7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal yOffset={20} duration={0.5}>
            <TreatmentComparisonChart
              selectedSlugs={comparedSlugs}
              onChangeSlugs={setComparedSlugs}
              onNavigate={onNavigate}
              onOpenQuickBooking={onOpenQuickBooking}
            />
          </SectionReveal>
        </div>
      </section>
    </>
  );
}

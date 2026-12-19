import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO, PillarType, TRANSFORMATION_CASES } from '../data/clinicData';
import ResilientImage from '../components/ResilientImage';
import SectionReveal, { MOBILE_SPRING } from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import WigTransformationShowcase from '../components/WigTransformationShowcase';

interface ResultsPageProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function ResultsPage({ onNavigate, onOpenQuickBooking }: ResultsPageProps) {
  const [filter, setFilter] = useState<'All' | PillarType>('All');

  const cases = TRANSFORMATION_CASES.filter((item) =>
    filter === 'All' ? true : item.pillar === filter
  );

  return (
    <>
      <SEOHead
        title={`SKSage Reviews & Clinical Results in ${CLINIC_INFO.city}`}
        description={`Explore documented hair wig transformations, hair restoration, keratin, acne scar, and laser pigmentation outcomes from SKSage in ${CLINIC_INFO.city}.`}
        canonicalPath="/results"
      />

      <section className="bg-[#F4F5F7] border-b border-black/[0.06] py-9 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-2">
                  Clinical Outcomes
                </p>
                <h1 className="font-display text-[clamp(2.1rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-[#1F2937] text-balance">
                  Documented Results
                </h1>
                <p className="mt-2.5 text-sm sm:text-base text-[#6B7280]">
                  Daylight hair fittings &amp; clinical skin timelines from Chennai and Coimbatore.
                </p>
              </div>

              <div
                role="group"
                aria-label="Filter client results by discipline"
                className="grid grid-cols-3 sm:inline-flex items-center gap-1 p-1 bg-[#EAECEF] border border-black/[0.06] rounded-2xl w-full sm:w-auto"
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
                          layoutId="results-filter-tab"
                          transition={MOBILE_SPRING}
                          className="absolute inset-0 rounded-xl bg-white border border-black/[0.06] shadow-[0_1px_4px_rgba(0,0,0,0.08)] -z-10"
                        />
                      )}
                      {tab === 'All' ? 'All Results' : tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Interactive Before & After Hair Wigs & Clinical Slider */}
      <section className="py-12 sm:py-16 bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-xl mb-6 sm:mb-8">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F2937]">
                Before &amp; After Comparison
              </h2>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.05}>
            <WigTransformationShowcase
              onNavigate={onNavigate}
              onOpenQuickBooking={onOpenQuickBooking}
            />
          </SectionReveal>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F4F5F7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {cases.map((item, idx) => (
            <SectionReveal key={item.id} delay={(idx % 2) * 0.06}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: [0.32, 0.72, 0, 1] }}
                className="group h-full flex flex-col bg-white border border-black/[0.07] rounded-[22px] overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.03)]"
              >
                <div className="aspect-[16/10] bg-[#EAECEF] overflow-hidden">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackLabel={item.treatmentName}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-5 sm:p-7 flex flex-col flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] tabular-nums">
                    <span className="font-semibold text-[#4B5563]">{item.pillar}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.timeframe}</span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#1F2937] leading-snug">
                    {item.outcomeHeadline}
                  </h2>

                  <blockquote className="mt-4 pt-4 border-t border-black/[0.07] text-sm text-[#1F2937] italic leading-relaxed flex-1">
                    “{item.quote}”
                  </blockquote>

                  <div className="mt-5 pt-4 border-t border-black/[0.07] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="font-medium text-[#6B7280]">
                      {item.clientName} · {item.clientContext}
                    </span>
                    <a
                      href={`/treatments/${item.treatmentSlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/treatments/${item.treatmentSlug}`);
                      }}
                      className="inline-flex items-center gap-1 min-h-[36px] font-medium text-[#1F2937] hover:text-[#4B5563] transition-colors whitespace-nowrap"
                    >
                      <span>Protocol</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </SectionReveal>
          ))}
        </div>
      </section>
    </>
  );
}

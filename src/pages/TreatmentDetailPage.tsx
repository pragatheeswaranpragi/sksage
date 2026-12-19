import { ArrowLeft, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { TREATMENTS } from '../data/clinicData';
import ResilientImage from '../components/ResilientImage';
import SectionReveal, {
  EDITORIAL_EASE,
  FAST_STAGGER_CONTAINER_VARIANTS,
  SECTION_VIEWPORT,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
} from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import TreatmentCard from '../components/TreatmentCard';

interface TreatmentDetailPageProps {
  slug: string;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function TreatmentDetailPage({
  slug,
  onNavigate,
  onOpenQuickBooking,
}: TreatmentDetailPageProps) {
  const treatment = TREATMENTS.find((item) => item.slug === slug) || TREATMENTS[0];
  const related = TREATMENTS.filter(
    (item) => item.slug !== treatment.slug && item.pillar === treatment.pillar
  ).slice(0, 3);

  return (
    <>
      <SEOHead
        title={treatment.metaTitle}
        description={treatment.metaDescription}
        canonicalPath={`/treatments/${treatment.slug}`}
      />

      {/* Hero Breakdown with Staggered Sequence */}
      <section className="bg-[#F4F5F7] border-b border-black/[0.06] py-8 sm:py-14">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal yOffset={10} duration={0.35}>
            <a
              href="/treatments"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/treatments');
              }}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#6B7280] hover:text-[#1F2937] mb-5 sm:mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Treatments</span>
            </a>
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 lg:gap-12 items-stretch">
            <motion.div
              variants={STAGGER_CONTAINER_VARIANTS}
              initial="hidden"
              whileInView="visible"
              viewport={SECTION_VIEWPORT}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <motion.div
                variants={STAGGER_ITEM_VARIANTS}
                className="flex flex-wrap items-center gap-2 text-xs text-[#6B7280] tabular-nums mb-3"
              >
                <span className="font-semibold text-[#4B5563]">{treatment.pillar}</span>
                <span aria-hidden="true">·</span>
                <span>{treatment.category}</span>
                <span aria-hidden="true">·</span>
                <span>{treatment.duration}</span>
              </motion.div>

              <motion.h1
                variants={STAGGER_ITEM_VARIANTS}
                className="font-display text-[clamp(2.1rem,3.6vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-[#1F2937] text-balance"
              >
                {treatment.name}
              </motion.h1>

              <motion.p
                variants={STAGGER_ITEM_VARIANTS}
                className="mt-4 text-base text-[#6B7280] leading-relaxed"
              >
                {treatment.description}
              </motion.p>

              <motion.dl
                variants={FAST_STAGGER_CONTAINER_VARIANTS}
                className="mt-6 sm:mt-7 grid grid-cols-1 sm:grid-cols-3 gap-4 py-4 border-y border-black/[0.07] text-sm"
              >
                <motion.div variants={STAGGER_ITEM_VARIANTS}>
                  <dt className="text-xs text-[#6B7280]">Session Time</dt>
                  <dd className="mt-1 font-medium text-[#1F2937] tabular-nums">
                    {treatment.duration}
                  </dd>
                </motion.div>
                <motion.div variants={STAGGER_ITEM_VARIANTS}>
                  <dt className="text-xs text-[#6B7280]">Downtime</dt>
                  <dd className="mt-1 font-medium text-[#1F2937]">{treatment.downtime}</dd>
                </motion.div>
                <motion.div variants={STAGGER_ITEM_VARIANTS}>
                  <dt className="text-xs text-[#6B7280]">Cadence</dt>
                  <dd className="mt-1 font-medium text-[#1F2937]">{treatment.sessions}</dd>
                </motion.div>
              </motion.dl>

              <motion.div variants={STAGGER_ITEM_VARIANTS} className="mt-6 sm:mt-7">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    onOpenQuickBooking
                      ? onOpenQuickBooking(treatment.slug)
                      : onNavigate('/contact', treatment.slug)
                  }
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#1F2937] hover:bg-[#374151] rounded-full shadow-[0_4px_14px_rgba(29,29,31,0.16)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                >
                  Book Your Consultation
                </motion.button>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="lg:col-span-6"
            >
              <div className="h-full min-h-[260px] sm:min-h-[360px] rounded-[24px] overflow-hidden border border-black/[0.08] bg-[#EAECEF] shadow-[0_10px_30px_rgba(0,0,0,0.06)]">
                <ResilientImage
                  src={treatment.image}
                  alt={treatment.imageAlt}
                  fallbackLabel={treatment.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Protocol Steps + Suitability & Aftercare Cards */}
      <section className="py-12 sm:py-16 bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10">
          <div className="lg:col-span-6">
            <SectionReveal>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F2937]">
                Step-by-Step Clinical Protocol
              </h2>
            </SectionReveal>
            <motion.ol
              variants={STAGGER_CONTAINER_VARIANTS}
              initial="hidden"
              whileInView="visible"
              viewport={SECTION_VIEWPORT}
              className="mt-6 space-y-3.5 sm:space-y-4"
            >
              {treatment.protocolSteps.map((step, idx) => (
                <motion.li
                  key={step}
                  variants={STAGGER_ITEM_VARIANTS}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-black/[0.07] shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
                >
                  <span className="font-display text-xl font-semibold text-[#4B5563] tabular-nums shrink-0">
                    0{idx + 1}.
                  </span>
                  <span className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
                    {step}
                  </span>
                </motion.li>
              ))}
            </motion.ol>
          </div>

          <motion.div
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            className="lg:col-span-6 space-y-6 sm:space-y-8"
          >
            <motion.div
              variants={STAGGER_ITEM_VARIANTS}
              className="p-5 sm:p-7 rounded-2xl bg-white border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.025)]"
            >
              <h2 className="font-display text-2xl font-semibold text-[#1F2937]">
                Who This Protocol Is Designed For
              </h2>
              <motion.ul
                variants={FAST_STAGGER_CONTAINER_VARIANTS}
                className="mt-4 space-y-2.5 text-sm sm:text-base text-[#6B7280]"
              >
                {treatment.idealFor.map((item) => (
                  <motion.li
                    key={item}
                    variants={STAGGER_ITEM_VARIANTS}
                    className="flex items-start gap-2.5"
                  >
                    <Check className="w-4 h-4 text-[#4B5563] shrink-0 mt-1" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              variants={STAGGER_ITEM_VARIANTS}
              className="p-5 sm:p-7 rounded-2xl bg-white border border-black/[0.07] shadow-[0_2px_12px_rgba(0,0,0,0.025)]"
            >
              <h2 className="font-display text-2xl font-semibold text-[#1F2937]">
                Post-Treatment Aftercare
              </h2>
              <motion.ul
                variants={FAST_STAGGER_CONTAINER_VARIANTS}
                className="mt-4 space-y-2.5 text-sm sm:text-base text-[#6B7280]"
              >
                {treatment.aftercare.map((item) => (
                  <motion.li
                    key={item}
                    variants={STAGGER_ITEM_VARIANTS}
                    className="flex items-start gap-2.5"
                  >
                    <Check className="w-4 h-4 text-[#4B5563] shrink-0 mt-1" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Related Treatments Staggered Grid */}
      {related.length > 0 && (
        <section className="py-12 sm:py-16 bg-[#F4F5F7]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionReveal>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F2937] mb-7 sm:mb-8">
                More From {treatment.pillar}
              </h2>
            </SectionReveal>
            <motion.div
              variants={STAGGER_CONTAINER_VARIANTS}
              initial="hidden"
              whileInView="visible"
              viewport={SECTION_VIEWPORT}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {related.map((item) => (
                <motion.div key={item.slug} variants={STAGGER_ITEM_VARIANTS}>
                  <TreatmentCard treatment={item} onNavigate={onNavigate} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}
    </>
  );
}

import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLINIC_INFO,
  IMAGES,
  PillarType,
  SPECIALISTS,
  TREATMENTS,
} from '../data/clinicData';
import ResilientImage from '../components/ResilientImage';
import SectionReveal, {
  EDITORIAL_EASE,
  FAST_STAGGER_CONTAINER_VARIANTS,
  SECTION_VIEWPORT,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
} from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import ServiceDirectorySection from '../components/ServiceDirectorySection';
import TreatmentCard from '../components/TreatmentCard';
import WigTransformationShowcase from '../components/WigTransformationShowcase';

interface PillarPageProps {
  pillar: PillarType;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function PillarPage({
  pillar,
  onNavigate,
  onOpenQuickBooking,
}: PillarPageProps) {
  const isHair = pillar === 'Hair Studio';
  const filteredTreatments = TREATMENTS.filter((t) => t.pillar === pillar);
  const filteredSpecialists = SPECIALISTS.filter((s) => s.pillar === pillar);

  const seo = isHair
    ? {
        title: `Hair Studio, Wigs & Scalp Treatments in ${CLINIC_INFO.city} | SKSage`,
        description: `Precision haircuts, Sage human hair wigs, hair patches, keratin, and PRP hair restoration at SKSage Hair Studio in ${CLINIC_INFO.city}.`,
        canonical: '/hair-studio',
      }
    : {
        title: `Skin Clinic, Facials & Laser Care in ${CLINIC_INFO.city} | SKSage`,
        description: `Clinical skin treatments for acne, pigmentation, and anti-aging at SKSage Skin Clinic in ${CLINIC_INFO.city}.`,
        canonical: '/skin-clinic',
      };

  const heroImage = isHair ? IMAGES.hairStudio : IMAGES.clinicalFacial;
  const heroAlt = isHair
    ? 'Master hair stylist blending a custom hair patch at SKSage Hair Studio Chennai'
    : 'Medical laser dermatology suite at SKSage Skin Clinic Chennai';

  const pillarsHighlights = isHair
    ? [
        '200x digital trichoscopy scalp imaging',
        'Custom silk-base wigs & Swiss-lace toppers',
        'Formaldehyde-free amino keratin care',
        'Physician-led autologous double-spin PRP',
      ]
    : [
        'US-FDA Q-Switched & RF Microneedling lasers',
        'Barrier-first protocols for Indian skin tones',
        'Medical HydraFacial MD & targeted peels',
        'Hospital-grade autoclave sterilization',
      ];

  return (
    <>
      <SEOHead
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.canonical}
      />

      {/* Pillar Hero */}
      <section className="bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
            <motion.div
              variants={STAGGER_CONTAINER_VARIANTS}
              initial="hidden"
              whileInView="visible"
              viewport={SECTION_VIEWPORT}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <motion.p
                variants={STAGGER_ITEM_VARIANTS}
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-2"
              >
                {isHair ? 'Hair Artistry, Wigs & Trichology' : 'Dermatology & Medical Lasers'}
              </motion.p>
              <motion.h1
                variants={STAGGER_ITEM_VARIANTS}
                className="font-display text-[clamp(2rem,4vw,3.5rem)] font-semibold leading-[1.06] tracking-tight text-[#1F2937] text-balance"
              >
                {isHair ? 'The Hair Studio' : 'Clinical Skin Care'}
              </motion.h1>
              <motion.p
                variants={STAGGER_ITEM_VARIANTS}
                className="mt-3 text-sm sm:text-base text-[#6B7280] leading-relaxed"
              >
                {isHair
                  ? 'Custom hair systems, seamless patches, extensions & diagnostic scalp care.'
                  : 'US-FDA lasers, HydraFacial MD & physician dermatology for Indian skin.'}
              </motion.p>

              <motion.ul
                variants={FAST_STAGGER_CONTAINER_VARIANTS}
                className="mt-5 space-y-2 text-xs sm:text-sm text-[#1F2937]"
              >
                {pillarsHighlights.map((point) => (
                  <motion.li
                    key={point}
                    variants={STAGGER_ITEM_VARIANTS}
                    className="flex items-start gap-2.5"
                  >
                    <Check className="w-4 h-4 text-[#4B5563] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div
                variants={STAGGER_ITEM_VARIANTS}
                className="mt-7 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
              >
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={() =>
                    onOpenQuickBooking ? onOpenQuickBooking() : onNavigate('/contact')
                  }
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#1F2937] hover:bg-[#374151] rounded-full shadow-[0_4px_14px_rgba(29,29,31,0.16)] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
                >
                  Book Free Consultation
                </motion.button>
                <motion.a
                  whileTap={{ scale: 0.97 }}
                  href={isHair ? '/skin-clinic' : '/hair-studio'}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(isHair ? '/skin-clinic' : '/hair-studio');
                  }}
                  className="min-h-[44px] inline-flex items-center justify-center sm:justify-start gap-1.5 text-sm font-semibold text-[#4B5563] hover:text-[#1F2937] transition-colors"
                >
                  <span>{isHair ? 'Skin Clinic' : 'Hair Studio'}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="lg:col-span-7"
            >
              <div className="h-full min-h-[280px] sm:min-h-[380px] rounded-[24px] overflow-hidden border border-black/[0.08] bg-[#EAECEF] shadow-[0_12px_34px_rgba(0,0,0,0.06)]">
                <ResilientImage
                  src={heroImage}
                  alt={heroAlt}
                  fallbackLabel={pillar}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Before & After Wig / Skin Showcase */}
      <section className="py-12 sm:py-18 bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-xl mb-6 sm:mb-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#4B5563] mb-1.5">
                Interactive Comparison
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#1F2937] tracking-tight">
                {isHair ? 'Hair Wigs & Toppers' : 'Clinical Skin Outcomes'}
              </h2>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.06}>
            <WigTransformationShowcase
              onNavigate={onNavigate}
              onOpenQuickBooking={onOpenQuickBooking}
              defaultCaseId={isHair ? 'silk-base-wig' : 'laser-barrier-skin'}
            />
          </SectionReveal>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="py-12 sm:py-18 bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-xl mb-7 sm:mb-9">
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#1F2937] tracking-tight">
                {isHair ? 'Hair Studio Protocols' : 'Skin Clinic Protocols'}
              </h2>
            </div>
          </SectionReveal>

          <motion.div
            key={pillar}
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            {filteredTreatments.map((treatment) => (
              <motion.div key={treatment.slug} variants={STAGGER_ITEM_VARIANTS}>
                <TreatmentCard treatment={treatment} onNavigate={onNavigate} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Complete Service Menu for this Wing */}
      <section className="py-12 sm:py-18 bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <ServiceDirectorySection
            pillarFilter={pillar}
            onNavigate={onNavigate}
            onOpenQuickBooking={onOpenQuickBooking}
            sectionId={isHair ? 'hair-service-menu' : 'skin-service-menu'}
          />
        </div>
      </section>

      {/* Specialists Lead with Suite Photography */}
      <section className="py-12 sm:py-18 bg-[#F4F5F7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F2937]">
                  {isHair ? 'Hair & Trichology Leads' : 'Dermatology Leads'}
                </h2>
              </div>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/about');
                }}
                className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#4B5563] hover:text-[#1F2937] transition-colors whitespace-nowrap"
              >
                <span>Meet Full Team</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </SectionReveal>

          <motion.div
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
          >
            {filteredSpecialists.map((spec) => (
              <motion.div
                key={spec.name}
                variants={STAGGER_ITEM_VARIANTS}
                whileHover={{ y: -3 }}
                className="group bg-white border border-black/[0.07] rounded-[22px] overflow-hidden h-full shadow-[0_2px_14px_rgba(0,0,0,0.03)] grid grid-cols-1 sm:grid-cols-12"
              >
                <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#EAECEF] overflow-hidden">
                  <ResilientImage
                    src={spec.image}
                    alt={spec.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-center">
                  <p className="text-[11px] font-semibold text-[#4B5563] tabular-nums">
                    {spec.pillar} · {spec.experience}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1F2937]">
                    {spec.name}
                  </h3>
                  <p className="text-xs font-medium text-[#1F2937] mt-0.5">{spec.role}</p>
                  <p className="mt-3 text-xs sm:text-sm text-[#6B7280] leading-relaxed">
                    {spec.bio}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLINIC_INFO,
  CORE_HAIR_SERVICES,
  FAQ_ITEMS,
  IMAGES,
  STUDIO_GALLERY_ITEMS,
} from '../data/clinicData';
import type { DivisionId } from '../data/divisionsData';
import {
  BRAND_IDENTITY,
  CLINIC_COLLECTION_LIST,
  FOUR_STEP_STUDIO_EXPERIENCE,
} from '../data/skSageCollections';
import { V2_MEDIA } from '../data/homeV2Data';
import ClinicLocationsMap from '../components/ClinicLocationsMap';
import FAQAccordion from '../components/FAQAccordion';
import InteractiveAssessmentStrip from '../components/InteractiveAssessmentStrip';
import ResilientImage from '../components/ResilientImage';
import SectionReveal, {
  EDITORIAL_EASE,
  SECTION_VIEWPORT,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
} from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import SignatureTreatmentsShowcase from '../components/SignatureTreatmentsShowcase';
import SplitDivisionBanner from '../components/SplitDivisionBanner';
import TestimonialCarousel from '../components/TestimonialCarousel';
import WigTransformationShowcase from '../components/WigTransformationShowcase';

interface HomePageProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onSelectDivision: (divisionId: DivisionId, origin?: 'split' | 'switch') => void;
  onOpenQuickBooking?: (service?: string) => void;
}

const TRUST_CREDENTIALS = [
  { value: 'Since 2009', label: 'Chennai & Coimbatore heritage', tabular: true },
  { value: '10,000+ Clients', label: 'Private transformations', tabular: true },
  { value: 'Two Houses', label: 'Hair Studio & Skin & Hair Clinic', tabular: false },
  { value: '4 Private Suites', label: 'Anna Nagar · Kotturpuram · OMR · CBE', tabular: true },
];

export default function HomePage({
  onNavigate,
  onSelectDivision,
  onOpenQuickBooking,
}: HomePageProps) {
  const [activeStudioBranch, setActiveStudioBranch] = useState<string>('ALL');

  return (
    <>
      <SEOHead
        title={`SK Sage — Where Expertise Meets Elegance | Hair Studio & Skin & Hair Clinic`}
        description="SK Sage (Est. 2009): Where Expertise Meets Elegance. Discover SK Sage Hair Studio (non-surgical hair replacement, patches, bespoke systems & extensions) and SK Sage Skin & Hair Clinic (doctor-led hair restoration, transplants, skin rejuvenation, peels, aesthetics & lasers) across Chennai and Coimbatore."
        canonicalPath="/"
      />

      {/* 1. 6-Grid / 6-Grid Split Division Navigation Banner (Blush & Gold Clinic | Red & Black Hair Studio) */}
      <SplitDivisionBanner
        onSelectDivision={(divisionId) => onSelectDivision(divisionId, 'split')}
        versionSwitch={{
          label: 'View Home V2',
          path: '/home-v2',
          onNavigate,
        }}
      />

      {/* 2. Luxury Brand Authority Strip */}
      <section className="bg-white border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-black/[0.07]">
          {TRUST_CREDENTIALS.map((cred, idx) => (
            <div key={cred.value} className={idx === 0 ? 'lg:pr-6' : 'lg:px-6'}>
              <p
                className={`font-display text-xl sm:text-2xl font-semibold text-[#181618] leading-tight ${
                  cred.tabular ? 'tabular-nums' : ''
                }`}
              >
                {cred.value}
              </p>
              <p className="mt-0.5 text-xs text-[#6B7280]">{cred.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Dual-Division Brand Positioning — Blush & Gold Clinic vs Red & Black Hair Studio */}
      <section className="py-12 sm:py-16 bg-[#F8F6F4] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="max-w-3xl mb-9">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8A682A] mb-2">
                {BRAND_IDENTITY.name} · {BRAND_IDENTITY.tagline}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#181618] leading-[1.06] tracking-tight text-balance">
                One Unified Sanctuary. Two Distinct Houses of Care.
              </h2>
              <p className="mt-3.5 text-sm sm:text-base text-[#5E504B] leading-relaxed">
                Since 2009 across Chennai and Coimbatore, SK Sage has elevated personal care beyond
                conventional salons and clinics—bringing bespoke non-surgical hair artistry and
                doctor-led dermatology together in serene, private suites.
              </p>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Blush & Gold House Card: SK Sage Skin & Hair Clinic */}
            <article className="lg:col-span-6 rounded-[24px] overflow-hidden bg-[#FAF4F1] border border-[#C5A059]/35 shadow-[0_6px_26px_rgba(38,30,28,0.05)] flex flex-col justify-between">
              <div className="h-[3px] w-full bg-gradient-to-r from-[#C5A059] via-[#E8CFA0] to-[#C5A059]/30" />
              <div className="aspect-[16/9] bg-[#F4E8E3] overflow-hidden">
                <ResilientImage
                  src={V2_MEDIA.hydrafacialTreatment}
                  alt="SK Sage Skin & Hair Clinic Blush and Gold doctor-led suite"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A]">
                    Blush &amp; Gold · Doctor-Led Clinical Care
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-[#261E1C]">
                    SK Sage Skin &amp; Hair Clinic
                  </h3>
                  <p className="mt-2.5 text-sm text-[#5E504B] leading-relaxed">
                    Evidence-led trichology, hair transplantation planning, HydraFacial &amp; SAGE
                    Celebrity rejuvenation, couture peels, advanced facial aesthetics, and US-FDA
                    medical lasers.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-[#C5A059]/25 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectDivision('hair-clinic', 'split')}
                    className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#261E1C] hover:bg-[#3B2E2B] text-[#FAF4F1] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Explore Skin &amp; Hair Clinic</span>
                    <ArrowRight className="w-4 h-4 text-[#E8CFA0]" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuickBooking
                        ? onOpenQuickBooking('service:SK Sage Skin & Hair Clinic Consultation')
                        : onNavigate('/contact')
                    }
                    className="text-xs font-semibold text-[#8A682A] hover:text-[#261E1C] transition-colors cursor-pointer"
                  >
                    {BRAND_IDENTITY.ctaPrimary}
                  </button>
                </div>
              </div>
            </article>

            {/* Red & Black House Card: SK Sage Hair Studio */}
            <article className="lg:col-span-6 rounded-[24px] overflow-hidden bg-[#121113] text-white border border-white/12 shadow-[0_10px_32px_rgba(14,13,15,0.16)] flex flex-col justify-between">
              <div className="h-[3px] w-full bg-gradient-to-r from-[#B91C24] via-[#DC2626] to-[#B91C24]/30" />
              <div className="aspect-[16/9] bg-[#1C1A1D] overflow-hidden">
                <ResilientImage
                  src={V2_MEDIA.hairSystemBlending}
                  alt="SK Sage Hair Studio Red and Black bespoke hair replacement suite"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F3B6B9]">
                    Red &amp; Black · Bespoke Non-Surgical Artistry
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold text-white">
                    SK Sage Hair Studio
                  </h3>
                  <p className="mt-2.5 text-sm text-white/78 leading-relaxed">
                    Architectural non-surgical hair replacement, breathable Swiss-lace hair patches,
                    bespoke 100% Virgin Remy hair systems, and extensions crafted through our 4-step
                    private fitting ritual.
                  </p>
                </div>
                <div className="mt-6 pt-5 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectDivision('non-surgical-hair-studio', 'split')}
                    className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B91C24] hover:bg-[#9E161D] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Explore Hair Studio</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuickBooking
                        ? onOpenQuickBooking('service:SK Sage Hair Studio Consultation')
                        : onNavigate('/contact')
                    }
                    className="text-xs font-semibold text-[#F3B6B9] hover:text-white transition-colors cursor-pointer"
                  >
                    {BRAND_IDENTITY.ctaPrimary}
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Six Dedicated Skin & Hair Clinic Collections Preview (Blush & Gold) */}
      <section className="py-12 sm:py-16 bg-[#FAF4F1] border-b border-[#C5A059]/20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
                  SK Sage Skin &amp; Hair Clinic
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#261E1C] tracking-tight text-balance">
                  Six Doctor-Led Clinical Collections
                </h2>
              </div>
              <a
                href="/skin-clinic"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/skin-clinic');
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#261E1C] hover:text-[#8A682A] transition-colors whitespace-nowrap"
              >
                <span>View Care by Concern</span>
                <ArrowRight className="w-4 h-4 text-[#8A682A]" />
              </a>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLINIC_COLLECTION_LIST.map((col, idx) => (
              <a
                key={col.id}
                href={col.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(col.path);
                }}
                className="group p-6 rounded-[20px] bg-white border border-[#C5A059]/25 hover:border-[#8A682A]/55 transition-colors flex flex-col justify-between shadow-[0_2px_12px_rgba(38,30,28,0.03)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#8A682A] tabular-nums">
                      0{idx + 1} · Clinical Collection
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#8A682A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#261E1C] group-hover:text-[#8A682A] transition-colors">
                    {col.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#5E504B] leading-relaxed line-clamp-2">
                    {col.lead}
                  </p>
                </div>
                <span className="mt-4 pt-3 border-t border-[#C5A059]/20 text-xs font-semibold text-[#261E1C]">
                  Explore protocols →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Real Daylight Before & After Proof */}
      <section className="py-12 sm:py-16 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#A61C24] mb-1">
                  Real Client Transformations
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#181618] tracking-tight text-balance">
                  Daylight Before &amp; After Proof
                </h2>
              </div>
              <a
                href="/results"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/results');
                }}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#181618] hover:text-[#A61C24] transition-colors whitespace-nowrap"
              >
                <span>All Case Studies</span>
                <ArrowRight className="w-4 h-4 text-[#A61C24]" />
              </a>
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

      {/* 6. Interactive Visual Method & Goal Selector */}
      <section className="py-10 sm:py-16 bg-[#F8F6F4] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <InteractiveAssessmentStrip
              onNavigate={onNavigate}
              onOpenQuickBooking={onOpenQuickBooking}
            />
          </SectionReveal>
        </div>
      </section>

      {/* 7. Five Hair Studio Specialties */}
      <section className="py-10 sm:py-16 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex items-end justify-between gap-3 mb-6">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#A61C24] mb-1">
                  SK Sage Hair Studio
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#181618] tracking-tight text-balance">
                  Bespoke Non-Surgical Hair Specialties
                </h2>
              </div>
              <span className="sm:hidden text-[11px] font-medium text-[#6B7280] shrink-0">
                Swipe →
              </span>
            </div>
          </SectionReveal>

          <motion.div
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5"
          >
            {CORE_HAIR_SERVICES.map((svc) => (
              <motion.article
                key={svc.title}
                variants={STAGGER_ITEM_VARIANTS}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="group w-[74vw] max-w-[280px] sm:w-auto sm:max-w-none shrink-0 snap-start flex flex-col rounded-[22px] bg-[#F8F6F4] border border-black/[0.07] hover:border-[#A61C24]/45 shadow-[0_2px_14px_rgba(0,0,0,0.03)] overflow-hidden transition-all"
              >
                <a
                  href={`/treatments/${svc.treatmentSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/treatments/${svc.treatmentSlug}`);
                  }}
                  className="relative aspect-[4/3] bg-[#EAECEF] overflow-hidden block"
                >
                  <ResilientImage
                    src={svc.image}
                    alt={svc.imageAlt}
                    fallbackLabel={svc.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-2.5 left-3 text-xs font-semibold text-white/90 tabular-nums">
                    {svc.number}
                  </span>
                </a>

                <div className="p-4 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#181618] leading-tight">
                      {svc.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#575357] leading-relaxed line-clamp-2">
                      {svc.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-black/[0.07] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuickBooking
                          ? onOpenQuickBooking(`service:${svc.title}`)
                          : onNavigate('/contact', `service:${svc.title}`)
                      }
                      className="min-h-[36px] text-xs font-semibold text-[#A61C24] hover:text-[#181618] transition-colors cursor-pointer"
                    >
                      Consult
                    </button>
                    <a
                      href={`/treatments/${svc.treatmentSlug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/treatments/${svc.treatmentSlug}`);
                      }}
                      aria-label={`View ${svc.title}`}
                      className="min-h-[36px] inline-flex items-center gap-1 text-xs font-medium text-[#181618] hover:text-[#A61C24] transition-colors"
                    >
                      <span>View</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 8. The 4-Step Studio Experience (Discover · Design · Fit · Maintain) */}
      <section className="py-12 sm:py-16 bg-[#111012] text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#F3B6B9] mb-1">
                  The SK Sage Experience
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
                  Discover, Design, Fit &amp; Maintain
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenQuickBooking ? onOpenQuickBooking() : onNavigate('/contact')
                }
                className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B91C24] hover:bg-[#9E161D] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{BRAND_IDENTITY.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FOUR_STEP_STUDIO_EXPERIENCE.map((step, idx) => (
              <SectionReveal key={step.step} delay={idx * 0.05}>
                <div className="h-full p-6 rounded-[20px] bg-[#1A181B] border border-white/10">
                  <span className="font-display text-2xl font-semibold text-[#E2555C] tabular-nums">
                    {step.step}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/78 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Signature Hair & Skin Treatments Explorer */}
      <section className="py-10 sm:py-16 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <SignatureTreatmentsShowcase
              onNavigate={onNavigate}
              onOpenQuickBooking={onOpenQuickBooking}
            />
          </SectionReveal>
        </div>
      </section>

      {/* 10. Inside Our Private Studios + Four Branches Map */}
      <section className="py-10 sm:py-16 bg-[#F8F6F4] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <SectionReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6 sm:mb-8">
                <div>
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
                    Visual Sanctuary Tour
                  </p>
                  <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#181618] tracking-tight text-balance">
                    Inside Our Private Suites
                  </h2>
                </div>
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/about');
                  }}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#181618] hover:text-[#8A682A] transition-colors whitespace-nowrap"
                >
                  <span>About SK Sage</span>
                  <ArrowRight className="w-4 h-4 text-[#8A682A]" />
                </a>
              </div>
            </SectionReveal>

            <motion.div
              variants={STAGGER_CONTAINER_VARIANTS}
              initial="hidden"
              whileInView="visible"
              viewport={SECTION_VIEWPORT}
              className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
            >
              {STUDIO_GALLERY_ITEMS.map((item) => (
                <motion.figure
                  key={item.id}
                  variants={STAGGER_ITEM_VARIANTS}
                  className="group w-[78vw] max-w-[320px] sm:w-auto sm:max-w-none shrink-0 snap-start rounded-[22px] overflow-hidden bg-white border border-black/[0.07] shadow-[0_2px_14px_rgba(0,0,0,0.03)]"
                >
                  <div className="aspect-[4/3] bg-[#EAECEF] overflow-hidden">
                    <ResilientImage
                      src={item.image}
                      alt={item.alt}
                      fallbackLabel={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="p-4 sm:p-5">
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#181618] leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#6B7280] leading-relaxed">{item.subtitle}</p>
                  </figcaption>
                </motion.figure>
              ))}
            </motion.div>
          </div>

          <div className="pt-8 border-t border-black/[0.07]">
            <SectionReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                <div>
                  <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
                    Chennai &amp; Coimbatore
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#181618]">
                    Four Private SK Sage Locations
                  </h2>
                </div>
                <span className="text-xs text-[#6B7280] tabular-nums">{CLINIC_INFO.hours}</span>
              </div>
            </SectionReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CLINIC_INFO.branchDetails.map((branch) => {
                const isSelected = activeStudioBranch === branch.name;
                return (
                  <div
                    key={branch.name}
                    className={`group text-left p-5 rounded-[20px] border shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all flex flex-col justify-between ${
                      isSelected
                        ? 'bg-white border-[#181618]/45 ring-1 ring-[#181618]/15'
                        : 'bg-white/85 border-black/[0.07] hover:bg-white hover:border-[#8A682A]/45'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveStudioBranch(branch.name)}
                      className="text-left w-full cursor-pointer"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E504B]">
                          <MapPin className="w-3.5 h-3.5 text-[#A61C24]" />
                          <span>{branch.city}</span>
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-[#6B7280] group-hover:text-[#181618] transition-colors" />
                      </div>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#181618]">
                        {branch.name}
                      </h3>
                      <p className="mt-1 text-xs text-[#6B7280]">{branch.note}</p>
                    </button>
                    <div className="mt-4 pt-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveStudioBranch(branch.name)}
                        className="text-[11px] font-medium text-[#5E504B] hover:text-[#181618] transition-colors cursor-pointer"
                      >
                        {isSelected ? 'Focused on Map' : 'View on Map'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (onOpenQuickBooking) {
                            onOpenQuickBooking();
                          } else {
                            onNavigate('/contact');
                          }
                        }}
                        className="text-xs font-semibold text-[#181618] hover:text-[#A61C24] transition-colors cursor-pointer"
                      >
                        Book Suite →
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <ClinicLocationsMap
              selectedBranch={activeStudioBranch}
              onSelectBranch={setActiveStudioBranch}
              heightClassName="h-[340px] sm:h-[400px]"
              className="mt-6"
            />
          </div>
        </div>
      </section>

      {/* 11. Client Stories */}
      <section className="py-10 sm:py-16 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <TestimonialCarousel
              onNavigate={onNavigate}
              onOpenQuickBooking={onOpenQuickBooking}
            />
          </SectionReveal>
        </div>
      </section>

      {/* 12. Concise FAQ & Consultation CTA */}
      <section className="py-10 sm:py-16 bg-[#FAF4F1]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10">
            <SectionReveal className="lg:col-span-4">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1.5">
                Quick Answers
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#261E1C] tracking-tight text-balance">
                Common Questions
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm text-[#5E504B] leading-relaxed">
                {BRAND_IDENTITY.tagline} Experience a private, consultation-led introduction to SK
                Sage.
              </p>
              <div className="mt-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuickBooking ? onOpenQuickBooking() : onNavigate('/contact')
                  }
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#261E1C] hover:bg-[#3A2D2A] text-[#FAF4F1] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{BRAND_IDENTITY.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 text-[#E8CFA0]" />
                </button>
              </div>
            </SectionReveal>

            <div className="lg:col-span-8">
              <FAQAccordion items={FAQ_ITEMS} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

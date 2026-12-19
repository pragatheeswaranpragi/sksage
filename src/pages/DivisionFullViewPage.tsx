import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CLINIC_INFO,
  FAQ_ITEMS,
  SPECIALISTS,
  STUDIO_GALLERY_ITEMS,
  TRANSFORMATION_CASES,
} from '../data/clinicData';
import {
  BANNER_DIVISIONS,
  DivisionId,
  NON_SURGICAL_STUDIO_SOLUTIONS,
} from '../data/divisionsData';
import {
  BRAND_IDENTITY,
  CLINIC_CARE_BY_CONCERN,
  CLINIC_COLLECTION_LIST,
  FOUR_STEP_STUDIO_EXPERIENCE,
} from '../data/skSageCollections';
import CinematicBannerVideo from '../components/CinematicBannerVideo';
import FAQAccordion from '../components/FAQAccordion';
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
import TestimonialCarousel from '../components/TestimonialCarousel';
import WigTransformationShowcase from '../components/WigTransformationShowcase';

interface DivisionFullViewPageProps {
  divisionId: DivisionId;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onSelectDivision: (divisionId: DivisionId, origin?: 'split' | 'switch') => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function DivisionFullViewPage({
  divisionId,
  onNavigate,
  onSelectDivision,
  onOpenQuickBooking,
}: DivisionFullViewPageProps) {
  const division = BANNER_DIVISIONS[divisionId];
  const isClinic = divisionId === 'hair-clinic';
  const [activeConcernId, setActiveConcernId] = useState<string>(CLINIC_CARE_BY_CONCERN[0].id);

  const activeConcern =
    CLINIC_CARE_BY_CONCERN.find((c) => c.id === activeConcernId) ?? CLINIC_CARE_BY_CONCERN[0];

  const clinicSpecialists = SPECIALISTS.filter((s) =>
    ['Dr. Kavya Rao, MD', 'Dr. Ananya Deshmukh, DDVL', 'Meera Nair'].includes(s.name)
  );
  const studioSpecialists = SPECIALISTS.filter((s) => s.pillar === 'Hair Studio');
  const prpCase = TRANSFORMATION_CASES.find((c) => c.id === 'case-scalp-prp');
  const studioGallery = STUDIO_GALLERY_ITEMS.filter((item) =>
    ['styling-studio', 'invisible-parting', 'private-lounge'].includes(item.id)
  );

  const seo = isClinic
    ? {
        title: `SK Sage Skin & Hair Clinic — Doctor-Led Hair & Aesthetics | ${CLINIC_INFO.city}`,
        description:
          'SK Sage Skin & Hair Clinic: doctor-led clinical hair restoration, hair transplantation, skin rejuvenation, couture peels, advanced aesthetics & laser dermatology across Chennai and Coimbatore.',
        canonical: '/skin-clinic',
      }
    : {
        title: `SK Sage Hair Studio — Non-Surgical Hair Replacement & Systems | ${CLINIC_INFO.city}`,
        description:
          'SK Sage Hair Studio (Est. 2011): bespoke non-surgical hair replacement, hair patches, Virgin Remy hair systems, extensions, and our 4-step fitting experience across Chennai and Coimbatore.',
        canonical: '/hair-studio',
      };

  return (
    <>
      <SEOHead
        title={seo.title}
        description={seo.description}
        canonicalPath={seo.canonical}
      />

      {/* 1. Full-View Architectural Division Hero — Light Framed Cinema Video */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FCF7F9] to-[#F6F6F8] border-b border-[#E8E7EB]">
        <div
          aria-hidden="true"
          className="relative z-20 h-[3px] w-full bg-gradient-to-r from-[#F1D4DF] via-white to-[#F1D4DF]/45"
        />

        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8">
          <div className="relative overflow-hidden rounded-[28px] lg:rounded-[32px] border border-[#E6E4E9] shadow-[0_14px_42px_rgba(47,49,54,0.08)] bg-[#ECEAEF]">
            <div className="absolute inset-0">
              <CinematicBannerVideo
                clips={division.bannerVideos}
                fallbackImage={division.image}
                fallbackAlt={division.imageAlt}
                fallbackLabel={division.title}
                fallbackObjectPosition={division.objectPosition}
                variant={isClinic ? 'clinic' : 'studio'}
                filterPreset="house-signature"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#2F3136]/86 via-[#393B42]/38 to-[#F1D4DF]/16"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#2F3136]/64 via-[#373941]/28 to-transparent"
              />
            </div>

            <div className="relative z-10 max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-12 min-h-[60svh] lg:min-h-[70vh] flex flex-col justify-between py-7 sm:py-10 lg:py-12">
              {/* Top Full-View Navigation Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-5">
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/');
                  }}
                  className="inline-flex items-center gap-2 min-h-[40px] text-xs sm:text-sm font-medium text-white/90 hover:text-white transition-colors whitespace-nowrap"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Home</span>
                </a>

                <button
                  type="button"
                  onClick={() => onSelectDivision(division.switchTargetId, 'switch')}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-1.5 rounded-full bg-white/16 hover:bg-white/24 backdrop-blur-md border border-white/25 text-xs sm:text-sm font-medium text-white transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>Switch to {division.switchLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Main Full-View Editorial Content */}
              <motion.div
                variants={STAGGER_CONTAINER_VARIANTS}
                initial="hidden"
                animate="visible"
                className="py-12 sm:py-16 max-w-3xl text-white"
              >
                <motion.p
                  variants={STAGGER_ITEM_VARIANTS}
                  className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/16 backdrop-blur-md border border-white/25 text-[11px] font-semibold uppercase tracking-[0.14em] tabular-nums text-[#FFF8FA]"
                >
                  {division.number} · {division.eyebrow}
                </motion.p>

                <motion.h1
                  variants={STAGGER_ITEM_VARIANTS}
                  className="mt-4 font-display text-[clamp(2.4rem,4.8vw,4.3rem)] font-semibold leading-[1.04] tracking-tight text-white text-balance"
                >
                  {division.title}
                </motion.h1>

                <motion.p
                  variants={STAGGER_ITEM_VARIANTS}
                  className="mt-4 text-[15px] sm:text-lg leading-relaxed text-white/92 max-w-2xl"
                >
                  {division.fullHeroSubtitle}
                </motion.p>

                <motion.ul
                  variants={FAST_STAGGER_CONTAINER_VARIANTS}
                  className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs sm:text-sm text-white/92"
                >
                  {division.keyPillars.map((point) => (
                    <motion.li
                      key={point}
                      variants={STAGGER_ITEM_VARIANTS}
                      className="flex items-start gap-2.5"
                    >
                      <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#F1D4DF]" />
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </motion.ul>

                <motion.div
                  variants={STAGGER_ITEM_VARIANTS}
                  className="mt-9 flex flex-wrap items-center gap-5"
                >
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() =>
                      onOpenQuickBooking
                        ? onOpenQuickBooking(`service:${division.title} Consultation`)
                        : onNavigate('/contact')
                    }
                    className={`min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer shadow-[0_6px_20px_rgba(47,49,54,0.16)] ${
                      isClinic
                        ? 'bg-white text-[#2F3136] hover:bg-[#FCF6F8]'
                        : 'bg-[#F1D4DF] text-[#2F3136] hover:bg-white'
                    }`}
                  >
                    <span>{BRAND_IDENTITY.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4 text-[#7A4F60]" />
                  </motion.button>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-white/92 hover:text-white transition-colors tabular-nums whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#F1D4DF]" />
                    <span>{CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Division Authority Credentials Strip */}
      <section className="bg-white border-b border-[#E8E7EB]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#ECECEF]">
          {division.credentials.map((cred, idx) => (
            <div key={cred.value} className={idx === 0 ? 'lg:pr-8' : 'lg:px-8'}>
              <p
                className={`font-display text-2xl sm:text-[1.75rem] font-semibold leading-tight text-[#2F3136] ${
                  cred.tabular ? 'tabular-nums' : ''
                }`}
              >
                {cred.value}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm text-[#757882]">{cred.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Division-Specific Core Experience */}
      {isClinic ? (
        <>
          {/* BLUSH & GOLD — Care by Concern Interactive Selector */}
          <section className="py-12 sm:py-16 bg-[#FAF4F1] border-b border-[#C5A059]/20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
              <SectionReveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
                      Care by Concern
                    </p>
                    <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#261E1C] tracking-tight text-balance">
                      Guided Clinical Pathways Tailored to Your Goal
                    </h2>
                  </div>
                  <span className="text-xs text-[#6A574E]">
                    {BRAND_IDENTITY.tagline}
                  </span>
                </div>
              </SectionReveal>

              {/* Concern Selector Buttons */}
              <div
                role="tablist"
                aria-label="Clinical care by concern"
                className="flex flex-wrap gap-2.5 mb-7"
              >
                {CLINIC_CARE_BY_CONCERN.map((item) => {
                  const selected = item.id === activeConcern.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveConcernId(item.id)}
                      className={`min-h-[42px] px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        selected
                          ? 'bg-[#261E1C] text-[#FAF4F1]'
                          : 'bg-white text-[#4A3D38] border border-[#C5A059]/30 hover:border-[#8A682A]'
                      }`}
                    >
                      {item.concern}
                    </button>
                  );
                })}
              </div>

              {/* Active Concern Panel */}
              <div className="grid grid-cols-1 lg:grid-cols-12 rounded-[24px] overflow-hidden bg-white border border-[#C5A059]/25 shadow-[0_6px_28px_rgba(38,30,28,0.05)]">
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#F4E8E3] overflow-hidden">
                  <ResilientImage
                    src={activeConcern.image}
                    alt={activeConcern.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A]">
                    Concern Focus · {activeConcern.concern}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#261E1C] leading-snug text-balance">
                    {activeConcern.headline}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#5E504B] leading-relaxed">
                    {activeConcern.description}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#C5A059]/20 flex flex-wrap items-center gap-3">
                    {activeConcern.recommendedRoutes.map((route) => (
                      <a
                        key={route.path}
                        href={route.path}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(route.path);
                        }}
                        className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FAF4F1] hover:bg-[#F3E5DE] border border-[#C5A059]/35 text-xs sm:text-sm font-semibold text-[#261E1C] transition-colors whitespace-nowrap"
                      >
                        <span>Explore {route.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8A682A]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* BLUSH & GOLD — Six Clinical Collections Directory */}
          <section className="py-12 sm:py-16 bg-white border-b border-[#C5A059]/20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
              <SectionReveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
                  <div>
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
                      Six Clinical Collections
                    </p>
                    <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#261E1C] tracking-tight text-balance">
                      Doctor-Led Hair, Skin, Aesthetic &amp; Laser Care
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuickBooking
                        ? onOpenQuickBooking('service:Skin & Hair Clinic Consultation')
                        : onNavigate('/contact')
                    }
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#261E1C] hover:text-[#8A682A] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>{BRAND_IDENTITY.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4 text-[#8A682A]" />
                  </button>
                </div>
              </SectionReveal>

              <motion.div
                variants={STAGGER_CONTAINER_VARIANTS}
                initial="hidden"
                whileInView="visible"
                viewport={SECTION_VIEWPORT}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {CLINIC_COLLECTION_LIST.map((col, idx) => (
                  <motion.article
                    key={col.id}
                    variants={STAGGER_ITEM_VARIANTS}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="group bg-[#FAF4F1] border border-[#C5A059]/25 rounded-[22px] overflow-hidden flex flex-col shadow-[0_2px_14px_rgba(38,30,28,0.03)]"
                  >
                    <a
                      href={col.path}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(col.path);
                      }}
                      className="block aspect-[4/3] bg-[#F4E8E3] overflow-hidden"
                    >
                      <ResilientImage
                        src={col.heroImage}
                        alt={col.heroAlt}
                        fallbackLabel={col.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </a>
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold text-[#8A682A] tabular-nums">
                          0{idx + 1} · {col.eyebrow.replace('SK Sage Skin & Hair Clinic · ', '')}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#261E1C] leading-snug">
                          <a
                            href={col.path}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(col.path);
                            }}
                            className="hover:text-[#8A682A] transition-colors"
                          >
                            {col.title}
                          </a>
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-[#5E504B] leading-relaxed">
                          {col.lead}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-[#C5A059]/20 flex items-center justify-between gap-3">
                        <a
                          href={col.path}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(col.path);
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#261E1C] hover:text-[#8A682A] transition-colors"
                        >
                          <span>Explore Collection</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#8A682A]" />
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenQuickBooking
                              ? onOpenQuickBooking(`service:${col.shortTitle} Consultation`)
                              : onNavigate('/contact')
                          }
                          className="text-xs font-medium text-[#6A574E] hover:text-[#261E1C] transition-colors cursor-pointer"
                        >
                          Consult
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </section>

          {/* BLUSH & GOLD — Documented Clinical Proof */}
          {prpCase && (
            <section className="py-12 sm:py-16 bg-[#F4E8E3]/60 border-b border-[#C5A059]/20">
              <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
                <SectionReveal>
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch rounded-[24px] bg-white border border-[#C5A059]/25 overflow-hidden shadow-[0_4px_24px_rgba(38,30,28,0.04)]">
                    <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto bg-[#F4E8E3]">
                      <ResilientImage
                        src={prpCase.image}
                        alt={prpCase.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="lg:col-span-7 p-6 sm:p-9 flex flex-col justify-center">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] tabular-nums">
                        Documented Clinical Outcome · {prpCase.timeframe}
                      </p>
                      <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#261E1C] text-balance">
                        {prpCase.outcomeHeadline}
                      </h2>
                      <p className="mt-3 text-sm text-[#5E504B] leading-relaxed">
                        {prpCase.protocolSummary}
                      </p>
                      <blockquote className="mt-4 pt-4 border-t border-[#C5A059]/20 text-sm italic text-[#261E1C]">
                        “{prpCase.quote}”
                      </blockquote>
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <p className="text-xs text-[#6A574E]">
                          {prpCase.clientName} · {prpCase.clientContext}
                        </p>
                        <a
                          href="/offers"
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate('/offers');
                          }}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#261E1C] hover:text-[#8A682A] transition-colors"
                        >
                          <span>Explore More Details</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#8A682A]" />
                        </a>
                      </div>
                    </div>
                  </div>
                </SectionReveal>
              </div>
            </section>
          )}

          {/* BLUSH & GOLD — Complete Interactive Clinical Directory */}
          <section className="py-12 sm:py-16 bg-[#FAF4F1] border-b border-[#C5A059]/20">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
              <ServiceDirectorySection
                onNavigate={onNavigate}
                onOpenQuickBooking={onOpenQuickBooking}
                sectionId="skin-hair-clinic-directory"
              />
            </div>
          </section>

          {/* BLUSH & GOLD — Clinical Leadership */}
          <section className="py-12 sm:py-16 bg-white">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
              <SectionReveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
                      Doctor-Led Care
                    </p>
                    <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#261E1C]">
                      Dermatologists &amp; Clinical Specialists
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('non-surgical-hair-studio', 'switch')}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#261E1C] hover:text-[#8A682A] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Explore SK Sage Hair Studio</span>
                    <ArrowRight className="w-4 h-4 text-[#8A682A]" />
                  </button>
                </div>
              </SectionReveal>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {clinicSpecialists.map((spec) => (
                  <article
                    key={spec.name}
                    className="bg-[#FAF4F1] border border-[#C5A059]/25 rounded-[22px] overflow-hidden flex flex-col"
                  >
                    <div className="aspect-[4/3] bg-[#F4E8E3] overflow-hidden">
                      <ResilientImage
                        src={spec.image}
                        alt={spec.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-xs text-[#8A682A] font-medium tabular-nums">
                        {spec.credentials} · {spec.experience}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#261E1C]">
                        {spec.name}
                      </h3>
                      <p className="text-xs font-medium text-[#5E504B] mt-0.5">{spec.role}</p>
                      <p className="mt-3 text-xs sm:text-sm text-[#5E504B] leading-relaxed">
                        {spec.bio}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <>
          {/* RED & BLACK — Bespoke Hair Replacement, Patches, Systems & Extensions */}
          <section className="py-12 sm:py-16 bg-[#F8F6F4] border-b border-black/[0.08]">
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
              <SectionReveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
                  <div>
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#A61C24] mb-1">
                      Bespoke Non-Surgical Artistry
                    </p>
                    <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#141214] tracking-tight text-balance">
                      Hair Replacement, Patches, Systems &amp; Extensions
                    </h2>
                  </div>
                  <span className="text-xs text-[#575357]">
                    100% Virgin Remy · Enclosed Private Suites
                  </span>
                </div>
              </SectionReveal>

              <motion.div
                variants={STAGGER_CONTAINER_VARIANTS}
                initial="hidden"
                whileInView="visible"
                viewport={SECTION_VIEWPORT}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {NON_SURGICAL_STUDIO_SOLUTIONS.map((solution) => (
                  <motion.article
                    key={solution.title}
                    variants={STAGGER_ITEM_VARIANTS}
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="group bg-white border border-black/[0.08] rounded-[22px] overflow-hidden shadow-[0_2px_16px_rgba(14,13,15,0.04)] grid grid-cols-1 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#181618] overflow-hidden">
                      <ResilientImage
                        src={solution.image}
                        alt={solution.imageAlt}
                        fallbackLabel={solution.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        <p className="text-xs text-[#575357] tabular-nums">
                          <span className="font-semibold text-[#A61C24]">{solution.number}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{solution.category}</span>
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#141214] leading-snug">
                          {solution.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm text-[#575357] leading-relaxed">
                          {solution.summary}
                        </p>
                        <p className="mt-3 text-xs font-medium text-[#2A272A]">
                          {solution.fitTime} · {solution.baseNote}
                        </p>
                      </div>

                      <div className="mt-5 pt-3.5 border-t border-black/[0.08] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            onOpenQuickBooking
                              ? onOpenQuickBooking(solution.bookingService)
                              : onNavigate('/contact', solution.bookingService)
                          }
                          className="min-h-[38px] text-xs font-semibold text-[#A61C24] hover:text-[#141214] transition-colors cursor-pointer"
                        >
                          {BRAND_IDENTITY.ctaPrimary} →
                        </button>
                        <a
                          href={`/treatments/${solution.treatmentSlug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(`/treatments/${solution.treatmentSlug}`);
                          }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#575357] hover:text-[#141214] transition-colors"
                        >
                          <span>Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          </section>

          {/* 4-Step Fitting Experience — Light Slight Blush & Crisp White Cards */}
          <section className="py-16 sm:py-22 bg-[#FCF7F9] border-b border-[#F1D4DF]/55">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
              <SectionReveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 mb-10 sm:mb-12">
                  <div>
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-2">
                      The 4-Step Fitting Experience
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2F3136] tracking-tight text-balance">
                      Discover, Design, Fit &amp; Maintain
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuickBooking
                        ? onOpenQuickBooking('service:SK Sage Hair Studio Private Fitting')
                        : onNavigate('/contact')
                    }
                    className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#36383E] hover:bg-[#494C54] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer shadow-[0_4px_14px_rgba(47,49,54,0.12)]"
                  >
                    <span>{BRAND_IDENTITY.ctaPrimary}</span>
                    <ArrowRight className="w-4 h-4 text-[#F1D4DF]" />
                  </button>
                </div>
              </SectionReveal>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
                {FOUR_STEP_STUDIO_EXPERIENCE.map((step, idx) => (
                  <SectionReveal key={step.step} delay={idx * 0.05}>
                    <div className="h-full p-7 rounded-[22px] bg-white border border-[#ECE8EB] shadow-[0_4px_18px_rgba(47,49,54,0.04)] flex flex-col justify-between">
                      <div>
                        <span className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-[#F1D4DF]/55 font-display text-xl font-semibold text-[#2F3136] tabular-nums">
                          {step.step}
                        </span>
                        <h3 className="mt-4 font-display text-2xl font-semibold text-[#2F3136]">
                          {step.title}
                        </h3>
                        <p className="mt-2.5 text-xs sm:text-sm text-[#5D6068] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                      <div
                        aria-hidden="true"
                        className="mt-6 h-[2px] w-10 bg-[#F1D4DF]"
                      />
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Daylight Before & After */}
          <section className="py-16 sm:py-22 bg-white border-b border-[#E8E7EB]">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
              <SectionReveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 sm:mb-11">
                  <div>
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.15em] text-[#7A4F60] mb-2">
                      Real Client Transformations
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2F3136] tracking-tight text-balance">
                      Undetectable Daylight Hairlines &amp; Silk Partings
                    </h2>
                  </div>
                  <a
                    href="/offers"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/offers');
                    }}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2F3136] hover:text-[#7A4F60] transition-colors whitespace-nowrap"
                  >
                    <span>Explore More Details</span>
                    <ArrowRight className="w-4 h-4 text-[#7A4F60]" />
                  </a>
                </div>
              </SectionReveal>

              <SectionReveal delay={0.05}>
                <WigTransformationShowcase
                  onNavigate={onNavigate}
                  onOpenQuickBooking={onOpenQuickBooking}
                  defaultCaseId="silk-base-wig"
                />
              </SectionReveal>
            </div>
          </section>

          {/* Inside Our Private Fitting Suites */}
          <section className="py-16 sm:py-22 bg-[#F7F7F9] border-b border-[#E8E7EB]">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
              <SectionReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#7A4F60] mb-2">
                  Discreet Architectural Suites
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2F3136] mb-9">
                  Inside Our Private Fitting Suites
                </h2>
              </SectionReveal>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7">
                {studioGallery.map((item) => (
                  <figure
                    key={item.id}
                    className="rounded-[24px] overflow-hidden bg-white border border-[#E8E8EC] shadow-[0_4px_18px_rgba(47,49,54,0.04)]"
                  >
                    <div className="aspect-[4/3] bg-[#EFEFF2] overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="p-6">
                      <h3 className="font-display text-xl font-semibold text-[#2F3136]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#5D6068]">{item.subtitle}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* Client Stories & Master Hair System Specialists */}
          <section className="py-16 sm:py-22 bg-white border-b border-[#E8E7EB]">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
              <SectionReveal>
                <TestimonialCarousel
                  onNavigate={onNavigate}
                  onOpenQuickBooking={onOpenQuickBooking}
                />
              </SectionReveal>

              <div className="pt-12 border-t border-[#E8E7EB]">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#7A4F60] mb-2">
                      Studio Craftsmanship
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#2F3136]">
                      Master Hair System Specialists
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectDivision('hair-clinic', 'switch')}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#2F3136] hover:text-[#7A4F60] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Explore SK Sage Skin &amp; Hair Clinic</span>
                    <ArrowRight className="w-4 h-4 text-[#7A4F60]" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  {studioSpecialists.map((spec) => (
                    <article
                      key={spec.name}
                      className="bg-[#FAFAFB] border border-[#E8E8EC] rounded-[24px] overflow-hidden grid grid-cols-1 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-5 aspect-[4/3] sm:aspect-auto bg-[#EFEFF2]">
                        <ResilientImage
                          src={spec.image}
                          alt={spec.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
                        <p className="text-xs text-[#7A4F60] font-medium tabular-nums">
                          {spec.credentials} · {spec.experience}
                        </p>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-[#2F3136]">
                          {spec.name}
                        </h3>
                        <p className="text-xs font-medium text-[#757882] mt-0.5">{spec.role}</p>
                        <p className="mt-3 text-xs sm:text-sm text-[#5D6068] leading-relaxed">
                          {spec.bio}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Common Questions */}
          <section className="py-16 sm:py-22 bg-[#FCF7F9]">
            <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
                <div className="lg:col-span-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#7A4F60] mb-2">
                    Studio Answers
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#2F3136] tracking-tight text-balance">
                    Non-Surgical Fitting FAQs
                  </h2>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenQuickBooking
                          ? onOpenQuickBooking('service:SK Sage Hair Studio Private Fitting')
                          : onNavigate('/contact')
                      }
                      className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#36383E] hover:bg-[#494C54] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shadow-[0_4px_14px_rgba(47,49,54,0.12)]"
                    >
                      <span>{BRAND_IDENTITY.ctaPrimary}</span>
                      <ArrowRight className="w-4 h-4 text-[#F1D4DF]" />
                    </button>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <FAQAccordion items={FAQ_ITEMS} />
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}

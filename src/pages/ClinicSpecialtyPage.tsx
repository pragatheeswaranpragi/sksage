import { ArrowLeft, ArrowRight, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import {
  BRAND_IDENTITY,
  CLINIC_COLLECTIONS,
  CLINIC_COLLECTION_LIST,
  ClinicCollectionId,
} from '../data/skSageCollections';
import FAQAccordion from '../components/FAQAccordion';
import ResilientImage from '../components/ResilientImage';
import SectionReveal, {
  EDITORIAL_EASE,
  SECTION_VIEWPORT,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
} from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';

interface ClinicSpecialtyPageProps {
  collectionId: ClinicCollectionId;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function ClinicSpecialtyPage({
  collectionId,
  onNavigate,
  onOpenQuickBooking,
}: ClinicSpecialtyPageProps) {
  const page = CLINIC_COLLECTIONS[collectionId];

  return (
    <>
      <SEOHead
        title={page.metaTitle}
        description={page.metaDescription}
        canonicalPath={page.path}
      />

      {/* Blush & Gold Top Clinical Collection Sub-Navigation Strip */}
      <nav
        aria-label="SK Sage Skin & Hair Clinic collections"
        className="bg-[#FAF4F1] border-b border-[#C5A059]/25 overflow-x-auto"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-4 min-w-max">
          <a
            href="/skin-clinic"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/skin-clinic');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5E504B] hover:text-[#261E1C] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#8A682A]" />
            <span>Skin &amp; Hair Clinic</span>
          </a>
          <span aria-hidden="true" className="text-[#C5A059]/50">
            ·
          </span>
          <div className="flex items-center gap-1.5">
            {CLINIC_COLLECTION_LIST.map((item) => {
              const active = item.id === collectionId;
              return (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#261E1C] text-[#FAF4F1]'
                      : 'text-[#5E504B] hover:text-[#261E1C] hover:bg-[#F3E5DE]/80'
                  }`}
                >
                  {item.shortTitle}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 1. Blush & Gold Editorial Hero */}
      <section className="relative overflow-hidden bg-[#211715] border-b border-[#C5A059]/25">
        <div
          aria-hidden="true"
          className="relative z-20 h-[3px] w-full bg-gradient-to-r from-[#C5A059] via-[#E8CFA0] to-[#C5A059]/30"
        />

        <div className="absolute inset-0">
          <ResilientImage
            src={page.heroImage}
            alt={page.heroAlt}
            fallbackLabel={page.title}
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#211715]/95 via-[#2C1E1B]/66 to-[#211715]/48"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#211715]/84 via-[#2C1E1B]/44 to-transparent"
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <motion.div
            variants={STAGGER_CONTAINER_VARIANTS}
            initial="hidden"
            animate="visible"
            className="max-w-3xl text-white"
          >
            <motion.p
              variants={STAGGER_ITEM_VARIANTS}
              className="text-xs font-semibold uppercase tracking-[0.15em] text-[#E8CFA0]"
            >
              {page.eyebrow}
            </motion.p>

            <motion.h1
              variants={STAGGER_ITEM_VARIANTS}
              className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.35rem)] font-semibold leading-[1.04] tracking-tight text-white text-balance"
            >
              {page.title}
            </motion.h1>

            <motion.p
              variants={STAGGER_ITEM_VARIANTS}
              className="mt-4 text-[15px] sm:text-lg leading-relaxed text-white/88 max-w-2xl"
            >
              {page.lead}
            </motion.p>

            <motion.div
              variants={STAGGER_ITEM_VARIANTS}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() =>
                  onOpenQuickBooking
                    ? onOpenQuickBooking(`service:${page.shortTitle} Consultation`)
                    : onNavigate('/contact')
                }
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C5A059] hover:bg-[#D4B26E] text-[#1D1513] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>{BRAND_IDENTITY.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={CLINIC_INFO.phoneHref}
                className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-[#E8CFA0] transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 2. Clinical Authority Highlights Strip */}
      <section className="bg-[#FAF4F1] border-b border-[#C5A059]/25">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-[#C5A059]/25">
          {page.highlights.map((h, idx) => (
            <div key={h.value} className={idx === 0 ? 'lg:pr-6' : 'lg:px-6'}>
              <p
                className={`font-display text-xl sm:text-2xl font-semibold text-[#261E1C] leading-tight ${
                  h.tabular ? 'tabular-nums' : ''
                }`}
              >
                {h.value}
              </p>
              <p className="mt-0.5 text-xs text-[#6A574E]">{h.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Clinical Philosophy & Secondary Photography */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#C5A059]/20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <SectionReveal className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-2">
                Clinical Philosophy
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#261E1C] leading-tight text-balance">
                {page.philosophyHeading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#5E504B] leading-relaxed">
                {page.philosophyBody}
              </p>
              <div className="mt-6 pt-5 border-t border-[#C5A059]/20 flex flex-wrap items-center gap-4 text-xs text-[#6A574E]">
                <span>{BRAND_IDENTITY.tagline}</span>
                <span aria-hidden="true">·</span>
                <span>{BRAND_IDENTITY.heritage}</span>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.08} className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-[24px] overflow-hidden bg-[#F4E8E3] border border-[#C5A059]/25">
                <ResilientImage
                  src={page.secondaryImage}
                  alt={page.secondaryAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* 4. Curated Treatment Collections */}
      <section className="py-12 sm:py-16 bg-[#FAF4F1] border-b border-[#C5A059]/20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {page.groups.map((group) => (
            <div key={group.number}>
              <SectionReveal>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] tabular-nums mb-1">
                      Collection {group.number}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#261E1C] text-balance">
                      {group.title}
                    </h2>
                    <p className="mt-1.5 text-sm text-[#5E504B] max-w-2xl">{group.subtitle}</p>
                  </div>
                </div>
              </SectionReveal>

              <motion.div
                variants={STAGGER_CONTAINER_VARIANTS}
                initial="hidden"
                whileInView="visible"
                viewport={SECTION_VIEWPORT}
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                {group.items.map((item) => (
                  <motion.article
                    key={item.name}
                    variants={STAGGER_ITEM_VARIANTS}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="bg-white border border-[#C5A059]/25 rounded-[20px] p-6 flex flex-col justify-between shadow-[0_2px_14px_rgba(38,30,28,0.03)]"
                  >
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#261E1C] leading-snug">
                        {item.name}
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm text-[#5E504B] leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-[#C5A059]/20 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          onOpenQuickBooking
                            ? onOpenQuickBooking(item.bookingValue)
                            : onNavigate('/contact', item.bookingValue)
                        }
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#261E1C] hover:text-[#8A682A] transition-colors cursor-pointer"
                      >
                        <span>{BRAND_IDENTITY.ctaPrimary}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#8A682A]" />
                      </button>
                      <span className="text-[11px] font-medium text-[#8A682A]">
                        Doctor-Guided
                      </span>
                    </div>
                  </motion.article>
                ))}
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Four-Step Clinical Experience */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#C5A059]/20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
              What to Expect
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#261E1C] mb-8 text-balance">
              Your Consultation &amp; Care Journey
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {page.journeySteps.map((step, idx) => (
              <SectionReveal key={step.step} delay={idx * 0.05}>
                <div className="h-full p-6 rounded-[20px] bg-[#FAF4F1] border border-[#C5A059]/25">
                  <span className="font-display text-2xl font-semibold text-[#8A682A] tabular-nums">
                    {step.step}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#261E1C]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#5E504B] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dedicated Clinical FAQs & Conversion Band */}
      <section className="py-12 sm:py-16 bg-[#FAF4F1]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1.5">
                Clinical Questions
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#261E1C] tracking-tight text-balance">
                {page.shortTitle} FAQs
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#5E504B] leading-relaxed">
                Every clinical protocol is customised after an in-person doctor assessment across our
                Chennai and Coimbatore clinics.
              </p>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={page.faqs} />
            </div>
          </div>

          {/* Closing Blush & Gold Consultation Invitation */}
          <SectionReveal>
            <div className="rounded-[24px] bg-[#211715] text-white p-7 sm:p-10 border border-[#C5A059]/30 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8CFA0]">
                  SK Sage Skin &amp; Hair Clinic · {BRAND_IDENTITY.tagline}
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white text-balance">
                  Begin With an Unhurried Doctor Consultation
                </h2>
                <p className="mt-2 text-sm text-white/80 leading-relaxed">
                  Private suites in Anna Nagar, Kotturpuram, OMR &amp; Coimbatore. Honest guidance,
                  zero pressure, and bespoke medical roadmaps.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuickBooking
                      ? onOpenQuickBooking(`service:${page.shortTitle} Consultation`)
                      : onNavigate('/contact')
                  }
                  className="min-h-[46px] inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#C5A059] hover:bg-[#D4B26E] text-[#1D1513] text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{BRAND_IDENTITY.ctaSubmit}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="/skin-clinic"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/skin-clinic');
                  }}
                  className="min-h-[46px] inline-flex items-center gap-1.5 px-5 py-3 rounded-full border border-white/25 hover:border-[#E8CFA0] text-white text-sm font-medium transition-colors whitespace-nowrap"
                >
                  <span>All 6 Collections</span>
                </a>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  );
}

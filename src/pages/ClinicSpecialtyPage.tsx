import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ASSET_SERVICE_IMAGES, ASSET_SERVICE_POSITIONS } from '../data/servicesCatalog';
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
import ServiceHeroTemplate from '../components/ServiceHeroTemplate';

const COLLECTION_ASSET_IMAGES: Record<
  ClinicCollectionId,
  { image: string; position: string }
> = {
  'clinical-hair-restoration': {
    image: ASSET_SERVICE_IMAGES.scalpPrpGoldPen,
    position: ASSET_SERVICE_POSITIONS.scalpPrpGoldPen,
  },
  'hair-transplantation': {
    image: ASSET_SERVICE_IMAGES.surgicalSuiteB,
    position: ASSET_SERVICE_POSITIONS.surgicalSuiteB,
  },
  'skin-rejuvenation': {
    image: ASSET_SERVICE_IMAGES.hydrafacialSession,
    position: ASSET_SERVICE_POSITIONS.hydrafacialSession,
  },
  'peels-pigmentation': {
    image: ASSET_SERVICE_IMAGES.couturePeelMask,
    position: ASSET_SERVICE_POSITIONS.couturePeelMask,
  },
  'advanced-aesthetics': {
    image: ASSET_SERVICE_IMAGES.mnrfLaserPrecision,
    position: ASSET_SERVICE_POSITIONS.mnrfLaserPrecision,
  },
  'laser-dermatology': {
    image: ASSET_SERVICE_IMAGES.laserToningSuite,
    position: ASSET_SERVICE_POSITIONS.laserToningSuite,
  },
};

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

      {/* Light Sub-Navigation Strip */}
      <nav
        aria-label="SK Sage Skin & Hair Clinic collections"
        className="bg-white border-b border-[#E8E7EB] overflow-x-auto"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 py-3 flex items-center gap-4 min-w-max">
          <a
            href="/skin-clinic"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/skin-clinic');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5D6068] hover:text-[#2F3136] transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#7A4F60]" />
            <span>Skin &amp; Hair Clinic</span>
          </a>
          <span aria-hidden="true" className="text-[#D4CFD6]">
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
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#36383E] text-white'
                      : 'text-[#5D6068] hover:text-[#2F3136] hover:bg-[#FCF6F8]'
                  }`}
                >
                  {item.shortTitle}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 1. Client-Template Split-Fade Editorial Hero */}
      <ServiceHeroTemplate
        title={`${page.title} in Chennai`}
        bullets={page.highlights.slice(0, 3).map((h) => `${h.value} — ${h.label}`)}
        ctaLabel="Book Your Appointment"
        image={COLLECTION_ASSET_IMAGES[collectionId].image}
        imageAlt={page.heroAlt}
        imagePosition={COLLECTION_ASSET_IMAGES[collectionId].position}
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Skin & Hair Clinic', path: '/skin-clinic' },
          { label: page.shortTitle },
        ]}
        onNavigate={onNavigate}
        onBookClick={() =>
          onOpenQuickBooking
            ? onOpenQuickBooking(`service:${page.shortTitle} Consultation`)
            : onNavigate('/contact')
        }
      />

      {/* 2. Clinical Authority Highlights Strip */}
      <section className="bg-[#FCF7F9] border-b border-[#F1D4DF]/55">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 py-7 sm:py-8 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#ECE8EB]">
          {page.highlights.map((h, idx) => (
            <div key={h.value} className={idx === 0 ? 'lg:pr-6' : 'lg:px-6'}>
              <p
                className={`font-display text-xl sm:text-2xl font-semibold text-[#2F3136] leading-tight ${
                  h.tabular ? 'tabular-nums' : ''
                }`}
              >
                {h.value}
              </p>
              <p className="mt-1 text-xs text-[#6B6E77]">{h.label}</p>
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
              <div className="relative aspect-[4/3] rounded-[24px] overflow-hidden bg-[#F7F2F5] border border-[#C5A059]/25">
                <ResilientImage
                  src={page.secondaryImage}
                  alt={page.secondaryAlt}
                  className="w-full h-full object-cover object-center service-card-image-tone"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2F3136]/14 via-transparent to-[#FBF5F8]/14"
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

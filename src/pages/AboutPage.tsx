import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ABOUT_SAGE_PILLARS,
  CLINIC_INFO,
  SPECIALISTS,
  WHY_CHOOSE_SAGE,
} from '../data/clinicData';
import { ASSET_SERVICE_IMAGES } from '../data/servicesCatalog';
import {
  BRAND_IDENTITY,
  FOUR_STEP_STUDIO_EXPERIENCE,
} from '../data/skSageCollections';
import BrandWordmark from '../components/BrandWordmark';
import ResilientImage from '../components/ResilientImage';
import SectionReveal, { EDITORIAL_EASE, SECTION_VIEWPORT } from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';

interface AboutPageProps {
  onOpenQuickBooking?: (service?: string) => void;
  onNavigate?: (path: string) => void;
}

const ABOUT_REAL_GALLERY = [
  {
    id: 'flagship-exterior',
    title: 'Dedicated Flagship Sanctuary',
    subtitle: 'Hair Studio, Hair & Skin Clinic, Laser, Transplant & IV under one roof',
    image: ASSET_SERVICE_IMAGES.clinicExterior,
    alt: 'SK Sage flagship building exterior in Chennai',
    position: 'object-center',
  },
  {
    id: 'hair-studio-suite',
    title: 'Private Hair Studio Fitting Suite',
    subtitle: 'Enclosed custom consultation & bespoke hair system blending bay',
    image: ASSET_SERVICE_IMAGES.studioMirrorSuite,
    alt: 'SK Sage Hair Studio private consultation and fitting suite',
    position: 'object-center',
  },
  {
    id: 'surgical-recovery',
    title: 'Surgical & Patient Recovery Suite',
    subtitle: 'Sterile procedure bay with adjoining enclosed patient recovery room',
    image: ASSET_SERVICE_IMAGES.surgicalSuiteB,
    alt: 'SK Sage sterile hair transplant and patient recovery suite',
    position: 'object-[54%_52%]',
  },
  {
    id: 'clinical-procedure-suite',
    title: 'Clinical Dermatology & Laser Bay',
    subtitle: 'US-FDA calibrated medical laser, LED phototherapy & scalp care room',
    image: ASSET_SERVICE_IMAGES.surgicalSuiteA,
    alt: 'SK Sage clinical dermatology and laser procedure suite',
    position: 'object-[50%_54%]',
  },
  {
    id: 'digital-diagnostics',
    title: '3D Skin & Scalp Diagnostics',
    subtitle: 'Evidence-led imaging and consultation before every clinical protocol',
    image: '/assets/services/C9213T01.JPG',
    alt: '3D skin and scalp diagnostic suite at SK Sage',
    position: 'object-[50%_26%]',
  },
  {
    id: 'daylight-blending',
    title: 'Daylight Hair System Blending',
    subtitle: 'On-head precision sculpting for natural, undetectable movement',
    image: ASSET_SERVICE_IMAGES.hairSystemStyling,
    alt: 'Master specialist blending a non-surgical hair system at SK Sage',
    position: 'object-[50%_34%]',
  },
];

const SPECIALIST_REAL_IMAGES: Record<string, { image: string; position: string }> = {
  'Dr. Kavya Rao, MD': {
    image: '/assets/services/C9211T01.JPG',
    position: 'object-[50%_22%]',
  },
  'Siddharth Menon': {
    image: ASSET_SERVICE_IMAGES.hairSystemStyling,
    position: 'object-[50%_32%]',
  },
  'Dr. Ananya Deshmukh, DDVL': {
    image: ASSET_SERVICE_IMAGES.laserToningSuite,
    position: 'object-[50%_22%]',
  },
  'Meera Nair': {
    image: '/assets/services/C9214T01.JPG',
    position: 'object-[50%_22%]',
  },
};

export default function AboutPage({ onOpenQuickBooking, onNavigate }: AboutPageProps) {
  return (
    <>
      <SEOHead
        title={`About SK Sage — Where Expertise Meets Elegance (Est. 2011) | ${CLINIC_INFO.city} & Coimbatore`}
        description="Discover SK Sage (Est. 2011 in Chennai & Coimbatore): Where Expertise Meets Elegance. Learn about our philosophy uniting SK Sage Hair Studio and SK Sage Skin & Hair Clinic."
        canonicalPath="/about"
        ogImage={ASSET_SERVICE_IMAGES.receptionLounge}
      />

      {/* Editorial Hero */}
      <section className="relative bg-[#F8F4F7] border-b border-[#EAE3EB] py-10 sm:py-14 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-65"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A4F60] mb-2.5 tabular-nums">
                {BRAND_IDENTITY.heritage} · {CLINIC_INFO.clientsCount} Clients
              </p>
              <h1 className="font-display text-[clamp(2.2rem,4vw,3.5rem)] font-bold leading-[1.06] tracking-tight text-[#23252A] flex flex-wrap items-center gap-x-3.5 gap-y-2">
                <span>About</span>
                <BrandWordmark size="lg" tone="dark" />
              </h1>
              <p className="mt-2 font-display italic text-lg sm:text-xl text-[#7A4F60]">
                {BRAND_IDENTITY.tagline}
              </p>
              <p className="mt-4 text-sm sm:text-[15px] text-[#595C65] leading-relaxed">
                Founded in 2011 across Chennai and Coimbatore, SK Sage was created to offer an
                unhurried, private alternative to conventional salons and clinical waiting rooms.
                Under one unified sanctuary, we house two deeply specialised disciplines: our Hair
                Studio for bespoke non-surgical hair artistry and our Skin &amp; Hair Clinic for
                doctor-led dermatology, trichology, and hair restoration.
              </p>

              <ul className="mt-5 grid grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#23252A]">
                {ABOUT_SAGE_PILLARS.map((pillar) => (
                  <li key={pillar} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#7A4F60] shrink-0" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuickBooking && onOpenQuickBooking()}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#23202A] hover:bg-[#7A4F60] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{BRAND_IDENTITY.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 text-[#F1D4DF]" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{ duration: 0.5, delay: 0.08, ease: EDITORIAL_EASE }}
              className="lg:col-span-7"
            >
              <div className="relative h-full min-h-[260px] sm:min-h-[380px] rounded-[26px] overflow-hidden border border-[#E8DFE7] bg-[#F2EDF1] shadow-[0_14px_38px_rgba(35,32,42,0.08)]">
                <ResilientImage
                  src={ASSET_SERVICE_IMAGES.receptionLounge}
                  alt="SK Sage flagship reception sanctuary in Chennai with Since 2011 illuminated desk"
                  fallbackLabel="SK Sage Sanctuary"
                  className="w-full h-full object-cover object-center service-card-image-tone"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Two Distinct Houses Philosophy */}
      <section className="py-12 sm:py-16 bg-white border-b border-[#EAE5EC]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-1.5">
              Our Dual-Division Philosophy
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#23252A] mb-7 text-balance">
              Unbiased Guidance Across Non-Surgical Artistry &amp; Clinical Medicine
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative p-7 sm:p-8 rounded-[24px] bg-[#1D202A] text-white border border-white/10 overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 muffled-grid-dark opacity-70"
              />
              <div className="relative z-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F1D4DF]">
                  House 01 · Bespoke Studio
                </p>
                <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold flex flex-wrap items-center gap-2.5">
                  <BrandWordmark size="sm" tone="light" />
                  <span>Hair Studio</span>
                </h3>
                <p className="mt-3 text-sm text-[#D2D5DF] leading-relaxed">
                  Dedicated to non-surgical hair replacement, breathable Swiss-lace hair patches,
                  bespoke Virgin Remy hair systems, and extensions—crafted in enclosed private
                  suites through our 4-step Discover, Design, Fit, and Maintain ritual.
                </p>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/hair-studio')}
                  className="relative z-10 mt-6 self-start inline-flex items-center gap-1.5 text-xs font-semibold text-[#F1D4DF] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Explore SK Sage Hair Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative p-7 sm:p-8 rounded-[24px] bg-[#FCF7F9] text-[#23252A] border border-[#F1D4DF]/80 overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 muffled-grid-light opacity-55"
              />
              <div className="relative z-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A4F60]">
                  House 02 · Clinical Medicine
                </p>
                <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-bold flex flex-wrap items-center gap-2.5">
                  <BrandWordmark size="sm" tone="dark" />
                  <span>Skin &amp; Hair Clinic</span>
                </h3>
                <p className="mt-3 text-sm text-[#595C65] leading-relaxed">
                  Doctor-led trichology, surgical hair transplantation consultations, HydraFacial
                  MD &amp; SAGE Celebrity skin rejuvenation, couture peels for pigmentation,
                  advanced aesthetics, and US-FDA medical laser dermatology.
                </p>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/skin-clinic')}
                  className="relative z-10 mt-6 self-start inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A4F60] hover:text-[#23252A] transition-colors cursor-pointer"
                >
                  <span>Explore SK Sage Skin &amp; Hair Clinic</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Real Sanctuary Spaces + 4-Step Experience */}
      <section className="relative py-12 sm:py-16 bg-[#FAF8FA] border-b border-[#EAE5EC] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-55"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div>
            <SectionReveal>
              <div className="flex items-end justify-between gap-4 mb-7">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-1.5">
                    Inside Our 4 Locations
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#23252A]">
                    Designed for Privacy &amp; Calm
                  </h2>
                </div>
              </div>
            </SectionReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {ABOUT_REAL_GALLERY.map((item, idx) => (
                <SectionReveal key={item.id} delay={(idx % 3) * 0.05}>
                  <div className="group rounded-[22px] overflow-hidden bg-white border border-[#EAE2EA] hover:border-[#F1D4DF] shadow-[0_4px_18px_rgba(47,49,54,0.03)] transition-all h-full flex flex-col">
                    <div className="aspect-[16/10] bg-[#F2EDF1] overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        fallbackLabel={item.title}
                        className={`w-full h-full object-cover ${item.position} service-card-image-tone transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                      />
                    </div>
                    <div className="p-5 flex-1">
                      <h3 className="font-display text-lg font-bold text-[#23252A]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] text-[#61646D] leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-[#EAE3EB]">
            <SectionReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-1.5">
                Signature Experience
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23252A] mb-6">
                Discover, Design, Fit &amp; Maintain
              </h2>
            </SectionReveal>
            <div className="rounded-[24px] border border-[#EAE3EB] bg-[#EAE3EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden">
              {FOUR_STEP_STUDIO_EXPERIENCE.map((step) => (
                <div key={step.step} className="p-6 bg-white hover:bg-[#FCF7F9] transition-colors">
                  <span className="font-display text-2xl font-bold text-[#7A4F60] tabular-nums">
                    {step.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#23252A]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#5B5E67] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Concise Editorial Why SK Sage List */}
          <div className="pt-8 border-t border-[#EAE3EB]">
            <SectionReveal>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23252A] mb-6 flex flex-wrap items-center gap-2.5">
                <span>Why Discerning Clients Choose</span>
                <BrandWordmark size="sm" tone="dark" />
              </h2>
            </SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
              {WHY_CHOOSE_SAGE.map((reason, idx) => (
                <SectionReveal key={reason.title} delay={idx * 0.04}>
                  <div className="pt-3 border-t border-[#DFB9C9]">
                    <span className="text-xs font-semibold text-[#7A4F60] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-[#23252A]">{reason.title}</h3>
                    <p className="mt-1 text-xs text-[#5B5E67] leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visual Specialists Directory Using Real SK Sage Photos */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-1.5">
                  Leadership &amp; Mastery
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#23252A]">
                  Our Specialists
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-[#595C65]">
                  Senior dermatologists, trichologists, and master hair system artists.
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenQuickBooking && onOpenQuickBooking()}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[#23202A] hover:bg-[#7A4F60] rounded-full shadow-[0_4px_14px_rgba(35,32,42,0.14)] transition-colors whitespace-nowrap cursor-pointer"
              >
                {BRAND_IDENTITY.ctaPrimary}
              </motion.button>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SPECIALISTS.map((person, idx) => {
              const realMedia = SPECIALIST_REAL_IMAGES[person.name] ?? {
                image: person.image,
                position: 'object-[50%_25%]',
              };
              return (
                <SectionReveal key={person.name} delay={idx * 0.05}>
                  <article className="group bg-[#FAF8FA] border border-[#EAE2EA] hover:border-[#F1D4DF] rounded-[22px] overflow-hidden h-full shadow-[0_4px_16px_rgba(47,49,54,0.03)] flex flex-col transition-all">
                    <div className="aspect-[4/4] bg-[#F2EDF1] overflow-hidden">
                      <ResilientImage
                        src={realMedia.image}
                        alt={person.imageAlt}
                        fallbackLabel={person.name}
                        className={`w-full h-full object-cover ${realMedia.position} service-card-image-tone transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-[11px] font-semibold text-[#7A4F60] tabular-nums">
                        {person.pillar} · {person.experience}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#23252A]">
                        {person.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#454851] mt-0.5">{person.role}</p>
                      <p className="mt-2.5 text-xs text-[#5B5E67] leading-relaxed">{person.bio}</p>
                    </div>
                  </article>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

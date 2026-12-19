import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ABOUT_SAGE_PILLARS,
  CLINIC_INFO,
  IMAGES,
  SPECIALISTS,
  STUDIO_GALLERY_ITEMS,
  WHY_CHOOSE_SAGE,
} from '../data/clinicData';
import {
  BRAND_IDENTITY,
  FOUR_STEP_STUDIO_EXPERIENCE,
} from '../data/skSageCollections';
import ResilientImage from '../components/ResilientImage';
import SectionReveal, { EDITORIAL_EASE, SECTION_VIEWPORT } from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';

interface AboutPageProps {
  onOpenQuickBooking?: (service?: string) => void;
  onNavigate?: (path: string) => void;
}

export default function AboutPage({ onOpenQuickBooking, onNavigate }: AboutPageProps) {
  return (
    <>
      <SEOHead
        title={`About SK Sage — Where Expertise Meets Elegance (Est. 2009) | ${CLINIC_INFO.city} & Coimbatore`}
        description="Discover SK Sage (Est. 2009 in Chennai & Coimbatore): Where Expertise Meets Elegance. Learn about our philosophy uniting SK Sage Hair Studio and SK Sage Skin & Hair Clinic."
        canonicalPath="/about"
      />

      {/* Editorial Hero */}
      <section className="bg-[#FAF4F1] border-b border-[#C5A059]/25 py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#8A682A] mb-3 tabular-nums">
                {BRAND_IDENTITY.heritage} · {CLINIC_INFO.clientsCount} Clients
              </p>
              <h1 className="font-display text-[clamp(2.3rem,4.2vw,3.75rem)] font-semibold leading-[1.05] tracking-tight text-[#261E1C] text-balance">
                About SK Sage
              </h1>
              <p className="mt-2 font-display italic text-xl text-[#8A682A]">
                {BRAND_IDENTITY.tagline}
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#5E504B] leading-relaxed">
                Founded in 2009 across Chennai and Coimbatore, SK Sage was created to offer an
                unhurried, private alternative to conventional salons and clinical waiting rooms.
                Under one unified name, we house two deeply specialised disciplines: our Red &amp;
                Black Hair Studio for bespoke non-surgical hair artistry and our Blush &amp; Gold
                Skin &amp; Hair Clinic for doctor-led dermatology and hair restoration.
              </p>

              <ul className="mt-5 grid grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#261E1C]">
                {ABOUT_SAGE_PILLARS.map((pillar) => (
                  <li key={pillar} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#8A682A] shrink-0" />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenQuickBooking && onOpenQuickBooking()}
                  className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#261E1C] hover:bg-[#3A2D2A] text-[#FAF4F1] text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{BRAND_IDENTITY.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 text-[#E8CFA0]" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SECTION_VIEWPORT}
              transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
              className="lg:col-span-7"
            >
              <div className="h-full min-h-[280px] sm:min-h-[400px] rounded-[24px] overflow-hidden border border-[#C5A059]/25 bg-[#F4E8E3] shadow-[0_12px_34px_rgba(38,30,28,0.06)]">
                <ResilientImage
                  src={IMAGES.hero}
                  alt="Interior reception of SK Sage Hair Studio and Skin & Hair Clinic in Chennai"
                  fallbackLabel="SK Sage Sanctuary"
                  className="w-full h-full object-cover object-[36%_42%]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Two Distinct Houses Philosophy */}
      <section className="py-12 sm:py-16 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
              Our Dual-Division Philosophy
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#181618] mb-7 text-balance">
              Unbiased Guidance Across Non-Surgical Artistry &amp; Clinical Medicine
            </h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-7 rounded-[22px] bg-[#121113] text-white border border-white/10 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F3B6B9]">
                  Red &amp; Black House
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold">
                  SK Sage Hair Studio
                </h3>
                <p className="mt-3 text-sm text-white/80 leading-relaxed">
                  Dedicated to non-surgical hair replacement, breathable Swiss-lace hair patches,
                  bespoke Virgin Remy hair systems, and extensions—crafted in enclosed private
                  suites through our 4-step Discover, Design, Fit, and Maintain ritual.
                </p>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/hair-studio')}
                  className="mt-6 self-start inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3B6B9] hover:text-white transition-colors cursor-pointer"
                >
                  <span>Explore SK Sage Hair Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="p-7 rounded-[22px] bg-[#FAF4F1] text-[#261E1C] border border-[#C5A059]/30 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A]">
                  Blush &amp; Gold House
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold">
                  SK Sage Skin &amp; Hair Clinic
                </h3>
                <p className="mt-3 text-sm text-[#5E504B] leading-relaxed">
                  Doctor-led trichology, surgical hair transplantation consultations, HydraFacial
                  &amp; SAGE Celebrity skin rejuvenation, couture peels for pigmentation, advanced
                  aesthetics, and US-FDA medical laser dermatology.
                </p>
              </div>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/skin-clinic')}
                  className="mt-6 self-start inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A682A] hover:text-[#261E1C] transition-colors cursor-pointer"
                >
                  <span>Explore SK Sage Skin &amp; Hair Clinic</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Visual Sanctuary Spaces + 4-Step Experience */}
      <section className="py-12 sm:py-16 bg-[#F8F6F4] border-b border-black/[0.06]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <SectionReveal>
              <div className="flex items-end justify-between gap-4 mb-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
                    Inside Our 4 Locations
                  </p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181618]">
                    Designed for Privacy &amp; Calm
                  </h2>
                </div>
              </div>
            </SectionReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {STUDIO_GALLERY_ITEMS.map((item, idx) => (
                <SectionReveal key={item.id} delay={(idx % 3) * 0.06}>
                  <div className="group rounded-[22px] overflow-hidden bg-white border border-black/[0.07] shadow-[0_2px_14px_rgba(0,0,0,0.03)]">
                    <div className="aspect-[4/3] bg-[#EAECEF] overflow-hidden">
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-4 sm:p-5">
                      <h3 className="font-display text-xl font-semibold text-[#181618]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#6B7280]">{item.subtitle}</p>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          <div className="pt-8 border-t border-black/[0.07]">
            <SectionReveal>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#A61C24] mb-1">
                Signature Experience
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#181618] mb-6">
                Discover, Design, Fit &amp; Maintain
              </h2>
            </SectionReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {FOUR_STEP_STUDIO_EXPERIENCE.map((step, idx) => (
                <SectionReveal key={step.step} delay={idx * 0.05}>
                  <div className="p-5 rounded-2xl bg-white border border-black/[0.07] h-full">
                    <span className="font-display text-2xl font-semibold text-[#A61C24] tabular-nums">
                      {step.step}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold text-[#181618]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#575357] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>

          {/* Concise Editorial Why SK Sage List */}
          <div className="pt-8 border-t border-black/[0.07]">
            <SectionReveal>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#181618] mb-6">
                Why Discerning Clients Choose SK Sage
              </h2>
            </SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
              {WHY_CHOOSE_SAGE.map((reason, idx) => (
                <SectionReveal key={reason.title} delay={idx * 0.04}>
                  <div className="pt-3 border-t border-[#C5A059]/35">
                    <span className="text-xs font-semibold text-[#8A682A] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 text-sm font-semibold text-[#181618]">{reason.title}</h3>
                    <p className="mt-1 text-xs text-[#5E504B] leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visual Specialists Directory */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <SectionReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-1">
                  Leadership &amp; Mastery
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#181618]">
                  Our Specialists
                </h2>
                <p className="mt-1.5 text-sm sm:text-base text-[#5E504B]">
                  Senior dermatologists, trichologists, and master hair system artists.
                </p>
              </div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenQuickBooking && onOpenQuickBooking()}
                className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white bg-[#181618] hover:bg-[#A61C24] rounded-full shadow-[0_2px_10px_rgba(29,29,31,0.14)] transition-colors whitespace-nowrap cursor-pointer"
              >
                {BRAND_IDENTITY.ctaPrimary}
              </motion.button>
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SPECIALISTS.map((person, idx) => (
              <SectionReveal key={person.name} delay={idx * 0.06}>
                <article className="group bg-[#FAF4F1] border border-[#C5A059]/25 rounded-[22px] overflow-hidden h-full shadow-[0_2px_14px_rgba(0,0,0,0.03)] flex flex-col">
                  <div className="aspect-[4/3] bg-[#F4E8E3] overflow-hidden">
                    <ResilientImage
                      src={person.image}
                      alt={person.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-[11px] font-semibold text-[#8A682A] tabular-nums">
                      {person.pillar} · {person.experience}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold text-[#261E1C]">
                      {person.name}
                    </h3>
                    <p className="text-xs font-medium text-[#261E1C] mt-0.5">{person.role}</p>
                    <p className="mt-2.5 text-xs text-[#5E504B] leading-relaxed">{person.bio}</p>
                  </div>
                </article>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

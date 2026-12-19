import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  CalendarCheck,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO, FAQ_ITEMS } from '../data/clinicData';
import type { DivisionId } from '../data/divisionsData';
import { ASSET_SERVICE_IMAGES } from '../data/servicesCatalog';
import { BRAND_IDENTITY } from '../data/skSageCollections';
import FAQAccordion from '../components/FAQAccordion';
import HomeReelsGallery from '../components/HomeReelsGallery';
import MeetOurDoctorsSection from '../components/MeetOurDoctorsSection';
import ResilientImage from '../components/ResilientImage';
import { EDITORIAL_EASE } from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import ServicesShowcaseSection from '../components/ServicesShowcaseSection';
import SingleHeroBanner from '../components/SingleHeroBanner';
import TestimonialCarousel from '../components/TestimonialCarousel';

interface HomePageProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onSelectDivision: (divisionId: DivisionId, origin?: 'split' | 'switch') => void;
  onOpenQuickBooking?: (service?: string) => void;
}

const TRUST_CREDENTIALS = [
  {
    index: '01',
    eyebrow: 'Heritage',
    value: 'Since 2011',
    label: 'Chennai & Coimbatore',
    tabular: true,
    icon: Award,
  },
  {
    index: '02',
    eyebrow: 'Trust',
    value: '10,000+',
    label: 'Private transformations',
    tabular: true,
    icon: Sparkles,
  },
  {
    index: '03',
    eyebrow: 'Clinical',
    value: 'Doctor-Led',
    label: 'MD & DDVL specialist care',
    tabular: false,
    icon: ShieldCheck,
  },
  {
    index: '04',
    eyebrow: 'Sanctuaries',
    value: '4 Suites',
    label: 'Anna Nagar · Kotturpuram · OMR · CBE',
    tabular: true,
    icon: Building2,
  },
];

export default function HomePage({
  onNavigate,
  onSelectDivision,
  onOpenQuickBooking,
}: HomePageProps) {
  return (
    <>
      <SEOHead
        title="SK Sage — Hair Studio, Skin & Hair Clinic in Chennai & Coimbatore (Est. 2011)"
        description="SK Sage (Est. 2011): Bespoke non-surgical hair replacement, hair patches, doctor-led PRP/GFC, HydraFacial MD, US-FDA lasers & FUE/DHI hair transplants across Anna Nagar, Kotturpuram, OMR & Coimbatore."
        canonicalPath="/"
        keywords="SK Sage, hair replacement Chennai, hair patch Chennai, hair transplant Chennai, PRP hair treatment Anna Nagar, skin clinic Chennai, HydraFacial Chennai, hair clinic Coimbatore"
        ogImage="/assets/services/C9132T01.JPG"
        jsonLd={{
          '@type': 'FAQPage',
          mainEntity: FAQ_ITEMS.slice(0, 4).map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }}
      />

      {/* 1. Hero Banner */}
      <SingleHeroBanner
        onSelectDivision={(divisionId) => onSelectDivision(divisionId, 'split')}
        onOpenQuickBooking={onOpenQuickBooking}
        onNavigate={onNavigate}
      />

      {/* 2. Our Services — Redesigned Editorial Poster Cards */}
      <ServicesShowcaseSection
        onNavigate={onNavigate}
        onOpenQuickBooking={onOpenQuickBooking}
      />

      {/* 3. Redesigned Authority Credentials Strip (Architectural Dark-Velvet Muffled Bento) */}
      <section
        aria-label="SK Sage Sanctuary Credentials"
        className="relative py-8 sm:py-10 bg-[#FAF8FA] border-b border-[#EAE4EB]"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="relative rounded-[26px] bg-[#1D202A] text-white border border-white/10 shadow-[0_18px_48px_rgba(29,32,42,0.14)] overflow-hidden">
            {/* Muffled Dark Architectural Grid + Ambient Blush Aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 muffled-grid-dark opacity-90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 left-1/4 w-[360px] h-[180px] rounded-full bg-[#F1D4DF]/[0.1] blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#F1D4DF]/65 to-transparent"
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/12">
              {TRUST_CREDENTIALS.map((cred, idx) => {
                const Icon = cred.icon;
                return (
                  <motion.div
                    key={cred.value}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.36, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                    className="group relative p-6 sm:p-7 lg:p-8 flex flex-col justify-between hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#F1D4DF]/80">
                        <span className="tabular-nums text-[#F1D4DF]/55">{cred.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{cred.eyebrow}</span>
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/[0.06] border border-white/12 inline-flex items-center justify-center text-[#F1D4DF] group-hover:bg-[#F1D4DF]/15 transition-colors">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div>
                      <p
                        className={`font-display text-3xl sm:text-[2.1rem] font-semibold text-white leading-none tracking-tight ${
                          cred.tabular ? 'tabular-nums' : ''
                        }`}
                      >
                        {cred.value}
                      </p>
                      <p className="mt-2 text-xs text-[#C9CCD6] leading-relaxed">{cred.label}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Clinics — Two Houses Across Four Places */}
      <section className="relative py-14 sm:py-18 lg:py-20 bg-white border-b border-[#EAE5EC] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-55"
        />

        <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9 sm:mb-10">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60] mb-2">
                {BRAND_IDENTITY.name} · {BRAND_IDENTITY.tagline}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#23252A] tracking-tight leading-[1.08]">
                Two Houses Across Four Places
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#666972] max-w-md">
              Doctor-led dermatology &amp; bespoke non-surgical hair artistry united across Chennai
              and Coimbatore.
            </p>
          </div>

          {/* Two Houses Real-Photo Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7">
            <article className="group lg:col-span-6 rounded-[26px] overflow-hidden bg-[#FAF8FA] border border-[#F1D4DF]/85 shadow-[0_8px_28px_rgba(47,49,54,0.04)] hover:shadow-[0_16px_40px_rgba(47,49,54,0.08)] transition-all flex flex-col justify-between">
              <div className="relative aspect-[16/9] bg-[#FCF6F8] overflow-hidden">
                <ResilientImage
                  src={ASSET_SERVICE_IMAGES.receptionLounge}
                  alt="SK Sage Skin & Hair Clinic flagship reception sanctuary and dermatology lounge"
                  fallbackLabel="SK Sage Skin & Hair Clinic"
                  className="w-full h-full object-cover object-center service-card-image-tone transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#7A4F60]">
                  House 01 · Clinical Care
                </span>
              </div>
              <div className="p-6 sm:p-7 flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A4F60]">
                    Doctor-Led Dermatology &amp; Trichology
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#23252A]">
                    Skin &amp; Hair Clinic
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDivision('hair-clinic', 'split')}
                  className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#26282E] hover:bg-[#3B3E47] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Explore Clinic</span>
                  <ArrowRight className="w-4 h-4 text-[#F1D4DF]" />
                </button>
              </div>
            </article>

            <article className="group lg:col-span-6 rounded-[26px] overflow-hidden bg-[#FAF8FA] border border-[#E7E1E8] hover:border-[#F1D4DF] shadow-[0_8px_28px_rgba(47,49,54,0.04)] hover:shadow-[0_16px_40px_rgba(47,49,54,0.08)] transition-all flex flex-col justify-between">
              <div className="relative aspect-[16/9] bg-[#F2F2F5] overflow-hidden">
                <ResilientImage
                  src={ASSET_SERVICE_IMAGES.studioMirrorSuite}
                  alt="SK Sage Hair Studio private consultation and bespoke hair system fitting suite"
                  fallbackLabel="SK Sage Hair Studio"
                  className="w-full h-full object-cover object-center service-card-image-tone transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full bg-[#23252A]/85 backdrop-blur-md text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#F6DFE8]">
                  House 02 · Bespoke Studio
                </span>
              </div>
              <div className="p-6 sm:p-7 flex items-center justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6B6E77]">
                    Bespoke Non-Surgical Artistry
                  </p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#23252A]">
                    SK Sage Hair Studio
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectDivision('non-surgical-hair-studio', 'split')}
                  className="min-h-[42px] inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F1D4DF]/85 hover:bg-[#F1D4DF] text-[#23252A] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Explore Studio</span>
                  <ArrowRight className="w-4 h-4 text-[#7A4F60]" />
                </button>
              </div>
            </article>
          </div>

          {/* Connected 4 Places Hairline Muffled Bento Strip */}
          <div className="mt-7 rounded-[24px] border border-[#EAE3EB] bg-[#EAE3EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden shadow-[0_6px_24px_rgba(47,49,54,0.03)]">
            {CLINIC_INFO.branchDetails.map((branch, idx) => (
              <button
                key={branch.id}
                type="button"
                onClick={() =>
                  onOpenQuickBooking
                    ? onOpenQuickBooking(`Consultation at ${branch.name}`)
                    : onNavigate('/contact')
                }
                className="group text-left bg-white hover:bg-[#FCF7F9] p-5 sm:p-6 flex flex-col justify-between transition-colors cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#7A4F60]">
                      <MapPin className="w-3.5 h-3.5 text-[#7A4F60]" />
                      <span>
                        0{idx + 1} · {branch.city}
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#9A9DA6] group-hover:text-[#7A4F60] transition-colors" />
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#23252A] group-hover:text-[#7A4F60] transition-colors">
                    {branch.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B6E77] leading-relaxed">{branch.note}</p>
                </div>

                <span className="mt-4 pt-3 border-t border-[#F0EBF1] text-[11px] font-semibold text-[#4B4E57] group-hover:text-[#7A4F60] transition-colors">
                  Book at {branch.name} →
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Meet Our Doctors & Specialists */}
      <MeetOurDoctorsSection
        onNavigate={onNavigate}
        onOpenQuickBooking={onOpenQuickBooking}
      />

      {/* 6. One Dedicated CTA for Book Appointment */}
      <section
        aria-label="Book Your Private Appointment"
        className="relative py-12 sm:py-16 bg-white border-b border-[#EAE5EC]"
      >
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="relative rounded-[30px] bg-[#1D202A] text-white border border-white/10 shadow-[0_22px_56px_rgba(29,32,42,0.18)] overflow-hidden px-7 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
            {/* Muffled Dark Grid + Minimal Silk Curves + Soft Blush Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 muffled-grid-dark opacity-90"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-12 w-[420px] h-[280px] rounded-full bg-[#F1D4DF]/[0.14] blur-3xl"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 600 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute right-0 bottom-0 w-[340px] sm:w-[460px] h-auto opacity-45"
            >
              <path
                d="M 120 310 C 240 210, 380 175, 610 120"
                stroke="#F1D4DF"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <path
                d="M 190 310 C 310 225, 435 200, 610 165"
                stroke="#FFFFFF"
                strokeOpacity="0.3"
                strokeWidth="0.9"
              />
            </svg>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F1D4DF] mb-3">
                  <CalendarCheck className="w-3.5 h-3.5" />
                  <span>Private Suite Consultation</span>
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-semibold text-white leading-[1.08] tracking-tight text-balance">
                  Begin Your Personalised Hair &amp; Skin Consultation
                </h2>
                <p className="mt-3.5 text-sm sm:text-[15px] text-[#CDD0DA] leading-relaxed max-w-xl">
                  Speak privately with our MD dermatologists or master hair system stylists across
                  Anna Nagar, Kotturpuram, OMR, and Coimbatore.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onOpenQuickBooking ? onOpenQuickBooking() : onNavigate('/contact')
                  }
                  className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#F1D4DF] hover:bg-white text-[#1D202A] text-sm font-semibold shadow-[0_8px_24px_rgba(241,212,223,0.22)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book Your Appointment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/18 text-white text-xs sm:text-sm font-medium tabular-nums transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5 text-[#F1D4DF]" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Reels Gallery */}
      <HomeReelsGallery onNavigate={onNavigate} onOpenQuickBooking={onOpenQuickBooking} />

      {/* 8. Testimonials */}
      <section className="py-14 sm:py-18 bg-[#FAF8FA] border-b border-[#EAE5EC]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <TestimonialCarousel
            onNavigate={onNavigate}
            onOpenQuickBooking={onOpenQuickBooking}
          />
        </div>
      </section>

      {/* 9. Concise FAQ (Followed directly by existing Footer with Interactive Map) */}
      <section className="py-14 sm:py-18 bg-[#FCF7F9]">
        <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A4F60] mb-1.5">
                Quick Answers
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#23252A]">
                Common Questions
              </h2>
              <p className="mt-3 text-xs sm:text-sm text-[#666972] leading-relaxed">
                Everything you need to know before your private clinic or studio visit.
              </p>
            </div>

            <div className="lg:col-span-8">
              <FAQAccordion items={FAQ_ITEMS.slice(0, 4)} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

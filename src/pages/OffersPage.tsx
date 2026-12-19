import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_INFO } from '../data/clinicData';
import { ASSET_SERVICE_IMAGES, SERVICE_PILLARS } from '../data/servicesCatalog';
import { BRAND_IDENTITY } from '../data/skSageCollections';
import BrandWordmark from '../components/BrandWordmark';
import FAQAccordion from '../components/FAQAccordion';
import ResilientImage from '../components/ResilientImage';
import { EDITORIAL_EASE } from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';

interface OffersPageProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

type ExploreCategory =
  | 'All'
  | 'Hair System'
  | 'Hair Aesthetic'
  | 'Skin Aesthetic'
  | 'Hair Transplant';

interface BannerVisual {
  label: string;
  image: string;
  alt: string;
  position: string;
  route: string;
}

interface ExploreShowcaseItem {
  id: string;
  number: string;
  eyebrow: string;
  category: Exclude<ExploreCategory, 'All'>;
  title: string;
  subtitle: string;
  duration: string;
  downtime: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imagePosition: string;
  route: string;
  ctaLabel: string;
  variant: 'light' | 'dark';
}

const BANNER_FOUR_IMAGES: BannerVisual[] = [
  {
    label: 'Hair System',
    image: ASSET_SERVICE_IMAGES.hairSystemResult,
    alt: 'Natural daylight bespoke hair system transformation at SK Sage',
    position: 'object-[50%_38%]',
    route: '/services/hair-system',
  },
  {
    label: 'Hair Aesthetic',
    image: ASSET_SERVICE_IMAGES.scalpTrichoscopy,
    alt: '200x digital trichoscopy and scalp care at SK Sage',
    position: 'object-[50%_52%]',
    route: '/services/hair-aesthetic',
  },
  {
    label: 'Skin Aesthetic',
    image: ASSET_SERVICE_IMAGES.hydrafacialSession,
    alt: 'HydraFacial MD clinical glow session at SK Sage Skin Clinic',
    position: 'object-[50%_42%]',
    route: '/services/skin-aesthetic',
  },
  {
    label: 'Hair Transplant',
    image: ASSET_SERVICE_IMAGES.surgicalSuiteB,
    alt: 'Sterile Sapphire FUE and DHI surgical suite at SK Sage',
    position: 'object-[56%_52%]',
    route: '/services/hair-transplant',
  },
];

const EXPLORE_SHOWCASES: ExploreShowcaseItem[] = [
  {
    id: 'explore-hair-replacement',
    number: '01',
    eyebrow: 'Non-Surgical Hair Studio',
    category: 'Hair System',
    title: 'Non-Surgical Hair Replacement & Seamless Patches',
    subtitle:
      'Undetectable 100% Virgin Remy hair systems, breathable Swiss-lace patches, and silk-base wigs fitted privately in enclosed suites.',
    duration: '90 min fitting',
    downtime: 'Zero downtime',
    highlights: [
      'Natural daylight hairline & custom wave matching',
      'Breathable bases engineered for coastal humidity',
      'Walk out fully styled in one 90-minute visit',
    ],
    image: ASSET_SERVICE_IMAGES.hairSystemStyling,
    imageAlt: 'Master specialist blending a non-surgical hair system at SK Sage Hair Studio',
    imagePosition: 'object-[50%_36%]',
    route: '/services/hair-system/non-surgical-hair-replacement',
    ctaLabel: 'Explore Hair Replacement',
    variant: 'light',
  },
  {
    id: 'explore-prp-gfc',
    number: '02',
    eyebrow: 'Doctor-Led Trichology',
    category: 'Hair Aesthetic',
    title: 'Root Revival PRP, GFC & Exosome Scalp Care',
    subtitle:
      'Evidence-led follicular restoration guided by 200x SIF Pro digital trichoscopy to arrest thinning and re-energise dormant roots.',
    duration: '50–60 min',
    downtime: 'Minimal downtime',
    highlights: [
      'Closed-system autologous GFC & PRP protocols',
      'QR 678 & biomimetic Exosome scalp infusion',
      'Minimal downtime with doctor-tracked density gains',
    ],
    image: ASSET_SERVICE_IMAGES.scalpPrpGoldPen,
    imageAlt: 'Doctor-led PRP and GFC hair restoration treatment at SK Sage',
    imagePosition: 'object-[50%_46%]',
    route: '/services/hair-aesthetic/root-revival-therapy',
    ctaLabel: 'Explore PRP & GFC',
    variant: 'dark',
  },
  {
    id: 'explore-hydrafacial',
    number: '03',
    eyebrow: 'Luxury Clinical Skin Care',
    category: 'Skin Aesthetic',
    title: 'HydraFacial MD & Celebrity Medifacials',
    subtitle:
      'Painless Vortex-Fusion resurfacing, deep pore extraction, custom peptide boosters, and calming LED phototherapy for instant radiance.',
    duration: '60 min session',
    downtime: 'Zero downtime',
    highlights: [
      '3D digital skin scan before every protocol',
      'Zero downtime — event-ready glass-skin glow',
      'Barrier-first formulas for sensitive Indian skin',
    ],
    image: ASSET_SERVICE_IMAGES.hydrafacialSession,
    imageAlt: 'HydraFacial MD treatment at SK Sage Skin Clinic',
    imagePosition: 'object-[50%_36%]',
    route: '/services/skin-aesthetic/hydrafacial-md',
    ctaLabel: 'Explore HydraFacial MD',
    variant: 'light',
  },
  {
    id: 'explore-laser-hair',
    number: '04',
    eyebrow: 'US-FDA Medical Lasers',
    category: 'Skin Aesthetic',
    title: 'Painless US-FDA Laser Hair Removal',
    subtitle:
      'Triple-wavelength medical diode laser calibrated for South Indian skin tones with sapphire-chill contact cooling for lasting smoothness.',
    duration: '20–90 min',
    downtime: 'Zero downtime',
    highlights: [
      'Safe & comfortable for Fitzpatrick III–V skin tones',
      'Targeted face, underarms, arms, legs & full body',
      'Dermatologist-supervised fluence calibration',
    ],
    image: ASSET_SERVICE_IMAGES.laserHairReduction,
    imageAlt: 'US-FDA painless laser hair removal at SK Sage Skin Clinic',
    imagePosition: 'object-[50%_52%]',
    route: '/services/skin-aesthetic/laser-hair-reduction',
    ctaLabel: 'Explore Laser Removal',
    variant: 'dark',
  },
  {
    id: 'explore-mnrf-laser',
    number: '05',
    eyebrow: 'Pigmentation & Scar Remodelling',
    category: 'Skin Aesthetic',
    title: 'MNRF Derma Needling & Q-Switched Laser Toning',
    subtitle:
      'Rebuild deep dermal collagen to soften acne scars and refine pores, or clear stubborn melasma and sun tan without rebound pigment.',
    duration: '60–75 min',
    downtime: '24–48 hrs mild pinkness',
    highlights: [
      'Insulated gold-tipped MNRF for acne scars & pores',
      'US-FDA nanosecond Q-Switched pigment toning',
      'Paired with barrier-safe Couture Brightening Peels',
    ],
    image: ASSET_SERVICE_IMAGES.mnrfLaserPrecision,
    imageAlt: 'MNRF and medical laser toning at SK Sage Skin Clinic',
    imagePosition: 'object-[50%_46%]',
    route: '/services/skin-aesthetic/mnrf-derma-needling',
    ctaLabel: 'Explore MNRF & Lasers',
    variant: 'light',
  },
  {
    id: 'explore-hair-transplant',
    number: '06',
    eyebrow: 'Surgical Hair Restoration',
    category: 'Hair Transplant',
    title: 'Sapphire FUE & Direct Hair Implantation (DHI)',
    subtitle:
      'Permanent, surgeon-led follicular transplantation designed around natural hairline architecture, donor preservation, and sterile recovery.',
    duration: 'Day-care procedure',
    downtime: '5–7 days recovery',
    highlights: [
      'Conservative hairline design for lifelong naturalness',
      'Sterile day-care OT & private patient recovery room',
      'Structured 12-month post-op growth monitoring',
    ],
    image: ASSET_SERVICE_IMAGES.surgicalSuiteA,
    imageAlt: 'Sterile Sapphire FUE and DHI hair transplant suite at SK Sage',
    imagePosition: 'object-[50%_54%]',
    route: '/services/hair-transplant/fue-hair-transplantation',
    ctaLabel: 'Explore Hair Transplant',
    variant: 'dark',
  },
];

const EXPLORE_FAQS = [
  {
    question: 'Which SK Sage branches offer both Hair Studio and Skin & Hair Clinic services?',
    answer:
      'All four private sanctuary locations—Anna Nagar, Kotturpuram, OMR (Chennai), and RS Puram (Coimbatore)—provide private 1-on-1 consultations and tailored care across our Hair Studio and Skin & Hair Clinic wings.',
  },
  {
    question: 'How do I know which treatment or hair solution is right for me?',
    answer:
      'Every journey starts with an unhurried private evaluation—including 200x digital trichoscopy or 3D skin diagnostics where needed—so our doctors or senior hair specialists recommend the exact protocol matched to your goals.',
  },
  {
    question: 'Are all lasers and medical aesthetic devices US-FDA approved?',
    answer:
      'Yes. Every clinical laser, MNRF, HIFU, and diagnostic platform at SK Sage is US-FDA calibrated and operated under MD & DDVL dermatologist oversight specifically for Indian skin and scalp profiles.',
  },
  {
    question: 'Are non-surgical hair fittings conducted in private rooms?',
    answer:
      'Always. Every consultation, cranial mapping, hair patch fitting, and monthly studio refresh happens inside an enclosed private suite for complete confidentiality.',
  },
];

const HERO_TRUST_POINTS = [
  {
    icon: Award,
    title: '15+ Years',
    subtitle: 'of Expertise (Since 2011)',
  },
  {
    icon: ShieldCheck,
    title: 'US-FDA Approved',
    subtitle: 'Medical Laser & Scalp Tech',
  },
  {
    icon: Users,
    title: '10,000+',
    subtitle: 'Happy Clients Served',
  },
  {
    icon: Sparkles,
    title: '100% Safe & Private',
    subtitle: 'Doctor-Led Enclosed Suites',
  },
];

export default function OffersPage({ onNavigate, onOpenQuickBooking }: OffersPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ExploreCategory>('All');
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadBranch, setLeadBranch] = useState(CLINIC_INFO.branchDetails[0].name);
  const [leadInterest, setLeadInterest] = useState(EXPLORE_SHOWCASES[0].title);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const visibleShowcases =
    selectedCategory === 'All'
      ? EXPLORE_SHOWCASES
      : EXPLORE_SHOWCASES.filter((item) => item.category === selectedCategory);

  const handleBook = (serviceValue?: string) => {
    if (onOpenQuickBooking) {
      onOpenQuickBooking(serviceValue);
    } else {
      onNavigate('/contact', serviceValue);
    }
  };

  const handleLeadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) return;
    setLeadSubmitted(true);
  };

  const exploreJsonLd = [
    {
      '@type': 'ItemList',
      name: 'SK Sage Signature Hair, Skin & Laser Specialties — Chennai & Coimbatore',
      url: 'https://sksage.com/offers',
      itemListElement: EXPLORE_SHOWCASES.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.title,
        url: `https://sksage.com${item.route}`,
      })),
    },
    {
      '@type': 'FAQPage',
      mainEntity: EXPLORE_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://sksage.com/' },
        { '@type': 'ListItem', position: 2, name: 'Explore More', item: 'https://sksage.com/offers' },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title="Explore More — Signature Hair, Skin, Laser & Transplant Care | SK Sage"
        description="Explore SK Sage's four signature specialties: Non-Surgical Hair Systems, PRP/GFC Hair Aesthetics, HydraFacial MD & US-FDA Skin Lasers, and Sapphire FUE/DHI Hair Transplants across Chennai & Coimbatore."
        canonicalPath="/offers"
        keywords="SK Sage Chennai, hair replacement Chennai, PRP GFC Chennai, HydraFacial Anna Nagar, laser hair removal Chennai, hair transplant Chennai, hair clinic Coimbatore"
        ogImage="/assets/services/C9353T01.JPG"
        jsonLd={exploreJsonLd}
      />

      {/* 1. Signature Explore More Showcase Banner with 4 Real SK Sage Images */}
      <section
        aria-label="Explore More at SK Sage"
        className="relative bg-gradient-to-br from-[#23202A] via-[#2B2430] to-[#3B2935] pb-10 sm:pb-14 pt-4 sm:pt-6 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-dark opacity-70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[460px] h-[240px] rounded-full bg-[#F1D4DF]/16 blur-3xl"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Compact Top Concierge Strip */}
          <div className="mb-4 sm:mb-5 flex flex-wrap items-center justify-between gap-3 px-2">
            <div className="inline-flex items-center gap-2 text-xs text-[#F5DCE6]">
              <Compass className="w-3.5 h-3.5 text-[#F1D4DF]" />
              <span className="font-semibold tracking-[0.06em] uppercase">
                Explore More · Four Signature Specialties
              </span>
              <span className="hidden sm:inline text-white/40">·</span>
              <span className="hidden sm:inline text-white/75">{CLINIC_INFO.branchesLine}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/18 border border-white/18 text-white text-xs font-semibold tabular-nums transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#F1D4DF]" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#7A4F60] hover:bg-[#8E5D70] text-white text-xs font-semibold transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => handleBook()}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F1D4DF] hover:bg-white text-[#1D202A] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book an Appointment</span>
              </button>
            </div>
          </div>

          {/* 3-Zone Editorial Campaign Showcase Card with 4 Real Images in the Center */}
          <div className="relative rounded-[28px] bg-white shadow-[0_28px_72px_rgba(12,10,16,0.34)] overflow-hidden border border-white/80">
            {/* Soft Angled Editorial Stripes Background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'repeating-linear-gradient(125deg, rgba(249,243,246,0.95) 0px, rgba(249,243,246,0.95) 48px, rgba(255,255,255,1) 48px, rgba(255,255,255,1) 96px)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute -top-14 left-[58%] w-48 h-24 rounded-b-full bg-[#23202A]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-12 w-56 h-36 rounded-full bg-[#F1D4DF]/65 blur-2xl"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* LEFT ZONE: Bold Showcase Headline + 4 Specialties Lockup + Explore CTA */}
              <div className="lg:col-span-4 p-7 sm:p-9 lg:p-10 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A4F60] mb-3">
                    Explore More · {BRAND_IDENTITY.heritage}
                  </p>
                  <h1 className="font-display text-[1.75rem] sm:text-[2.1rem] font-extrabold uppercase tracking-[-0.025em] leading-[1.08] text-[#7A4F60]">
                    Bring Back Volume, Clarity &amp; Confidence
                  </h1>

                  {/* Signature Iconic Lockup (Adapted Without Discount Copy) */}
                  <div className="mt-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5D5862]">
                      Under One Sanctuary
                    </p>
                    <div className="mt-1.5 flex items-center gap-3">
                      <span className="font-display text-[4rem] sm:text-[4.75rem] font-extrabold leading-[0.88] tracking-[-0.04em] text-[#23202A] tabular-nums">
                        04
                      </span>
                      <div className="flex flex-col justify-center px-2.5 py-1.5 rounded-lg bg-[#23202A] text-[#F1D4DF] font-sans text-[10px] font-bold uppercase leading-[1.2] tracking-[0.14em]">
                        <span>Hair</span>
                        <span>Skin</span>
                        <span>Laser</span>
                      </div>
                    </div>
                    <p className="mt-3 text-sm sm:text-[15px] font-semibold text-[#23252A] leading-snug">
                      Bespoke Hair Systems, Doctor-Led Trichology, Skin Aesthetics &amp; Hair
                      Transplants
                    </p>
                    <p className="mt-1 text-xs text-[#6B646C]">
                      Private 1-on-1 consultations across Chennai &amp; Coimbatore
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-2.5">
                  <a
                    href="#explore-banners"
                    className="min-h-[46px] inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#23202A] hover:bg-[#7A4F60] text-white text-xs sm:text-sm font-bold uppercase tracking-[0.07em] shadow-[0_10px_26px_rgba(35,32,42,0.20)] transition-colors"
                  >
                    <span>Explore More</span>
                    <ArrowRight className="w-4 h-4 text-[#F1D4DF]" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleBook()}
                    className="min-h-[46px] inline-flex items-center px-4.5 py-2.5 rounded-xl bg-[#FAF4F7] hover:bg-[#F1D4DF]/60 border border-[#EBD8E2] text-[#23252A] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Book Consult
                  </button>
                </div>
              </div>

              {/* CENTER ZONE: 4 Real SK Sage Images Collage (Clickable to Each Service Pillar) */}
              <div className="lg:col-span-5 p-5 sm:p-6 lg:py-7 lg:px-4 flex items-center">
                <div className="grid grid-cols-2 gap-3 w-full">
                  {BANNER_FOUR_IMAGES.map((item) => (
                    <a
                      key={item.label}
                      href={item.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.route);
                      }}
                      className="group relative aspect-[4/3.6] rounded-[20px] overflow-hidden bg-[#1D202A] border border-[#EFE3EA] hover:border-[#7A4F60]/60 shadow-[0_10px_28px_rgba(35,32,42,0.12)] transition-all"
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.alt}
                        fallbackLabel={item.label}
                        className={`w-full h-full object-cover ${item.position} service-card-image-tone transition-transform duration-700 ease-out group-hover:scale-[1.06]`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181A22]/85 via-transparent to-transparent"
                      />
                      <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-white tracking-tight">
                          {item.label}
                        </span>
                        <span className="w-6 h-6 rounded-full bg-white/90 group-hover:bg-[#F1D4DF] text-[#23202A] inline-flex items-center justify-center shrink-0 transition-colors">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* RIGHT ZONE: Official (SK) SAGE Logo + 4 Trust Badges */}
              <div className="lg:col-span-3 p-7 sm:p-9 lg:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#EFE7EC]/80 bg-white/70 backdrop-blur-xs">
                <div className="flex items-center justify-between lg:justify-end mb-6">
                  <BrandWordmark size="md" tone="dark" />
                </div>

                <ul className="space-y-4">
                  {HERO_TRUST_POINTS.map((point) => {
                    const Icon = point.icon;
                    return (
                      <li key={point.title} className="flex items-center gap-3.5">
                        <span className="w-10 h-10 rounded-full bg-[#FCF5F8] border border-[#E5C2D2] inline-flex items-center justify-center text-[#7A4F60] shrink-0">
                          <Icon className="w-4.5 h-4.5" strokeWidth={1.8} />
                        </span>
                        <div className="min-w-0">
                          <p className="font-display text-base sm:text-[17px] font-bold text-[#23202A] leading-tight tabular-nums">
                            {point.title}
                          </p>
                          <p className="text-[11.5px] text-[#5D5862] leading-snug">
                            {point.subtitle}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Unique Campaign-Banner-Style "Explore More" Service Cards (Direct to Each Dedicated Service Page) */}
      <section
        id="explore-banners"
        className="relative py-14 sm:py-18 bg-[#FAF8FA] border-b border-[#EAE4EB] overflow-hidden scroll-mt-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 muffled-grid-light opacity-75"
        />

        <div className="relative z-10 max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-9 sm:mb-11">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A4F60] mb-2">
                <span className="w-5 h-[1.5px] bg-[#F1D4DF]" aria-hidden="true" />
                <span>Explore More</span>
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold text-[#23252A] leading-[1.08] tracking-tight">
                Signature Protocols &amp; Specialties
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter specialties"
              className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-full bg-white border border-[#EAE2EA] self-start lg:self-auto"
            >
              {(
                ['All', 'Hair System', 'Hair Aesthetic', 'Skin Aesthetic', 'Hair Transplant'] as ExploreCategory[]
              ).map((tab) => {
                const active = selectedCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#23202A] text-white'
                        : 'text-[#5C5762] hover:text-[#23202A]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tight, Zero-Dead-Space Architectural Muffled-Grid Showcase Banners */}
          <div className="space-y-6">
            {visibleShowcases.map((item, idx) => {
              const isDark = item.variant === 'dark';
              const flipOrder = idx % 2 === 1;

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.38, ease: EDITORIAL_EASE }}
                  className={`group relative rounded-[26px] overflow-hidden border transition-all duration-300 ${
                    isDark
                      ? 'bg-[#1D202A] text-white border-white/12 shadow-[0_16px_42px_rgba(29,32,42,0.16)]'
                      : 'bg-white text-[#23252A] border-[#E7DFE7] hover:border-[#F1D4DF] shadow-[0_10px_32px_rgba(47,49,54,0.045)]'
                  }`}
                >
                  {/* Subtle Muffled Architectural Grid */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 ${
                      isDark ? 'muffled-grid-dark opacity-85' : 'muffled-grid-light opacity-65'
                    }`}
                  />
                  {isDark && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-20 left-1/3 w-[340px] h-[160px] rounded-full bg-[#F1D4DF]/12 blur-3xl"
                    />
                  )}

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Locked-Height Visual Photo Pane (Never Stretches Card Vertically) */}
                    <a
                      href={item.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(item.route);
                      }}
                      className={`lg:col-span-5 relative h-[250px] sm:h-[290px] lg:h-auto lg:min-h-[340px] overflow-hidden block bg-[#1B1D25] ${
                        flipOrder ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.imageAlt}
                        fallbackLabel={item.title}
                        className={`absolute inset-0 w-full h-full object-cover ${item.imagePosition} service-card-image-tone transition-transform duration-700 ease-out group-hover:scale-[1.05]`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161820]/65 via-transparent to-transparent"
                      />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-[11px] font-semibold text-white/95">
                        <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/18">
                          {item.duration}
                        </span>
                        <span className="px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/18 text-[#F5DCE6]">
                          {item.downtime}
                        </span>
                      </div>
                    </a>

                    {/* Connected 3-Tier Hairline Muffled-Grid Content Pane (Zero Dead Space) */}
                    <div
                      className={`lg:col-span-7 flex flex-col justify-between ${
                        flipOrder
                          ? 'lg:order-1 lg:border-r'
                          : 'lg:order-2 lg:border-l'
                      } ${isDark ? 'border-white/10' : 'border-[#ECE5EC]'}`}
                    >
                      {/* Tier 1: Eyebrow + Title + Summary */}
                      <div className="p-6 sm:p-7 lg:p-8">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                          <span
                            className={`inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                              isDark ? 'text-[#F1D4DF]' : 'text-[#7A4F60]'
                            }`}
                          >
                            <span className="tabular-nums opacity-75">{item.number}</span>
                            <span aria-hidden="true">·</span>
                            <span>{item.eyebrow}</span>
                          </span>
                          <span
                            className={`text-[10.5px] font-semibold uppercase tracking-[0.14em] ${
                              isDark ? 'text-white/55' : 'text-[#8A828C]'
                            }`}
                          >
                            {item.category}
                          </span>
                        </div>

                        <h3
                          className={`font-display text-2xl sm:text-[1.75rem] lg:text-[1.9rem] font-bold leading-[1.12] tracking-tight ${
                            isDark ? 'text-white' : 'text-[#23252A]'
                          }`}
                        >
                          {item.title}
                        </h3>

                        <p
                          className={`mt-2.5 text-sm leading-relaxed ${
                            isDark ? 'text-[#CFD2DC]' : 'text-[#595C65]'
                          }`}
                        >
                          {item.subtitle}
                        </p>
                      </div>

                      {/* Tier 2: Edge-to-Edge Connected 3-Cell Hairline Muffled Grid */}
                      <ul
                        className={`grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x border-y ${
                          isDark
                            ? 'border-white/10 divide-white/10 bg-white/[0.025]'
                            : 'border-[#ECE5EC] divide-[#ECE5EC] bg-[#FAF7F9]/85'
                        }`}
                      >
                        {item.highlights.map((hl, hlIdx) => (
                          <li key={hl} className="p-4 sm:p-5 flex flex-col justify-between gap-2">
                            <span
                              className={`text-[10px] font-semibold uppercase tracking-[0.16em] tabular-nums ${
                                isDark ? 'text-[#F1D4DF]/70' : 'text-[#A27488]'
                              }`}
                            >
                              0{hlIdx + 1}
                            </span>
                            <div className="flex items-start gap-2">
                              <Check
                                className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                                  isDark ? 'text-[#F1D4DF]' : 'text-[#7A4F60]'
                                }`}
                              />
                              <span
                                className={`text-xs leading-relaxed ${
                                  isDark ? 'text-[#E3E5EC]' : 'text-[#43464E]'
                                }`}
                              >
                                {hl}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>

                      {/* Tier 3: Tight Bottom Action Bar */}
                      <div
                        className={`px-6 sm:px-7 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-3 ${
                          isDark ? 'bg-white/[0.02]' : 'bg-white'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onNavigate(item.route)}
                          className={`min-h-[42px] inline-flex items-center gap-2 px-5.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                            isDark
                              ? 'bg-[#F1D4DF] hover:bg-white text-[#1D202A]'
                              : 'bg-[#23202A] hover:bg-[#7A4F60] text-white'
                          }`}
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight
                            className={`w-4 h-4 ${isDark ? 'text-[#1D202A]' : 'text-[#F1D4DF]'}`}
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() => handleBook(`service:${item.title}`)}
                          className={`text-xs font-semibold transition-colors cursor-pointer ${
                            isDark
                              ? 'text-[#F1D4DF] hover:text-white'
                              : 'text-[#615C65] hover:text-[#7A4F60]'
                          }`}
                        >
                          Book private consultation →
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Fast Callback Form + Local SEO City Coverage */}
      <section className="relative py-14 sm:py-18 bg-white border-b border-[#EAE5EC]">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left: Private Consultation Callback Form */}
          <div className="lg:col-span-6 rounded-[26px] bg-[#FCF7F9] border border-[#F1D4DF]/80 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60] mb-2">
                Direct Concierge Desk
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#23252A] leading-tight">
                Request a Private Consultation Callback
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm text-[#615C65] leading-relaxed">
                Share your preferred branch and specialty—our concierge confirms your private
                suite evaluation within 30 minutes during clinic hours.
              </p>

              {leadSubmitted ? (
                <div className="mt-7 p-6 rounded-2xl bg-white border border-[#E5C6D4] space-y-2">
                  <div className="flex items-center gap-2 text-[#7A4F60] font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Consultation Request Received</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#4F525B] leading-relaxed">
                    Thank you, <strong>{leadName}</strong>. Our <strong>{leadBranch}</strong>{' '}
                    concierge will reach out on <strong>{leadPhone}</strong> shortly regarding{' '}
                    <strong>{leadInterest}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setLeadSubmitted(false);
                      setLeadName('');
                      setLeadPhone('');
                    }}
                    className="mt-2 text-xs font-semibold text-[#7A4F60] underline cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleLeadSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="explore-name"
                        className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                      >
                        Your Name
                      </label>
                      <input
                        id="explore-name"
                        type="text"
                        required
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        placeholder="Full name"
                        className="w-full h-11 px-4 rounded-xl bg-white border border-[#E6DCE2] focus:border-[#7A4F60] focus:outline-none text-sm text-[#23252A]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="explore-phone"
                        className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                      >
                        Mobile / WhatsApp Number
                      </label>
                      <input
                        id="explore-phone"
                        type="tel"
                        required
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full h-11 px-4 rounded-xl bg-white border border-[#E6DCE2] focus:border-[#7A4F60] focus:outline-none text-sm text-[#23252A] tabular-nums"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="explore-branch"
                        className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                      >
                        Preferred Location
                      </label>
                      <select
                        id="explore-branch"
                        value={leadBranch}
                        onChange={(e) => setLeadBranch(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl bg-white border border-[#E6DCE2] focus:border-[#7A4F60] focus:outline-none text-sm text-[#23252A]"
                      >
                        {CLINIC_INFO.branchDetails.map((b) => (
                          <option key={b.id} value={b.name}>
                            {b.name} ({b.city})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="explore-service"
                        className="block text-xs font-semibold text-[#2F3136] mb-1.5"
                      >
                        Specialty Interest
                      </label>
                      <select
                        id="explore-service"
                        value={leadInterest}
                        onChange={(e) => setLeadInterest(e.target.value)}
                        className="w-full h-11 px-4 rounded-xl bg-white border border-[#E6DCE2] focus:border-[#7A4F60] focus:outline-none text-sm text-[#23252A]"
                      >
                        {EXPLORE_SHOWCASES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#23202A] hover:bg-[#7A4F60] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>Request Private Consultation</span>
                    <ArrowRight className="w-4 h-4 text-[#F1D4DF]" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right: 4 Locations SEO Coverage + Pillar Links */}
          <div className="lg:col-span-6 rounded-[26px] bg-[#FAF8FA] border border-[#EAE3EB] p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60] mb-2">
                Serving Chennai &amp; Coimbatore Since 2011
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#23252A] leading-tight">
                Four Private Suites Across Tamil Nadu
              </h2>
              <p className="mt-2.5 text-xs sm:text-sm text-[#615C65] leading-relaxed">
                Visit our private sanctuaries for non-surgical hair replacement in Anna Nagar,
                doctor-led PRP &amp; GFC in Kotturpuram, US-FDA laser aesthetics on OMR, or bespoke
                hair &amp; skin care in RS Puram Coimbatore.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CLINIC_INFO.branchDetails.map((branch) => (
                  <div
                    key={branch.id}
                    className="p-4 rounded-2xl bg-white border border-[#ECE5EC]"
                  >
                    <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7A4F60]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{branch.city}</span>
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold text-[#23252A]">
                      SK Sage — {branch.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#6B6E77] leading-relaxed">{branch.address}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#ECE5EC] flex flex-wrap gap-2">
              {SERVICE_PILLARS.map((pillar) => (
                <a
                  key={pillar.slug}
                  href={pillar.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(pillar.path);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-white hover:bg-[#FCF3F7] border border-[#E8DFE7] hover:border-[#F1D4DF] text-xs font-semibold text-[#2F3136] hover:text-[#7A4F60] transition-colors"
                >
                  {pillar.title} →
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Explore More FAQs */}
      <section className="py-12 sm:py-16 bg-[#FCF7F9]">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A4F60] mb-1.5">
              Good to Know
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#23252A]">
              Common Questions
            </h2>
            <p className="mt-2.5 text-xs sm:text-sm text-[#666972] leading-relaxed">
              Clear guidance before your private clinic or studio visit.
            </p>
          </div>
          <div className="lg:col-span-8">
            <FAQAccordion items={EXPLORE_FAQS} />
          </div>
        </div>
      </section>
    </>
  );
}

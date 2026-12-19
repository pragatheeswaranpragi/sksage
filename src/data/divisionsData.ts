import { IMAGES } from './clinicData';
import { ASSET_SERVICE_IMAGES } from './servicesCatalog';

export type DivisionId = 'hair-clinic' | 'non-surgical-hair-studio';

export interface BannerVideoClip {
  id: string;
  src: string;
  poster: string;
  label: string;
  objectPosition: string;
}

export interface DivisionConfig {
  id: DivisionId;
  side: 'left' | 'right';
  number: string;
  path: string;
  shortLabel: string;
  title: string;
  eyebrow: string;
  paletteLabel: string;
  bannerSubtitle: string;
  fullHeroSubtitle: string;
  highlightsLine: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
  bannerVideos: BannerVideoClip[];
  credentials: { value: string; label: string; tabular?: boolean }[];
  keyPillars: string[];
  switchTargetId: DivisionId;
  switchLabel: string;
}

export const BANNER_DIVISIONS: Record<DivisionId, DivisionConfig> = {
  'hair-clinic': {
    id: 'hair-clinic',
    side: 'left',
    number: '01',
    path: '/skin-clinic',
    shortLabel: 'Skin & Hair Clinic',
    title: 'SK Sage Skin & Hair Clinic',
    eyebrow: 'Doctor-Led Dermatology & Trichology',
    paletteLabel: 'Blush & Gold Clinical House',
    bannerSubtitle:
      'Doctor-led clinical hair restoration, surgical hair transplantation, luxury skin rejuvenation, couture peels, advanced aesthetics & medical lasers.',
    fullHeroSubtitle:
      'Where medical rigour meets unhurried elegance—doctor-led hair restoration, hair transplantation planning, barrier-first skin clarity, and restrained facial aesthetics.',
    highlightsLine: 'Hair Restoration · Transplants · Skin & Aesthetics · Lasers',
    ctaLabel: 'Explore Skin & Hair Clinic',
    image: ASSET_SERVICE_IMAGES.receptionLounge,
    imageAlt: 'SK Sage Skin & Hair Clinic flagship reception sanctuary and dermatology lounge',
    objectPosition: 'object-center',
    bannerVideos: [
      {
        id: 'clinic-skin-scan',
        src: '/assets/videos/clinic-skin-scan.mp4',
        poster: '/assets/videos/clinic-skin-scan-poster.jpg',
        label: '3D Skin Diagnostics',
        objectPosition: 'object-[50%_42%]',
      },
      {
        id: 'clinic-consultation',
        src: '/assets/videos/clinic-consultation.mp4',
        poster: '/assets/videos/clinic-consultation-poster.jpg',
        label: 'Doctor-Led Consultation',
        objectPosition: 'object-[50%_24%]',
      },
      {
        id: 'clinic-light-probe',
        src: '/assets/videos/clinic-light-probe.mp4',
        poster: '/assets/videos/clinic-light-probe-poster.jpg',
        label: 'Clinical Light Therapy',
        objectPosition: 'object-[50%_48%]',
      },
    ],
    credentials: [
      { value: 'Doctor-Led', label: 'MD & DDVL clinical oversight', tabular: false },
      { value: '6 Collections', label: 'Hair, transplant, skin & lasers', tabular: true },
      { value: 'US-FDA Tech', label: 'Calibrated for Indian skin tones', tabular: false },
      { value: '4 Clinics', label: 'Chennai & Coimbatore', tabular: true },
    ],
    keyPillars: [
      '200x digital trichoscopy, Hair Restore Infusion, PRP/GFC, QR 678 & Exosomes',
      'Conservative, doctor-led hair transplantation planning & donor preservation',
      'HydraFacial MD, SAGE Celebrity Collection & Couture Peels for pigmentation',
      'MNRF, Skin Boosters, micro-dosed Botox/Fillers, HIFU & US-FDA Laser Hair Reduction',
    ],
    switchTargetId: 'non-surgical-hair-studio',
    switchLabel: 'SK Sage Hair Studio',
  },
  'non-surgical-hair-studio': {
    id: 'non-surgical-hair-studio',
    side: 'right',
    number: '02',
    path: '/hair-studio',
    shortLabel: 'Hair Studio',
    title: 'SK Sage Hair Studio',
    eyebrow: 'Bespoke Non-Surgical Hair Artistry',
    paletteLabel: 'Red & Black Bespoke House',
    bannerSubtitle:
      'Undetectable non-surgical hair replacement, breathable hair patches, bespoke Virgin Remy hair systems & extensions fitted in enclosed private suites.',
    fullHeroSubtitle:
      'Architectural non-surgical hair replacement, handcrafted Swiss-lace patches, bespoke hair systems, and Virgin Remy extensions—blended invisibly in private suites since 2011.',
    highlightsLine: 'Hair Replacement · Hair Patches · Bespoke Systems · Extensions',
    ctaLabel: 'Explore Hair Studio',
    image: ASSET_SERVICE_IMAGES.studioMirrorSuite,
    imageAlt: 'SK Sage Hair Studio private consultation and bespoke hair system fitting suite',
    objectPosition: 'object-center',
    bannerVideos: [
      {
        id: 'studio-crimson-led',
        src: '/assets/videos/studio-crimson-led.mp4',
        poster: '/assets/videos/studio-crimson-led-poster.jpg',
        label: 'Phototherapy Sanctuary',
        objectPosition: 'object-[50%_56%]',
      },
      {
        id: 'studio-scalp-precision',
        src: '/assets/videos/studio-scalp-precision.mp4',
        poster: '/assets/videos/studio-scalp-precision-poster.jpg',
        label: 'Follicular Precision',
        objectPosition: 'object-[50%_42%]',
      },
      {
        id: 'studio-treatment-plan',
        src: '/assets/videos/studio-treatment-plan.mp4',
        poster: '/assets/videos/studio-treatment-plan-poster.jpg',
        label: 'Bespoke Assessment',
        objectPosition: 'object-[50%_26%]',
      },
    ],
    credentials: [
      { value: 'Since 2011', label: 'Chennai & Coimbatore heritage', tabular: true },
      { value: '10,000+ Fits', label: 'Private bespoke restorations', tabular: true },
      { value: '100% Remy', label: 'Hand-knotted silk & Swiss-lace', tabular: true },
      { value: '4-Step Ritual', label: 'Discover · Design · Fit · Maintain', tabular: false },
    ],
    keyPillars: [
      'Enclosed private fitting suites ensuring calm, discreet personal confidentiality',
      'Breathable Swiss-lace & double-silk bases engineered for coastal humidity',
      '100% Virgin Remy hair shade-matched and sculpted for natural daylight realism',
      'Structured 4-step experience: Discover, Design, Fit, and monthly Maintain care',
    ],
    switchTargetId: 'hair-clinic',
    switchLabel: 'SK Sage Skin & Hair Clinic',
  },
};

export const BANNER_DIVISION_LIST: DivisionConfig[] = [
  BANNER_DIVISIONS['hair-clinic'],
  BANNER_DIVISIONS['non-surgical-hair-studio'],
];

export interface ClinicProtocolHighlight {
  number: string;
  title: string;
  category: string;
  summary: string;
  duration: string;
  sessions: string;
  image: string;
  imageAlt: string;
  treatmentSlug?: string;
  bookingService: string;
}

export const HAIR_CLINIC_PROTOCOLS: ClinicProtocolHighlight[] = [
  {
    number: '01',
    title: 'Hair Restore Infusion, PRP & GFC',
    category: 'Clinical Hair Restoration',
    summary:
      'Closed-system platelet growth factors, concentrated follicular peptides, and acellular Growth Factor Concentrate tailored after 200x trichoscopy.',
    duration: '60 min',
    sessions: '4–6 monthly sessions',
    image: ASSET_SERVICE_IMAGES.scalpTrichoscopy,
    imageAlt: '200x digital trichoscopy and clinical hair restoration evaluation at SK Sage',
    treatmentSlug: 'prp-hair-restoration',
    bookingService: 'service:Revival Therapy (GFC)',
  },
  {
    number: '02',
    title: 'QR 678 & Exosome Scalp Reset',
    category: 'Regenerative Trichology',
    summary:
      'Biomimetic QR 678 polypeptides and cell-signaling exosomes targeting stubborn crown miniaturisation and follicular inflammation.',
    duration: '60 min',
    sessions: '4–6 sessions',
    image: ASSET_SERVICE_IMAGES.scalpPrpGoldPen,
    imageAlt: 'Doctor-led scalp regenerative therapy at SK Sage Skin & Hair Clinic',
    treatmentSlug: 'prp-hair-restoration',
    bookingService: 'service:QR 678 Hair Restoration',
  },
  {
    number: '03',
    title: 'Surgical Hair Transplantation',
    category: 'Architectural Planning',
    summary:
      'Conservative donor mapping, natural hairline drafting, and dedicated sterile surgical recovery guided by senior clinical specialists.',
    duration: 'Consult 45 min',
    sessions: '12-month follow-up',
    image: ASSET_SERVICE_IMAGES.surgicalSuiteB,
    imageAlt: 'Private sterile surgical recovery suite at SK Sage Skin & Hair Clinic',
    bookingService: 'service:Hair Transplant Consultation',
  },
  {
    number: '04',
    title: 'HydraFacial Keravive & SAGE Programmes',
    category: 'Scalp Rejuvenation',
    summary:
      'Patented vortex scalp exfoliation, microneedling/MNRF pairing, and structured multi-month SAGE Restoration roadmaps.',
    duration: '75 min',
    sessions: 'Every 3–4 weeks',
    image: IMAGES.scalpRitual,
    imageAlt: 'HydraFacial Keravive scalp rejuvenation suite at SK Sage Skin & Hair Clinic',
    treatmentSlug: 'scalp-detox-microtherapy',
    bookingService: 'service:Keravive Scalp PRO',
  },
];

export interface StudioSolutionHighlight {
  number: string;
  title: string;
  category: string;
  summary: string;
  fitTime: string;
  baseNote: string;
  image: string;
  imageAlt: string;
  treatmentSlug: string;
  bookingService: string;
}

export const NON_SURGICAL_STUDIO_SOLUTIONS: StudioSolutionHighlight[] = [
  {
    number: '01',
    title: 'Non-Surgical Hair Replacement',
    category: 'Full Bespoke Density',
    summary:
      'Architectural cranial template mapping and 100% Virgin Remy full-coverage restoration designed to move, part, and style like growing hair.',
    fitTime: '90 min private fitting',
    baseNote: 'Zero surgery · Daylight hairline',
    image: IMAGES.hairSystem,
    imageAlt: 'Natural non-surgical hair replacement hairline in studio daylight at SK Sage Hair Studio',
    treatmentSlug: 'sage-human-hair-wigs',
    bookingService: 'service:Hair Replacement',
  },
  {
    number: '02',
    title: 'Seamless Hair Patches',
    category: 'Partial & Crown Coverage',
    summary:
      'Featherlight double-silk and Swiss-lace crown patches custom-blended into your natural side and back hair for undetectable localized density.',
    fitTime: '75–90 min fitting',
    baseNote: 'Breathable coastal mesh',
    image: IMAGES.hairPatch,
    imageAlt: 'Master specialist blending a breathable hair patch in a private suite at SK Sage Hair Studio',
    treatmentSlug: 'sage-human-hair-wigs',
    bookingService: 'service:Hair Patch',
  },
  {
    number: '03',
    title: 'Bespoke Hair Systems & Silk Wigs',
    category: 'Custom Men & Women Systems',
    summary:
      'Pressure-free hand-knotted silk caps, invisible lace front toppers, and tailored hair systems calibrated in natural daylight for effortless daily wear.',
    fitTime: '90 min custom blend',
    baseNote: '100% Virgin Remy · Realistic parting',
    image: IMAGES.wigAfter,
    imageAlt: 'Silk-base human hair system with natural daylight crown parting at SK Sage Hair Studio',
    treatmentSlug: 'sage-human-hair-wigs',
    bookingService: 'service:Sage Silk-Base Hair Wigs & Lace Toppers',
  },
  {
    number: '04',
    title: 'Virgin Remy Hair Extensions',
    category: 'Length & Dimensional Volume',
    summary:
      'Traction-safe, shade-matched Virgin Remy extensions paired with architectural layering for seamless bounce, fullness, and natural movement.',
    fitTime: '120 min studio session',
    baseNote: 'Damage-free attachment',
    image: IMAGES.hairExtensions,
    imageAlt: 'Voluminous glossy Virgin Remy hair extensions styled at SK Sage Hair Studio',
    treatmentSlug: 'precision-cut-dimensional-color',
    bookingService: 'service:Hair Extensions',
  },
];

export const V2_MEDIA = {
  flagshipExterior: '/assets/v2/frame_01_C9126T01.JPG',
  studioConsultationLounge: '/assets/v2/frame_02_C9153T01.JPG',
  glassEntrance: '/assets/v2/frame_03_C9180T01.JPG',
  brandedCareKit: '/assets/v2/frame_07_C9289T01.JPG',
  trichoscopyScreen: '/assets/v2/frame_08_C9316T01.JPG',
  hairSystemBlending: '/assets/v2/frame_09_C9344T01.JPG',
  hydrafacialTreatment: '/assets/v2/frame_10_C9371T01.JPG',
  clinicalGlowCare: '/assets/v2/frame_11_C9399T01.JPG',
  scalpMnrfTherapy: '/assets/v2/frame_12_C9426T01.JPG',
  laserPigmentToning: '/assets/v2/frame_13_C9453T01.JPG',
  receptionLounge: '/assets/v2/wide_05_C9131T01.JPG',
  privateSuiteCorridor: '/assets/v2/wide_12_C9138T01.JPG',
  clinicalRecoverySuite: '/assets/v2/wide_18_C9144T01.JPG',
  diagnosticStation: '/assets/v2/wide_24_C9150T01.JPG',
};

export type V2ReelCategory = 'All' | 'Hair Studio' | 'Hair Clinic' | 'Skin & Laser';

export interface V2DocumentaryShot {
  id: string;
  title: string;
  category: Exclude<V2ReelCategory, 'All'>;
  caption: string;
  image: string;
  alt: string;
  route: string;
  bookingService: string;
}

export const V2_DOCUMENTARY_REEL: V2DocumentaryShot[] = [
  {
    id: 'hair-system-blending',
    title: 'Non-Surgical Hair System Blending',
    category: 'Hair Studio',
    caption:
      'On-head precision combing and natural hairline contouring inside a private enclosed studio suite.',
    image: V2_MEDIA.hairSystemBlending,
    alt: 'Master specialist styling and blending a natural non-surgical hair system at SK SAGE',
    route: '/non-surgical-hair-studio',
    bookingService: 'service:Hair Replacement',
  },
  {
    id: 'sif-pro-trichoscopy',
    title: 'SIF Pro 200x Digital Trichoscopy',
    category: 'Hair Clinic',
    caption:
      'Live high-magnification scalp follicle mapping to assess hair shaft density before starting PRP or GFC.',
    image: V2_MEDIA.trichoscopyScreen,
    alt: 'Live SIF Pro digital trichoscopy scalp magnification screen during SK SAGE Hair Clinic consultation',
    route: '/hair-clinic',
    bookingService: 'service:Hair Clinic Consultation',
  },
  {
    id: 'scalp-mnrf-gfc',
    title: 'Scalp MNRF & Growth Factor Therapy',
    category: 'Hair Clinic',
    caption:
      'Sterile doctor-supervised scalp microneedling and autologous growth factor infusion for thinning zones.',
    image: V2_MEDIA.scalpMnrfTherapy,
    alt: 'Clinician performing scalp microneedling and follicle activation therapy at SK SAGE Hair Clinic',
    route: '/treatments/prp-hair-restoration',
    bookingService: 'service:Scalp Reset (MNRF + GFC)',
  },
  {
    id: 'q-switched-laser',
    title: 'Q-Switched Medical Laser Toning',
    category: 'Skin & Laser',
    caption:
      'US-FDA nanosecond pigment toning performed with full ocular protection for melasma and sun marks.',
    image: V2_MEDIA.laserPigmentToning,
    alt: 'Q-Switched medical laser toning session with protective eye shields at SK SAGE Skin Clinic',
    route: '/treatments/laser-pigment-correction',
    bookingService: 'service:Q-Switched Laser Pigment Correction',
  },
  {
    id: 'hydrafacial-md',
    title: 'HydraFacial MD & Medi-Facial',
    category: 'Skin & Laser',
    caption:
      'Painless vortex extraction, resurfacing, and deep peptide hydration tailored for sensitive Indian skin.',
    image: V2_MEDIA.hydrafacialTreatment,
    alt: 'Clinician performing HydraFacial MD vortex resurfacing treatment at SK SAGE Skin Clinic',
    route: '/treatments/hydrafacial-md-protocol',
    bookingService: 'service:Hydrafacial Premium',
  },
  {
    id: 'barrier-recovery-led',
    title: 'Post-Treatment Barrier & LED Care',
    category: 'Skin & Laser',
    caption:
      'Calming botanical cleanse paired with blue/red photobiomodulation to restore post-procedure radiance.',
    image: V2_MEDIA.clinicalGlowCare,
    alt: 'Soothing post-facial cleansing and LED light recovery care at SK SAGE Skin Clinic',
    route: '/skin-clinic',
    bookingService: 'service:LED Therapy',
  },
];

export interface V2SanctuarySpace {
  id: string;
  tab: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const V2_SANCTUARY_SPACES: V2SanctuarySpace[] = [
  {
    id: 'reception',
    tab: 'Reception Lounge',
    title: 'SK SAGE Main Reception Sanctuary',
    caption:
      'Warm olive-sage lounge seating, illuminated SK SAGE Since 2011 desk, and serene check-in.',
    image: V2_MEDIA.receptionLounge,
    alt: 'SK SAGE main reception lounge with green velvet seating and illuminated SAGE Since 2011 desk',
  },
  {
    id: 'exterior',
    tab: 'Flagship Exterior',
    title: 'Dedicated Multi-Discipline Flagship House',
    caption:
      'Hair Studio, Hair & Skin Clinic, Laser Dermatology, Hair Restoration, and IV Infusion under one roof.',
    image: V2_MEDIA.flagshipExterior,
    alt: 'SK SAGE flagship clinic building exterior with terracotta facade and service directory sign',
  },
  {
    id: 'entrance',
    tab: 'Studio Entrance',
    title: 'Discreet Street-Level Private Entry',
    caption:
      'Direct private arrival leading immediately into enclosed consultation and fitting rooms.',
    image: V2_MEDIA.glassEntrance,
    alt: 'SK SAGE glass entrance door opening into the quiet velvet reception lounge',
  },
];

export interface V2FlagshipWing {
  number: string;
  title: string;
  subtitle: string;
  route: string;
  divisionId?: 'hair-clinic' | 'non-surgical-hair-studio';
  bookingService: string;
}

export const V2_EXTERIOR_DISCIPLINES: V2FlagshipWing[] = [
  {
    number: '01',
    title: 'Hair Studio',
    subtitle: 'Bespoke non-surgical hair replacement, Swiss-lace patches, silk-base wigs & Remy extensions.',
    route: '/non-surgical-hair-studio',
    divisionId: 'non-surgical-hair-studio',
    bookingService: 'service:Non-Surgical Hair Studio Consultation',
  },
  {
    number: '02',
    title: 'Hair & Skin Clinic',
    subtitle: '200x SIF Pro trichoscopy, autologous PRP, GFC, Exosomes, HydraFacial MD & medical peels.',
    route: '/hair-clinic',
    divisionId: 'hair-clinic',
    bookingService: 'service:Hair Clinic Consultation',
  },
  {
    number: '03',
    title: 'Laser Dermatology',
    subtitle: 'US-FDA Q-Switched pigment toning, MNRF acne-scar remodeling, HIFU & painless LHR.',
    route: '/skin-clinic',
    bookingService: 'service:Q-Switched Laser Pigment Correction',
  },
  {
    number: '04',
    title: 'Hair Restoration',
    subtitle: 'Integrated medical follicle preservation alongside zero-downtime non-surgical volume systems.',
    route: '/treatments/prp-hair-restoration',
    bookingService: 'service:Autologous PRP Hair Restoration',
  },
  {
    number: '05',
    title: 'IV Infusion',
    subtitle: 'Clinically monitored Root Revival, Lumiskin, Detox & Zenergy micronutrient IV drips.',
    route: '/treatments',
    bookingService: 'service:Root Revival Drip',
  },
];

export interface V2BranchDesk {
  name: string;
  city: string;
  phoneDisplay: string;
  phoneHref: string;
  note: string;
}

export const V2_BRANCH_DESKS: V2BranchDesk[] = [
  {
    name: 'Kotturpuram',
    city: 'Chennai',
    phoneDisplay: '+91 81241 62416',
    phoneHref: 'tel:+918124162416',
    note: 'Private Consultation & Hair System Suite',
  },
  {
    name: 'Anna Nagar',
    city: 'Chennai',
    phoneDisplay: '+91 81241 92419',
    phoneHref: 'tel:+918124192419',
    note: 'Flagship House · No. 45, 3rd Avenue',
  },
  {
    name: 'OMR',
    city: 'Chennai',
    phoneDisplay: '+91 81241 52415',
    phoneHref: 'tel:+918124152415',
    note: 'IT Corridor Hair & Skin Sanctuary',
  },
  {
    name: 'Coimbatore',
    city: 'Coimbatore',
    phoneDisplay: '+91 81241 32413',
    phoneHref: 'tel:+918124132413',
    note: 'RS Puram Regional Studio & Clinic',
  },
];

export const V2_ARCHITECTURE_SPACES = [
  {
    id: 'suite-corridor',
    title: 'Enclosed Private Suite Corridor',
    subtitle: 'Individual treatment and fitting rooms designed for complete confidentiality.',
    image: V2_MEDIA.privateSuiteCorridor,
    alt: 'Warm architectural corridor leading to enclosed private consultation suites at SK SAGE',
  },
  {
    id: 'diagnostic-desk',
    title: 'SIF Pro Scalp Diagnostic Station',
    subtitle: 'Dedicated digital trichoscopy and consultation bay for follicle evaluation.',
    image: V2_MEDIA.diagnosticStation,
    alt: 'SK SAGE trichoscopy diagnostic laptop and scalp imaging camera station',
  },
  {
    id: 'branded-care',
    title: 'SK SAGE Aftercare & Take-Home Kits',
    subtitle: 'Sulfate-free maintenance cleansers and dermatologist-prescribed home regimens.',
    image: V2_MEDIA.brandedCareKit,
    alt: 'SK SAGE Since 2011 branded white and terracotta client aftercare bag',
  },
];

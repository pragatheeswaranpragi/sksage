export type PillarType = 'Hair Studio' | 'Skin Clinic';

export interface Treatment {
  slug: string;
  name: string;
  pillar: PillarType;
  category: string;
  summary: string;
  description: string;
  duration: string;
  downtime: string;
  sessions: string;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  protocolSteps: string[];
  idealFor: string[];
  aftercare: string[];
  featured: boolean;
}

export interface Specialist {
  name: string;
  role: string;
  credentials: string;
  pillar: PillarType;
  experience: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface TransformationCase {
  id: string;
  pillar: PillarType;
  treatmentSlug: string;
  treatmentName: string;
  outcomeHeadline: string;
  timeframe: string;
  clientName: string;
  clientContext: string;
  beforeSummary: string;
  protocolSummary: string;
  quote: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: PillarType;
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  metaDescription: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ClientTestimonial {
  id: string;
  clientName: string;
  clientContext: string;
  verifiedBranch: string;
  pillar: PillarType;
  treatmentName: string;
  treatmentSlug: string;
  outcomeMetric: string;
  beforeContext: string;
  rating: number;
  quote: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export interface CoreHairService {
  number: string;
  title: string;
  description: string;
  treatmentSlug: string;
  image: string;
  imageAlt: string;
}

export interface CustomerJourneyStep {
  step: string;
  title: string;
  description: string;
}

export const CLINIC_INFO = {
  brandShort: 'SK Sage',
  brandStudio: 'SK Sage Hair Studio',
  brandFull: 'SK Sage — Hair Studio & Skin & Hair Clinic',
  tagline: 'Where Expertise Meets Elegance.',
  established: '2011',
  experience: '15+ Years',
  clientsCount: '10,000+',
  consultationType: 'Private Consultation',
  positioning: 'Where Expertise Meets Elegance — Bespoke Hair Studio & Doctor-Led Skin & Hair Clinic',
  city: 'Chennai',
  neighborhood: 'Anna Nagar',
  streetAddress: 'No. 45, 3rd Avenue, Anna Nagar',
  cityPostal: 'Chennai, Tamil Nadu 600040',
  phoneDisplay: '+91 98409 65555',
  phoneHref: 'tel:+919840965555',
  whatsappHref: 'https://wa.me/919840965555',
  email: 'care@sagehairstudio.com',
  branchesLine: 'Anna Nagar · Kotturpuram · OMR · Coimbatore',
  branches: ['Anna Nagar', 'Kotturpuram', 'OMR', 'Coimbatore'],
  branchDetails: [
    {
      id: 'anna-nagar',
      name: 'Anna Nagar',
      city: 'Chennai',
      note: 'Flagship Studio · No. 45, 3rd Avenue',
      address: 'No. 45, 3rd Avenue, Anna Nagar, Chennai, Tamil Nadu 600040',
      searchQuery: '3rd Avenue, Anna Nagar, Chennai, Tamil Nadu 600040',
      isFlagship: true,
    },
    {
      id: 'kotturpuram',
      name: 'Kotturpuram',
      city: 'Chennai',
      note: 'Private Consultation & Hair System Suite',
      address: 'Kotturpuram, Chennai, Tamil Nadu 600085',
      searchQuery: 'Kotturpuram, Chennai, Tamil Nadu 600085',
    },
    {
      id: 'omr',
      name: 'OMR',
      city: 'Chennai',
      note: 'IT Corridor Hair & Skin Sanctuary',
      address: 'Old Mahabalipuram Road (OMR), Thoraipakkam, Chennai, Tamil Nadu 600097',
      searchQuery: 'Old Mahabalipuram Road, Thoraipakkam, Chennai, Tamil Nadu',
    },
    {
      id: 'coimbatore',
      name: 'Coimbatore',
      city: 'Coimbatore',
      note: 'Tamil Nadu Regional Hair & Skin Studio',
      address: 'RS Puram, Coimbatore, Tamil Nadu 641002',
      searchQuery: 'RS Puram, Coimbatore, Tamil Nadu 641002',
    },
  ],
  hours: 'Mon – Sat: 10:00 AM – 8:00 PM',
  sundayHours: 'Sunday: By Prior Clinical Appointment',
  domain: 'https://sksage.com',
  instagramHref: 'https://www.instagram.com/sksage/',
  facebookHref: 'https://www.facebook.com/sksage/',
};

export const IMAGES = {
  hero: '/assets/services/C9132T01.JPG',
  loungeGallery: '/assets/services/C9126T01.JPG',
  privateSuite: '/assets/services/C9153T01.JPG',
  hairSystem: '/assets/services/C9353T01.JPG',
  hairPatch: '/assets/services/C9265T01.JPG',
  hairExtensions: '/assets/services/C9311T01.JPG',
  hairTexture: '/assets/services/C9344T01.JPG',
  trichology: '/assets/services/C9237T01.JPG',
  laserSuite: '/assets/services/C9359T01.JPG',
  hairStudio: '/assets/services/C9153T01.JPG',
  skinClinic: '/assets/services/C9455T01.JPG',
  scalpRitual: '/assets/services/C9308T01.JPG',
  clinicalFacial: '/assets/services/C9456T01.JPG',
  wigBefore: '/assets/images/wig_before_rose_1795158935573.jpg',
  wigAfter: '/assets/images/wig_after_rose_1795158914780.jpg',
  topperBefore: '/assets/images/topper_before_rose_1795158934991.jpg',
  topperAfter: '/assets/images/topper_after_rose_1795158914017.jpg',
  keratinBefore: '/assets/images/keratin_before_rose_1795158934241.jpg',
  skinBefore: '/assets/images/skin_before_rose_1795158949835.jpg',
};

export interface StudioGalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}

export const STUDIO_GALLERY_ITEMS: StudioGalleryItem[] = [
  {
    id: 'sanctuary-reception',
    title: 'Alabaster & Dove-Grey Reception',
    subtitle: 'Calm arrival lounge with private suite check-in',
    image: IMAGES.hero,
    alt: 'Minimalist white and soft grey reception interior at SAGE Hair Studio',
  },
  {
    id: 'head-spa-basin',
    title: 'Botanical Head Spa Suite',
    subtitle: 'Mist-grey stone basin for clinical scalp detox rituals',
    image: IMAGES.scalpRitual,
    alt: 'Serene grey stone Japanese head spa basin with gentle steam',
  },
  {
    id: 'dermatology-facial',
    title: 'Clinical Dermatology Suite',
    subtitle: 'Natural daylight facial & HydraFacial MD care room',
    image: IMAGES.clinicalFacial,
    alt: 'White and pale grey dermatology facial room at SAGE Skin Clinic',
  },
  {
    id: 'styling-studio',
    title: 'Private Styling & Blending Suite',
    subtitle: 'Enclosed custom cut, hair system & extension fitting bay',
    image: IMAGES.hairStudio,
    alt: 'Dove-grey hair styling suite with arched mirror and precision blending',
  },
  {
    id: 'invisible-parting',
    title: 'Invisible Daylight Parting',
    subtitle: 'Micro-knotted silk & Swiss-lace crown realism',
    image: IMAGES.hairTexture,
    alt: 'Close-up of natural glossy dark hair parting against light grey backdrop',
  },
  {
    id: 'private-lounge',
    title: 'Confidential Client Lounge',
    subtitle: 'Discreet waiting area across Chennai & Coimbatore',
    image: IMAGES.loungeGallery,
    alt: 'Peaceful pale grey and white private clinic waiting lounge',
  },
];

export const CORE_HAIR_SERVICES: CoreHairService[] = [
  {
    number: '01',
    title: 'Hair Replacement',
    description: 'Full-coverage non-surgical restoration with natural movement.',
    treatmentSlug: 'sage-human-hair-wigs',
    image: IMAGES.hairSystem,
    imageAlt: 'Natural non-surgical hair replacement hairline in studio daylight',
  },
  {
    number: '02',
    title: 'Hair Patch',
    description: 'Seamless crown blending for localized or partial thinning.',
    treatmentSlug: 'sage-human-hair-wigs',
    image: IMAGES.hairPatch,
    imageAlt: 'Master stylist blending a breathable silk-base hair patch',
  },
  {
    number: '03',
    title: 'Hair Extensions',
    description: 'Damage-free Remy length and volume matched to your shade.',
    treatmentSlug: 'precision-cut-dimensional-color',
    image: IMAGES.hairExtensions,
    imageAlt: 'Lush dark espresso hair extensions with soft studio waves',
  },
  {
    number: '04',
    title: 'Hair Systems',
    description: 'Breathable Swiss-lace bases built for humid coastal weather.',
    treatmentSlug: 'sage-human-hair-wigs',
    image: IMAGES.wigAfter,
    imageAlt: 'Silk-base human hair system showing natural crown parting',
  },
  {
    number: '05',
    title: 'Hair Loss Care',
    description: '200x trichoscopy diagnostics with PRP, GFC & Exosomes.',
    treatmentSlug: 'prp-hair-restoration',
    image: IMAGES.trichology,
    imageAlt: 'Digital trichoscopy scalp diagnostic evaluation with specialist',
  },
];

export const ABOUT_SAGE_PILLARS: string[] = [
  'Personalized scalp mapping',
  'Natural hairline design',
  'Precision fitting suites',
  '100% Virgin Remy hair',
  'Private consultations',
  'Structured monthly care',
];

export const WHY_CHOOSE_SAGE: { title: string; description: string }[] = [
  {
    title: 'Solutions for men & women',
    description: 'Tailored crown, parting, and full-density designs for every thinning pattern.',
  },
  {
    title: 'Four private studios',
    description: 'Consistent standards across Anna Nagar, Kotturpuram, OMR, and Coimbatore.',
  },
  {
    title: 'Privacy-first suites',
    description: 'Enclosed private suites for confidential scalp mapping and fittings.',
  },
  {
    title: '200x scalp diagnostics',
    description: 'Digital curvature measurement and follicle imaging before any plan begins.',
  },
  {
    title: 'Daylight-ready realism',
    description: 'Lightweight breathable bases engineered to disappear in bright sunlight.',
  },
];

export const CUSTOMER_JOURNEY: CustomerJourneyStep[] = [
  {
    step: '01',
    title: 'Discover',
    description: 'Unhurried private consultation covering lifestyle, goals, and 200x scalp mapping.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Bespoke hairline drafting, shade calibration, and breathable base selection.',
  },
  {
    step: '03',
    title: 'Fit',
    description: 'Precision on-head sculpting and invisible daylight blending in an enclosed suite.',
  },
  {
    step: '04',
    title: 'Maintain',
    description: 'Structured monthly studio servicing, cleansing, and comfort refreshes.',
  },
];

export interface BeforeAfterCase {
  id: string;
  label: string;
  pillar: PillarType;
  treatmentSlug: string;
  title: string;
  subtitle: string;
  timeframe: string;
  baseType: string;
  hairType: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
  quote: string;
  clientAttribution: string;
}

export const BEFORE_AFTER_SHOWCASES: BeforeAfterCase[] = [
  {
    id: 'silk-base-wig',
    label: 'Silk-Base Wig',
    pillar: 'Hair Studio',
    treatmentSlug: 'sage-human-hair-wigs',
    title: 'Crown Thinning to Full Natural Volume',
    subtitle: 'Hand-knotted 100% Remy silk-base wig matched to natural crown density and wave.',
    timeframe: '2 Visits · Custom Shade Match',
    baseType: 'Breathable Double-Silk Base',
    hairType: '100% Virgin Remy (140% Density)',
    beforeImage: IMAGES.wigBefore,
    beforeAlt: 'Before Sage silk-base human hair wig fitting showing visible crown hair thinning',
    afterImage: IMAGES.wigAfter,
    afterAlt: 'After Sage silk-base human hair wig fitting showing full glossy natural waves and realistic parting',
    quote: 'Even in bright Chennai daylight, nobody can tell where my scalp ends and the silk base begins.',
    clientAttribution: 'Shruti Narayanan · Anna Nagar',
  },
  {
    id: 'lace-front-topper',
    label: 'Swiss-Lace Topper',
    pillar: 'Hair Studio',
    treatmentSlug: 'sage-human-hair-wigs',
    title: 'Widened Part to Invisible Hairline',
    subtitle: 'Ultra-sheer Swiss-lace crown topper micro-blended into existing lengths.',
    timeframe: '90 Min Fitting · Zero Adhesive',
    baseType: 'Swiss-Lace + Pressure-Free Clips',
    hairType: 'Single-Donor Human Hair (120%)',
    beforeImage: IMAGES.topperBefore,
    beforeAlt: 'Before hair topper placement showing widened front center parting and sparse crown density',
    afterImage: IMAGES.topperAfter,
    afterAlt: 'After Swiss-lace hair topper blending showing natural dense hairline and seamless color match',
    quote: 'I wear it to workouts and boardrooms with zero anxiety.',
    clientAttribution: 'Anjali Deshpande · Kotturpuram',
  },
  {
    id: 'keratin-scalp-pair',
    label: 'Scalp & Keratin',
    pillar: 'Hair Studio',
    treatmentSlug: 'keratin-silk-infusion',
    title: 'Frizzy Cuticles to Balanced Shine',
    subtitle: 'Clinical scalp detox paired with formaldehyde-free amino keratin smoothening.',
    timeframe: '1 Session · 18-Week Wear',
    baseType: 'Trichoscopy-Guided Seal',
    hairType: 'Amino-Peptide Complex',
    beforeImage: IMAGES.keratinBefore,
    beforeAlt: 'Before amino keratin smoothening showing coarse frizzy waves and dry hair cuticles in SKSage Hair Studio',
    afterImage: IMAGES.hairStudio,
    afterAlt: 'After amino keratin smoothening showing smooth glossy hair movement in SKSage Hair Studio',
    quote: 'My hair kept its natural bounce without turning flat.',
    clientAttribution: 'Nandini Subramanian · Chennai',
  },
  {
    id: 'laser-barrier-skin',
    label: 'Laser Pigment',
    pillar: 'Skin Clinic',
    treatmentSlug: 'laser-pigment-correction',
    title: 'Melasma Tone to Calm Luminosity',
    subtitle: 'Low-fluence Q-Switched 1064nm laser toning with peptide barrier recovery.',
    timeframe: '14 Weeks · 5 Sessions',
    baseType: 'Fitzpatrick III–V Calibrated Pulse',
    hairType: 'Barrier-First Ceramide Protocol',
    beforeImage: IMAGES.skinBefore,
    beforeAlt: 'Before Q-Switched laser pigment toning showing cheek melasma and post-acne hyperpigmentation',
    afterImage: IMAGES.clinicalFacial,
    afterAlt: 'After Q-Switched laser pigment protocol showing clear even-toned luminous skin at SKSage Skin Clinic',
    quote: 'Zero rebound darkening and minimal flush.',
    clientAttribution: 'Priya Venkatesh · Anna Nagar',
  },
];

export const TREATMENTS: Treatment[] = [
  {
    slug: 'hydrafacial-md-protocol',
    name: 'HydraFacial MD Barrier Protocol',
    pillar: 'Skin Clinic',
    category: 'Clinical Facial',
    summary: 'Medical vortex cleansing, painless extraction, and peptide hydration.',
    description:
      'A multi-step clinical resurfacing facial calibrated to your skin sensitivity. Patented vortex suction clears congested pores while infusing hyaluronic acid, antioxidants, and calming peptides.',
    duration: '60 min',
    downtime: 'Zero downtime',
    sessions: 'Monthly maintenance',
    image: IMAGES.clinicalFacial,
    imageAlt: 'HydraFacial MD medical-grade skin treatment suite at SKSage Skin Clinic',
    metaTitle: 'HydraFacial MD in Chennai | SKSage Skin Clinic',
    metaDescription:
      'Experience dermatologist-calibrated HydraFacial MD in Chennai at SKSage Skin Clinic for deep pore cleansing, hydration, and immediate clarity.',
    protocolSteps: [
      'Digital skin barrier & sebum assessment under polarized dermatoscope.',
      'Vortex lymphatic drainage and gentle lactic-glucosamine resurfacing.',
      'Targeted T-zone beta-hydroxy extraction with zero mechanical trauma.',
      'Custom antioxidant, peptide, and LED phototherapy barrier recovery.',
    ],
    idealFor: [
      'Dehydrated, dull, or urban-pollution fatigued skin',
      'Congested pores and mild comedonal acne',
      'Pre-event luminosity with zero peeling or redness',
    ],
    aftercare: [
      'Avoid direct midday sun and wear broad-spectrum SPF 50+ for 72 hours.',
      'Pause retinoids and exfoliating acids for 48 hours post-session.',
      'Use a gentle ceramide moisturizer on the evening of treatment.',
    ],
    featured: true,
  },
  {
    slug: 'scalp-detox-microtherapy',
    name: 'Clinical Scalp Detox & Follicle Therapy',
    pillar: 'Hair Studio',
    category: 'Scalp & Trichology',
    summary: '200x trichoscopy exfoliation, oxygen misting, and peptide follicle infusion.',
    description:
      'Healthy hair density starts with an uninflamed, balanced scalp microbiome. Our trichology team examines follicle openings under 200x magnification before delivering targeted enzymatic exfoliation and bio-active peptide serums.',
    duration: '75 min',
    downtime: 'Zero downtime',
    sessions: 'Every 3–4 weeks',
    image: IMAGES.scalpRitual,
    imageAlt: 'Botanical scalp renewal and follicle activator serums at SKSage Hair Studio',
    metaTitle: 'Scalp Detox & Follicle Therapy in Chennai | SKSage',
    metaDescription:
      'Targeted clinical scalp detox and trichology therapy in Chennai at SKSage Hair Studio to relieve flaking, oil imbalance, and early thinning.',
    protocolSteps: [
      '200x digital trichoscopy mapping of follicle density and sebum buildup.',
      'Salicylic-botanical pre-cleanse to dissolve oxidized sebum plugs.',
      'High-frequency oxygen misting and lymphatic cranial pressure release.',
      'Peptide and niacinamide follicle serum infusion with red LED therapy.',
    ],
    idealFor: [
      'Stubborn dandruff, seborrheic buildup, or scalp itching',
      'Stress-related shedding and flattened crown volume',
      'Preparation prior to PRP hair restoration sessions',
    ],
    aftercare: [
      'Avoid heavy dry shampoos or silicone styling sprays for 48 hours.',
      'Wash hair with lukewarm water using a sulfate-free pH-balanced cleanser.',
      'Continue prescribed topical peptide drops on alternate evenings.',
    ],
    featured: true,
  },
  {
    slug: 'laser-pigment-correction',
    name: 'Q-Switched Laser Pigment Correction',
    pillar: 'Skin Clinic',
    category: 'Laser Dermatology',
    summary: 'US-FDA nanosecond laser toning calibrated for melanin-rich Indian skin.',
    description:
      'Performed under dermatologist supervision, our Q-Switched Nd:YAG laser delivers ultra-short photoacoustic pulses that shatter excess dermal pigment without overheating surrounding tissue.',
    duration: '45 min',
    downtime: 'Minimal (2 hr flush)',
    sessions: '4–6 sessions, 3 weeks apart',
    image: IMAGES.laserSuite,
    imageAlt: 'Q-Switched medical laser dermatology suite at SKSage Skin Clinic',
    metaTitle: 'Laser Pigmentation Treatment in Chennai | SKSage',
    metaDescription:
      'Safe Q-Switched laser pigment correction for melasma, sun damage, and acne marks in Chennai at SKSage Skin Clinic.',
    protocolSteps: [
      'Wood’s lamp and Visia pigment depth evaluation by our dermatologist.',
      'Gentle cleansing and protective ocular shielding.',
      'Low-fluence Q-Switched 1064nm laser toning passes calibrated to skin phototype.',
      'Cooling centella hydrogel mask and physical zinc sunblock application.',
    ],
    idealFor: [
      'Post-inflammatory hyperpigmentation from past acne',
      'Solar lentigines, uneven cheek tone, and stubborn tanning',
      'Mixed epidermal-dermal melasma under medical maintenance',
    ],
    aftercare: [
      'Strict broad-spectrum SPF 50 PA++++ reapplication every 3 hours.',
      'Avoid saunas, steam rooms, and intense heat workouts for 24 hours.',
      'Pair with prescribed tyrosinase-inhibiting night serum after 72 hours.',
    ],
    featured: true,
  },
  {
    slug: 'keratin-silk-infusion',
    name: 'Formaldehyde-Free Keratin & Amino Smoothening',
    pillar: 'Hair Studio',
    category: 'Hair Restructuring',
    summary: 'Formaldehyde-free amino complex that tames frizz while keeping natural bounce.',
    description:
      'Unlike harsh chemical straighteners that break disulfide bonds permanently, our formaldehyde-free amino keratin infusion reinforces the hair cortex, cutting styling time in half.',
    duration: '150 min',
    downtime: 'Zero downtime',
    sessions: 'Lasts 16–20 weeks',
    image: IMAGES.hairStudio,
    imageAlt: 'Precision styling and keratin hair treatment at SKSage Hair Studio',
    metaTitle: 'Formaldehyde-Free Keratin Treatment in Chennai | SKSage',
    metaDescription:
      'Tame frizz safely with formaldehyde-free amino keratin smoothening at SKSage Hair Studio in Chennai. Natural movement and lasting shine.',
    protocolSteps: [
      'Porosity & elasticity strand test to adjust amino-protein ratio.',
      'Clarifying botanical wash to open cuticles evenly without stripping.',
      'Precision strand-by-strand keratin infusion and low-heat cuticle sealing.',
      'Bond-locking final rinse and architectural blow-dry finish.',
    ],
    idealFor: [
      'High-porosity, frizz-prone, or humidity-reactive hair',
      'Color-treated strands needing cuticle smoothing without flatness',
      'Clients seeking effortless air-dry manageability',
    ],
    aftercare: [
      'Use sodium-chloride-free and sulfate-free shampoo exclusively.',
      'Avoid tight elastic creases or clips for the first 48 hours.',
      'Apply a heat-protectant mist before thermal styling.',
    ],
    featured: true,
  },
  {
    slug: 'prp-hair-restoration',
    name: 'Autologous PRP Hair Restoration',
    pillar: 'Hair Studio',
    category: 'Medical Hair Restoration',
    summary: 'Double-spin platelet growth factors delivered to miniaturizing follicles.',
    description:
      'Conducted in a sterile clinical suite, our dermatologist isolates high-purity growth factors via closed-system centrifugation and delivers them gently to thinning zones to prolong the growth phase.',
    duration: '60 min',
    downtime: '24 hrs mild tenderness',
    sessions: '4–6 monthly sessions',
    image: IMAGES.trichology,
    imageAlt: 'Clinical hair restoration and digital trichoscopy evaluation at SKSage',
    metaTitle: 'PRP Hair Treatment in Chennai | SKSage Clinic',
    metaDescription:
      'Physician-performed autologous PRP hair restoration in Chennai at SKSage to slow thinning and strengthen hair shaft caliber.',
    protocolSteps: [
      'Baseline trichoscopy density count and medical suitability review.',
      'Topical anesthetic and sterile closed-system double-spin PRP preparation.',
      'Precision micro-droplet delivery across thinning crown or hairline zones.',
      'Soothing low-level laser light therapy to calm scalp redness.',
    ],
    idealFor: [
      'Early-to-moderate androgenetic thinning in men and women',
      'Post-partum or post-illness telogen effluvium recovery',
      'Strengthening grafts alongside topical medical regimens',
    ],
    aftercare: [
      'Avoid washing the scalp for 18–24 hours following treatment.',
      'Skip vigorous exercise, swimming, and alcohol on treatment day.',
      'Resume topical minoxidil or peptides 48 hours after your session.',
    ],
    featured: true,
  },
  {
    slug: 'clinical-chemical-peel',
    name: 'Dermatologist-Guided Chemical Peel',
    pillar: 'Skin Clinic',
    category: 'Acne & Renewal',
    summary: 'Mandelic, salicylic, or glycolic medical peels calibrated to refine texture.',
    description:
      'Each peel concentration and contact time is tailored in-clinic by our dermatologist based on your barrier resilience, addressing acne inflammation, clogged pores, and dull tone safely.',
    duration: '35 min',
    downtime: '2–4 days light flaking',
    sessions: '4 sessions, 2–3 weeks apart',
    image: IMAGES.skinClinic,
    imageAlt: 'Smooth renewed skin texture in clinical dermatology suite at SKSage Skin Clinic',
    metaTitle: 'Medical Chemical Peel in Chennai | SKSage Skin Clinic',
    metaDescription:
      'Customized mandelic, salicylic, and brightening chemical peels in Chennai by SKSage dermatologists for acne and pigmentation.',
    protocolSteps: [
      'Barrier integrity check and sensitive-area petroleum protection.',
      'Uniform medical-grade acid layering with continuous clinical monitoring.',
      'Precision neutralization and thermal spring mist cooling.',
      'Ceramide recovery balm and mineral sunscreen finish.',
    ],
    idealFor: [
      'Active inflammatory acne and post-acne dark marks',
      'Rough surface texture, enlarged pores, and dullness',
      'Sensitive skin requiring gentle mandelic brightening',
    ],
    aftercare: [
      'Never pick or peel flaking skin; keep hydrated with barrier cream.',
      'Avoid sun exposure and reapply mineral SPF every 3 hours.',
      'Pause actives (retinol, vitamin C, scrubs) for 5 days.',
    ],
    featured: true,
  },
  {
    slug: 'precision-cut-dimensional-color',
    name: 'Architectural Cut & Ammonia-Free Gloss Color',
    pillar: 'Hair Studio',
    category: 'Cut & Sage Color',
    summary: 'Bone-structure cut, extensions blending & bond-safe ammonia-free gloss.',
    description:
      'Our senior stylists map facial proportions and growth patterns before crafting a cut or custom hair extension blend that grows out gracefully with zero dry ends.',
    duration: '120 min',
    downtime: 'Zero downtime',
    sessions: 'Single Sage visit',
    image: IMAGES.hairExtensions,
    imageAlt: 'Seamless Remy hair extensions and glossy dimension at SKSage Hair Studio',
    metaTitle: 'Precision Haircut & Ammonia-Free Color in Chennai | SKSage',
    metaDescription:
      'Book an architectural haircut and ammonia-free bond-building gloss color at SKSage Hair Studio in Anna Nagar, Chennai.',
    protocolSteps: [
      'Lifestyle, bone-structure, and natural texture consultation.',
      'Dry-and-wet precision cutting for effortless day-to-day fall.',
      'Custom ammonia-free tone formulation with disulfide bond protection.',
      'Scalp massage rinse and signature soft-wave styling.',
    ],
    idealFor: [
      'Clients wanting low-maintenance dimensional color',
      'Fine or thick hair needing calibrated internal weight removal',
      'Covering greys gently without harsh root demarcation',
    ],
    aftercare: [
      'Wait 48 hours before first wash to allow gloss pigments to lock.',
      'Use UV-protective leave-in conditioner to prevent color oxidation.',
      'Schedule a 15-minute tone refresh at week 8.',
    ],
    featured: false,
  },
  {
    slug: 'acne-scar-microneedling',
    name: 'RF Microneedling & Barrier Repair',
    pillar: 'Skin Clinic',
    category: 'Collagen Remodeling',
    summary: 'Fractional RF micro-channels to remodel acne scars and refine pores.',
    description:
      'By delivering precise thermal energy into the reticular dermis while leaving the epidermis intact, RF microneedling stimulates new collagen remodeling with minimal recovery time.',
    duration: '75 min',
    downtime: '24–48 hrs mild redness',
    sessions: '3–4 sessions, 4–6 weeks apart',
    image: IMAGES.laserSuite,
    imageAlt: 'Clinical RF microneedling and laser suite at SKSage Skin Clinic',
    metaTitle: 'RF Microneedling for Acne Scars in Chennai | SKSage',
    metaDescription:
      'Remodel acne scars and refine skin texture safely with clinical RF Microneedling at SKSage Skin Clinic in Chennai.',
    protocolSteps: [
      '40-minute topical medical numbing for comfortable procedure tolerance.',
      'Single-use sterile gold-tipped micro-needle cartridge calibration.',
      'Multi-depth passes targeting rolling and boxcar scar tethering.',
      'Exosome-peptide cooling recovery serum and LED healing light.',
    ],
    idealFor: [
      'Atrophic rolling and boxcar acne scars',
      'Enlarged pores and early skin laxity along cheeks and jawline',
      'Safe collagen remodeling across Fitzpatrick III–V skin tones',
    ],
    aftercare: [
      'Use only sterile thermal mist and prescribed barrier ointment for 24 hours.',
      'Avoid makeup, gym sweating, and direct sun for 48 hours.',
      'Apply gentle mineral sunscreen starting morning after procedure.',
    ],
    featured: false,
  },
  {
    slug: 'sage-human-hair-wigs',
    name: 'Sage Silk-Base Hair Wigs & Lace Toppers',
    pillar: 'Hair Studio',
    category: 'Hair Systems & Wigs',
    summary: 'Custom-molded 100% Remy wigs & Swiss-lace toppers fitted in private suites.',
    description:
      'Crafted for thinning crowns, alopecia, or effortless volume without traction stress. Each silk-base wig or Swiss-lace topper is shade-calibrated and hand-cut on your head for an invisible hairline.',
    duration: '90 min fitting',
    downtime: 'Zero downtime',
    sessions: 'Immediate or 2-week custom',
    image: IMAGES.hairTexture,
    imageAlt: 'Master stylist blending a seamless silk-base human hair topper at SKSage Hair Studio',
    metaTitle: 'Sage Human Hair Wigs & Toppers in Chennai | SKSage',
    metaDescription:
      'Explore breathable silk-base human hair wigs and undetectable Swiss-lace toppers custom-fitted in private suites at SKSage Hair Studio, Chennai.',
    protocolSteps: [
      'Private cranial measurement, parting preference, and scalp comfort assessment.',
      'Under-natural-light Remy shade matching across undertones and wave texture.',
      'Custom silk-top or Swiss-lace density selection with pressure-free clips or medical tape.',
      'On-head precision haircut, face-framing layers, and home-wash care briefing.',
    ],
    idealFor: [
      'Widening center partings, female pattern thinning, or alopecia recovery',
      'Medical hair loss requiring breathable, non-irritating silk caps',
      'Instant non-surgical density while undergoing PRP or scalp therapy',
    ],
    aftercare: [
      'Wash every 12–15 wears using lukewarm water and sulfate-free hydrating cleanser.',
      'Air-dry on a ventilated canvas stand away from direct afternoon sunlight.',
      'Book complimentary studio steam-conditioning and clip tune-ups every 8 weeks.',
    ],
    featured: true,
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    name: 'Dr. Kavya Rao, MD',
    role: 'Medical Director & Lead Dermatologist',
    credentials: 'MBBS, MD Dermatology (AIIMS)',
    pillar: 'Skin Clinic',
    experience: '12+ Years',
    bio: 'Pigmentary disorders in South Asian skin, acne scar remodeling, and integrative trichology.',
    image: IMAGES.laserSuite,
    imageAlt: 'Dr. Kavya Rao clinical laser dermatology suite at SKSage',
  },
  {
    name: 'Siddharth Menon',
    role: 'Creative Director & Master Stylist',
    credentials: 'Vidal Sassoon London Alumnus',
    pillar: 'Hair Studio',
    experience: '14+ Years',
    bio: 'Architectural dry-cutting, custom hair system blending, and ammonia-free dimensional color.',
    image: IMAGES.hairPatch,
    imageAlt: 'Master hair system and architectural styling at SKSage Hair Studio',
  },
  {
    name: 'Dr. Ananya Deshmukh, DDVL',
    role: 'Consultant Dermatologist & Trichologist',
    credentials: 'MBBS, DDVL · Laser Aesthetics',
    pillar: 'Skin Clinic',
    experience: '9+ Years',
    bio: 'Laser toning, barrier-repair peels, and 200x diagnostic trichoscopy for female thinning.',
    image: IMAGES.trichology,
    imageAlt: 'Diagnostic trichoscopy and dermatology suite at SKSage',
  },
  {
    name: 'Meera Nair',
    role: 'Senior Scalp Therapist & Color Specialist',
    credentials: 'Certified Trichology Practitioner',
    pillar: 'Hair Studio',
    experience: '8+ Years',
    bio: 'Formaldehyde-free amino keratin rituals and restorative follicle detox therapies.',
    image: IMAGES.scalpRitual,
    imageAlt: 'Botanical scalp therapy and keratin care suite at SKSage Hair Studio',
  },
];

export const TRANSFORMATION_CASES: TransformationCase[] = [
  {
    id: 'case-melasma-laser',
    pillar: 'Skin Clinic',
    treatmentSlug: 'laser-pigment-correction',
    treatmentName: 'Q-Switched Laser Pigment Correction',
    outcomeHeadline: '78% visible reduction in cheek melasma & sun spots over 14 weeks',
    timeframe: '14 Weeks · 5 Sessions',
    clientName: 'Priya Venkatesh',
    clientContext: '34 · Architect, Anna Nagar',
    beforeSummary: 'Persistent bilateral cheek pigmentation worsened by sun exposure and harsh OTC bleaching creams.',
    protocolSummary: '5 low-fluence Q-Switched laser toning sessions paired with barrier-first ceramide and azelaic maintenance.',
    quote:
      'For the first time in six years I stepped out with only sunscreen and no concealer. Dr. Kavya explained every step and never rushed my skin barrier.',
    image: IMAGES.clinicalFacial,
    imageAlt: 'Before and after laser pigmentation treatment outcome at SKSage Skin Clinic',
  },
  {
    id: 'case-scalp-prp',
    pillar: 'Hair Studio',
    treatmentSlug: 'prp-hair-restoration',
    treatmentName: 'Scalp Detox + Autologous PRP Restoration',
    outcomeHeadline: 'Noticeable crown density recovery and 65% less daily shedding in 16 weeks',
    timeframe: '16 Weeks · 4 PRP + 2 Scalp Detox',
    clientName: 'Rohan Kulkarni',
    clientContext: '31 · Product Lead, Kotturpuram',
    beforeSummary: 'Diffuse crown thinning, flaky buildup, and heightened shedding after prolonged work stress.',
    protocolSummary: 'Started with Clinical Scalp Detox to clear follicle inflammation, followed by 4 autologous PRP sessions.',
    quote:
      'Having trichoscopy diagnostics and my haircut under the same roof made follow-through effortless. My barber noticed new baby growth by month three.',
    image: IMAGES.scalpRitual,
    imageAlt: 'Scalp detox and PRP hair density restoration protocol at SKSage Hair Studio',
  },
  {
    id: 'case-keratin-color',
    pillar: 'Hair Studio',
    treatmentSlug: 'keratin-silk-infusion',
    treatmentName: 'Amino Keratin + Architectural Cut',
    outcomeHeadline: 'Coastal frizz reduced for 18 weeks while preserving natural wave volume',
    timeframe: '1 Visit · 18-Week Wear',
    clientName: 'Nandini Subramanian',
    clientContext: '29 · Founder, OMR',
    beforeSummary: 'Heat-damaged, porous curls that frizzed within twenty minutes of stepping into Chennai coastal humidity.',
    protocolSummary: 'Formaldehyde-free amino keratin infusion calibrated at medium cuticle seal plus a layered dry-cut.',
    quote:
      'Previous keratin treatments made my hair pin-straight and lifeless. SKSage kept my natural bounce while cutting blow-dry time to ten minutes.',
    image: IMAGES.hairStudio,
    imageAlt: 'Frizz-free glossy hair movement after amino keratin smoothening at SKSage Hair Studio',
  },
  {
    id: 'case-acne-scar',
    pillar: 'Skin Clinic',
    treatmentSlug: 'acne-scar-microneedling',
    treatmentName: 'RF Microneedling & Barrier Protocol',
    outcomeHeadline: 'Smoother cheek scar depth and refined pores across 3 clinical sessions',
    timeframe: '18 Weeks · 3 Sessions',
    clientName: 'Aarav Chatterjee',
    clientContext: '27 · Software Engineer, Coimbatore',
    beforeSummary: 'Rolling cheek acne scars and post-inflammatory redness after clearing cystic acne.',
    protocolSummary: 'Alternating HydraFacial MD barrier prep with 3 physician-performed RF Microneedling sessions.',
    quote:
      'Downtime was barely two days of mild redness. The clinical hygiene and realistic timeline gave me total confidence.',
    image: IMAGES.skinClinic,
    imageAlt: 'Acne scar collagen remodeling protocol in clinical suite at SKSage Skin Clinic',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'swiss-lace-vs-silk-base-hair-patch-guide',
    title: 'Swiss-Lace vs Silk-Base Hair Patches: Comfort & Fit Guide',
    category: 'Hair Studio',
    publishedAt: 'November 04, 2026',
    readTime: '5 min read',
    author: 'SAGE Hair Studio Specialist Team',
    excerpt:
      'Compare breathable Swiss-lace and double silk-base hair patches—how base architecture, 100% Remy density, and coastal airflow create an invisible hairline.',
    metaDescription:
      'Complete guide to non-surgical hair patch bases, breathability, and monthly care at SAGE Hair Studio across Anna Nagar, Kotturpuram, OMR, and Coimbatore.',
    image: IMAGES.hairTexture,
    imageAlt: 'Natural-looking non-surgical hair patch parting and finish at SAGE Hair Studio Chennai',
    sections: [
      {
        heading: 'Choosing the Right Breathable Base for Chennai Humidity',
        paragraphs: [
          'Everyday comfort depends primarily on base architecture, ventilation, and crown coverage area. Ultra-breathable double silk bases and sheer Swiss-lace hairlines designed for coastal Chennai humidity are hand-knotted using 100% virgin Remy human hair.',
          'Rather than one-size-fits-all stock caps, SAGE maps the exact size of thinning zones during a free private consultation so every custom fit matches your natural contour and scalp sensitivity.',
        ],
      },
      {
        heading: 'Structured Maintenance & Daylight Realism',
        paragraphs: [
          'Routine monthly cleansing, bond or clip refreshes, and gentle steam conditioning keep the hairline crisp in bright sunlight and preserve lasting system comfort.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-choose-the-best-hair-replacement-clinic',
    title: 'How to Choose the Best Hair Replacement Clinic',
    category: 'Hair Studio',
    publishedAt: 'October 22, 2026',
    readTime: '6 min read',
    author: 'Siddharth Menon & Dr. Kavya Rao',
    excerpt:
      'From privacy-first suites and scalp mapping to natural daylight hairline checks, here is a five-point checklist before committing to any hair studio.',
    metaDescription:
      'Learn how to evaluate privacy, scalp diagnostics, base breathability, and fitting standards when choosing a hair replacement clinic.',
    image: IMAGES.scalpRitual,
    imageAlt: 'Private scalp evaluation and hair replacement consultation at SAGE Hair Studio',
    sections: [
      {
        heading: 'Look for Privacy-First Consultations & Scalp Mapping',
        paragraphs: [
          'Reputable studios never pressure you in open salon chairs. Expect an enclosed private consultation room, thorough scalp evaluation, and honest discussion comparing non-surgical hair systems with progressive hair loss solutions.',
          'At SAGE Hair Studio—established in 2011 with 15+ years of expertise and 10,000+ clients served—every fitting starts with exact template mapping so tension is zero and comfort lasts all day.',
        ],
      },
      {
        heading: 'Check Natural Daylight Blending & Ongoing Aftercare',
        paragraphs: [
          'Ask to inspect lace hairline transitions under natural light and confirm whether structured monthly maintenance is supported across studio branches in Anna Nagar, Kotturpuram, OMR, and Coimbatore.',
        ],
      },
    ],
  },
  {
    slug: 'hair-patch-vs-hair-transplant',
    title: 'Hair Patch vs Hair Transplant: Choosing the Right Path',
    category: 'Hair Studio',
    publishedAt: 'October 09, 2026',
    readTime: '5 min read',
    author: 'Dr. Ananya Deshmukh & SAGE Studio Desk',
    excerpt:
      'Compare recovery timelines, predictability of density, donor-area limits, and everyday lifestyle flexibility between non-surgical hair patches and surgical transplants.',
    metaDescription:
      'Detailed comparison of non-surgical hair patch vs hair transplant recovery, density, and suitability at SAGE Hair Studio Chennai.',
    image: IMAGES.hairStudio,
    imageAlt: 'precision non-surgical hair restoration finishing at SAGE Hair Studio',
    sections: [
      {
        heading: 'Immediate Density vs Surgical Waiting Timelines',
        paragraphs: [
          'Surgical hair transplants depend on adequate donor follicle density and take 9 to 12 months to reveal final fullness alongside medical healing downtime. Non-surgical hair patches and custom hair systems deliver calibrated, natural-looking volume within one precision fitting session with zero surgery.',
          'Many clients who want guaranteed coverage for meetings, weddings, or insufficient donor zones prefer breathable human hair systems paired with supportive scalp care.',
        ],
      },
      {
        heading: 'Why Combining Clinical Evaluation Helps You Decide',
        paragraphs: [
          'During your free consultation at SAGE, our specialists evaluate both follicle health and density expectations transparently so you can choose between hair loss therapies or custom non-surgical hair restoration with zero pressure.',
        ],
      },
    ],
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Is the initial consultation really free?',
    answer:
      'Yes. Enjoy a free, private one-on-one scalp or skin evaluation at Anna Nagar, Kotturpuram, OMR, or Coimbatore with zero obligation.',
  },
  {
    question: 'Do hair patches and systems look natural in sunlight?',
    answer:
      'Yes. Our Swiss-lace and silk-base systems use hand-knotted 100% Remy hair shade-matched and cut on your head for an invisible hairline.',
  },
  {
    question: 'What does monthly hair system care involve?',
    answer:
      'A quick monthly suite visit for deep scalp cleansing, bond or clip tune-ups, hydration conditioning, and edge trim blending.',
  },
  {
    question: 'Do you serve both men and women?',
    answer:
      'Yes. Since 2011 we have tailored hair replacement, patches, extensions, wigs, and medical skin care for over 10,000 men and women.',
  },
  {
    question: 'Can I combine hair and skin visits together?',
    answer:
      'Yes. Our concierge coordinates seamless back-to-back Hair Studio and Skin Clinic appointments across all four locations.',
  },
  {
    question: 'How do I book at any branch?',
    answer:
      'Reserve online in 30 seconds, call +91 98409 65555, or message our WhatsApp concierge for Chennai and Coimbatore.',
  },
];

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: 'testimonial-arun',
    clientName: 'Arun K.',
    clientContext: 'IT Consultant · Anna Nagar',
    verifiedBranch: 'Anna Nagar Flagship',
    pillar: 'Hair Studio',
    treatmentName: 'Hair Systems',
    treatmentSlug: 'sage-human-hair-wigs',
    outcomeMetric: 'Undetectable daylight hairline',
    beforeContext: 'Frontal thinning',
    rating: 5,
    quote: 'My hairline looks natural even in direct daylight. The consultation was detailed and effortless.',
    image: '/assets/services/C9353T01.JPG',
    imageAlt: 'Real SK Sage client with natural daylight non-surgical hair system result',
    imagePosition: 'object-[50%_38%]',
  },
  {
    id: 'testimonial-sharmila',
    clientName: 'Sharmila R.',
    clientContext: 'Entrepreneur · Coimbatore',
    verifiedBranch: 'Coimbatore Studio',
    pillar: 'Hair Studio',
    treatmentName: 'Hair Extensions & Density',
    treatmentSlug: 'precision-cut-dimensional-color',
    outcomeMetric: 'Seamless extension volume',
    beforeContext: 'Mid-length volume loss',
    rating: 5,
    quote: 'Their extension planning was deeply personalized—the result moves and feels just like my own hair.',
    image: '/assets/services/C9214T01.JPG',
    imageAlt: 'Real SK Sage client during personalized hair and skin suite consultation',
    imagePosition: 'object-[50%_28%]',
  },
  {
    id: 'testimonial-vignesh',
    clientName: 'Vignesh S.',
    clientContext: 'Sales Leader · OMR',
    verifiedBranch: 'OMR Studio',
    pillar: 'Hair Studio',
    treatmentName: 'Hair Replacement',
    treatmentSlug: 'sage-human-hair-wigs',
    outcomeMetric: 'Zero-downtime precision fitting',
    beforeContext: 'Crown thinning',
    rating: 5,
    quote: 'I needed a discreet, premium non-surgical solution. Handled professionally from fitting to follow-up.',
    image: '/assets/services/C9344T01.JPG',
    imageAlt: 'Master specialist blending a real non-surgical hair system at SK Sage Hair Studio',
    imagePosition: 'object-[50%_36%]',
  },
  {
    id: 'testimonial-nandita',
    clientName: 'Nandita P.',
    clientContext: 'Architect · Kotturpuram',
    verifiedBranch: 'Kotturpuram Studio',
    pillar: 'Skin Clinic',
    treatmentName: '3D Diagnostics & Scalp Care',
    treatmentSlug: 'scalp-detox-microtherapy',
    outcomeMetric: 'Zero-pressure private guidance',
    beforeContext: 'Widening part & sensitivity',
    rating: 5,
    quote: 'No pressure, just clear guidance in a private suite. The diagnostic clarity and care are exceptional.',
    image: '/assets/services/C9213T01.JPG',
    imageAlt: 'Real SK Sage private diagnostic consultation suite in Chennai',
    imagePosition: 'object-[50%_28%]',
  },
  {
    id: 'testimonial-divya',
    clientName: 'Divya M.',
    clientContext: 'Creative Director · Anna Nagar',
    verifiedBranch: 'Anna Nagar Flagship',
    pillar: 'Skin Clinic',
    treatmentName: 'HydraFacial MD',
    treatmentSlug: 'hydrafacial-clinical-glow',
    outcomeMetric: 'Instant glass-skin radiance',
    beforeContext: 'Dehydration & dullness',
    rating: 5,
    quote: 'My skin looked luminous right after the session with zero redness. Truly calm, doctor-supervised care.',
    image: '/assets/services/C9359T01.JPG',
    imageAlt: 'Real HydraFacial MD session performed inside SK Sage Skin Clinic',
    imagePosition: 'object-[50%_40%]',
  },
  {
    id: 'testimonial-karthik',
    clientName: 'Karthik V.',
    clientContext: 'Product Lead · OMR',
    verifiedBranch: 'OMR Clinic',
    pillar: 'Hair Studio',
    treatmentName: 'Seamless Hair Patch',
    treatmentSlug: 'sage-human-hair-wigs',
    outcomeMetric: 'Breathable coastal comfort',
    beforeContext: 'Localized crown thinning',
    rating: 5,
    quote: 'Completely private room, exact wave matching, and comfortable even through Chennai summers.',
    image: '/assets/services/C9265T01.JPG',
    imageAlt: 'Real bespoke hair patch blending at SK Sage Hair Studio',
    imagePosition: 'object-[50%_44%]',
  },
];

export type ServiceDiscipline = 'Skin Clinic' | 'Hair Studio' | 'Consultations & IV';

export interface ServiceItem {
  name: string;
  note?: string;
  linkedTreatmentSlug?: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  discipline: ServiceDiscipline;
  pillarTags: PillarType[];
  summary: string;
  services: ServiceItem[];
}

export const SERVICE_MENU: ServiceCategory[] = [
  {
    id: 'consultation',
    name: 'Consultation',
    discipline: 'Consultations & IV',
    pillarTags: ['Skin Clinic', 'Hair Studio'],
    summary:
      'One-on-one dermatology, trichology, and specialist diagnostic reviews prior to starting any clinical protocol.',
    services: [
      { name: 'Consultation', note: 'Comprehensive initial skin or hair assessment' },
      { name: 'Follow up Consultation', note: 'Progress evaluation & protocol titration' },
      {
        name: 'First Consultation with Dr. Vignesh Karthick (Miraj)',
        note: 'Senior specialist diagnostic & clinical planning session',
      },
    ],
  },
  {
    id: 'hydrafacials',
    name: 'Hydrafacials',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Multi-step medical vortex cleansing, pore extraction, and antioxidant peptide infusion across tiered hydration levels.',
    services: [
      { name: 'Hydrafacial Elite', linkedTreatmentSlug: 'hydrafacial-md-protocol' },
      { name: 'Hydrafacial Premium', linkedTreatmentSlug: 'hydrafacial-md-protocol' },
      { name: 'Hydrafacial Luxe', linkedTreatmentSlug: 'hydrafacial-md-protocol' },
      { name: 'Hydration Mask', note: 'Intensive barrier-soothing moisture seal' },
    ],
  },
  {
    id: 'medi-facials',
    name: 'Medi Facials',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Dermatologist-formulated corrective facials engineered for immediate event-ready clarity and cellular radiance.',
    services: [
      { name: 'Medifacial Elite' },
      { name: 'Medifacial Premium' },
      { name: 'Hollywood Facial', note: 'Signature red-carpet brightening protocol' },
      { name: 'Fire & Ice Facial', note: 'Thermal-cooling resurfacing treatment duo' },
    ],
  },
  {
    id: 'other-facials',
    name: 'Other Facials',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Targeted calming, acne-clearing, and full-body polishing rituals customized to skin tone and barrier sensitivity.',
    services: [
      { name: 'Acne Clear Facial' },
      { name: 'Instant Glow Facial' },
      { name: 'Face Polishing' },
      { name: 'Sun Repair Therapy' },
      { name: 'Body Polishing' },
      { name: 'Neck Polishing' },
      { name: 'Red Carpet Facial' },
    ],
  },
  {
    id: 'add-ons',
    name: 'Add Ons',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Targeted recovery boosters that pair cleanly with any signature facial, peel, or energy-based session.',
    services: [
      { name: 'Sheet Mask' },
      { name: 'Hydration Mask' },
      { name: 'LED Therapy', note: 'Medical photobiomodulation recovery light' },
    ],
  },
  {
    id: 'sage-exclusive',
    name: 'Sage Exclusive',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Signature SKSage Celebrity brightening protocols crafted for face, neck, lip, body, and delicate zones.',
    services: [
      { name: 'Celebrity Face' },
      { name: 'Celebrity Face and Neck' },
      { name: 'Celebrity Bright Body' },
      { name: 'Celebrity Lip' },
      { name: 'Celebrity - Hands and Legs' },
      { name: 'Celebrity Underarm' },
      { name: 'Celebrity Inner Thighs' },
    ],
  },
  {
    id: 'peels',
    name: 'Peels',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Calibrated medical-grade single and combination peels for pigment lifting, bridal glow, acne control, and delicate area renewal.',
    services: [
      { name: 'Party Glow Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Sun Repair Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Brightening Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Bridal Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Anti Aging Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Black Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Yellow Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Pumpkin Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Combination Peel - 1', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Combination Peel - 2', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Eye Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Lip Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Hands and Legs Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
      { name: 'Intimate Peel', linkedTreatmentSlug: 'clinical-chemical-peel' },
    ],
  },
  {
    id: 'skin-boosters',
    name: 'Skin Boosters',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Micro-droplet injectable hyaluronic acid hydration tailored by volume (1ml–4ml) for deep dermal bounce and fine-line smoothing.',
    services: [
      { name: 'Skin Boosters 1ml' },
      { name: 'Skin Boosters 2ml' },
      { name: 'Skin Boosters 3ml' },
      { name: 'Skin Boosters 4ml' },
    ],
  },
  {
    id: 'fillers-botox',
    name: 'Fillers / Botox',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Physician-administered neuromodulators and hyaluronic contouring focused on balanced, natural facial harmony.',
    services: [
      { name: 'Botox' },
      { name: 'Under Eye Filler' },
      { name: 'Lip Filler' },
    ],
  },
  {
    id: 'hifu',
    name: 'HIFU',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Non-surgical High-Intensity Focused Ultrasound lifting targeting deep structural layers along the face and neck.',
    services: [{ name: 'HIFU Full Face and Neck' }],
  },
  {
    id: 'endolift',
    name: 'Endolift',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Minimally invasive interstitial laser tightening for lower-face contour refinement and collagen remodeling.',
    services: [{ name: 'Endolift' }],
  },
  {
    id: 'keravive-for-hair',
    name: 'Keravive For Hair',
    discipline: 'Hair Studio',
    pillarTags: ['Hair Studio'],
    summary:
      'HydraFacial Keravive vortex scalp cleansing, exfoliation, and peptide infusion for healthier, fuller-looking hair.',
    services: [
      { name: 'Keravive Scalp', linkedTreatmentSlug: 'scalp-detox-microtherapy' },
      { name: 'Keravive Scalp PRO', linkedTreatmentSlug: 'scalp-detox-microtherapy' },
    ],
  },
  {
    id: 'exosomes',
    name: 'Exosomes',
    discipline: 'Hair Studio',
    pillarTags: ['Hair Studio', 'Skin Clinic'],
    summary:
      'Cell-signaling regenerative exosome protocols dedicated to scalp follicle reset and facial skin rejuvenation.',
    services: [
      { name: 'Exornew Scalp Reset (Scalp)', linkedTreatmentSlug: 'prp-hair-restoration' },
      { name: 'EXOrenew for Face' },
    ],
  },
  {
    id: 'gfc',
    name: 'GFC',
    discipline: 'Hair Studio',
    pillarTags: ['Hair Studio', 'Skin Clinic'],
    summary:
      'Autologous Growth Factor Concentrate therapies engineered to revitalize thinning follicles and stimulate dermal collagen.',
    services: [
      { name: 'Collagen Renew (GFC)', linkedTreatmentSlug: 'prp-hair-restoration' },
      { name: 'Revival Therapy (GFC)', linkedTreatmentSlug: 'prp-hair-restoration' },
    ],
  },
  {
    id: 'mnrf',
    name: 'MNRF',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Fractional Microneedling Radiofrequency protocols for acne scars, enlarged pores, neck tightening, and regenerative combination passes.',
    services: [
      { name: 'MNRF + Collagen Renew', linkedTreatmentSlug: 'acne-scar-microneedling' },
      { name: 'MNRF (Face and Neck)', linkedTreatmentSlug: 'acne-scar-microneedling' },
      { name: 'EXO-renew MNRF', linkedTreatmentSlug: 'acne-scar-microneedling' },
      { name: 'MNRF', linkedTreatmentSlug: 'acne-scar-microneedling' },
    ],
  },
  {
    id: 'mnrf-gfc-hair',
    name: 'MNRF + GFC For Hair',
    discipline: 'Hair Studio',
    pillarTags: ['Hair Studio'],
    summary:
      'Dual-modality scalp microneedling radiofrequency paired with concentrated growth factors to reactivate stubborn thinning zones.',
    services: [{ name: 'Scalp Reset (MNRF + GFC)', linkedTreatmentSlug: 'prp-hair-restoration' }],
  },
  {
    id: 'lhr',
    name: 'LHR',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'US-FDA cleared painless Laser Hair Reduction calibrated for Indian skin tones across full body and precision facial or body zones.',
    services: [
      { name: 'Full Body' },
      { name: 'Face LHR' },
      { name: 'Upper Lip' },
      { name: 'Lower Face and Upper Neck' },
      { name: 'Sideburns LHR' },
      { name: 'Forehead' },
      { name: 'Chin' },
      { name: 'Full Legs' },
      { name: 'Half Legs' },
      { name: 'Back / Half Back / Lower / Upper' },
      { name: 'Shoulders' },
      { name: 'Chest' },
      { name: 'Abdomen' },
      { name: 'Bikini' },
      { name: 'Underarms LHR' },
      { name: 'Arms Full' },
      { name: 'Arms Half' },
      { name: 'Ear LHR' },
      { name: 'Lower Lip LHR' },
    ],
  },
  {
    id: 'hair-infusions',
    name: 'Hair Infusions',
    discipline: 'Hair Studio',
    pillarTags: ['Hair Studio'],
    summary:
      'Targeted scalp and follicular nutrient infusion protocols to restore strand tensile strength and scalp hydration.',
    services: [{ name: 'Hair Restore Infusion', linkedTreatmentSlug: 'scalp-detox-microtherapy' }],
  },
  {
    id: 'iv-drip',
    name: 'IV Drip',
    discipline: 'Consultations & IV',
    pillarTags: ['Skin Clinic', 'Hair Studio'],
    summary:
      'Clinically monitored intravenous micronutrient, antioxidant, hair root, and metabolic recovery drips.',
    services: [
      { name: 'Lumiskin Infusion' },
      { name: 'Root Revival Drip' },
      { name: 'Detox Infusion' },
      { name: 'Zenergy Boost' },
      { name: 'After Party Detox' },
    ],
  },
  {
    id: 'injections',
    name: 'Injections',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic', 'Hair Studio'],
    summary:
      'Precision dermatologist-delivered intralesional therapies for localized keloids, alopecia patches, and nodular lesions.',
    services: [{ name: 'Intralesional Injections' }],
  },
  {
    id: 'tattoo-wart-removal',
    name: 'Tattoo / Wart Removal',
    discipline: 'Skin Clinic',
    pillarTags: ['Skin Clinic'],
    summary:
      'Targeted medical wart clearance and Q-Switched pigment tattoo removal performed safely under sterile protocols.',
    services: [
      { name: 'Wart Removal - 1 Wart', linkedTreatmentSlug: 'laser-pigment-correction' },
      { name: 'Tattoo Removal – 2 Spot Size', linkedTreatmentSlug: 'laser-pigment-correction' },
      { name: 'Podowart' },
    ],
  },
];


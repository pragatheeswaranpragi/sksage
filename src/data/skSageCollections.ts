import { IMAGES } from './clinicData';
import { ASSET_SERVICE_IMAGES } from './servicesCatalog';

export type ClinicCollectionId =
  | 'clinical-hair-restoration'
  | 'hair-transplantation'
  | 'skin-rejuvenation'
  | 'peels-pigmentation'
  | 'advanced-aesthetics'
  | 'laser-dermatology';

export interface CollectionTreatmentGroup {
  number: string;
  title: string;
  subtitle: string;
  items: {
    name: string;
    detail: string;
    bookingValue: string;
  }[];
}

export interface ClinicCollectionPageData {
  id: ClinicCollectionId;
  path: string;
  shortTitle: string;
  eyebrow: string;
  title: string;
  lead: string;
  heroImage: string;
  heroAlt: string;
  secondaryImage: string;
  secondaryAlt: string;
  philosophyHeading: string;
  philosophyBody: string;
  highlights: { value: string; label: string; tabular?: boolean }[];
  groups: CollectionTreatmentGroup[];
  journeySteps: { step: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  metaTitle: string;
  metaDescription: string;
}

export const BRAND_IDENTITY = {
  name: 'SK Sage',
  tagline: 'Where Expertise Meets Elegance.',
  heritage: 'Since 2011 · Chennai & Coimbatore',
  ctaPrimary: 'Book Your Consultation',
  ctaSubmit: 'Request My Consultation',
};

export const FOUR_STEP_STUDIO_EXPERIENCE = [
  {
    step: '01',
    title: 'Discover',
    description:
      'A private, unhurried one-on-one conversation in an enclosed suite covering lifestyle, hairline expectations, and gentle scalp mapping.',
  },
  {
    step: '02',
    title: 'Design',
    description:
      'Architectural template drafting, undertone and wave calibration in natural daylight, and breathable Swiss-lace or double-silk base selection.',
  },
  {
    step: '03',
    title: 'Fit',
    description:
      'Precision on-head sculpting, natural directional parting, and bespoke scissor blending so the hairline disappears in bright sunlight.',
  },
  {
    step: '04',
    title: 'Maintain',
    description:
      'Structured monthly studio servicing—deep scalp cleansing, bond or clip refreshes, and silk hydration across our four Tamil Nadu suites.',
  },
];

export interface CareByConcernItem {
  id: string;
  concern: string;
  headline: string;
  description: string;
  recommendedRoutes: { label: string; path: string }[];
  image: string;
  imageAlt: string;
}

export const CLINIC_CARE_BY_CONCERN: CareByConcernItem[] = [
  {
    id: 'hair-scalp',
    concern: 'Hair & Scalp',
    headline: 'Regenerative Follicle Science & Surgical Planning',
    description:
      'Whether addressing early shedding, progressive crown thinning, or planning permanent restoration, our doctors begin with 200x digital trichoscopy before prescribing PRP, GFC, QR 678, exosomes, or hair transplantation.',
    recommendedRoutes: [
      { label: 'Clinical Hair Restoration', path: '/clinical-hair-restoration' },
      { label: 'Hair Transplantation', path: '/hair-transplantation' },
    ],
    image: ASSET_SERVICE_IMAGES.scalpTrichoscopy,
    imageAlt: 'Live 200x digital trichoscopy scalp assessment at SK Sage Skin & Hair Clinic',
  },
  {
    id: 'skin-clarity',
    concern: 'Skin Clarity',
    headline: 'Barrier-First Radiance & Pigment Precision',
    description:
      'Tailored dermatological protocols calibrated specifically for melanin-rich Indian skin—combining HydraFacial MD, couture peels, and low-fluence laser toning without harsh rebound sensitivity.',
    recommendedRoutes: [
      { label: 'Skin Rejuvenation', path: '/skin-rejuvenation' },
      { label: 'Peels & Pigmentation', path: '/peels-pigmentation' },
    ],
    image: ASSET_SERVICE_IMAGES.hydrafacialSession,
    imageAlt: 'Clinical HydraFacial MD and barrier clarity therapy at SK Sage Skin & Hair Clinic',
  },
  {
    id: 'renewal',
    concern: 'Renewal & Lasers',
    headline: 'Cellular Remodeling & Medical Laser Dermatology',
    description:
      'US-FDA energy devices and physician-led dermatology targeting acne scarring, sun damage, unwanted hair reduction, and lasting dermal resilience with minimal downtime.',
    recommendedRoutes: [
      { label: 'Laser & Dermatology', path: '/laser-dermatology' },
      { label: 'Skin Rejuvenation', path: '/skin-rejuvenation' },
    ],
    image: ASSET_SERVICE_IMAGES.mnrfLaserPrecision,
    imageAlt: 'US-FDA medical laser toning procedure with eye protection at SK Sage Skin & Hair Clinic',
  },
  {
    id: 'aesthetic-refinement',
    concern: 'Aesthetic Refinement',
    headline: 'Subtle Facial Harmony, Lifting & Cellular Wellness',
    description:
      'Restrained, natural-looking injectable contouring, HIFU non-surgical lifting, MNRF collagen remodeling, body sculpting, and physician-monitored IV wellness infusions.',
    recommendedRoutes: [
      { label: 'Advanced Aesthetics', path: '/advanced-aesthetics' },
      { label: 'Skin Rejuvenation', path: '/skin-rejuvenation' },
    ],
    image: IMAGES.clinicalFacial,
    imageAlt: 'Refined blush and gold clinical aesthetic suite at SK Sage Skin & Hair Clinic',
  },
];

export const CLINIC_COLLECTIONS: Record<ClinicCollectionId, ClinicCollectionPageData> = {
  'clinical-hair-restoration': {
    id: 'clinical-hair-restoration',
    path: '/clinical-hair-restoration',
    shortTitle: 'Clinical Hair Restoration',
    eyebrow: 'SK Sage Skin & Hair Clinic · Trichology',
    title: 'Clinical Hair Restoration',
    lead: 'Doctor-led regenerative follicle therapies and medical scalp rejuvenation designed to slow thinning, calm inflammation, and strengthen natural hair caliber.',
    heroImage: ASSET_SERVICE_IMAGES.scalpPrpGoldPen,
    heroAlt: 'Doctor-supervised scalp microneedling and regenerative hair therapy at SK Sage Skin & Hair Clinic',
    secondaryImage: ASSET_SERVICE_IMAGES.scalpTrichoscopy,
    secondaryAlt: '200x digital trichoscopy follicle mapping screen at SK Sage',
    philosophyHeading: 'Measured Follicle Science Before Every Protocol',
    philosophyBody:
      'No two thinning patterns share the exact same root cause. Every restoration programme at SK Sage begins with 200x SIF Pro digital trichoscopy to measure follicular miniaturisation, scalp hydration, and shedding phase—pairing targeted biostimulators with restorative scalp care.',
    highlights: [
      { value: '200x', label: 'Digital trichoscopy mapping', tabular: true },
      { value: 'PRP · GFC · QR 678', label: 'Doctor-led biostimulation', tabular: false },
      { value: 'Exosomes', label: 'Next-generation cellular reset', tabular: false },
      { value: 'Zero Rush', label: 'Private medical suites', tabular: false },
    ],
    groups: [
      {
        number: '01',
        title: 'Advanced Hair Restoration Therapies',
        subtitle: 'Targeted biological stimulation to prolong the anagen growth cycle and improve strand density.',
        items: [
          {
            name: 'Hair Restore Infusion',
            detail: 'Concentrated follicular peptides, amino acids, and scalp micronutrients delivered directly to weakened roots.',
            bookingValue: 'service:Hair Restore Infusion',
          },
          {
            name: 'Autologous PRP & GFC Therapy',
            detail: 'Closed-system double-spin platelet plasma and acellular Growth Factor Concentrate (Collagen Renew & Revival Therapy).',
            bookingValue: 'service:Revival Therapy (GFC)',
          },
          {
            name: 'QR 678 Growth Factor Protocol',
            detail: 'Biomimetic polypeptide formulation clinically engineered for androgenetic thinning and post-stress hair fall.',
            bookingValue: 'service:QR 678 Hair Restoration',
          },
          {
            name: 'Exosome Scalp Reset (Exornew)',
            detail: 'High-potency cell-signaling exosomes targeting stubborn crown thinning and follicular inflammation.',
            bookingValue: 'service:Exornew Scalp Reset (Scalp)',
          },
        ],
      },
      {
        number: '02',
        title: 'Scalp Rejuvenation & SAGE Restoration Programmes',
        subtitle: 'Establishing a balanced, oxygenated scalp foundation for healthier, fuller-looking hair.',
        items: [
          {
            name: 'HydraFacial Keravive & Keravive PRO',
            detail: 'Patented vortex exfoliation, sebum clearance, and peptide saturation for dry, congested, or thinning scalps.',
            bookingValue: 'service:Keravive Scalp PRO',
          },
          {
            name: 'Scalp Microneedling & MNRF + GFC',
            detail: 'Precision thermal-free or radiofrequency micro-channels paired with concentrated growth factors to awaken dormant follicles.',
            bookingValue: 'service:Scalp Reset (MNRF + GFC)',
          },
          {
            name: 'SAGE Signature Restoration Programmes',
            detail: 'Multi-month doctor-monitored roadmaps combining trichoscopy checkpoints, biostimulation, and nutritional IV support.',
            bookingValue: 'service:SAGE Hair Restoration Programme',
          },
          {
            name: 'Root Revival IV Wellness Pairing',
            detail: 'Physician-guided biotin, zinc, and amino-acid intravenous support for systemic follicular nourishment.',
            bookingValue: 'service:Root Revival Drip',
          },
        ],
      },
    ],
    journeySteps: [
      {
        step: '01',
        title: '200x Trichoscopy',
        description: 'Baseline follicular density, shaft caliber, and scalp barrier imaging with our doctor.',
      },
      {
        step: '02',
        title: 'Personalised Modality',
        description: 'Clear clinical selection across PRP, GFC, QR 678, exosomes, Keravive, or combined staging.',
      },
      {
        step: '03',
        title: 'Sterile Suite Care',
        description: 'Comfortable, low-downtime sessions delivered in enclosed clinical treatment rooms.',
      },
      {
        step: '04',
        title: 'Tracked Progress',
        description: 'Scheduled 12-week microscopic reviews comparing density and shedding improvements.',
      },
    ],
    faqs: [
      {
        question: 'How do I know whether PRP, GFC, QR 678, or Exosomes is right for me?',
        answer:
          'Your consultation begins with 200x digital trichoscopy and a medical history review. Our dermatologist recommends the exact modality—or structured SAGE Restoration Programme—based on your follicle viability and stage of thinning.',
      },
      {
        question: 'Can clinical hair restoration be paired with Keravive scalp therapy?',
        answer:
          'Yes. Clearing oxidized sebum and inflammation with HydraFacial Keravive before or between growth-factor sessions often enhances scalp comfort and topical absorption.',
      },
      {
        question: 'When are visible density improvements typically noticed?',
        answer:
          'Reduced daily shedding is commonly observed within 6 to 8 weeks, while measurable thickening and crown coverage develop progressively over 12 to 20 weeks.',
      },
    ],
    metaTitle: 'Clinical Hair Restoration — PRP, GFC, QR 678 & Exosomes | SK Sage',
    metaDescription:
      'Doctor-led clinical hair restoration at SK Sage Skin & Hair Clinic: Hair Restore Infusion, PRP/GFC, QR 678, Exosomes, HydraFacial Keravive, and SAGE Restoration programmes.',
  },

  'hair-transplantation': {
    id: 'hair-transplantation',
    path: '/hair-transplantation',
    shortTitle: 'Hair Transplantation',
    eyebrow: 'SK Sage Skin & Hair Clinic · Surgical Restoration',
    title: 'Hair Transplantation',
    lead: 'Thoughtful, doctor-led surgical hair restoration anchored in natural hairline architecture, conservative donor preservation, and honest clinical planning.',
    heroImage: ASSET_SERVICE_IMAGES.surgicalSuiteB,
    heroAlt: 'Sterile surgical hair restoration and patient recovery suite at SK Sage Skin & Hair Clinic',
    secondaryImage: ASSET_SERVICE_IMAGES.surgicalSuiteA,
    secondaryAlt: 'Pre-surgical hairline and donor evaluation bay at SK Sage',
    philosophyHeading: 'Architectural Hairline Planning With Long-Term Integrity',
    philosophyBody:
      'A refined hair transplant should never look engineered or abrupt. Our surgical consultation evaluates donor reserve, age-appropriate hairline geometry, curl angle, and future progression—ensuring natural framing today and decades from now.',
    highlights: [
      { value: 'Doctor-Led', label: 'Surgical consultation & planning', tabular: false },
      { value: 'Donor-Safe', label: 'Conservative graft mapping', tabular: false },
      { value: 'Private', label: 'Dedicated recovery suite', tabular: false },
      { value: '12-Month', label: 'Guided post-op follow-up', tabular: true },
    ],
    groups: [
      {
        number: '01',
        title: 'Surgical Consultation & Architectural Planning',
        subtitle: 'Every surgical candidate undergoes an unhurried diagnostic evaluation before scheduling.',
        items: [
          {
            name: 'Donor Density & Follicular Mapping',
            detail: 'High-magnification assessment of occipital donor capacity, graft ratios, and safe extraction boundaries.',
            bookingValue: 'service:Hair Transplant Consultation',
          },
          {
            name: 'Natural Hairline Geometry Design',
            detail: 'Custom temporal and frontal hairline drafting calibrated to facial proportions, ethnicity, and natural growth angles.',
            bookingValue: 'service:Hair Transplant Consultation',
          },
          {
            name: 'Surgical vs. Non-Surgical Suitability Review',
            detail: 'Transparent guidance comparing transplantation, clinical medical restoration, and SK Sage Hair Studio bespoke systems.',
            bookingValue: 'service:Hair Transplant Consultation',
          },
        ],
      },
      {
        number: '02',
        title: 'Procedure Expectations & Guided Recovery',
        subtitle: 'Clear milestones from sterile procedure day through complete maturation.',
        items: [
          {
            name: 'Comfort-First Procedure Suite',
            detail: 'Performed under local anaesthesia in a hospital-grade sterile suite with dedicated patient recovery lounge.',
            bookingValue: 'service:Hair Transplant Consultation',
          },
          {
            name: 'Structured Post-Transplant Wash & Care',
            detail: 'Supervised first washes, saline care instructions, and gentle protective sleep protocols during week one.',
            bookingValue: 'service:Hair Transplant Consultation',
          },
          {
            name: 'Adjunctive Graft-Supportive PRP / GFC',
            detail: 'Optional post-operative regenerative sessions to nourish native hair and support optimal graft maturation.',
            bookingValue: 'service:Revival Therapy (GFC)',
          },
        ],
      },
    ],
    journeySteps: [
      {
        step: '01',
        title: 'Clinical Evaluation',
        description: 'Comprehensive scalp trichoscopy, medical suitability screening, and donor-zone estimation.',
      },
      {
        step: '02',
        title: 'Bespoke Blueprint',
        description: 'Agreed graft estimate, natural hairline contour, and realistic density expectations.',
      },
      {
        step: '03',
        title: 'Procedure Day',
        description: 'Calm, meticulous graft extraction and micro-slit placement in our private recovery suite.',
      },
      {
        step: '04',
        title: 'Growth Milestones',
        description: 'Guided follow-ups at weeks 2, 12, 24, and month 12 as full natural density matures.',
      },
    ],
    faqs: [
      {
        question: 'Am I a good candidate for a hair transplant or should I consider non-surgical options first?',
        answer:
          'Candidacy depends on donor density, stability of hair loss, and scalp health. Because SK Sage houses both a medical Hair Clinic and a Non-Surgical Hair Studio, our doctors give completely unbiased advice without pushing surgery if a non-surgical or medical plan suits you better.',
      },
      {
        question: 'How long does recovery take before I can return to desk work?',
        answer:
          'Most clients resume quiet desk work within 3 to 5 days. Visible redness and micro-crusting typically settle within 7 to 10 days with guided clinical washing.',
      },
      {
        question: 'When will I see the final transplanted hair results?',
        answer:
          'Transplanted follicles enter a natural resting phase before new growth emerges around months 3 to 4, thickening noticeably by month 6 and reaching mature density between 9 and 12 months.',
      },
    ],
    metaTitle: 'Hair Transplantation Consultation & Planning | SK Sage Skin & Hair Clinic',
    metaDescription:
      'Doctor-led surgical hair transplantation consultation, natural hairline planning, recovery expectations, and FAQs at SK Sage in Chennai & Coimbatore.',
  },

  'skin-rejuvenation': {
    id: 'skin-rejuvenation',
    path: '/skin-rejuvenation',
    shortTitle: 'Skin Rejuvenation',
    eyebrow: 'SK Sage Skin & Hair Clinic · Luminosity & Clarity',
    title: 'Skin Rejuvenation',
    lead: 'Clinical skin rituals designed for refined radiance—spanning the HydraFacial Collection, luxury medifacials, laser toning, acne clear care, and the signature SAGE Celebrity Collection.',
    heroImage: ASSET_SERVICE_IMAGES.hydrafacialSession,
    heroAlt: 'Luxury HydraFacial MD and medifacial skin rejuvenation session at SK Sage',
    secondaryImage: ASSET_SERVICE_IMAGES.ledBlueTherapy,
    secondaryAlt: 'Calm barrier hydration and LED phototherapy glow session at SK Sage',
    philosophyHeading: 'Elevated Clinical Facials Without Barrier Compromise',
    philosophyBody:
      'Conventional spa facials sit on the surface; aggressive peels strip delicate skin. Every rejuvenation ritual at SK Sage Skin & Hair Clinic pairs dermatologist-selected actives with medical vortex technology and photobiomodulation for lasting clarity.',
    highlights: [
      { value: 'HydraFacial MD', label: 'Elite · Premium · Luxe', tabular: false },
      { value: 'Celebrity Line', label: 'Signature SAGE brightening', tabular: false },
      { value: 'Zero Downtime', label: 'Event & bridal ready', tabular: false },
      { value: 'Indian Skin Safe', label: 'Fitzpatrick III–V calibrated', tabular: false },
    ],
    groups: [
      {
        number: '01',
        title: 'HydraFacial & Luxury Medifacial Collection',
        subtitle: 'Multi-step medical resurfacing, painless pore decongestion, and peptide saturation.',
        items: [
          {
            name: 'HydraFacial Collection (Elite · Premium · Luxe)',
            detail: 'Tiered medical vortex cleansing, gentle lymphatic drainage, targeted boosters, and hydrating barrier masks.',
            bookingValue: 'service:Hydrafacial Luxe',
          },
          {
            name: 'Luxury Medifacials (Elite · Premium · Hollywood · Fire & Ice)',
            detail: 'Corrective dermatologist-formulated facials crafted for red-carpet luminosity and thermal-cooling polish.',
            bookingValue: 'service:Hollywood Facial',
          },
          {
            name: 'Acne Clear & Barrier Balance Protocols',
            detail: 'Calming anti-inflammatory cleansing, decongesting botanical infusions, and antibacterial blue/red LED therapy.',
            bookingValue: 'service:Acne Clear Facial',
          },
          {
            name: 'Laser Toning & Sun Repair Therapy',
            detail: 'Gentle low-fluence laser revitalization to refine uneven cheek tone, dullness, and urban tanning.',
            bookingValue: 'service:Sun Repair Therapy',
          },
        ],
      },
      {
        number: '02',
        title: 'The SAGE Celebrity Collection',
        subtitle: 'Bespoke brightening and skin-polishing rituals tailored for face, bridal prep, and delicate body zones.',
        items: [
          {
            name: 'Celebrity Face & Celebrity Face and Neck',
            detail: 'Our signature multi-modality brightening ritual engineered for glass-like clarity and smooth photographic finish.',
            bookingValue: 'service:Celebrity Face and Neck',
          },
          {
            name: 'Celebrity Bright Body & Hands and Legs',
            detail: 'Full-spectrum gentle resurfacing and nourishing hydration for luminous, even-toned body skin.',
            bookingValue: 'service:Celebrity Bright Body',
          },
          {
            name: 'Celebrity Lip, Underarm & Inner Thighs',
            detail: 'Delicate-zone brightening care formulated for sensitive skin folds with zero irritation.',
            bookingValue: 'service:Celebrity Lip',
          },
        ],
      },
    ],
    journeySteps: [
      {
        step: '01',
        title: 'Skin Barrier Analysis',
        description: 'Evaluation of hydration, sensitivity, congestion, and pigment undertones before choosing actives.',
      },
      {
        step: '02',
        title: 'Curated Ritual',
        description: 'Selection from HydraFacial, Medifacial, Laser Toning, or the SAGE Celebrity Collection.',
      },
      {
        step: '03',
        title: 'Calm Clinical Delivery',
        description: 'Unhurried treatment paired with cooling masks and medical LED recovery light.',
      },
      {
        step: '04',
        title: 'Sustained Glow Plan',
        description: 'Simple home-care guidance and monthly maintenance cadence tailored to your calendar.',
      },
    ],
    faqs: [
      {
        question: 'How soon before a wedding or major event can I book a HydraFacial or Celebrity Facial?',
        answer:
          'HydraFacial MD and our Celebrity Face rituals carry zero downtime. We generally recommend scheduling 3 to 5 days prior to a major event so peak hydration and calm luminosity shine through.',
      },
      {
        question: 'Are the SAGE Celebrity Collection protocols suitable for sensitive or reactive skin?',
        answer:
          'Yes. Every step is calibrated by our clinical team based on your barrier resilience, using soothing ceramide and peptide recovery finishes.',
      },
    ],
    metaTitle: 'Skin Rejuvenation — HydraFacial, Medifacials & SAGE Celebrity Collection | SK Sage',
    metaDescription:
      'Discover SK Sage Skin Rejuvenation: HydraFacial Collection, luxury medifacials, laser toning, acne clear care, and the signature SAGE Celebrity Collection.',
  },

  'peels-pigmentation': {
    id: 'peels-pigmentation',
    path: '/peels-pigmentation',
    shortTitle: 'Peels & Pigmentation',
    eyebrow: 'SK Sage Skin & Hair Clinic · Pigment Precision',
    title: 'Peels & Pigmentation',
    lead: 'Our Couture Peel Collection, area-specific brightening peels, and a thoughtful, barrier-first medical approach to stubborn pigmentation and melasma.',
    heroImage: IMAGES.skinClinic,
    heroAlt: 'Dermatologist-guided couture chemical peel and pigment clarity care at SK Sage',
    secondaryImage: ASSET_SERVICE_IMAGES.mnrfLaserPrecision,
    secondaryAlt: 'Precision pigmentation laser and peel assessment at SK Sage Skin & Hair Clinic',
    philosophyHeading: 'A Thoughtful, Barrier-First Approach to Pigmentation',
    philosophyBody:
      'Melasma, sun spots, and post-acne marks in South Asian skin worsen when over-exfoliated. At SK Sage, our dermatologists pair calibrated acid concentrations with strict photoprotection and ceramide recovery to lift pigment progressively without triggering rebound darkening.',
    highlights: [
      { value: '14 Peels', label: 'Couture & area-specific menu', tabular: true },
      { value: 'Doctor-Calibrated', label: 'Exact contact & depth control', tabular: false },
      { value: 'Melasma-Safe', label: 'Zero harsh bleaching creams', tabular: false },
      { value: '2–3 Weeks', label: 'Structured spacing cadence', tabular: true },
    ],
    groups: [
      {
        number: '01',
        title: 'The Couture Peel Collection',
        subtitle: 'Medical-grade single and layered peels customised to your skin phototype and clarity goal.',
        items: [
          {
            name: 'Party Glow, Bridal & Brightening Peels',
            detail: 'Gentle radiance-lifting formulations refining surface dullness with minimal to zero visible peeling.',
            bookingValue: 'service:Bridal Peel',
          },
          {
            name: 'Sun Repair & Anti-Aging Peels',
            detail: 'Targeted alpha-hydroxy and antioxidant renewal for photo-aged texture, fine lines, and tanning.',
            bookingValue: 'service:Anti Aging Peel',
          },
          {
            name: 'Black Peel, Yellow Peel & Pumpkin Peel',
            detail: 'Dermatologist-monitored corrective resurfacing for active acne, congested pores, and resilient renewal.',
            bookingValue: 'service:Yellow Peel',
          },
          {
            name: 'Combination Peels (Level 1 & Level 2)',
            detail: 'Layered multi-acid formulations addressing mixed epidermal-dermal pigmentation and stubborn acne marks.',
            bookingValue: 'service:Combination Peel - 1',
          },
        ],
      },
      {
        number: '02',
        title: 'Area-Specific Peels & Pigment Management',
        subtitle: 'Precision formulations engineered for thin, high-sensitivity skin zones.',
        items: [
          {
            name: 'Under-Eye & Lip Brightening Peels',
            detail: 'Ultra-gentle lactic and arginine complexes targeting periorbital darkness and lip hyperpigmentation.',
            bookingValue: 'service:Eye Peel',
          },
          {
            name: 'Hands, Legs & Intimate Area Peels',
            detail: 'Safe, physician-supervised evening of stubborn friction or sun-induced pigmentation on body zones.',
            bookingValue: 'service:Hands and Legs Peel',
          },
          {
            name: 'Integrated Melasma & Pigment Roadmap',
            detail: 'Alternating gentle peels with Q-Switched laser toning and dermatologist-prescribed tyrosinase inhibitors.',
            bookingValue: 'service:Peels Consultation',
          },
        ],
      },
    ],
    journeySteps: [
      {
        step: '01',
        title: 'Pigment Depth Check',
        description: 'Clinical distinction between epidermal tan, post-acne PIH, and dermal melasma.',
      },
      {
        step: '02',
        title: 'Bespoke Formulation',
        description: 'Selection from our 14-peel couture menu calibrated to your barrier tolerance.',
      },
      {
        step: '03',
        title: 'Controlled Neutralisation',
        description: 'Measured application, soothing spring mist cooling, and ceramide recovery finish.',
      },
      {
        step: '04',
        title: 'Long-Term Protection',
        description: 'Simple SPF 50+ and night-care maintenance to keep tone even and calm.',
      },
    ],
    faqs: [
      {
        question: 'Will my skin peel heavily after a Couture Peel?',
        answer:
          'Not necessarily. Party Glow, Bridal, and Brightening peels deliver immediate smoothness with virtually zero flaking, while deeper corrective peels cause mild, manageable flaking for 2 to 4 days.',
      },
      {
        question: 'Can stubborn melasma be safely treated on deeper Indian skin tones?',
        answer:
          'Yes—with patience and barrier discipline. We avoid aggressive one-off resurfacing and instead combine gentle staged peels, low-fluence Q-Switched toning, and medical sun protection.',
      },
    ],
    metaTitle: 'Peels & Pigmentation — Couture Peels & Melasma Care | SK Sage Skin & Hair Clinic',
    metaDescription:
      'Explore SK Sage Couture Peels, area-specific eye/lip/body peels, and dermatologist-guided pigmentation & melasma care in Chennai and Coimbatore.',
  },

  'advanced-aesthetics': {
    id: 'advanced-aesthetics',
    path: '/advanced-aesthetics',
    shortTitle: 'Advanced Aesthetics',
    eyebrow: 'SK Sage Skin & Hair Clinic · Sculpting & Longevity',
    title: 'Advanced Aesthetics',
    lead: 'Subtle, physician-administered rejuvenation, facial sculpting, non-surgical lifting, body contouring, and restorative IV wellness infusions.',
    heroImage: IMAGES.clinicalFacial,
    heroAlt: 'Luxury medical aesthetics and facial sculpting suite at SK Sage Skin & Hair Clinic',
    secondaryImage: ASSET_SERVICE_IMAGES.surgicalSuiteB,
    secondaryAlt: 'Private medical aesthetic treatment suite at SK Sage',
    philosophyHeading: 'Restrained Refinement—Never Overdone',
    philosophyBody:
      'True aesthetic mastery preserves your natural expressions and facial identity. Our doctors focus on restoring deep dermal hydration, softening structural fatigue, and refining contour balance through micro-dosed, anatomically precise interventions.',
    highlights: [
      { value: 'MNRF + Boosters', label: 'Deep dermal remodeling', tabular: false },
      { value: 'HIFU · Endolift', label: 'Non-surgical lifting', tabular: false },
      { value: 'Botox · Fillers', label: 'Micro-dosed facial harmony', tabular: false },
      { value: 'IV Wellness', label: 'Monitored cellular infusions', tabular: false },
    ],
    groups: [
      {
        number: '01',
        title: 'Cellular Rejuvenation & Dermal Remodeling',
        subtitle: 'Rebuilding collagen architecture and deep skin bounce from within.',
        items: [
          {
            name: 'MNRF & Regenerative Combinations',
            detail: 'Fractional Microneedling Radiofrequency for Face & Neck, paired with Collagen Renew (GFC) or EXO-renew Exosomes.',
            bookingValue: 'service:MNRF + Collagen Renew',
          },
          {
            name: 'Hyaluronic Skin Boosters (1ml – 4ml)',
            detail: 'Micro-droplet dermal hydration restoring luminous elasticity, fine-line smoothness, and resilient skin quality.',
            bookingValue: 'service:Skin Boosters 2ml',
          },
          {
            name: 'EXOrenew Facial Cellular Therapy',
            detail: 'Regenerative exosome infusion accelerating collagen synthesis and post-procedure dermal recovery.',
            bookingValue: 'service:EXOrenew for Face',
          },
        ],
      },
      {
        number: '02',
        title: 'Facial Sculpting, Body Sculpting & Wellness Infusions',
        subtitle: 'Physician-performed lifting, proportion balancing, and intravenous vitality.',
        items: [
          {
            name: 'Botox & Dermal Fillers (Under-Eye · Lip · Contour)',
            detail: 'Conservative neuromodulators and hyaluronic contouring focused on refreshed, natural facial harmony.',
            bookingValue: 'service:Botox',
          },
          {
            name: 'HIFU Full Face & Neck & Endolift',
            detail: 'Non-surgical ultrasound and interstitial laser lifting targeting jawline definition and deeper structural laxity.',
            bookingValue: 'service:HIFU Full Face and Neck',
          },
          {
            name: 'Targeted Body Sculpting Protocols',
            detail: 'Non-invasive skin tightening and contour refinement plans customised during physician consultation.',
            bookingValue: 'service:Endolift',
          },
          {
            name: 'Wellness IV Infusions',
            detail: 'Clinically monitored Lumiskin, Root Revival, Detox, Zenergy Boost, and After Party Detox drips.',
            bookingValue: 'service:Lumiskin Infusion',
          },
        ],
      },
    ],
    journeySteps: [
      {
        step: '01',
        title: 'Anatomical Assessment',
        description: 'Full-face dynamic movement, volume balance, and skin-laxity evaluation with our doctor.',
      },
      {
        step: '02',
        title: 'Conservative Plan',
        description: 'Phased recommendation prioritising subtle, undetectable refinement over excess volume.',
      },
      {
        step: '03',
        title: 'Physician Delivery',
        description: 'Sterile, comfort-focused procedures using authenticated medical devices and injectables.',
      },
      {
        step: '04',
        title: 'Graceful Review',
        description: 'Dedicated two-week review to verify symmetry, comfort, and natural integration.',
      },
    ],
    faqs: [
      {
        question: 'Will Botox or dermal fillers make my face look stiff or noticeably altered?',
        answer:
          'Never. Our clinical philosophy favours conservative micro-dosing and structural support so friends notice you look well-rested and luminous—not treated.',
      },
      {
        question: 'How does HIFU compare with Endolift for jawline tightening?',
        answer:
          'HIFU delivers non-invasive focused ultrasound with zero downtime, while Endolift uses micro-optical interstitial laser energy for stronger lower-face tightening. Your doctor advises the ideal option based on tissue depth.',
      },
    ],
    metaTitle: 'Advanced Aesthetics — MNRF, Skin Boosters, Botox, HIFU & IV Wellness | SK Sage',
    metaDescription:
      'Physician-led Advanced Aesthetics at SK Sage: MNRF, Skin Boosters, Botox, Fillers, HIFU, Endolift, Body Sculpting, and Wellness IV Infusions.',
  },

  'laser-dermatology': {
    id: 'laser-dermatology',
    path: '/laser-dermatology',
    shortTitle: 'Laser & Dermatology',
    eyebrow: 'SK Sage Skin & Hair Clinic · Medical Devices & Care',
    title: 'Laser & Dermatology',
    lead: 'US-FDA painless laser hair reduction for full body and precision areas alongside senior dermatological consultations and targeted medical procedures.',
    heroImage: ASSET_SERVICE_IMAGES.mnrfLaserPrecision,
    heroAlt: 'US-FDA medical laser treatment room with protective eyewear at SK Sage Skin & Hair Clinic',
    secondaryImage: IMAGES.laserSuite,
    secondaryAlt: 'Clinical laser dermatology suite at SK Sage',
    philosophyHeading: 'Hospital-Grade Safety Calibrated for Indian Skin',
    philosophyBody:
      'Medical laser precision relies on accurate fluence calibration, integrated epidermal cooling, and physician oversight. From silky full-body laser hair reduction to targeted wart, mole, and tattoo clearance, every session follows strict sterilization protocols.',
    highlights: [
      { value: 'US-FDA', label: 'Diode & Q-Switched platforms', tabular: false },
      { value: '19 Zones', label: 'Full body & precision LHR', tabular: true },
      { value: 'Comfort-Cooled', label: 'Gentle sapphire chill tips', tabular: false },
      { value: 'MD Oversight', label: 'Clinical dermatology care', tabular: false },
    ],
    groups: [
      {
        number: '01',
        title: 'Laser Hair Reduction (Full Body & Precision Areas)',
        subtitle: 'Safe, progressive hair reduction engineered specifically for Fitzpatrick III–V skin tones.',
        items: [
          {
            name: 'Full Body & Core Body Zones',
            detail: 'Full Body, Full/Half Legs, Full/Half Arms, Underarms, Back, Chest, Shoulders, Abdomen, and Bikini.',
            bookingValue: 'service:Full Body',
          },
          {
            name: 'Precision Facial Areas',
            detail: 'Face LHR, Upper Lip, Lower Lip, Chin, Forehead, Sideburns, Ear, and Lower Face & Upper Neck.',
            bookingValue: 'service:Face LHR',
          },
        ],
      },
      {
        number: '02',
        title: 'Advanced Dermatological Consultations & Treatments',
        subtitle: 'Focused physician diagnosis and sterile outpatient skin procedures.',
        items: [
          {
            name: 'Senior Dermatological & Specialist Consultations',
            detail: 'Comprehensive initial & follow-up clinical reviews, including specialist sessions with Dr. Vignesh Karthick (Miraj).',
            bookingValue: 'service:First Consultation with Dr. Vignesh Karthick (Miraj)',
          },
          {
            name: 'Intralesional Medical Injections',
            detail: 'Precision dermatologist-administered therapies for keloids, localized alopecia patches, and stubborn nodules.',
            bookingValue: 'service:Intralesional Injections',
          },
          {
            name: 'Medical Wart & Q-Switched Tattoo Removal',
            detail: 'Sterile targeted clearance for warts (including Podowart protocols) and unwanted pigment tattoos.',
            bookingValue: 'service:Wart Removal - 1 Wart',
          },
        ],
      },
    ],
    journeySteps: [
      {
        step: '01',
        title: 'Phototype & Strand Check',
        description: 'Assessment of hair coarseness, hormonal factors, and skin tone to set safe energy parameters.',
      },
      {
        step: '02',
        title: 'Comfort Patch & Prep',
        description: 'Protective ocular shielding, cooling gel application, and chilled handpiece calibration.',
      },
      {
        step: '03',
        title: 'Precision Session',
        description: 'Uniform, methodical laser passes in a private room with soothing post-laser care.',
      },
      {
        step: '04',
        title: 'Structured Cadence',
        description: '6 to 8 sessions timed to your natural hair growth cycle for lasting smoothness.',
      },
    ],
    faqs: [
      {
        question: 'Is Laser Hair Reduction painful or unsafe for medium-to-deep Indian skin?',
        answer:
          'No. Our US-FDA laser platforms feature active contact cooling and wavelengths tailored for Indian skin tones, producing only a warm, comfortable sensation while protecting surrounding pigment.',
      },
      {
        question: 'How many sessions are typically needed for full-body or facial LHR?',
        answer:
          'Most body areas achieve substantial permanent reduction across 6 to 8 sessions spaced 4 to 6 weeks apart; hormonally sensitive facial zones may benefit from occasional maintenance touch-ups.',
      },
    ],
    metaTitle: 'Laser Hair Reduction & Clinical Dermatology | SK Sage Skin & Hair Clinic',
    metaDescription:
      'US-FDA painless full-body & precision Laser Hair Reduction plus senior dermatological consultations, intralesional care, and wart/tattoo removal at SK Sage.',
  },
};

export const CLINIC_COLLECTION_LIST: ClinicCollectionPageData[] = [
  CLINIC_COLLECTIONS['clinical-hair-restoration'],
  CLINIC_COLLECTIONS['hair-transplantation'],
  CLINIC_COLLECTIONS['skin-rejuvenation'],
  CLINIC_COLLECTIONS['peels-pigmentation'],
  CLINIC_COLLECTIONS['advanced-aesthetics'],
  CLINIC_COLLECTIONS['laser-dermatology'],
];

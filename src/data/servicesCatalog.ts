export const ASSET_SERVICE_IMAGES = {
  clinicExterior: '/assets/services/C9126T01.JPG',
  receptionLounge: '/assets/services/C9132T01.JPG',
  surgicalSuiteA: '/assets/services/C9143T01.JPG',
  surgicalSuiteB: '/assets/services/C9144T01.JPG',
  surgicalSuiteC: '/assets/services/C9145T01.JPG',
  studioMirrorSuite: '/assets/services/C9153T01.JPG',
  lightProbeMacro: '/assets/services/C9235T01.JPG',
  scalpTrichoscopy: '/assets/services/C9237T01.JPG',
  hairPatchBlend: '/assets/services/C9265T01.JPG',
  scalpInfusionPen: '/assets/services/C9305T01.JPG',
  scalpPrpGoldPen: '/assets/services/C9308T01.JPG',
  hairStrandCheck: '/assets/services/C9311T01.JPG',
  ledBlueTherapy: '/assets/services/C9326T01.JPG',
  ledGreenTherapy: '/assets/services/C9338T01.JPG',
  hairSystemStyling: '/assets/services/C9344T01.JPG',
  hairSystemResult: '/assets/services/C9353T01.JPG',
  laserToningSuite: '/assets/services/C9359T01.JPG',
  hydrafacialSession: '/assets/services/C9359T01.JPG',
  laserHairReduction: '/assets/services/C9441T01.JPG',
  mnrfLaserPrecision: '/assets/services/C9455T01.JPG',
  couturePeelMask: '/assets/services/C9456T01.JPG',
  facialRejuvenation: '/assets/services/C9502T01.JPG',
};

export const ASSET_SERVICE_POSITIONS: Record<keyof typeof ASSET_SERVICE_IMAGES, string> = {
  clinicExterior: 'object-[50%_48%]',
  receptionLounge: 'object-center',
  surgicalSuiteA: 'object-[50%_54%]',
  surgicalSuiteB: 'object-[58%_54%]',
  surgicalSuiteC: 'object-[50%_62%]',
  studioMirrorSuite: 'object-[50%_54%]',
  lightProbeMacro: 'object-[50%_46%]',
  scalpTrichoscopy: 'object-[50%_54%]',
  hairPatchBlend: 'object-[50%_46%]',
  scalpInfusionPen: 'object-[50%_46%]',
  scalpPrpGoldPen: 'object-[50%_46%]',
  hairStrandCheck: 'object-[50%_52%]',
  ledBlueTherapy: 'object-[50%_48%]',
  ledGreenTherapy: 'object-[50%_48%]',
  hairSystemStyling: 'object-[50%_38%]',
  hairSystemResult: 'object-[50%_42%]',
  laserToningSuite: 'object-[50%_44%]',
  hydrafacialSession: 'object-[50%_46%]',
  laserHairReduction: 'object-[50%_52%]',
  mnrfLaserPrecision: 'object-[50%_48%]',
  couturePeelMask: 'object-[50%_52%]',
  facialRejuvenation: 'object-center',
};

export type ServicePillarSlug =
  | 'hair-system'
  | 'hair-aesthetic'
  | 'skin-aesthetic'
  | 'hair-transplant';

export interface DedicatedServiceItem {
  slug: string;
  pillarSlug: ServicePillarSlug;
  path: string;
  name: string;
  shortLabel: string;
  tagline: string;
  summary: string;
  description: string;
  duration: string;
  downtime: string;
  sessions: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  highlights: string[];
  protocolSteps: string[];
  idealFor: string[];
  faqs: { question: string; answer: string }[];
  bookingService: string;
}

export interface ServicePillarConfig {
  number: string;
  slug: ServicePillarSlug;
  path: string;
  title: string;
  menuHeading: string;
  eyebrow: string;
  subtitle: string;
  overview: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  heroTitle: string;
  heroBullets: string[];
  metrics: { value: string; label: string }[];
  services: DedicatedServiceItem[];
}

export const SERVICE_PILLARS: ServicePillarConfig[] = [
  {
    number: '01',
    slug: 'hair-system',
    path: '/services/hair-system',
    title: 'Hair System',
    menuHeading: 'HAIR SYSTEM',
    eyebrow: 'Bespoke Non-Surgical Studio · Since 2011',
    subtitle:
      'Undetectable custom hair systems, breathable Swiss-lace hair patches, 100% Virgin Remy silk-base wigs, crown toppers, and extensions fitted in enclosed private suites.',
    overview:
      'Over 10,000 private transformations across Chennai and Coimbatore since 2011. Every piece is shade-matched in natural daylight, sculpted on-head, and engineered for coastal humidity with zero surgery.',
    image: ASSET_SERVICE_IMAGES.hairSystemResult,
    imageAlt: 'Natural daylight bespoke Hair System transformation at SK Sage Hair Studio',
    imagePosition: ASSET_SERVICE_POSITIONS.hairSystemResult,
    heroTitle: 'Bespoke Hair Systems in Chennai & Coimbatore',
    heroBullets: [
      'Instant Natural Fullness, Zero Surgery',
      '100% Virgin Remy & Breathable Swiss-Lace',
      '10,000+ Private Suite Fittings Since 2011',
    ],
    metrics: [
      { value: 'Since 2011', label: '10,000+ private fits' },
      { value: '100% Remy', label: 'Virgin human hair' },
      { value: '90 min', label: 'Zero-surgery fitting' },
    ],
    services: [
      {
        slug: 'non-surgical-hair-replacement',
        pillarSlug: 'hair-system',
        path: '/services/hair-system/non-surgical-hair-replacement',
        name: 'Non-Surgical Hair Replacement',
        shortLabel: 'Hair Replacement',
        tagline: 'Full architectural density with an invisible daylight hairline in 90 minutes.',
        summary:
          'Custom cranial template mapping paired with ultra-breathable bases and 100% Virgin Remy hair that moves, parts, and styles just like naturally growing hair.',
        description:
          'Ideal for advanced thinning or clients who prefer immediate, guaranteed density without surgery or medication. Fitted privately in enclosed rooms and tailored to your exact wave, density, and grey percentage.',
        duration: '90 min private fitting',
        downtime: 'None — walk out fully styled',
        sessions: 'Monthly 45-minute studio maintenance',
        image: ASSET_SERVICE_IMAGES.hairSystemResult,
        imageAlt: 'Natural daylight non-surgical hair replacement at SK Sage Hair Studio',
        imagePosition: ASSET_SERVICE_POSITIONS.hairSystemResult,
        highlights: [
          '100% enclosed private suites for complete discretion',
          'Breathable coastal-climate mesh & ultra-thin skin options',
          'Swim, workout, and style naturally in direct sunlight',
        ],
        protocolSteps: [
          'Discover: Private consultation covering density, hairline shape, and lifestyle.',
          'Design: Cranial template mapping and natural daylight shade & texture matching.',
          'Fit: Skin-safe medical bonding or clip fitting with master scissor blending.',
          'Maintain: Structured monthly studio cleanse, scalp refresh, and styling.',
        ],
        idealFor: [
          'Moderate-to-advanced crown or frontal hair loss',
          'Professionals wanting immediate, natural-looking fullness',
          'Clients unsuitable for or preferring to avoid surgery',
        ],
        faqs: [
          {
            question: 'Will anyone be able to detect the hairline in bright daylight?',
            answer:
              'Our Swiss-lace and graduated-density fronts mimic natural follicular emergence and are checked under natural daylight mirrors during blending.',
          },
        ],
        bookingService: 'service:Non-Surgical Hair Replacement',
      },
      {
        slug: 'seamless-hair-patches',
        pillarSlug: 'hair-system',
        path: '/services/hair-system/seamless-hair-patches',
        name: 'Seamless Breathable Hair Patches',
        shortLabel: 'Seamless Hair Patches',
        tagline: 'Featherlight localized crown & frontal coverage blended into your own hair.',
        summary:
          'Precision-sized double-silk and Swiss-lace hair patches engineered to integrate invisibly with your natural side and back hair for effortless everyday wear.',
        description:
          'When thinning is concentrated at the crown or front, a bespoke hair patch restores balanced volume without covering healthy growing sides—delivering airy comfort even in Chennai and Coimbatore summers.',
        duration: '75–90 min fitting',
        downtime: 'None',
        sessions: 'Refreshed every 3–5 weeks',
        image: ASSET_SERVICE_IMAGES.hairPatchBlend,
        imageAlt: 'Master specialist fitting a seamless hair patch in a private SK Sage suite',
        imagePosition: ASSET_SERVICE_POSITIONS.hairPatchBlend,
        highlights: [
          'Custom-cut to exact thinning zone dimensions',
          'Choice of gentle clip-on, tape, or breathable bond',
          'Featherlight ventilation designed for humid weather',
        ],
        protocolSteps: [
          'Accurate measurement of localized thinning zone.',
          'Exact texture, wave, and undertone match to surrounding growing hair.',
          'Secure, non-damaging attachment and layered perimeter blending.',
          'Care walkthrough and monthly servicing schedule.',
        ],
        idealFor: [
          'Localized crown thinning or receding frontal zones',
          'Men and women seeking targeted volume without full caps',
          'Active lifestyles requiring secure, breathable wear',
        ],
        faqs: [
          {
            question: 'Does a hair patch damage existing natural hair underneath?',
            answer:
              'No—when properly sized and maintained on schedule with skin-friendly adhesives or cushioned clips, your scalp stays clean and comfortable.',
          },
        ],
        bookingService: 'service:Seamless Hair Patches',
      },
      {
        slug: 'bespoke-hair-systems',
        pillarSlug: 'hair-system',
        path: '/services/hair-system/bespoke-hair-systems',
        name: 'Bespoke Hair Systems & Silk-Base Wigs',
        shortLabel: 'Bespoke Hair Systems & Wigs',
        tagline: 'Hand-knotted double-silk caps with lifelike scalp parting for men & women.',
        summary:
          'Luxury hand-tied 100% Virgin Remy hair systems and medical-grade silk-base wigs featuring realistic scalp-illusion parting and pressure-free all-day comfort.',
        description:
          'Crafted for alopecia, chemotherapy recovery, or effortless luxury density, our silk-base wigs hide every knot beneath a soft silk layer so the crown parting looks indistinguishable from natural skin.',
        duration: '90 min custom consultation & styling',
        downtime: 'None',
        sessions: 'Optional seasonal hydration & styling',
        image: ASSET_SERVICE_IMAGES.hairSystemStyling,
        imageAlt: 'Bespoke human hair system styling at SK Sage Hair Studio',
        imagePosition: ASSET_SERVICE_POSITIONS.hairSystemStyling,
        highlights: [
          'Hidden-knot double-silk crown mimics natural scalp',
          'Soft, pressure-free cap ideal for sensitive scalps',
          'Heat-stylable 100% cuticle-intact Virgin Remy hair',
        ],
        protocolSteps: [
          'Private cap-sizing and comfort assessment.',
          'Selection of hair length, density, and multi-tonal shade.',
          'Custom face-framing cut and natural parting personalisation.',
          'Home washing, silk-conditioning, and storage guidance.',
        ],
        idealFor: [
          'Women experiencing diffuse thinning, alopecia, or medical hair loss',
          'Clients seeking effortless daily elegance and zero styling stress',
          'Sensitive scalps needing feather-soft breathable interiors',
        ],
        faqs: [
          {
            question: 'Can I curl, straighten, or part my silk-base wig differently?',
            answer:
              'Yes—because we use 100% cuticle-intact Virgin Remy human hair with multi-directional knotting, you can change your parting and heat-style gently with protectant.',
          },
        ],
        bookingService: 'service:Bespoke Hair Systems & Silk Wigs',
      },
      {
        slug: 'swiss-lace-toppers',
        pillarSlug: 'hair-system',
        path: '/services/hair-system/swiss-lace-toppers',
        name: 'Invisible Swiss-Lace Crown Toppers',
        shortLabel: 'Swiss-Lace Hair Toppers',
        tagline: 'Clip-in weightless crown fullness for widening parts and sparse temples.',
        summary:
          'Ultra-lightweight silk and Swiss-lace crown toppers that clip gently into your existing hair in under 60 seconds for instant, natural crown lift and parting coverage.',
        description:
          'Loved by women noticing a widening central part or flat crown volume, our bespoke toppers blend directly into your own lengths with zero glue, zero tension, and instant morning confidence.',
        duration: '60 min custom match & blend',
        downtime: 'None',
        sessions: 'Self-wear daily — optional studio spa care',
        image: ASSET_SERVICE_IMAGES.studioMirrorSuite,
        imageAlt: 'Private consultation mirror suite for Swiss-lace toppers at SK Sage Hair Studio',
        imagePosition: ASSET_SERVICE_POSITIONS.studioMirrorSuite,
        highlights: [
          'Clips on securely in under a minute — zero adhesives',
          'Featherlight silicone-lined pressure-free micro-clips',
          'Custom colour-matched and cut to merge with your hair',
        ],
        protocolSteps: [
          'Crown coverage measurement and clip-placement check.',
          'Daylight shade and natural texture matching.',
          'Custom blending cut so lengths merge seamlessly.',
          'Hands-on practice clipping and styling in our private suite.',
        ],
        idealFor: [
          'Female pattern widening parting and flat crown density',
          'Post-partum thinning or grey-root coverage between visits',
          'Clients wanting removable, glue-free everyday fullness',
        ],
        faqs: [
          {
            question: 'Will the topper feel heavy or pull on my fine hair?',
            answer:
              'Not at all—our featherlight bases weigh only a few grams and use cushioned clips positioned on stronger surrounding hair.',
          },
        ],
        bookingService: 'service:Swiss-Lace Crown Toppers',
      },
      {
        slug: 'virgin-remy-extensions',
        pillarSlug: 'hair-system',
        path: '/services/hair-system/virgin-remy-extensions',
        name: '100% Virgin Remy Hair Extensions',
        shortLabel: 'Virgin Remy Extensions',
        tagline: 'Traction-safe length, bounce, and dimensional fullness with seamless movement.',
        summary:
          'Damage-free clip-in, micro-ring, and tape-in 100% Virgin Remy extensions shade-matched and architecturally layered for natural flow and bounce.',
        description:
          'Whether adding subtle side-volume or bridal length, our extension specialists prioritise natural follicle safety—selecting lightweight, tangle-free Virgin Remy strands tailored to your hair’s exact weight and sheen.',
        duration: '90–120 min studio session',
        downtime: 'None',
        sessions: 'Re-positioning every 6–8 weeks for semi-permanent sets',
        image: ASSET_SERVICE_IMAGES.hairStrandCheck,
        imageAlt: 'Virgin Remy hair extensions matching and styling at SK Sage Hair Studio',
        imagePosition: ASSET_SERVICE_POSITIONS.hairStrandCheck,
        highlights: [
          'Cuticle-aligned 100% Virgin Remy hair — zero tangling',
          'Traction-safe weight distribution protects natural roots',
          'Clip-in, micro-ring & ultra-flat tape options',
        ],
        protocolSteps: [
          'Density and natural hair-strength consultation.',
          'Exact length, undertone, and wave matching.',
          'Gentle tension-free installation and seamless layering.',
          'Brushing, washing, and styling guidance.',
        ],
        idealFor: [
          'Adding luxurious length and mid-to-end thickness',
          'Bridal, editorial, and milestone occasion styling',
          'Clients wanting dimensional highlights without chemical bleach',
        ],
        faqs: [
          {
            question: 'Can Virgin Remy extensions be washed and heat-styled?',
            answer:
              'Yes—treat them gently with sulfate-free care and heat protectant, just like your natural hair.',
          },
        ],
        bookingService: 'service:Virgin Remy Hair Extensions',
      },
    ],
  },
  {
    number: '02',
    slug: 'hair-aesthetic',
    path: '/services/hair-aesthetic',
    title: 'Hair Aesthetic',
    menuHeading: 'HAIR AESTHETIC',
    eyebrow: 'Regenerative Trichology & Scalp Care',
    subtitle:
      'Doctor-led follicular biostimulation, scalp cellular renewal, and root-revival protocols calibrated through 200x digital trichoscopy.',
    overview:
      'Designed for early thinning, seasonal shedding, scalp buildup, and weakened hair caliber. Every Hair Aesthetic protocol pairs diagnostic scalp mapping with gentle, evidence-backed regenerative therapies.',
    image: ASSET_SERVICE_IMAGES.scalpTrichoscopy,
    imageAlt: '200x digital scalp trichoscopy and Hair Aesthetic evaluation at SK Sage',
    imagePosition: ASSET_SERVICE_POSITIONS.scalpTrichoscopy,
    heroTitle: 'Hair Aesthetic Treatments in Chennai & Coimbatore',
    heroBullets: [
      '200x Digital Trichoscopy Mapping',
      'Doctor-Supervised PRP, GFC & Exosomes',
      'Zero Surgical Downtime',
    ],
    metrics: [
      { value: '200x', label: 'Digital trichoscopy' },
      { value: '45–60 min', label: 'Private suite session' },
      { value: 'Zero Downtime', label: 'Same-day return' },
    ],
    services: [
      {
        slug: 'root-revival-therapy',
        pillarSlug: 'hair-aesthetic',
        path: '/services/hair-aesthetic/root-revival-therapy',
        name: 'Root Revival Therapy (PRP & GFC)',
        shortLabel: 'Root Revival Therapy',
        tagline: 'Autologous platelet & acellular growth-factor follicular revitalisation.',
        summary:
          'Concentrated platelet-rich plasma and acellular Growth Factor Concentrate delivered precisely to miniaturising scalp zones to calm shedding and strengthen strand density.',
        description:
          'Using closed-system centrifugation and physician-guided micro-delivery, Root Revival Therapy nourishes dormant hair bulbs without surgical downtime. Protocols are paced across 4–6 monthly visits with measurable trichoscopy density tracking.',
        duration: '50–60 min',
        downtime: 'Minimal (mild scalp warmth for 12–24 hrs)',
        sessions: '4–6 monthly sessions',
        image: ASSET_SERVICE_IMAGES.scalpPrpGoldPen,
        imageAlt: 'Root Revival PRP and GFC hair therapy suite at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.scalpPrpGoldPen,
        highlights: [
          'Closed-system sterile PRP & acellular GFC preparation',
          'Targeted crown, temple, and parting density focus',
          'Doctor-supervised comfort protocols & LED recovery',
        ],
        protocolSteps: [
          '200x digital trichoscopy baseline mapping of follicle density and shaft thickness.',
          'Closed-system preparation of high-purity autologous growth factors.',
          'Precision micro-infusion into targeted thinning zones with topical numbing comfort.',
          'Post-session soothing red LED phototherapy and home scalp serum guidance.',
        ],
        idealFor: [
          'Early-to-moderate male and female pattern thinning',
          'Post-partum, stress, or nutritional hair shedding',
          'Supporting long-term density alongside hair transplantation',
        ],
        faqs: [
          {
            question: 'When do visible improvements typically begin?',
            answer:
              'Most clients notice reduced shedding within 4–6 weeks, with fuller caliber and baby-hair density building steadily between sessions 3 and 6.',
          },
          {
            question: 'Can I wash my hair the next day?',
            answer:
              'Yes—we advise waiting 18–24 hours before a gentle sulfate-free wash so the growth factors remain undisturbed.',
          },
        ],
        bookingService: 'service:Root Revival Therapy (PRP & GFC)',
      },
      {
        slug: 'scalp-reset-therapy',
        pillarSlug: 'hair-aesthetic',
        path: '/services/hair-aesthetic/scalp-reset-therapy',
        name: 'Scalp Reset Therapy (Keravive & Detox)',
        shortLabel: 'Scalp Reset Therapy',
        tagline: 'Vortex follicular cleansing, lymphatic hydration, and barrier recalibration.',
        summary:
          'Patented HydraFacial Keravive vortex exfoliation and peptide-rich hydration that clears congested follicles, soothes flaking, and restores a healthy scalp microbiome.',
        description:
          'Coastal humidity, styling residue, and sebum oxidation silently suffocate healthy hair follicles. Scalp Reset Therapy deeply purifies the scalp surface while infusing biomimetic peptides to encourage stronger, glossier hair growth.',
        duration: '60 min',
        downtime: 'None — leave with a fresh, weightless scalp',
        sessions: 'Every 3–4 weeks',
        image: ASSET_SERVICE_IMAGES.scalpTrichoscopy,
        imageAlt: 'Scalp Reset Therapy and digital trichoscopy at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.scalpTrichoscopy,
        highlights: [
          'Gentle vortex suction clears oxidized sebum & buildup',
          'Peptide complex infusion supports follicular circulation',
          'Ideal stand-alone ritual or pre-PRP scalp preparation',
        ],
        protocolSteps: [
          'Digital scalp inspection to identify dryness, sebum congestion, or sensitivity.',
          'Vortex deep-cleansing pass to gently unclog hair follicle openings.',
          'Concentrated peptide & growth-factor hydration infusion across the scalp.',
          'Relaxing red LED light finish and daily take-home scalp spray.',
        ],
        idealFor: [
          'Oily, flaky, itchy, or buildup-prone scalps',
          'Dull, limp hair lacking natural root lift',
          'Pre-conditioning before regenerative hair restoration sessions',
        ],
        faqs: [
          {
            question: 'Is Scalp Reset Therapy suitable for sensitive or dandruff-prone scalps?',
            answer:
              'Yes—our clinicians tailor the suction intensity and soothing botanical/peptide infusions specifically for sensitive or reactive scalps.',
          },
        ],
        bookingService: 'service:Scalp Reset Therapy (Keravive)',
      },
      {
        slug: 'exorenew-scalp-reset',
        pillarSlug: 'hair-aesthetic',
        path: '/services/hair-aesthetic/exorenew-scalp-reset',
        name: 'Exorenew & QR 678 Scalp Reset',
        shortLabel: 'Exorenew Scalp Reset',
        tagline: 'Next-generation exosome cell signalling & biomimetic QR 678 peptides.',
        summary:
          'High-potency cell-free exosomes and targeted QR 678 polypeptide complexes designed for stubborn crown miniaturisation and advanced non-surgical follicle support.',
        description:
          'When conventional serums plateau, Exorenew Scalp Reset delivers bio-identical signalling peptides directly to the dermal papilla—calming micro-inflammation while extending the active anagen growth phase.',
        duration: '50 min',
        downtime: 'Minimal (no strenuous gym for 24 hrs)',
        sessions: '4–6 sessions, spaced 3–4 weeks apart',
        image: ASSET_SERVICE_IMAGES.scalpInfusionPen,
        imageAlt: 'Exorenew Exosome and QR 678 scalp therapy at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.scalpInfusionPen,
        highlights: [
          'Cell-free exosome & patented QR 678 biomimetic formulation',
          'Zero blood draw required — gentle, quick clinical visit',
          'Calms follicular micro-inflammation and revitalises thinning zones',
        ],
        protocolSteps: [
          'Doctor evaluation and 200x trichoscopy zone photography.',
          'Scalp preparation and micro-channeling for optimal dermal absorption.',
          'Precision delivery of Exorenew exosome or QR 678 polypeptide complex.',
          'Low-level phototherapy finish and 4-week progress check.',
        ],
        idealFor: [
          'Persistent crown or widening-part thinning',
          'Clients preferring a blood-draw-free regenerative alternative',
          'Post-illness or stubborn telogen effluvium recovery',
        ],
        faqs: [
          {
            question: 'How does Exorenew differ from PRP?',
            answer:
              'Exorenew uses concentrated cell-free signalling complexes and requires no blood draw, making it consistent in potency and ideal for clients wanting an advanced or needle-minimal protocol.',
          },
        ],
        bookingService: 'service:Exorenew Scalp Reset',
      },
      {
        slug: 'hair-restore-infusion',
        pillarSlug: 'hair-aesthetic',
        path: '/services/hair-aesthetic/hair-restore-infusion',
        name: 'Hair Restore Infusion & Mesotherapy',
        shortLabel: 'Hair Restore Infusion',
        tagline: 'Targeted amino-acid, biotin, and peptide micro-nourishment.',
        summary:
          'Custom-blended vitamin, mineral, and peptide micro-infusions designed to fortify brittle shafts, rebalance scalp hydration, and reduce daily breakage.',
        description:
          'Tailored after a detailed nutritional and trichological review, Hair Restore Infusion replenishes localized follicular micronutrients while improving scalp micro-circulation.',
        duration: '45 min',
        downtime: 'None',
        sessions: '6 sessions (bi-weekly or monthly)',
        image: ASSET_SERVICE_IMAGES.hairStrandCheck,
        imageAlt: 'Glossy revitalised hair texture after Hair Restore Infusion at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.hairStrandCheck,
        highlights: [
          'Bespoke micronutrient & peptide cocktail per scalp type',
          'Quick 45-minute lunchtime clinical visit',
          'Pairs seamlessly with home trichology maintenance',
        ],
        protocolSteps: [
          'Trichology assessment and shedding-history consultation.',
          'Gentle purifying scalp cleanse prior to micro-infusion.',
          'Even micro-delivery of targeted peptides, vitamins, and amino acids.',
          'Soothing cooling mist and customised home-care routine.',
        ],
        idealFor: [
          'Early seasonal shedding and reduced hair shine',
          'Chemically or heat-stressed thinning hair',
          'Ongoing maintenance between GFC or Exorenew programmes',
        ],
        faqs: [
          {
            question: 'Is Hair Restore Infusion comfortable?',
            answer:
              'Yes—it is a gentle, well-tolerated protocol with minimal discomfort and zero social downtime.',
          },
        ],
        bookingService: 'service:Hair Restore Infusion',
      },
    ],
  },
  {
    number: '03',
    slug: 'skin-aesthetic',
    path: '/services/skin-aesthetic',
    title: 'Skin Aesthetic',
    menuHeading: 'SKIN AESTHETIC',
    eyebrow: 'Clinical Dermatology, Aesthetics & Lasers',
    subtitle:
      'Barrier-first dermatology, luxury medifacials, couture peels, US-FDA medical lasers, and restrained facial rejuvenation tailored for Indian skin tones.',
    overview:
      'Every Skin Aesthetic protocol is overseen by MD & DDVL dermatologists who prioritise skin-barrier health first—delivering luminous clarity, pigment precision, collagen renewal, and subtle facial harmony without over-treatment.',
    image: ASSET_SERVICE_IMAGES.mnrfLaserPrecision,
    imageAlt: 'Precision Skin Aesthetic laser and dermatological care at SK Sage',
    imagePosition: ASSET_SERVICE_POSITIONS.mnrfLaserPrecision,
    heroTitle: 'Skin Aesthetic & Dermatology Treatments in Chennai',
    heroBullets: [
      'Instant Glow, Zero Downtime Options',
      'US-FDA Approved Clinical Technology',
      'MD & DDVL Dermatologist Approved',
    ],
    metrics: [
      { value: 'MD & DDVL', label: 'Doctor-led protocols' },
      { value: 'US-FDA', label: 'Calibrated skin lasers' },
      { value: 'Indian Skin', label: 'Barrier-safe parameters' },
    ],
    services: [
      {
        slug: 'hydrafacial-md',
        pillarSlug: 'skin-aesthetic',
        path: '/services/skin-aesthetic/hydrafacial-md',
        name: 'HydraFacial MD & Medifacials',
        shortLabel: 'HydraFacial & Medifacials',
        tagline: 'Instant glass-skin hydration, painless extraction & antioxidant glow.',
        summary:
          'Multi-step Vortex-Fusion resurfacing, gentle pore decongestion, customised booster serums, and LED light therapy for immediate red-carpet luminosity.',
        description:
          'Unlike abrasive salon facials, HydraFacial MD and our SAGE Celebrity Medifacials respect the lipid barrier while deeply clearing congestion, softening fine dehydration lines, and restoring supple radiance in one tranquil session.',
        duration: '60 min',
        downtime: 'None — immediate event-ready glow',
        sessions: 'Monthly maintenance or pre-event',
        image: ASSET_SERVICE_IMAGES.hydrafacialSession,
        imageAlt: 'HydraFacial MD and clinical medifacial treatment at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.hydrafacialSession,
        highlights: [
          'Instant Glow, Zero Downtime',
          'US-FDA Approved Vortex-Fusion Technology',
          'Dermatologist Approved for Indian Skin',
        ],
        protocolSteps: [
          'Dermatologist skin-barrier assessment and booster selection.',
          'Lymphatic drainage and gentle HydraPeel resurfacing pass.',
          'Automated painless pore extraction and hyaluronic peptide infusion.',
          'Restorative LED phototherapy and protective barrier finish.',
        ],
        idealFor: [
          'Dullness, dehydration, enlarged pores, and uneven texture',
          'Bridal and milestone event skin preparation',
          'Monthly barrier maintenance for all Indian skin types',
        ],
        faqs: [
          {
            question: 'How soon before a wedding or event should I book HydraFacial MD?',
            answer:
              '2 to 4 days prior is ideal so your skin looks maximally plump, calm, and luminous in daylight photography.',
          },
        ],
        bookingService: 'service:HydraFacial MD & Medifacials',
      },
      {
        slug: 'couture-peels',
        pillarSlug: 'skin-aesthetic',
        path: '/services/skin-aesthetic/couture-peels',
        name: 'BioRePeel, Soft Gel & Brightening Peels',
        shortLabel: 'Couture & Brightening Peels',
        tagline: 'Controlled dermatological resurfacing for melasma, tan & post-acne marks.',
        summary:
          'Physician-selected BioRePeel, soft gel peels, and targeted eye, lip, and brightening peels formulated to lift dull pigment without harsh flaking or rebound darkening.',
        description:
          'Melanin-rich skin requires calibrated acid percentages and strict neutralisation timing. Our Couture Peels gently accelerate cellular turnover to refine acne marks, sun tan, and uneven tone while preserving calm hydration.',
        duration: '35–45 min',
        downtime: 'Minimal (micro-sheen or mild dryness for 2–3 days)',
        sessions: '4–6 sessions, 2–3 weeks apart',
        image: ASSET_SERVICE_IMAGES.couturePeelMask,
        imageAlt: 'Couture dermatological peel and calming mask at SK Sage Skin Clinic',
        imagePosition: ASSET_SERVICE_POSITIONS.couturePeelMask,
        highlights: [
          'BioRePeel, soft gel, lactic, mandelic & brightening blends',
          'Targeted under-eye, lip, hands & neck pigment options',
          'Zero harsh burning — barrier-first post-peel calming mask',
        ],
        protocolSteps: [
          'Clinical skin typing and pigment depth assessment.',
          'Gentle degreasing cleanse and sensitive-zone protection.',
          'Timed layer application of BioRePeel or bespoke brightening gel.',
          'Cooling neutralisation, ceramide mask, and broad-spectrum SPF.',
        ],
        idealFor: [
          'Post-acne dark spots, stubborn tan, and dull uneven tone',
          'Early melasma and active comedonal acne management',
          'Under-eye, lip, or body hyperpigmentation',
        ],
        faqs: [
          {
            question: 'Will my face visibly peel heavily after BioRePeel or Soft Gel Peels?',
            answer:
              'Most modern gel and bi-phasic peels produce little to no visible sheet peeling, allowing you to continue work and social plans comfortably with daily sunscreen.',
          },
        ],
        bookingService: 'service:Couture & Brightening Peels',
      },
      {
        slug: 'mnrf-derma-needling',
        pillarSlug: 'skin-aesthetic',
        path: '/services/skin-aesthetic/mnrf-derma-needling',
        name: 'MNRF & Derma Needling',
        shortLabel: 'MNRF & Derma Needling',
        tagline: 'Deep dermal collagen remodelling for acne scars, pores & skin firmness.',
        summary:
          'Microneedling Radiofrequency (MNRF) and precision medical derma needling that stimulate fresh collagen and elastin deep within the dermis while sparing the top epidermis.',
        description:
          'By combining insulated gold-tipped microneedles with controlled radiofrequency warmth, MNRF visibly softens rolling and boxcar acne scars, tightens enlarged pores, and refines jawline and cheek texture safely on Indian skin.',
        duration: '60–75 min (includes topical numbing)',
        downtime: '24–48 hrs mild pinkness',
        sessions: '3–5 monthly sessions',
        image: ASSET_SERVICE_IMAGES.mnrfLaserPrecision,
        imageAlt: 'MNRF and precision dermal remodelling treatment at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.mnrfLaserPrecision,
        highlights: [
          'Insulated micro-pins protect melanin-rich surface skin',
          'Remodels indented acne scars, open pores & laxity',
          'Optional growth-factor or exosome serum pairing',
        ],
        protocolSteps: [
          'Topical anaesthetic cream applied for 35 minutes for comfort.',
          'Depth-calibrated MNRF or precision derma needling passes.',
          'Immediate soothing peptide or growth-factor calming infusion.',
          'LED recovery light and 5-day gentle barrier repair kit.',
        ],
        idealFor: [
          'Indented acne scarring and uneven cheek texture',
          'Enlarged pores and early lower-face skin laxity',
          'Stretch-mark softening and dermal tightening',
        ],
        faqs: [
          {
            question: 'How long does redness last after MNRF?',
            answer:
              'Mild warmth and pinkness typically settle within 24 to 48 hours, with progressive collagen firming continuing for 8–12 weeks.',
          },
        ],
        bookingService: 'service:MNRF & Derma Needling',
      },
      {
        slug: 'laser-hair-reduction',
        pillarSlug: 'skin-aesthetic',
        path: '/services/skin-aesthetic/laser-hair-reduction',
        name: 'US-FDA Laser Hair Removal',
        shortLabel: 'Laser Hair Removal',
        tagline: 'Virtually painless chilled-tip hair reduction for face, body & precision areas.',
        summary:
          'US-FDA medical diode & triple-wavelength laser hair reduction engineered for safe, lasting smoothness across Indian skin tones with integrated sapphire contact cooling.',
        description:
          'Forget razor irritation, ingrown bumps, and monthly waxing. Our medical-grade chilled lasers target hair follicles accurately while keeping surrounding skin cool and calm—available for full body, facial, underarm, and precision zones.',
        duration: '20–90 min depending on area',
        downtime: 'None',
        sessions: '6–8 sessions spaced 4–6 weeks apart',
        image: ASSET_SERVICE_IMAGES.laserHairReduction,
        imageAlt: 'US-FDA Laser Hair Removal procedure at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.laserHairReduction,
        highlights: [
          'Sapphire chill-tip cooling for virtually painless comfort',
          'Calibrated safely for Fitzpatrick III–V Indian skin',
          'Reduces ingrown hair, strawberry skin & shadow',
        ],
        protocolSteps: [
          'Skin-tone and hair-coarseness calibration test.',
          'Area preparation and protective clinical eyewear.',
          'Smooth chilled-tip laser passes across targeted zones.',
          'Soothing aloe-ceramide gel and sun-care guidance.',
        ],
        idealFor: [
          'Full-body, face, underarm, arms, legs, and bikini reduction',
          'PCOS-related facial hair management under doctor care',
          'Recurring ingrown hairs and post-wax sensitivity',
        ],
        faqs: [
          {
            question: 'Is medical laser hair removal safe for darker Indian skin tones?',
            answer:
              'Yes—our dermatologists calibrate wavelength, pulse duration, and cooling specifically for Indian skin types to prevent burns or post-inflammatory pigmentation.',
          },
        ],
        bookingService: 'service:US-FDA Laser Hair Removal',
      },
      {
        slug: 'laser-toning-pigmentation',
        pillarSlug: 'skin-aesthetic',
        path: '/services/skin-aesthetic/laser-toning-pigmentation',
        name: 'Laser Toning, Pigmentation & Vascular Care',
        shortLabel: 'Laser Toning & Pigmentation',
        tagline: 'Q-switched precision clarity for melasma, sun spots, vascular redness & tattoos.',
        summary:
          'Low-fluence Q-switched laser toning and targeted pigment/vascular wavelengths that gently shatter excess melanin clusters without harming surrounding tissue.',
        description:
          'Designed for gradual, sustainable skin brightening, Laser Toning softens stubborn tan, sun spots, post-acne pigmentation, benign vascular marks, and unwanted tattoos under strict physician oversight.',
        duration: '30–45 min',
        downtime: 'None for toning (mild frosting for spot/tattoo removal)',
        sessions: '4–8 sessions spaced 2–4 weeks apart',
        image: ASSET_SERVICE_IMAGES.laserToningSuite,
        imageAlt: 'US-FDA Laser Toning and Pigmentation procedure at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.laserToningSuite,
        highlights: [
          'Low-fluence Q-switched toning safe for Indian skin',
          'Targets stubborn pigmentation, dullness & vascular marks',
          'Medical laser tattoo removal protocols available',
        ],
        protocolSteps: [
          'Dermatological pigment evaluation and fluence selection.',
          'Gentle cleanse and protective laser eyewear.',
          'Even, comfortable low-fluence laser passes across target zones.',
          'Cooling hydrating mask and mineral SPF protection.',
        ],
        idealFor: [
          'Uneven skin tone, chronic sun tan, and dullness',
          'Freckles, age spots, melasma maintenance, and vascular spots',
          'Safe medical fading of unwanted ink tattoos',
        ],
        faqs: [
          {
            question: 'Can I return to work right after Laser Toning?',
            answer:
              'Yes—Laser Toning is a zero-downtime lunchtime procedure with only a subtle healthy flush that fades within an hour.',
          },
        ],
        bookingService: 'service:Laser Toning & Pigmentation',
      },
      {
        slug: 'non-surgical-facelift-endolift',
        pillarSlug: 'skin-aesthetic',
        path: '/services/skin-aesthetic/non-surgical-facelift-endolift',
        name: 'Non-Surgical Facelift, HIFU & Endolift',
        shortLabel: 'Non-Surgical Facelift & Endolift',
        tagline: 'Sculpted jawline definition and deep SMAS collagen lifting without surgery.',
        summary:
          'High-Intensity Focused Ultrasound (HIFU) and precision Endolift laser sculpting to subtly tighten jowls, double-chin fullness, and brow/cheek contours naturally.',
        description:
          'For clients seeking refined facial definition without surgical scars or extended recovery, our doctor-performed HIFU and Endolift protocols trigger structural collagen contraction deep beneath the skin surface.',
        duration: '60–90 min',
        downtime: 'None to minimal (1–2 days mild tenderness)',
        sessions: '1–2 sessions per year',
        image: ASSET_SERVICE_IMAGES.facialRejuvenation,
        imageAlt: 'Non-surgical facial sculpting and rejuvenation at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.facialRejuvenation,
        highlights: [
          'Targets deep structural SMAS layer without incisions',
          'Refines jawline, submental contour & mid-face lift',
          'Natural progressive tightening over 2–3 months',
        ],
        protocolSteps: [
          'Facial-vector mapping by our senior aesthetic physician.',
          'Comfort preparation and ultrasound/laser depth calibration.',
          'Precision lifting passes along jawline, cheeks, and neck.',
          'Calming peptide finish and zero-stitch recovery plan.',
        ],
        idealFor: [
          'Early jawline softening, jowls, or double-chin fullness',
          'Subtle brow and mid-face elevation without fillers',
          'Clients seeking natural, undetectable structural rejuvenation',
        ],
        faqs: [
          {
            question: 'How long do HIFU and Endolift results last?',
            answer:
              'Collagen remodeling peaks over 8–12 weeks and typically holds beautifully for 12–18 months with simple annual maintenance.',
          },
        ],
        bookingService: 'service:Non-Surgical Facelift & Endolift',
      },
      {
        slug: 'injectables-skin-boosters',
        pillarSlug: 'skin-aesthetic',
        path: '/services/skin-aesthetic/injectables-skin-boosters',
        name: 'Injectables, Skin Boosters & Hyperhidrosis',
        shortLabel: 'Injectables & Skin Boosters',
        tagline: 'Restrained micro-dosed aesthetics, Profhilo hydration & sweat-control care.',
        summary:
          'Physician-administered skin boosters, micro-dosed wrinkle relaxers, subtle dermal balancing, and medical hyperhidrosis therapy designed to preserve natural expression.',
        description:
          'Our philosophy is quiet refinement—you should look well-rested, never "done." Every injectable session is performed exclusively by trained aesthetic doctors using authentic, sealed global formulations.',
        duration: '30–45 min',
        downtime: 'Minimal (tiny pinpoint bumps settle within 24 hrs)',
        sessions: 'Every 6–12 months',
        image: ASSET_SERVICE_IMAGES.ledBlueTherapy,
        imageAlt: 'Clinical skin booster and LED rejuvenation therapy at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.ledBlueTherapy,
        highlights: [
          'Bio-remodelling hyaluronic skin boosters for dewy bounce',
          'Micro-dosed expression-preserving neuromodulators',
          'Medical hyperhidrosis relief for underarms & palms',
        ],
        protocolSteps: [
          'One-on-one facial dynamics assessment with our MD doctor.',
          'Topical numbing and anatomical marking for symmetrical restraint.',
          'Micro-precision administration using ultra-fine needles or cannulas.',
          'Two-week complimentary review for perfected balance.',
        ],
        idealFor: [
          'Fine expression lines, tired under-eyes, and crepey skin',
          'Subtle hydration glow without adding artificial facial volume',
          'Excessive underarm or palm sweating (hyperhidrosis)',
        ],
        faqs: [
          {
            question: 'Will my facial expressions still look natural?',
            answer:
              'Absolutely—we use conservative micro-dosing tailored to your muscle dynamics so your smile and natural movement stay completely authentic.',
          },
        ],
        bookingService: 'service:Injectables & Skin Boosters',
      },
      {
        slug: 'iv-therapy-wellness',
        pillarSlug: 'skin-aesthetic',
        path: '/services/skin-aesthetic/iv-therapy-wellness',
        name: 'Clinical IV Therapy & Wellness',
        shortLabel: 'IV Therapy & Wellness',
        tagline: 'Doctor-monitored antioxidant, hydration & skin-luminosity drips.',
        summary:
          'Customised physician-prescribed intravenous infusions rich in Vitamin C, antioxidants, amino acids, and electrolytes to support skin clarity, energy, and cellular recovery.',
        description:
          'Administered in our tranquil private lounge after medical screening, Clinical IV Therapy delivers high-bioavailability micronutrients directly into circulation for radiant bridal prep, travel recovery, and wellness support.',
        duration: '45 min',
        downtime: 'None',
        sessions: 'Curated 4–6 session wellness cycles',
        image: ASSET_SERVICE_IMAGES.receptionLounge,
        imageAlt: 'Serene SK Sage clinical lounge for IV Therapy and wellness',
        imagePosition: ASSET_SERVICE_POSITIONS.receptionLounge,
        highlights: [
          'Medical screening before every customised infusion',
          'Antioxidant luminosity, hydration & hair-wellness blends',
          'Serene enclosed lounge seating with nurse supervision',
        ],
        protocolSteps: [
          'Doctor wellness review and vital-sign check.',
          'Selection of personalised antioxidant or hydration infusion.',
          'Calm 40-minute drip session in a private sunlit suite.',
          'Hydration and nutrition tips for sustained glow.',
        ],
        idealFor: [
          'Bridal glow preparation and dull, fatigued skin',
          'Busy professionals seeking cellular hydration and recovery',
          'Complementing clinical hair & skin rejuvenation programmes',
        ],
        faqs: [
          {
            question: 'Is IV Therapy medically supervised?',
            answer:
              'Yes—every infusion at SK Sage is prescribed after a doctor review and monitored by trained clinical staff in a sterile suite.',
          },
        ],
        bookingService: 'service:Clinical IV Therapy',
      },
    ],
  },
  {
    number: '04',
    slug: 'hair-transplant',
    path: '/services/hair-transplant',
    title: 'Hair Transplant',
    menuHeading: 'HAIR TRANSPLANT',
    eyebrow: 'Doctor-Led Architectural Transplantation',
    subtitle:
      'Conservative, surgeon-led FUE and DHI hair transplantation built around natural hairline artistry, donor preservation, and 12-month post-operative medical care.',
    overview:
      'Permanent hair restoration demands medical ethics as much as artistic precision. Our surgical team plans every hairline to age gracefully—protecting your donor zone while delivering dense, natural follicular angles.',
    image: ASSET_SERVICE_IMAGES.surgicalSuiteB,
    imageAlt: 'Sterile surgical Hair Transplant suite at SK Sage',
    imagePosition: ASSET_SERVICE_POSITIONS.surgicalSuiteB,
    heroTitle: 'Hair Transplant in Chennai & Coimbatore',
    heroBullets: [
      'Surgeon-Led Sapphire FUE & DHI',
      'Natural Hairline & Donor Preservation',
      '12-Month Guided Clinical Follow-Up',
    ],
    metrics: [
      { value: 'Surgeon-Led', label: 'End-to-end clinical care' },
      { value: 'FUE & DHI', label: 'Micro-precision grafts' },
      { value: '12 Months', label: 'Guided growth follow-up' },
    ],
    services: [
      {
        slug: 'fue-hair-transplantation',
        pillarSlug: 'hair-transplant',
        path: '/services/hair-transplant/fue-hair-transplantation',
        name: 'Sapphire FUE Hair Transplantation',
        shortLabel: 'Sapphire FUE Transplant',
        tagline: 'Micro-channel follicular extraction for high graft survival & zero linear scar.',
        summary:
          'Individual follicular units extracted with micro-punches and placed into fine sapphire micro-channels for crisp angulation, rapid healing, and natural density.',
        description:
          'Sapphire FUE refines traditional follicular unit extraction by using smooth V-shaped sapphire blades that create ultra-fine recipient channels—allowing closer packing, softer healing, and natural directional flow.',
        duration: 'Day-care surgical procedure (5–7 hrs)',
        downtime: '5–7 days gentle recovery',
        sessions: 'Single day-care procedure + 12-month follow-ups',
        image: ASSET_SERVICE_IMAGES.surgicalSuiteA,
        imageAlt: 'Sapphire FUE sterile surgical suite at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.surgicalSuiteA,
        highlights: [
          'Zero linear donor scar — micro-punch extraction',
          'Sapphire micro-channels for refined graft angulation',
          'Strict sterile OT protocols & local comfort anaesthesia',
        ],
        protocolSteps: [
          '200x donor-zone density audit and conservative hairline drafting.',
          'Gentle micro-punch follicular extraction under local anaesthesia.',
          'Sapphire micro-channel creation matching natural exit angles.',
          'Precision graft placement, sterile dressing, and 12-month doctor follow-up.',
        ],
        idealFor: [
          'Receding hairlines, temple recession, and mid-scalp thinning',
          'Clients seeking permanent, growing natural hair',
          'Adequate donor density confirmed on trichoscopy',
        ],
        faqs: [
          {
            question: 'When will my transplanted hair grow in fully?',
            answer:
              'New growth begins around months 3–4, thickens visibly at months 6–8, and reaches full mature density between months 10 and 12.',
          },
        ],
        bookingService: 'service:Sapphire FUE Hair Transplantation',
      },
      {
        slug: 'dhi-hair-transplantation',
        pillarSlug: 'hair-transplant',
        path: '/services/hair-transplant/dhi-hair-transplantation',
        name: 'Direct Hair Implantation (DHI)',
        shortLabel: 'Direct Hair Implantation (DHI)',
        tagline: 'Choi-implanter precision placement for refined hairlines & density infill.',
        summary:
          'Single-step direct implantation using micro-implanter pens that control exact depth, angle, and direction—minimising out-of-body graft time and surrounding trauma.',
        description:
          'DHI is especially valued for intricate frontal hairline work and adding density between existing native hairs, often allowing minimal or no shaving of the recipient area.',
        duration: 'Day-care surgical procedure (4–6 hrs)',
        downtime: '4–6 days mild recovery',
        sessions: 'Single procedure + structured clinical follow-ups',
        image: ASSET_SERVICE_IMAGES.surgicalSuiteB,
        imageAlt: 'Direct Hair Implantation clinical surgical suite at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.surgicalSuiteB,
        highlights: [
          'Direct implanter pen controls angle, depth & direction',
          'Minimal graft handling supports strong survival rates',
          'Ideal for unshaven or density-infill hairline cases',
        ],
        protocolSteps: [
          'Detailed facial-proportion hairline design and graft count estimate.',
          'Micro-extraction and chilled graft preservation.',
          'Direct single-step implantation via precision Choi implanter.',
          'Post-op wash guidance and regenerative PRP support options.',
        ],
        idealFor: [
          'Refined frontal hairline detailing and temple restoration',
          'Clients requesting minimal-shave recipient density infill',
          'Female hairline lowering or focused density enhancement',
        ],
        faqs: [
          {
            question: 'Is DHI better than FUE for everyone?',
            answer:
              'Neither is universally "better"—our surgeon recommends Sapphire FUE, DHI, or a hybrid approach based on your graft count, curl pattern, and donor characteristics.',
          },
        ],
        bookingService: 'service:Direct Hair Implantation (DHI)',
      },
      {
        slug: 'hairline-architectural-design',
        pillarSlug: 'hair-transplant',
        path: '/services/hair-transplant/hairline-architectural-design',
        name: 'Architectural Hairline & Crown Restoration',
        shortLabel: 'Hairline & Crown Restoration',
        tagline: 'Age-appropriate hairline artistry & natural spiral crown whorl reconstruction.',
        summary:
          'Custom surgical mapping that recreates soft, feathered single-hair frontal transitions and organic crown swirl geometry so results look effortless at every age.',
        description:
          'A truly undetectable transplant never uses a ruler-straight line. We place ultra-fine single-hair grafts along a softly irregular micro-zig-zag frontier backed by multi-hair follicular units for natural depth.',
        duration: 'Consult 45 min · Tailored surgical plan',
        downtime: '5–7 days gentle recovery',
        sessions: 'Single or staged session per donor capacity',
        image: ASSET_SERVICE_IMAGES.surgicalSuiteC,
        imageAlt: 'Architectural hairline restoration procedure suite at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.surgicalSuiteC,
        highlights: [
          'Soft single-follicle micro-irregular hairline feathering',
          'Natural crown spiral angle reconstruction',
          'Long-term donor conservation for future aging harmony',
        ],
        protocolSteps: [
          'Facial-thirds proportion analysis and age-horizon mapping.',
          'Donor reserve calculation via 200x trichoscopy.',
          'Single-hair vs multi-hair graft sorting under magnification.',
          'Artistic angle placement and guided 12-month maturation checks.',
        ],
        idealFor: [
          'Men and women seeking subtle, natural frontal framing',
          'Crown swirl thinning requiring multi-directional angulation',
          'Corrective softening of older, harsh pluggy hairlines',
        ],
        faqs: [
          {
            question: 'Can SK Sage repair or soften a previous unnatural transplant?',
            answer:
              'Yes—our surgeons evaluate donor reserve and scar geometry to design corrective hairline feathering or combined non-surgical refinement when appropriate.',
          },
        ],
        bookingService: 'service:Architectural Hairline & Crown Restoration',
      },
      {
        slug: 'beard-eyebrow-restoration',
        pillarSlug: 'hair-transplant',
        path: '/services/hair-transplant/beard-eyebrow-restoration',
        name: 'Beard & Eyebrow Micro-Transplantation',
        shortLabel: 'Beard & Eyebrow Restoration',
        tagline: 'Fine single-follicle sculpting for fuller brows and symmetrical beard density.',
        summary:
          'Delicate micro-grafting using ultra-fine single hairs placed at flat, natural skin-hugging angles to fill patchy beards, moustache gaps, or sparse eyebrows permanently.',
        description:
          'Facial hair and eyebrows require flat exit angles and meticulous symmetry. Our surgical specialists craft understated, balanced contours tailored to your natural bone structure.',
        duration: '2–4 hrs day-care procedure',
        downtime: '3–5 days mild crusting',
        sessions: 'Single procedure + follow-up check',
        image: ASSET_SERVICE_IMAGES.lightProbeMacro,
        imageAlt: 'Precision micro-grafting diagnostic lighting at SK Sage',
        imagePosition: ASSET_SERVICE_POSITIONS.lightProbeMacro,
        highlights: [
          'Flat, natural skin-hugging follicle implantation angles',
          'Fills patchy beard cheeks, scars & over-plucked brows',
          'Permanent growing hair you can trim and groom naturally',
        ],
        protocolSteps: [
          'Symmetrical facial contour drafting approved by you in daylight.',
          'Fine single-hair graft harvesting from soft donor zones.',
          'Ultra-flat micro-implantation following natural hair direction.',
          'Gentle aftercare wash protocol and growth milestone checks.',
        ],
        idealFor: [
          'Patchy beard zones, moustache gaps, or facial scars',
          'Thin, asymmetric, or over-plucked eyebrows',
          'Clients seeking permanent natural hair over tattooed ink',
        ],
        faqs: [
          {
            question: 'Will transplanted eyebrow or beard hair look natural?',
            answer:
              'Yes—we select fine single-hair follicles and place them at ultra-flat angles so they lie smoothly and blend naturally with simple trimming.',
          },
        ],
        bookingService: 'service:Beard & Eyebrow Restoration',
      },
    ],
  },
];

export const SERVICE_PILLAR_MAP: Record<ServicePillarSlug, ServicePillarConfig> =
  SERVICE_PILLARS.reduce(
    (acc, pillar) => {
      acc[pillar.slug] = pillar;
      return acc;
    },
    {} as Record<ServicePillarSlug, ServicePillarConfig>
  );

const LEGACY_PILLAR_ALIASES: Record<string, ServicePillarSlug> = {
  'hair-non-surgical': 'hair-system',
  'skin-care': 'skin-aesthetic',
  'hair-surgical': 'hair-transplant',
};

export function findServicePillar(slug: string): ServicePillarConfig | undefined {
  const resolvedSlug = LEGACY_PILLAR_ALIASES[slug] ?? slug;
  return SERVICE_PILLARS.find((p) => p.slug === resolvedSlug);
}

export function findDedicatedService(
  pillarSlug: string,
  serviceSlug: string
): { pillar: ServicePillarConfig; service: DedicatedServiceItem } | undefined {
  const pillar = findServicePillar(pillarSlug);
  if (!pillar) return undefined;
  const service = pillar.services.find((s) => s.slug === serviceSlug);
  if (!service) return undefined;
  return { pillar, service };
}

export const ALL_SERVICE_PATHS: string[] = SERVICE_PILLARS.flatMap((pillar) => [
  pillar.path,
  ...pillar.services.map((s) => s.path),
]);

export interface ServiceSessionProfile {
  noOfSessions: string;
  gapBetweenSessions: string;
  duration: string;
  downtime: string;
  note: string;
  aftercare: string[];
}

const SERVICE_SESSION_OVERRIDES: Record<
  string,
  Partial<Pick<ServiceSessionProfile, 'noOfSessions' | 'gapBetweenSessions' | 'aftercare'>>
> = {
  'non-surgical-hair-replacement': {
    noOfSessions: '1 bespoke fitting + monthly care',
    gapBetweenSessions: '3 to 4 weeks maintenance',
  },
  'seamless-hair-patches': {
    noOfSessions: '1 custom fitting + studio refresh',
    gapBetweenSessions: '3 to 5 weeks',
  },
  'bespoke-hair-systems': {
    noOfSessions: '1 custom fitting + seasonal spa',
    gapBetweenSessions: '4 to 8 weeks (optional)',
  },
  'swiss-lace-toppers': {
    noOfSessions: '1 shade-match & blend session',
    gapBetweenSessions: 'Self-wear · Optional spa care',
  },
  'virgin-remy-extensions': {
    noOfSessions: '1 studio installation session',
    gapBetweenSessions: '6 to 8 weeks repositioning',
  },
  'root-revival-therapy': {
    noOfSessions: '4 to 6 sessions',
    gapBetweenSessions: '3 to 4 weeks',
  },
  'scalp-reset-therapy': {
    noOfSessions: '1 session every 3 to 4 weeks',
    gapBetweenSessions: '3 to 4 weeks',
  },
  'exorenew-scalp-reset': {
    noOfSessions: '4 to 6 sessions',
    gapBetweenSessions: '3 to 4 weeks',
  },
  'hair-restore-infusion': {
    noOfSessions: '6 sessions',
    gapBetweenSessions: '2 to 4 weeks',
  },
  'hydrafacial-md': {
    noOfSessions: '1 session every 4 to 6 weeks',
    gapBetweenSessions: '4 to 6 weeks',
  },
  'couture-peels': {
    noOfSessions: '4 to 6 sessions',
    gapBetweenSessions: '2 to 3 weeks',
  },
  'mnrf-derma-needling': {
    noOfSessions: '3 to 5 sessions',
    gapBetweenSessions: '4 to 6 weeks',
  },
  'laser-hair-reduction': {
    noOfSessions: '6 to 8 sessions',
    gapBetweenSessions: '4 to 6 weeks',
  },
  'laser-toning-pigmentation': {
    noOfSessions: '4 to 8 sessions',
    gapBetweenSessions: '2 to 4 weeks',
  },
  'non-surgical-facelift-endolift': {
    noOfSessions: '1 to 2 sessions per year',
    gapBetweenSessions: '6 to 12 months',
  },
  'injectables-skin-boosters': {
    noOfSessions: '1 to 2 sessions',
    gapBetweenSessions: '6 to 12 months',
  },
  'iv-therapy-wellness': {
    noOfSessions: '4 to 6 wellness sessions',
    gapBetweenSessions: '1 to 2 weeks',
  },
  'fue-hair-transplantation': {
    noOfSessions: '1 day-care surgical procedure',
    gapBetweenSessions: '12-month guided follow-ups',
  },
  'dhi-hair-transplantation': {
    noOfSessions: '1 day-care surgical procedure',
    gapBetweenSessions: 'Structured post-op reviews',
  },
  'hairline-architectural-design': {
    noOfSessions: '1 to 2 staged sessions',
    gapBetweenSessions: 'Per donor recovery plan',
  },
  'beard-eyebrow-restoration': {
    noOfSessions: '1 precision procedure',
    gapBetweenSessions: 'Follow-up at 10 days & 3 months',
  },
};

const PILLAR_DEFAULT_AFTERCARE: Record<ServicePillarSlug, string[]> = {
  'hair-system': [
    'Use sulfate-free, alcohol-free gentle cleansers recommended by your studio stylist to preserve hair silkiness.',
    'Wait 24 hours after medical-grade bonding before heavy swimming, steam rooms, or vigorous scalp workouts.',
    'Brush gently from ends upward using a wide-tooth comb or loop brush to protect delicate Swiss-lace and silk bases.',
    'Schedule your monthly 45-minute studio cleanse and hairline refresh to keep breathable comfort and daylight realism effortless.',
  ],
  'hair-aesthetic': [
    'Avoid washing your scalp, oiling, or applying heavy styling serums for 12 to 24 hours post-session so actives absorb cleanly.',
    'Pause steam rooms, saunas, swimming pools, and strenuous gym workouts for 24 hours to keep follicles calm.',
    'Use your dermatologist-prescribed gentle scalp cleanser and prescribed topical serums consistently between visits.',
    'Stay well-hydrated and avoid chemical hair dye or harsh heat styling for 48 to 72 hours after treatment.',
  ],
  'skin-aesthetic': [
    'Apply broad-spectrum SPF 50+ sunscreen daily and avoid direct midday sun exposure for 5 to 7 days post-treatment.',
    'Pause retinoids, AHAs/BHAs, scrubs, and vitamin C exfoliants for 3 to 5 days; use a gentle barrier-repair moisturiser.',
    'Avoid steam rooms, hot showers directly on the face, and heavy makeup for the first 24 hours so skin settles calmly.',
    'Do not pick at any mild dryness or micro-flaking—keep skin hydrated and follow your doctor-prescribed home routine.',
  ],
  'hair-transplant': [
    'Sleep slightly elevated (30–45 degrees) with a soft neck pillow for the first 4 to 5 nights to minimise frontal swelling.',
    'Follow the sterile saline misting spray schedule every few hours and avoid touching or scratching newly placed grafts.',
    'Attend your supervised first gentle clinic wash around Day 4–5 and avoid direct high-pressure shower streams for 2 weeks.',
    'Pause helmets, strenuous gym workouts, swimming, and direct sun exposure for 14 to 21 days as guided by your surgeon.',
  ],
};

const PILLAR_NOTE_DOMAIN: Record<ServicePillarSlug, string> = {
  'hair-system': 'hair density, base comfort, and styling goals',
  'hair-aesthetic': 'scalp condition and hair restoration goals',
  'skin-aesthetic': 'skin goals and concerns',
  'hair-transplant': 'donor density and restoration goals',
};

export function getServiceSessionProfile(service: DedicatedServiceItem): ServiceSessionProfile {
  const override = SERVICE_SESSION_OVERRIDES[service.slug];
  return {
    noOfSessions: override?.noOfSessions ?? service.sessions,
    gapBetweenSessions: override?.gapBetweenSessions ?? '3 to 4 weeks',
    duration: service.duration,
    downtime: service.downtime,
    note: `The plan can vary based on your ${PILLAR_NOTE_DOMAIN[service.pillarSlug]}.`,
    aftercare: override?.aftercare ?? PILLAR_DEFAULT_AFTERCARE[service.pillarSlug],
  };
}

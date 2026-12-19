import { motion } from 'motion/react';
import { TREATMENTS } from '../data/clinicData';
import { ASSET_SERVICE_IMAGES, ASSET_SERVICE_POSITIONS } from '../data/servicesCatalog';
import SectionReveal, {
  SECTION_VIEWPORT,
  STAGGER_CONTAINER_VARIANTS,
  STAGGER_ITEM_VARIANTS,
} from '../components/SectionReveal';
import SEOHead from '../components/SEOHead';
import ServiceDetailSections from '../components/ServiceDetailSections';
import ServiceHeroTemplate from '../components/ServiceHeroTemplate';
import TreatmentCard from '../components/TreatmentCard';

const TREATMENT_ASSET_OVERRIDES: Record<string, { image: string; position: string }> = {
  'sage-human-hair-wigs': {
    image: ASSET_SERVICE_IMAGES.hairSystemStyling,
    position: ASSET_SERVICE_POSITIONS.hairSystemStyling,
  },
  'prp-hair-restoration': {
    image: ASSET_SERVICE_IMAGES.scalpPrpGoldPen,
    position: ASSET_SERVICE_POSITIONS.scalpPrpGoldPen,
  },
  'scalp-detox-microtherapy': {
    image: ASSET_SERVICE_IMAGES.scalpTrichoscopy,
    position: ASSET_SERVICE_POSITIONS.scalpTrichoscopy,
  },
  'precision-cut-dimensional-color': {
    image: ASSET_SERVICE_IMAGES.hairPatchBlend,
    position: ASSET_SERVICE_POSITIONS.hairPatchBlend,
  },
  'hydrafacial-clinical-glow': {
    image: ASSET_SERVICE_IMAGES.hydrafacialSession,
    position: ASSET_SERVICE_POSITIONS.hydrafacialSession,
  },
  'pigment-melasma-peel': {
    image: ASSET_SERVICE_IMAGES.couturePeelMask,
    position: ASSET_SERVICE_POSITIONS.couturePeelMask,
  },
  'laser-skin-rejuvenation': {
    image: ASSET_SERVICE_IMAGES.laserToningSuite,
    position: ASSET_SERVICE_POSITIONS.laserToningSuite,
  },
  'acne-scar-microneedling': {
    image: ASSET_SERVICE_IMAGES.mnrfLaserPrecision,
    position: ASSET_SERVICE_POSITIONS.mnrfLaserPrecision,
  },
};

const TREATMENT_SESSION_GAPS: Record<string, { noOfSessions: string; gap: string }> = {
  'sage-human-hair-wigs': {
    noOfSessions: '1 bespoke fitting + monthly care',
    gap: '3 to 4 weeks maintenance',
  },
  'prp-hair-restoration': {
    noOfSessions: '4 to 6 sessions',
    gap: '3 to 4 weeks',
  },
  'scalp-detox-microtherapy': {
    noOfSessions: '1 session every 3 to 4 weeks',
    gap: '3 to 4 weeks',
  },
  'precision-cut-dimensional-color': {
    noOfSessions: '1 tailored studio session',
    gap: '6 to 8 weeks refresh',
  },
  'hydrafacial-clinical-glow': {
    noOfSessions: '1 session every 4 to 6 weeks',
    gap: '4 to 6 weeks',
  },
  'pigment-melasma-peel': {
    noOfSessions: '4 to 6 sessions',
    gap: '2 to 3 weeks',
  },
  'laser-skin-rejuvenation': {
    noOfSessions: '4 to 6 sessions',
    gap: '3 to 4 weeks',
  },
  'acne-scar-microneedling': {
    noOfSessions: '3 to 5 sessions',
    gap: '4 to 6 weeks',
  },
};

interface TreatmentDetailPageProps {
  slug: string;
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

export default function TreatmentDetailPage({
  slug,
  onNavigate,
  onOpenQuickBooking,
}: TreatmentDetailPageProps) {
  const treatment = TREATMENTS.find((item) => item.slug === slug) || TREATMENTS[0];
  const related = TREATMENTS.filter(
    (item) => item.slug !== treatment.slug && item.pillar === treatment.pillar
  ).slice(0, 3);
  const sessionMeta = TREATMENT_SESSION_GAPS[treatment.slug] ?? {
    noOfSessions: treatment.sessions,
    gap: '3 to 4 weeks',
  };
  const handleBook = () =>
    onOpenQuickBooking
      ? onOpenQuickBooking(treatment.slug)
      : onNavigate('/contact', treatment.slug);

  return (
    <>
      <SEOHead
        title={treatment.metaTitle}
        description={treatment.metaDescription}
        canonicalPath={`/treatments/${treatment.slug}`}
      />

      {/* Minimal Pattern + Seamless Transparent Treatment Hero */}
      <ServiceHeroTemplate
        title={`${treatment.name} in Chennai`}
        bullets={[
          `${treatment.duration} · ${treatment.downtime}`,
          'US-FDA Calibrated & Clinically Proven',
          'Dermatologist & Trichologist Approved',
        ]}
        ctaLabel="Book Your Appointment"
        image={
          TREATMENT_ASSET_OVERRIDES[treatment.slug]?.image ||
          ASSET_SERVICE_IMAGES.hydrafacialSession
        }
        imageAlt={treatment.imageAlt}
        imagePosition={
          TREATMENT_ASSET_OVERRIDES[treatment.slug]?.position ||
          ASSET_SERVICE_POSITIONS.hydrafacialSession
        }
        breadcrumbs={[
          { label: 'Home', path: '/' },
          { label: 'Treatments', path: '/treatments' },
          { label: treatment.name },
        ]}
        onNavigate={onNavigate}
        onBookClick={handleBook}
      />

      {/* Marquee + Side-by-Side (What is / Ideal For) + Dark Session Overview + Session & Aftercare */}
      <ServiceDetailSections
        serviceName={treatment.name}
        tagline={treatment.summary}
        description={treatment.description}
        highlights={[
          `${treatment.pillar} · ${treatment.category}`,
          `Duration: ${treatment.duration}`,
          `Downtime: ${treatment.downtime}`,
        ]}
        idealFor={treatment.idealFor}
        sessionOverview={{
          noOfSessions: sessionMeta.noOfSessions,
          gapBetweenSessions: sessionMeta.gap,
          duration: treatment.duration,
          downtime: treatment.downtime,
          note:
            treatment.pillar === 'Skin Clinic'
              ? 'The plan can vary based on your skin goals and concerns.'
              : 'The plan can vary based on your hair goals and concerns.',
        }}
        protocolSteps={treatment.protocolSteps}
        aftercare={treatment.aftercare}
        backLink={{
          label: 'All Treatments',
          path: '/treatments',
        }}
        onNavigate={onNavigate}
        onBookClick={handleBook}
      />

      {/* Related Treatments Staggered Grid */}
      {related.length > 0 && (
        <section className="py-12 sm:py-16 bg-[#F4F5F7]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
            <SectionReveal>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1F2937] mb-7 sm:mb-8">
                More From {treatment.pillar}
              </h2>
            </SectionReveal>
            <motion.div
              variants={STAGGER_CONTAINER_VARIANTS}
              initial="hidden"
              whileInView="visible"
              viewport={SECTION_VIEWPORT}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            >
              {related.map((item) => (
                <motion.div key={item.slug} variants={STAGGER_ITEM_VARIANTS}>
                  <TreatmentCard treatment={item} onNavigate={onNavigate} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      )}
    </>
  );
}

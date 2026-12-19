import { ArrowRight, Award, Stethoscope } from 'lucide-react';
import { motion } from 'motion/react';
import { SPECIALISTS } from '../data/clinicData';
import { ASSET_SERVICE_IMAGES } from '../data/servicesCatalog';
import ResilientImage from './ResilientImage';
import { EDITORIAL_EASE } from './SectionReveal';

interface MeetOurDoctorsSectionProps {
  onNavigate: (path: string, preselectedTreatment?: string) => void;
  onOpenQuickBooking?: (service?: string) => void;
}

const DOCTOR_REAL_MEDIA: Record<string, { image: string; position: string }> = {
  'Dr. Kavya Rao, MD': {
    image: '/assets/services/C9211T01.JPG',
    position: 'object-[50%_24%]',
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
    image: ASSET_SERVICE_IMAGES.hydrafacialSession,
    position: 'object-[50%_24%]',
  },
};

export default function MeetOurDoctorsSection({
  onNavigate,
  onOpenQuickBooking,
}: MeetOurDoctorsSectionProps) {
  return (
    <section
      aria-label="Meet Our Doctors and Specialists"
      className="relative py-14 sm:py-18 lg:py-20 bg-[#FAF8FA] border-b border-[#EAE4EB] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 muffled-grid-light opacity-75"
      />

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-9 sm:mb-11">
          <div>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A4F60] mb-2">
              <Stethoscope className="w-3.5 h-3.5 text-[#7A4F60]" />
              <span>Clinical &amp; Artistic Leadership</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#23252A] leading-[1.08] tracking-tight">
              Meet Our Doctors &amp; Specialists
            </h2>
          </div>

          <a
            href="/about"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/about');
            }}
            className="self-start md:self-auto inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2F3136] hover:text-[#7A4F60] transition-colors whitespace-nowrap"
          >
            <span>Our Clinical Philosophy</span>
            <ArrowRight className="w-4 h-4 text-[#7A4F60]" />
          </a>
        </div>

        {/* Hairline Architectural Muffled-Grid Doctor Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SPECIALISTS.map((doc, idx) => {
            const media = DOCTOR_REAL_MEDIA[doc.name] ?? {
              image: doc.image,
              position: 'object-[50%_25%]',
            };
            const isClinic = doc.pillar === 'Skin Clinic';

            return (
              <motion.article
                key={doc.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                className="group rounded-[24px] bg-white/95 border border-[#EAE3EB] hover:border-[#F1D4DF] shadow-[0_6px_24px_rgba(47,49,54,0.035)] hover:shadow-[0_16px_38px_rgba(47,49,54,0.08)] overflow-hidden flex flex-col justify-between transition-all duration-300"
              >
                <div>
                  {/* Portrait Photo Frame */}
                  <div className="relative aspect-[4/4] bg-[#F2EDF1] overflow-hidden">
                    <ResilientImage
                      src={media.image}
                      alt={doc.imageAlt}
                      fallbackLabel={doc.name}
                      className={`w-full h-full object-cover ${media.position} service-card-image-tone transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1D202A]/55 via-transparent to-transparent"
                    />
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full backdrop-blur-md text-[10px] font-semibold uppercase tracking-[0.1em] ${
                          isClinic
                            ? 'bg-white/92 text-[#7A4F60]'
                            : 'bg-[#23252A]/85 text-[#F6DFE8]'
                        }`}
                      >
                        {doc.pillar}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10.5px] font-semibold text-[#2F3136] tabular-nums">
                        <Award className="w-3 h-3 text-[#7A4F60]" />
                        <span>{doc.experience}</span>
                      </span>
                    </div>
                  </div>

                  {/* Specialist Details */}
                  <div className="p-5 sm:p-6">
                    <h3 className="font-display text-2xl font-semibold text-[#23252A] leading-tight">
                      {doc.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#7A4F60]">{doc.role}</p>
                    <p className="mt-1 text-[11px] font-medium text-[#7A7D86]">
                      {doc.credentials}
                    </p>
                    <p className="mt-3 text-xs sm:text-[13px] text-[#5B5E67] leading-relaxed line-clamp-3">
                      {doc.bio}
                    </p>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-3.5 border-t border-[#F0EBF1]">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuickBooking
                        ? onOpenQuickBooking(`Consultation with ${doc.name}`)
                        : onNavigate('/contact')
                    }
                    className="w-full min-h-[38px] inline-flex items-center justify-between px-4 py-2 rounded-full bg-[#FAF6F8] hover:bg-[#2F3136] text-[#2F3136] hover:text-white border border-[#EFE3EA] hover:border-[#2F3136] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Book Consultation</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#7A4F60] group-hover:text-current" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

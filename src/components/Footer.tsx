import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { BRAND_IDENTITY, CLINIC_COLLECTION_LIST } from '../data/skSageCollections';
import ClinicLocationsMap from './ClinicLocationsMap';
import SectionReveal from './SectionReveal';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenQuickBooking?: () => void;
}

export default function Footer({ onNavigate, onOpenQuickBooking }: FooterProps) {
  const [footerBranch, setFooterBranch] = useState<string>(CLINIC_INFO.branchDetails[0].name);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const activeBranchInfo =
    CLINIC_INFO.branchDetails.find((b) => b.name === footerBranch) ||
    CLINIC_INFO.branchDetails[0];

  return (
    <footer className="bg-[#EFEAE5] border-t border-[#C5A059]/25 text-[#261E1C]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-28 sm:pt-14 sm:pb-24 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 sm:gap-8 lg:gap-9 items-start">
          {/* Brand Summary + Houses & 6 Clinical Collections Navigation */}
          <SectionReveal className="md:col-span-5 lg:col-span-4 space-y-6" yOffset={16}>
            <div>
              <a
                href="/"
                onClick={(e) => handleLink(e, '/')}
                className="font-display text-3xl font-semibold tracking-tight text-[#181618] inline-block leading-none"
              >
                {BRAND_IDENTITY.name}
              </a>
              <p className="mt-1.5 font-display italic text-base text-[#8A682A]">
                {BRAND_IDENTITY.tagline}
              </p>
              <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#5E504B] max-w-sm">
                {BRAND_IDENTITY.heritage} · {CLINIC_INFO.clientsCount} clients across SK Sage Hair
                Studio &amp; SK Sage Skin &amp; Hair Clinic.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#261E1C]">
                <a
                  href={CLINIC_INFO.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-white/80 border border-[#C5A059]/25 hover:border-[#8A682A] text-[#261E1C] transition-colors"
                >
                  Instagram
                </a>
                <a
                  href={CLINIC_INFO.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-white/80 border border-[#C5A059]/25 hover:border-[#8A682A] text-[#261E1C] transition-colors"
                >
                  Facebook
                </a>
                <a
                  href={CLINIC_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-2.5 py-1.5 rounded-lg bg-white/80 border border-[#C5A059]/25 hover:border-[#8A682A] text-[#261E1C] transition-colors"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-4">
              <div>
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-2">
                  Houses &amp; Pages
                </h2>
                <ul className="space-y-0.5 text-xs sm:text-sm">
                  <li>
                    <a
                      href="/"
                      onClick={(e) => handleLink(e, '/')}
                      className="inline-flex items-center min-h-[30px] text-[#261E1C] hover:text-[#A61C24] transition-colors"
                    >
                      Home V1
                    </a>
                  </li>
                  <li>
                    <a
                      href="/home-v2"
                      onClick={(e) => handleLink(e, '/home-v2')}
                      className="inline-flex items-center min-h-[30px] text-[#261E1C] hover:text-[#A61C24] transition-colors"
                    >
                      Home V2
                    </a>
                  </li>
                  <li>
                    <a
                      href="/hair-studio"
                      onClick={(e) => handleLink(e, '/hair-studio')}
                      className="inline-flex items-center min-h-[30px] text-[#261E1C] hover:text-[#A61C24] transition-colors"
                    >
                      Hair Studio
                    </a>
                  </li>
                  <li>
                    <a
                      href="/skin-clinic"
                      onClick={(e) => handleLink(e, '/skin-clinic')}
                      className="inline-flex items-center min-h-[30px] text-[#261E1C] hover:text-[#8A682A] transition-colors"
                    >
                      Skin &amp; Hair Clinic
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      onClick={(e) => handleLink(e, '/about')}
                      className="inline-flex items-center min-h-[30px] text-[#261E1C] hover:text-[#8A682A] transition-colors"
                    >
                      About SK Sage
                    </a>
                  </li>
                  <li>
                    <a
                      href="/results"
                      onClick={(e) => handleLink(e, '/results')}
                      className="inline-flex items-center min-h-[30px] text-[#261E1C] hover:text-[#8A682A] transition-colors"
                    >
                      Client Results
                    </a>
                  </li>
                  <li>
                    <a
                      href="/blog"
                      onClick={(e) => handleLink(e, '/blog')}
                      className="inline-flex items-center min-h-[30px] text-[#261E1C] hover:text-[#8A682A] transition-colors"
                    >
                      Clinical Journal
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-2">
                  Clinical Collections
                </h2>
                <ul className="space-y-0.5 text-xs sm:text-sm">
                  {CLINIC_COLLECTION_LIST.map((col) => (
                    <li key={col.id}>
                      <a
                        href={col.path}
                        onClick={(e) => handleLink(e, col.path)}
                        className="inline-flex items-center min-h-[30px] text-[#261E1C] hover:text-[#8A682A] transition-colors"
                      >
                        {col.shortTitle}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="/treatments"
                      onClick={(e) => handleLink(e, '/treatments')}
                      className="inline-flex items-center min-h-[30px] text-[#5E504B] hover:text-[#261E1C] transition-colors"
                    >
                      Full Service Menu
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="inline-flex items-center min-h-[34px] font-semibold text-[#181618] hover:text-[#A61C24] transition-colors"
              >
                {BRAND_IDENTITY.ctaPrimary}
              </a>
              {onOpenQuickBooking && (
                <>
                  <span aria-hidden="true" className="text-[#8A682A]">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={onOpenQuickBooking}
                    className="inline-flex items-center min-h-[34px] text-xs font-semibold text-[#8A682A] hover:text-[#261E1C] transition-colors cursor-pointer"
                  >
                    {BRAND_IDENTITY.ctaSubmit}
                  </button>
                </>
              )}
            </div>
          </SectionReveal>

          {/* Contact Us */}
          <SectionReveal className="md:col-span-7 lg:col-span-3" delay={0.07} yOffset={16}>
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8A682A] mb-3">
              Concierge &amp; Locations
            </h2>
            <address className="not-italic text-sm leading-relaxed text-[#5E504B] space-y-3">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A61C24] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#261E1C]">
                    SK Sage — {activeBranchInfo.name}
                  </p>
                  <p className="text-xs sm:text-sm text-[#5E504B] mt-0.5">
                    {activeBranchInfo.address}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8A682A] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="text-sm text-[#261E1C] hover:text-[#8A682A] transition-colors break-all"
                >
                  {CLINIC_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2.5 tabular-nums">
                <Phone className="w-4 h-4 text-[#8A682A] shrink-0" aria-hidden="true" />
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="text-sm text-[#261E1C] hover:text-[#A61C24] transition-colors"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </div>

              <p className="pt-1 text-xs text-[#5E504B]">
                {CLINIC_INFO.hours}
                <br />
                {CLINIC_INFO.sundayHours}
              </p>
            </address>
          </SectionReveal>

          {/* Interactive All-Branches Google Map Widget */}
          <SectionReveal className="md:col-span-12 lg:col-span-5" delay={0.12} yOffset={16}>
            <ClinicLocationsMap
              selectedBranch={footerBranch}
              onSelectBranch={setFooterBranch}
              heightClassName="h-[250px] sm:h-[265px]"
              showBranchBar={true}
            />
          </SectionReveal>
        </div>

        <SectionReveal delay={0.18} yOffset={12}>
          <div className="mt-10 pt-6 border-t border-[#C5A059]/25 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5E504B]">
            <p>
              © {new Date().getFullYear()} {BRAND_IDENTITY.name} — {BRAND_IDENTITY.tagline} All
              rights reserved.
            </p>
            <p>{CLINIC_INFO.branchesLine}</p>
          </div>
        </SectionReveal>
      </div>
    </footer>
  );
}

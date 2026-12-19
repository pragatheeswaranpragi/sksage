import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  Map as GoogleMap,
  Pin,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';
import { useBranchPlaces, type ResolvedBranchPlace } from '../context/MapsBranchesContext';

export interface ClinicLocationsMapProps {
  selectedBranch?: string;
  onSelectBranch?: (branchName: string) => void;
  defaultBranch?: string;
  heightClassName?: string;
  showBranchBar?: boolean;
  className?: string;
}

function getFallbackMapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

const BRANCH_EMBED_QUERIES: Record<string, { query: string; zoom: number }> = {
  'Anna Nagar': {
    query: 'SK Sage Hair Studio, 3rd Avenue, Anna Nagar, Chennai, Tamil Nadu 600040',
    zoom: 15,
  },
  Kotturpuram: {
    query: 'Kotturpuram, Chennai, Tamil Nadu 600085',
    zoom: 15,
  },
  OMR: {
    query: 'Thoraipakkam, Old Mahabalipuram Road, Chennai, Tamil Nadu 600097',
    zoom: 14,
  },
  Coimbatore: {
    query: 'RS Puram, Coimbatore, Tamil Nadu 641002',
    zoom: 15,
  },
  ALL: {
    query: 'Chennai, Tamil Nadu',
    zoom: 11,
  },
};

function getGoogleMapsEmbedUrl(selection: string, fallbackQuery: string): string {
  const preset = BRANCH_EMBED_QUERIES[selection];
  const q = preset?.query ?? fallbackQuery;
  const z = preset?.zoom ?? 15;
  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&hl=en&z=${z}&ie=UTF8&iwloc=B&output=embed`;
}

function MapCameraSync({
  activeSelection,
  resolvedByName,
}: {
  activeSelection: string;
  resolvedByName: Record<string, ResolvedBranchPlace>;
}) {
  const map = useMap();
  const coreLib = useMapsLibrary('core');

  useEffect(() => {
    if (!map) return;

    const resolvedList = CLINIC_INFO.branchDetails
      .map((b) => resolvedByName[b.name])
      .filter((item): item is ResolvedBranchPlace => Boolean(item?.location));

    if (resolvedList.length === 0) return;

    if (activeSelection === 'ALL' && coreLib && resolvedList.length > 1) {
      const bounds = new coreLib.LatLngBounds();
      resolvedList.forEach((item) => bounds.extend(item.location));
      map.fitBounds(bounds, { top: 105, right: 36, bottom: 32, left: 36 });
      return;
    }

    const target =
      resolvedByName[activeSelection] ||
      resolvedByName[CLINIC_INFO.branchDetails[0].name] ||
      resolvedList[0];

    if (target?.location) {
      map.panTo(target.location);
      map.setZoom(15);
    }
  }, [map, coreLib, activeSelection, resolvedByName]);

  return null;
}

export default function ClinicLocationsMap({
  selectedBranch,
  onSelectBranch,
  defaultBranch = CLINIC_INFO.branchDetails[0].name,
  heightClassName = 'h-[280px] sm:h-[300px]',
  showBranchBar = true,
  className = '',
}: ClinicLocationsMapProps) {
  const [internalBranch, setInternalBranch] = useState<string>(defaultBranch);
  const { resolvedByName, isLoading, hasMapError, hasApiKey } = useBranchPlaces();

  const activeSelection = selectedBranch ?? internalBranch;

  const handleSelect = (branchName: string) => {
    if (selectedBranch === undefined) {
      setInternalBranch(branchName);
    }
    onSelectBranch?.(branchName);
  };

  const activeBranchInfo =
    CLINIC_INFO.branchDetails.find((b) => b.name === activeSelection) ||
    CLINIC_INFO.branchDetails[0];
  const activeResolved =
    activeSelection === 'ALL' ? undefined : resolvedByName[activeBranchInfo.name];

  const resolvedEntries = CLINIC_INFO.branchDetails
    .map((branch) => ({
      branch,
      resolved: resolvedByName[branch.name],
    }))
    .filter(
      (
        entry
      ): entry is {
        branch: (typeof CLINIC_INFO.branchDetails)[number];
        resolved: ResolvedBranchPlace;
      } => Boolean(entry.resolved?.location)
    );

  const initialCenter =
    activeResolved?.location || resolvedEntries[0]?.resolved.location || null;

  const cardTitle =
    activeSelection === 'ALL'
      ? 'SAGE — All 4 Studios'
      : `SAGE — ${activeBranchInfo.name}`;
  const cardAddress =
    activeSelection === 'ALL'
      ? 'Anna Nagar · Kotturpuram · OMR · Coimbatore'
      : activeResolved?.formattedAddress || activeBranchInfo.address;
  const openMapsHref =
    activeSelection === 'ALL'
      ? getFallbackMapsUrl('SAGE Hair Studio Anna Nagar Chennai')
      : activeResolved?.googleMapsURI || getFallbackMapsUrl(activeBranchInfo.searchQuery);

  const useSdkMap = Boolean(hasApiKey && !hasMapError && initialCenter);
  const embedSrc = getGoogleMapsEmbedUrl(activeSelection, activeBranchInfo.searchQuery);

  return (
    <div className={className}>
      {showBranchBar && (
        <div
          className="flex flex-wrap items-center gap-1.5 mb-2.5"
          role="tablist"
          aria-label="Select SAGE Studio Location"
        >
          {CLINIC_INFO.branchDetails.map((branch) => {
            const isActive = activeSelection === branch.name;
            return (
              <button
                key={branch.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelect(branch.name)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#26282E] text-white shadow-xs'
                    : 'bg-white/90 text-[#4B5563] border border-black/[0.08] hover:border-[#F1D4DF] hover:text-[#23252A]'
                }`}
              >
                {branch.name}
              </button>
            );
          })}
          <button
            type="button"
            role="tab"
            aria-selected={activeSelection === 'ALL'}
            onClick={() => handleSelect('ALL')}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
              activeSelection === 'ALL'
                ? 'bg-[#26282E] text-white shadow-xs'
                : 'bg-white/90 text-[#4B5563] border border-black/[0.08] hover:border-[#F1D4DF] hover:text-[#23252A]'
            }`}
          >
            All 4 Locations
          </button>
        </div>
      )}

      <div
        className={`relative w-full ${heightClassName} rounded-2xl overflow-hidden border border-black/[0.08] bg-[#ECECEF] shadow-[0_4px_20px_rgba(0,0,0,0.05)]`}
      >
        {/* Crisp Floating Location Overlay Card */}
        <div
          className={`absolute left-3 z-10 w-[224px] sm:w-[248px] max-w-[calc(100%-24px)] bg-white/96 backdrop-blur-md rounded-xl shadow-[0_6px_22px_rgba(0,0,0,0.14)] border border-black/[0.06] p-3 ${
            useSdkMap ? 'top-3' : 'bottom-3'
          }`}
        >
          <p className="text-[12.5px] font-semibold text-[#1F2937] leading-snug truncate flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#7A4F60] shrink-0" aria-hidden="true" />
            <span className="truncate">{cardTitle}</span>
          </p>
          <p className="mt-0.5 text-[11px] text-[#6B7280] leading-snug line-clamp-2">
            {cardAddress}
          </p>
          <a
            href={openMapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#26282E] hover:bg-[#7A4F60] text-white text-[11px] font-medium transition-colors shadow-xs"
          >
            <ExternalLink className="w-3 h-3 text-[#F1D4DF]" aria-hidden="true" />
            <span>Open in Google Maps</span>
          </a>
        </div>

        {useSdkMap && initialCenter ? (
          <GoogleMap
            defaultCenter={initialCenter}
            defaultZoom={activeSelection === 'ALL' ? 7 : 15}
            mapId="DEMO_MAP_ID"
            internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
            gestureHandling="cooperative"
            mapTypeControl={false}
            streetViewControl={false}
            fullscreenControl={true}
            className="w-full h-full"
          >
            <MapCameraSync
              activeSelection={activeSelection}
              resolvedByName={resolvedByName}
            />
            {resolvedEntries.map(({ branch, resolved }) => {
              const isSelected =
                activeSelection === branch.name ||
                (activeSelection === 'ALL' && branch.isFlagship);
              return (
                <AdvancedMarker
                  key={branch.id}
                  position={resolved.location}
                  title={`SAGE — ${branch.name} (${branch.city})`}
                  onClick={() => handleSelect(branch.name)}
                >
                  <Pin
                    background={isSelected ? '#7A4F60' : '#2F3136'}
                    borderColor={isSelected ? '#5A3644' : '#1F2937'}
                    glyphColor="#FFFFFF"
                    scale={isSelected ? 1.15 : 0.95}
                  />
                </AdvancedMarker>
              );
            })}
          </GoogleMap>
        ) : (
          <iframe
            key={embedSrc}
            title={`Google Map — ${cardTitle}`}
            src={embedSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="w-full h-full border-0"
          />
        )}

        {isLoading && hasApiKey && !useSdkMap && (
          <div className="pointer-events-none absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 border border-black/[0.08] text-[11px] font-medium text-[#4B5563] shadow-xs">
            <span>Locating pin…</span>
          </div>
        )}
      </div>
    </div>
  );
}

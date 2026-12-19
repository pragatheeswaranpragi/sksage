import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  APILoadingStatus,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { CLINIC_INFO } from '../data/clinicData';

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export interface ResolvedBranchPlace {
  branchName: string;
  location: LatLngPoint;
  formattedAddress?: string;
  displayName?: string;
  googleMapsURI?: string;
}

interface BranchPlacesContextValue {
  resolvedByName: Record<string, ResolvedBranchPlace>;
  isLoading: boolean;
  hasMapError: boolean;
  hasApiKey: boolean;
}

const BranchPlacesContext = createContext<BranchPlacesContextValue>({
  resolvedByName: {},
  isLoading: false,
  hasMapError: false,
  hasApiKey: false,
});

function isQuotaError(err: unknown): boolean {
  const msg = String((err as { message?: string; status?: string })?.message || err || '');
  const status = String(
    (err as { status?: string; code?: unknown })?.status ||
      (err as { code?: unknown })?.code ||
      ''
  );
  return (
    msg.includes('RESOURCE_EXHAUSTED') ||
    msg.includes('OVER_QUERY_LIMIT') ||
    msg.includes('QuotaExceededError') ||
    msg.includes('OverQuotaMapError') ||
    msg.includes('429') ||
    status === 'RESOURCE_EXHAUSTED' ||
    status === 'OVER_QUERY_LIMIT' ||
    status === '429'
  );
}

function toLatLngLiteral(
  loc: google.maps.LatLng | google.maps.LatLngLiteral | null | undefined
): LatLngPoint | null {
  if (!loc) return null;
  if (typeof (loc as google.maps.LatLng).lat === 'function') {
    const latLng = loc as google.maps.LatLng;
    return { lat: latLng.lat(), lng: latLng.lng() };
  }
  const literal = loc as LatLngPoint;
  if (typeof literal.lat === 'number' && typeof literal.lng === 'number') {
    return { lat: literal.lat, lng: literal.lng };
  }
  return null;
}

const DEFAULT_BRANCH_COORDS: Record<string, ResolvedBranchPlace> = {
  'Anna Nagar': {
    branchName: 'Anna Nagar',
    location: { lat: 13.085, lng: 80.2101 },
    formattedAddress: 'No. 45, 3rd Avenue, Anna Nagar, Chennai, Tamil Nadu 600040',
  },
  Kotturpuram: {
    branchName: 'Kotturpuram',
    location: { lat: 13.0185, lng: 80.2412 },
    formattedAddress: 'Kotturpuram, Chennai, Tamil Nadu 600085',
  },
  OMR: {
    branchName: 'OMR',
    location: { lat: 12.9388, lng: 80.2377 },
    formattedAddress: 'Old Mahabalipuram Road (OMR), Thoraipakkam, Chennai, Tamil Nadu 600097',
  },
  Coimbatore: {
    branchName: 'Coimbatore',
    location: { lat: 11.0076, lng: 76.9513 },
    formattedAddress: 'RS Puram, Coimbatore, Tamil Nadu 641002',
  },
};

function ApiBranchPlacesProvider({ children }: { children: ReactNode }) {
  const placesLib = useMapsLibrary('places');
  const loadingStatus = useApiLoadingStatus();
  const [resolvedByName, setResolvedByName] =
    useState<Record<string, ResolvedBranchPlace>>(DEFAULT_BRANCH_COORDS);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const fetchedOnceRef = useRef(false);

  const hasMapError =
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE;

  useEffect(() => {
    if (hasMapError) {
      setIsLoading(false);
      return;
    }
    if (!placesLib || fetchedOnceRef.current) return;

    fetchedOnceRef.current = true;
    let cancelled = false;

    const loadAllBranches = async () => {
      setIsLoading(true);
      const nextMap: Record<string, ResolvedBranchPlace> = {};

      await Promise.all(
        CLINIC_INFO.branchDetails.map(async (branch) => {
          try {
            const { places } = await placesLib.Place.searchByText({
              textQuery: branch.searchQuery,
              fields: ['displayName', 'formattedAddress', 'location', 'googleMapsURI'],
              language: 'en',
              region: 'in',
              maxResultCount: 1,
            });

            const firstPlace = places?.[0];
            const coords = toLatLngLiteral(firstPlace?.location);
            if (firstPlace && coords) {
              nextMap[branch.name] = {
                branchName: branch.name,
                location: coords,
                formattedAddress: firstPlace.formattedAddress || undefined,
                displayName: firstPlace.displayName || undefined,
                googleMapsURI: firstPlace.googleMapsURI || undefined,
              };
            }
          } catch (err) {
            if (isQuotaError(err)) {
              window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
            }
          }
        })
      );

      if (!cancelled) {
        setResolvedByName((prev) => ({ ...prev, ...nextMap }));
        setIsLoading(false);
      }
    };

    void loadAllBranches();

    return () => {
      cancelled = true;
    };
  }, [hasMapError, placesLib]);

  return (
    <BranchPlacesContext.Provider
      value={{
        resolvedByName,
        isLoading,
        hasMapError,
        hasApiKey: true,
      }}
    >
      {children}
    </BranchPlacesContext.Provider>
  );
}

export function BranchPlacesProvider({
  hasApiKey,
  children,
}: {
  hasApiKey: boolean;
  children: ReactNode;
}) {
  if (!hasApiKey) {
    return (
      <BranchPlacesContext.Provider
        value={{
          resolvedByName: {},
          isLoading: false,
          hasMapError: false,
          hasApiKey: false,
        }}
      >
        {children}
      </BranchPlacesContext.Provider>
    );
  }

  return <ApiBranchPlacesProvider>{children}</ApiBranchPlacesProvider>;
}

export function useBranchPlaces() {
  return useContext(BranchPlacesContext);
}

import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { Globe2, MapPin } from 'lucide-react';
import { getWhatsAppLink } from '../config/siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

interface DestinationHub {
  id: string;
  city: string;
  region: string;
  role: 'Headquarters' | 'India Hub' | 'Global Destination';
  lat: number;
  lng: number;
  zoom: number;
  summary: string;
}

// Curated destination hubs served by AURA by Radhe (general city-center coordinates)
const DESTINATION_HUBS: DestinationHub[] = [
  {
    id: 'kanpur',
    city: 'Kanpur',
    region: 'Uttar Pradesh, India',
    role: 'Headquarters',
    lat: 26.4499,
    lng: 80.3319,
    zoom: 12,
    summary: 'Flagship planning studio, royal decor production house, and consultation desk.',
  },
  {
    id: 'udaipur',
    city: 'Udaipur',
    region: 'Rajasthan, India',
    role: 'India Hub',
    lat: 24.5854,
    lng: 73.7125,
    zoom: 11,
    summary: 'Lakefront palace weddings, heritage processions, and multi-day NRI celebrations.',
  },
  {
    id: 'jaipur',
    city: 'Jaipur',
    region: 'Rajasthan, India',
    role: 'India Hub',
    lat: 26.9124,
    lng: 75.7873,
    zoom: 11,
    summary: 'Rajwada fort weddings, vintage car baraats, and royal courtyard receptions.',
  },
  {
    id: 'goa',
    city: 'Goa',
    region: 'West Coast, India',
    role: 'India Hub',
    lat: 15.2993,
    lng: 74.124,
    zoom: 10,
    summary: 'Beachfront pheras, sunset yacht soirées, and coastal resort buyouts.',
  },
  {
    id: 'delhi',
    city: 'New Delhi NCR',
    region: 'India',
    role: 'India Hub',
    lat: 28.6139,
    lng: 77.209,
    zoom: 10,
    summary: 'Five-star ballroom galas, luxury farmhouse weddings, and corporate summits.',
  },
  {
    id: 'dubai',
    city: 'Dubai',
    region: 'United Arab Emirates',
    role: 'Global Destination',
    lat: 25.2048,
    lng: 55.2708,
    zoom: 11,
    summary: 'Yacht celebrations, exotic car convoys, and luxury NRI destination weddings.',
  },
  {
    id: 'bali',
    city: 'Bali',
    region: 'Indonesia',
    role: 'Global Destination',
    lat: -8.4095,
    lng: 115.1889,
    zoom: 10,
    summary: 'Cliffside ceremonies, private pool villa buyouts, and tropical honeymoons.',
  },
  {
    id: 'santorini',
    city: 'Santorini',
    region: 'Greece · Europe',
    role: 'Global Destination',
    lat: 36.3932,
    lng: 25.4615,
    zoom: 11,
    summary: 'Romantic caldera honeymoons, intimate vow renewals, and island yacht charters.',
  },
  {
    id: 'paris',
    city: 'Paris',
    region: 'France · Europe',
    role: 'Global Destination',
    lat: 48.8566,
    lng: 2.3522,
    zoom: 11,
    summary: 'Château celebrations, luxury European honeymoon itineraries, and private dining.',
  },
];

function CameraController({ target }: { target: DestinationHub | null }) {
  const map = useMap();
  const targetLat = target?.lat ?? 26.4499;
  const targetLng = target?.lng ?? 80.3319;
  const targetZoom = target?.zoom ?? 5;

  useEffect(() => {
    if (!map || !target) return;
    map.panTo({ lat: targetLat, lng: targetLng });
    map.setZoom(targetZoom);
  }, [map, target, targetLat, targetLng, targetZoom]);

  return null;
}

export function VenueLocatorMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [selectedHubId, setSelectedHubId] = useState<string>('kanpur');
  const [infoHubId, setInfoHubId] = useState<string | null>('kanpur');
  const [filterRole, setFilterRole] = useState<
    'All' | 'India' | 'Global'
  >('All');

  const visibleHubs = DESTINATION_HUBS.filter((hub) => {
    if (filterRole === 'All') return true;
    if (filterRole === 'India') {
      return hub.role === 'Headquarters' || hub.role === 'India Hub';
    }
    return hub.role === 'Global Destination';
  });

  const selectedHub =
    DESTINATION_HUBS.find((h) => h.id === selectedHubId) ?? DESTINATION_HUBS[0];
  const infoHub = infoHubId
    ? DESTINATION_HUBS.find((h) => h.id === infoHubId) ?? null
    : null;

  return (
    <section className="py-20 md:py-28 bg-white border-t border-[#E6DCD2]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E6DCD2] pb-6">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="inline-flex items-center gap-2 font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
              <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Pan-India &amp; Global Reach</span>
            </span>
            <h2 className="font-display text-[32px] leading-[38px] md:text-[42px] md:leading-[48px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
              Signature Wedding &amp; Honeymoon Hubs
            </h2>
            <p className="font-body text-[15px] leading-[25px] text-[#5B5956]">
              Explore our Kanpur headquarters, premier Indian heritage cities, and curated international wedding and honeymoon destinations.
            </p>
          </div>

          <div className="flex items-center border border-[#E6DCD2] bg-[#F8F4EC]/70 p-0.5 self-start md:self-auto">
            {(['All', 'India', 'Global'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilterRole(tab)}
                className={`px-4 py-2 font-label text-[10px] font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap ${
                  filterRole === tab
                    ? 'bg-[#0B0B0B] text-[#FFEFD7]'
                    : 'text-[#5B5956] hover:text-[#0B0B0B]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Interactive Map Canvas */}
          <div className="lg:col-span-8 overflow-hidden border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] bg-[#F8F4EC] min-h-[460px] h-[460px] relative shadow-[0_12px_34px_rgba(11,11,11,0.05)]">
            {apiKey ? (
              <APIProvider apiKey={apiKey} language="en" region="IN">
                <GoogleMap
                  defaultCenter={{ lat: 26.4499, lng: 80.3319 }}
                  defaultZoom={5}
                  mapId="DEMO_MAP_ID"
                  internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                  gestureHandling="greedy"
                  className="w-full h-full"
                >
                  <CameraController target={selectedHub} />

                  {visibleHubs.map((hub) => {
                    const isHQ = hub.role === 'Headquarters';
                    const isSelected = hub.id === selectedHubId;
                    return (
                      <AdvancedMarker
                        key={hub.id}
                        position={{ lat: hub.lat, lng: hub.lng }}
                        title={`${hub.city} — ${hub.role}`}
                        onClick={() => {
                          setSelectedHubId(hub.id);
                          setInfoHubId(hub.id);
                        }}
                      >
                        <Pin
                          background={
                            isHQ ? '#641C32' : isSelected ? '#C6A15B' : '#0B0B0B'
                          }
                          borderColor={isSelected ? '#FFEFD7' : '#C6A15B'}
                          glyphColor={isHQ || !isSelected ? '#C6A15B' : '#0B0B0B'}
                          scale={isSelected ? 1.2 : 1}
                        />
                      </AdvancedMarker>
                    );
                  })}

                  {infoHub && (
                    <InfoWindow
                      position={{ lat: infoHub.lat, lng: infoHub.lng }}
                      onCloseClick={() => setInfoHubId(null)}
                      pixelOffset={[0, -34]}
                    >
                      <div className="p-1 max-w-[230px] text-[#0B0B0B]">
                        <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#775A1A] m-0">
                          {infoHub.role}
                        </p>
                        <h3 className="text-[16px] font-semibold mt-0.5 mb-1">
                          {infoHub.city}
                        </h3>
                        <p className="text-[12px] leading-[17px] text-[#474646] m-0">
                          {infoHub.summary}
                        </p>
                      </div>
                    </InfoWindow>
                  )}
                </GoogleMap>
              </APIProvider>
            ) : (
              <div className="w-full h-full relative bg-[#F8F4EC]">
                <iframe
                  title={`Map of ${selectedHub.city}, ${selectedHub.region}`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(`${selectedHub.city}, ${selectedHub.region}`)}&t=&z=${selectedHub.zoom}&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-[300px] bg-white/95 backdrop-blur-sm border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] p-3.5 shadow-lg flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-[#775A1A]">
                      <MapPin className="w-3 h-3 text-[#641C32]" aria-hidden="true" />
                      {selectedHub.role}
                    </span>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selectedHub.city}, ${selectedHub.region}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label text-[10px] font-bold uppercase tracking-[0.08em] text-[#641C32] underline underline-offset-2 hover:text-[#3F0017]"
                    >
                      Open Map
                    </a>
                  </div>
                  <p className="font-display text-[17px] leading-[21px] font-semibold text-[#0B0B0B]">
                    {selectedHub.city}, {selectedHub.region}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Hub Selector List */}
          <div className="lg:col-span-4 flex flex-col gap-3 max-h-[460px] overflow-y-auto pr-1">
            {visibleHubs.map((hub) => {
              const active = hub.id === selectedHubId;
              return (
                <button
                  key={hub.id}
                  type="button"
                  onClick={() => {
                    setSelectedHubId(hub.id);
                    setInfoHubId(hub.id);
                  }}
                  className={`text-left p-4 border transition-colors cursor-pointer flex flex-col gap-1.5 ${
                    active
                      ? 'bg-[#0B0B0B] text-[#F8F4EC] border-[#C6A15B] border-t-2 border-t-[#C6A15B]'
                      : 'bg-[#FAF8F4] text-[#0B0B0B] border-[#E6DCD2] hover:border-[#C6A15B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-label text-[10px] font-bold uppercase tracking-[0.1em] ${
                        active ? 'text-[#C6A15B]' : 'text-[#775A1A]'
                      }`}
                    >
                      {hub.role}
                    </span>
                    <span
                      className={`font-body text-[11px] ${
                        active ? 'text-[#C9C6C5]' : 'text-[#787776]'
                      }`}
                    >
                      {hub.region}
                    </span>
                  </div>
                  <h3 className="font-display text-[22px] leading-[26px] font-semibold">
                    {hub.city}
                  </h3>
                  <p
                    className={`font-body text-[13px] leading-[19px] ${
                      active ? 'text-[#E6E2DC]' : 'text-[#474646]'
                    }`}
                  >
                    {hub.summary}
                  </p>
                  {active && (
                    <a
                      href={getWhatsAppLink(
                        `Hello AURA by Radhe, I would like to plan a celebration or honeymoon in ${hub.city} (${hub.region}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-1 inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#C6A15B] hover:text-[#FFEFD7]"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5" />
                      <span>Enquire for {hub.city}</span>
                    </a>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

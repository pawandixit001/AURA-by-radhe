import { useState } from 'react';
import { ArrowDown, ArrowRight, Check, ChevronDown, ChevronUp } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
} from '../config/siteConfig';
import { ThemeImage } from '../components/ThemeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { getGalleryFullWebpUrl } from '../utils/galleryMedia';

interface PackagesPageProps {
  onNavigate: (route: PageRoute) => void;
}

interface TierDossier {
  id: string;
  baseLakhs: number;
  guestScale: string;
  duration: string;
  teamSize: string;
  leadTime: string;
  previewImage: string;
  previewFallback: string;
  previewCaption: string;
  overview: string;
  pillars: { title: string; items: string[] }[];
  upgrades: string[];
  quoteNote: string;
}

const TIER_DOSSIERS: Record<string, TierDossier> = {
  silver: {
    id: 'silver',
    baseLakhs: 5,
    guestScale: '30 – 80 Guests',
    duration: '1 Event · Up to 8 Hours',
    teamSize: '4 – 6 Specialists',
    leadTime: '2 – 4 Weeks Ideal',
    previewImage: getGalleryFullWebpUrl('/images/gallery_unique_kirtan_sanctuary.jpg'),
    previewFallback: '/images/gallery_unique_kirtan_sanctuary.jpg',
    previewCaption: 'Reference aesthetic · Dusk Haveli Bhajan Sandhya',
    overview:
      'Designed for refined intimate gatherings—milestone birthdays, home Bhajan Kirtans, baby showers, and family anniversaries—where quiet elegance, fresh seasonal styling, and calm setup matter most.',
    pillars: [
      {
        title: 'Design & Decor Architecture',
        items: [
          'Curated bespoke moodboard tailored to your venue colours',
          'Focal stage or ceremonial backdrop (up to 14 ft wide)',
          'Coordinated welcome signage and entry plinth styling',
        ],
      },
      {
        title: 'Floral & Ambient Styling',
        items: [
          'Fresh seasonal florals, foliage runners, or sculptural accents',
          'Warm amber ambient lighting & subtle backdrop pin-spotting',
          'Refined table centrepieces for primary seating zone',
        ],
      },
      {
        title: 'Management & Execution',
        items: [
          'Dedicated on-site setup and teardown supervisor',
          'Single WhatsApp planning lead for timeline approvals',
          'Clean venue handover immediately after the celebration',
        ],
      },
      {
        title: 'Optional Readiness',
        items: [
          'Acoustic sound setup coordination for kirtan or speeches',
          'Curated cake table or prasad counter presentation',
          'Recommended local caterer & photographer referrals',
        ],
      },
    ],
    upgrades: [
      'Imported exotic orchid & rose density upgrade',
      'Live instrumentalist, bhajan mandali, or DJ setup',
      'Custom velvet invitations & guest return hampers',
      'Candid photography & highlight reel coverage',
    ],
    quoteNote:
      'Ideal starting framework for private residences, boutique club lounges, and intimate banquet halls.',
  },
  gold: {
    id: 'gold',
    baseLakhs: 10,
    guestScale: '80 – 200 Guests',
    duration: '1 – 2 Functions',
    teamSize: '8 – 12 Specialists',
    leadTime: '4 – 8 Weeks Ideal',
    previewImage: getGalleryFullWebpUrl('/images/gallery_real_haldi_lucknow.jpg'),
    previewFallback: '/images/gallery_real_haldi_lucknow.jpg',
    previewCaption: 'Reference aesthetic · Sunlit Haveli Phoolon Ki Haldi',
    overview:
      'Tailored for grand family functions, formal engagements, sangeet previews, and silver or golden jubilee anniversaries seeking layered floral architecture, curated photo moments, and active vendor oversight.',
    pillars: [
      {
        title: 'Design & Decor Architecture',
        items: [
          'Custom colour palette & layered drape-and-floral main stage',
          'Architectural welcome entrance gate & framed family photo wall',
          'Styled lounge vignettes or ritual seating platforms',
        ],
      },
      {
        title: 'Floral & Ambient Styling',
        items: [
          'Generous fresh floral volume across stage, gate & aisle',
          'Coordinated uplighting, chandelier accents & table candles',
          'Custom linen selection and curated centrepiece trios',
        ],
      },
      {
        title: 'Management & Execution',
        items: [
          'Dedicated planning lead with scheduled pre-event walk-through',
          'On-site vendor coordination (venue, catering, sound & photo)',
          'Structured run-of-show schedule shared with family hosts',
        ],
      },
      {
        title: 'Hospitality Support',
        items: [
          'Guest welcome desk setup & seating chart alignment',
          'Priority WhatsApp concierge throughout planning window',
          'Optional chauffeured sedan booking for family VIPs',
        ],
      },
    ],
    upgrades: [
      'Custom LED wall backdrop & concert lighting cues',
      'Vintage convertible or exotic sports car arrival',
      'Live Sufi / acoustic duo or anchor booking',
      'Full bridal styling & makeup artist coordination',
    ],
    quoteNote:
      'Frequently chosen for luxury lawn engagements, hotel ballroom receptions, and multi-function celebrations.',
  },
  royal: {
    id: 'royal',
    baseLakhs: 15,
    guestScale: '200 – 500 Guests',
    duration: '2 – 3 Ceremonies',
    teamSize: '18 – 28 Specialists',
    leadTime: '2 – 5 Months Ideal',
    previewImage: getGalleryFullWebpUrl('/images/gallery_real_sangeet_udaipur.jpg'),
    previewFallback: '/images/gallery_real_sangeet_udaipur.jpg',
    previewCaption: 'Reference aesthetic · Lakeside Sufi & Lantern Sangeet',
    overview:
      'Our most requested signature commission for royal weddings, grand reception galas, and high-profile corporate evenings—uniting heritage palace aesthetics, theatrical lighting, exotic florals, and senior production leadership.',
    pillars: [
      {
        title: 'Architectural Set Design',
        items: [
          'Bespoke carved mandap, Mughal arch, or chandelier stage build',
          '3D spatial visualization & detailed floral blueprint sign-off',
          'Grand processional walkway, bar facade & lounge islands',
        ],
      },
      {
        title: 'Exotic Florals & Theatrical Lighting',
        items: [
          'Dense imported orchids, garden roses & seasonal mogra drapery',
          'Bohemian crystal chandeliers, truss rigging & warm pin-spots',
          'Synchronized varmala, sangeet & reception lighting choreography',
        ],
      },
      {
        title: 'Senior Production Direction',
        items: [
          'Dedicated senior production director + floor zone managers',
          'Complete vendor contracting, technical riders & rehearsal runs',
          'Dedicated bride, groom & immediate family shadow coordinators',
        ],
      },
      {
        title: 'Hospitality & Advisory',
        items: [
          'Preferred hotel room-block negotiation & welcome desk staffing',
          'Luxury car baraat coordination & VIP airport transfer planning',
          'Curated artist, DJ & fine-art cinema shortlist advisory',
        ],
      },
    ],
    upgrades: [
      'Helicopter baraat entry with DGCA permission handling',
      'Celebrity headline singer or renowned Sufi ensemble',
      'Multi-drone cinematic wedding film & editorial album',
      'Custom velvet-boxed wedding invitations & room hampers',
    ],
    quoteNote:
      'Tailored for flagship Kanpur, Lucknow, Jaipur, Udaipur, Goa, Delhi NCR, and Mumbai weddings.',
  },
  'complete-wedding': {
    id: 'complete-wedding',
    baseLakhs: 20,
    guestScale: '250 – 1,000+ Guests',
    duration: 'Multi-Day (3 – 4 Days)',
    teamSize: '30 – 50+ Concierge Team',
    leadTime: '4 – 10 Months Ideal',
    previewImage: getGalleryFullWebpUrl('/images/gallery_unique_mandap_lakeside.jpg'),
    previewFallback: '/images/gallery_unique_mandap_lakeside.jpg',
    previewCaption: 'Reference aesthetic · Floating Lakefront Sandstone Mandap',
    overview:
      'A turnkey “Shaadi to Honeymoon” house commission covering every ritual, venue buyout, hospitality wing, luxury transport fleet, and post-wedding getaway under one dedicated director.',
    pillars: [
      {
        title: 'Complete Multi-Day Art Direction',
        items: [
          'Distinct visual identities for Haldi, Mehendi, Sangeet, Pheras & Reception',
          'Full venue buyout architecture, tenting, lounges & dining halls',
          'Custom stationery suite, monogrammed linens & signage system',
        ],
      },
      {
        title: 'Production, Florals & Show Direction',
        items: [
          'Imported & heirloom floral installations refreshed across all days',
          'Concert-grade audio, LED stagecraft & theatrical pyro timing',
          'Dedicated backstage show-caller for family performances & artists',
        ],
      },
      {
        title: 'Guest Hospitality & NRI Desk',
        items: [
          '24/7 WhatsApp & video desk for international NRI families',
          'Airport meet-and-greet, hotel check-ins, room hampers & itinerary cards',
          'Fleet management of sedans, coaches & dedicated elder assistance',
        ],
      },
      {
        title: 'Luxury Travel & Honeymoon Advisory',
        items: [
          'Hotel block, heritage palace & destination venue contracting',
          'Helicopter, vintage car, private jet or sunset yacht coordination',
          'Bespoke international honeymoon itinerary planning included',
        ],
      },
    ],
    upgrades: [
      'Private charter jet movements for VIP family delegations',
      'Multiple celebrity performances & international choreographers',
      'Full European / Maldives / Bali post-wedding world tour booking',
      'Dedicated culinary festival with Michelin-style live counters',
    ],
    quoteNote:
      'Built for multi-day destination weddings across India, Dubai, Bali, Thailand, Europe, and worldwide.',
  },
};

const COMPARISON_ROWS = [
  { label: 'Ideal Guest Scale', values: ['30 – 80 Guests', '80 – 200 Guests', '200 – 500 Guests', '250 – 1,000+ Guests'] },
  { label: 'Event Coverage', values: ['1 Function', '1 – 2 Functions', '2 – 3 Ceremonies', 'Full 3 – 4 Days'] },
  { label: 'Concept & Moodboard', values: ['Curated Theme', 'Custom Palette', '3D Blueprint & Mockup', 'Multi-Day Art Direction'] },
  { label: 'Stage & Mandap Build', values: ['Focal Backdrop', 'Designer Drape Stage', 'Bespoke Architecture', 'Full Venue Transformation'] },
  { label: 'Floral Styling', values: ['Seasonal Accents', 'Lush Fresh Backdrop', 'Exotic Statement Florals', 'Heirloom & Imported'] },
  { label: 'Lighting & AV', values: ['Warm Ambient', 'Accent Uplights', 'Designer Rigging & Spot', 'Concert-Grade Show'] },
  { label: 'On-Site Team', values: ['Day-of Supervisor', 'Planning Lead + Crew', 'Senior Director + Zones', '30–50+ Concierge Desk'] },
  { label: 'Vendor & Artist Desk', values: ['Referral Support', 'On-Day Coordination', 'Contracting & Rehearsals', 'Full End-to-End Handling'] },
  { label: 'Guest Hospitality', values: ['On Request', 'Welcome Desk', 'Hotel Block Advisory', '24/7 Airport-to-Farewell'] },
  { label: 'Luxury Travel & Honeymoon', values: ['On Request', 'On Request', 'VIP Fleet Advisory', 'Jet, Yacht & Honeymoon Desk'] },
];

const ADD_ONS = [
  {
    id: 'cars',
    num: '01',
    title: 'Vintage & Exotic Car Fleet',
    detail: 'Chauffeured 1930s classic convertibles, luxury sedans, and sports cars styled in fresh florals for baraat and VIP transfers.',
    wa: 'Hello AURA by Radhe, I would like to add a Vintage or Exotic Car Fleet to my event package.',
  },
  {
    id: 'helicopter',
    num: '02',
    title: 'Helicopter Baraat Entry',
    detail: 'Complete DGCA clearances, temporary estate helipad preparation, wind-safe petal showers, and ground protocol coordination.',
    wa: 'Hello AURA by Radhe, I would like to enquire about adding a Helicopter Baraat Entry.',
  },
  {
    id: 'jet',
    num: '03',
    title: 'Private Jet & VIP Charters',
    detail: 'Discreet charter scheduling and tarmac welcome desks for NRI families, dignitaries, and destination wedding guests.',
    wa: 'Hello AURA by Radhe, I would like to enquire about Private Jet Charter coordination.',
  },
  {
    id: 'artist',
    num: '04',
    title: 'Celebrity Artists & Sufi Nights',
    detail: 'Booking acclaimed singers, live Sufi ensembles, fusion bands, anchors, and concert DJs with stage production riders.',
    wa: 'Hello AURA by Radhe, I would like to enquire about Celebrity Artist & Live Entertainment bookings.',
  },
  {
    id: 'cinema',
    num: '05',
    title: 'Fine-Art Photo & Cinema',
    detail: 'Editorial candid photographers, multi-camera 4K wedding filmmakers, aerial drones, and heirloom linen albums.',
    wa: 'Hello AURA by Radhe, I would like to enquire about Luxury Photography & Wedding Cinema.',
  },
  {
    id: 'honeymoon',
    num: '06',
    title: 'Bespoke Global Honeymoons',
    detail: 'Tailored post-wedding escapes across Paris, Switzerland, Amalfi Coast, Maldives, Bali, and Dubai under one roof.',
    wa: 'Hello AURA by Radhe, I would like to plan a Bespoke International Honeymoon alongside my wedding package.',
  },
];

const PAYMENT_MILESTONES = [
  {
    step: '01',
    percent: '25%',
    title: 'Date Reservation Retainer',
    detail: 'Locks your wedding dates, dedicated planning lead, and initial venue & concept calendar.',
  },
  {
    step: '02',
    percent: '35%',
    title: 'Design & Vendor Lock',
    detail: 'Released upon 3D moodboard approval to commission custom builds, florals, and production partners.',
  },
  {
    step: '03',
    percent: '40%',
    title: 'Pre-Event Final Settlement',
    detail: 'Completed prior to load-in and rehearsal day so every crew, bloom, and light cue arrives seamlessly.',
  },
];

const PACKAGE_FAQS = [
  {
    q: 'Are Silver (₹5 Lakh), Gold (₹10 Lakh), Royal (₹15 Lakh), and Complete Wedding (₹20 Lakh) final fixed prices?',
    a: 'No—these are starting prices only to give you clear investment benchmarks. Final quotes are tailored precisely around your venue architecture, city or destination, guest count, number of ceremonies, floral volume, and custom add-ons such as celebrity artists or aviation.',
  },
  {
    q: 'Can we customize or combine features from two different packages?',
    a: 'Yes, every commission is built around your family’s exact needs. Many hosts pair our Royal decor architecture with Complete Wedding hospitality management or add select luxury transport options directly to a Gold celebration.',
  },
  {
    q: 'Do you cover destination weddings outside Kanpur and Uttar Pradesh?',
    a: 'Yes. While our flagship studio is in Civil Lines, Kanpur, our production teams regularly execute celebrations across Lucknow, Delhi NCR, Mumbai, Jaipur, Udaipur, Goa, Bengaluru, Hyderabad, Kolkata, Dubai, Bali, Europe, and worldwide destinations.',
  },
  {
    q: 'How soon should we reserve our package dates?',
    a: 'For peak winter wedding dates and heritage palaces, we recommend reserving 4 to 10 months in advance. Intimate Silver and Gold celebrations can typically be planned smoothly within 3 to 8 weeks.',
  },
];

const BRIEF_TIERS = [
  { id: 'silver', label: 'Silver', priceLabel: '₹5 Lakh', baseLakhs: 5 },
  { id: 'gold', label: 'Gold', priceLabel: '₹10 Lakh', baseLakhs: 10 },
  { id: 'royal', label: 'Royal', priceLabel: '₹15 Lakh', baseLakhs: 15 },
  { id: 'complete-wedding', label: 'Complete Wedding', priceLabel: '₹20 Lakh', baseLakhs: 20 },
  { id: 'bespoke', label: 'Bespoke Destination', priceLabel: '₹50 Lakh+', baseLakhs: 50 },
];

const GUEST_SCALES = ['Under 80', '80 – 200', '200 – 500', '500+ Guests'];
const CITY_SCOPES = ['Kanpur / Lucknow', 'Major Indian City', 'Heritage Palace', 'International'];

function formatLakh(value: number): string {
  return Number.isInteger(value) ? `₹${value}L` : `₹${value.toFixed(2)}L`;
}

export function PackagesPage({ onNavigate }: PackagesPageProps) {
  const [selectedTierId, setSelectedTierId] = useState<string>('royal');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Proposal Brief Builder state
  const [briefTierId, setBriefTierId] = useState<string>('royal');
  const [briefGuests, setBriefGuests] = useState<string>(GUEST_SCALES[2]);
  const [briefScope, setBriefScope] = useState<string>(CITY_SCOPES[0]);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  const activePkg =
    SITE_CONFIG.packages.find((p) => p.id === selectedTierId) ??
    SITE_CONFIG.packages[2];
  const activeDossier =
    TIER_DOSSIERS[activePkg.id] ?? TIER_DOSSIERS['royal'];

  const activeTierIndex = Math.max(
    0,
    SITE_CONFIG.packages.findIndex((p) => p.id === activePkg.id)
  );

  const briefTier = BRIEF_TIERS.find((t) => t.id === briefTierId) ?? BRIEF_TIERS[2];

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const inspectTier = (tierId: string) => {
    setSelectedTierId(tierId);
    setBriefTierId(tierId);
    scrollToSection('tier-dossier');
  };

  const selectedAddOnTitles = ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).map(
    (a) => a.title
  );

  const briefMessage = [
    'Hello AURA by Radhe, I prepared a celebration brief on your Packages page:',
    `• Starting Tier: ${briefTier.label} (Starting From ${briefTier.priceLabel})`,
    `• Guest Count: ${briefGuests}`,
    `• Location / Scope: ${briefScope}`,
    selectedAddOnTitles.length > 0
      ? `• Requested Add-Ons: ${selectedAddOnTitles.join(', ')}`
      : '• Add-Ons: None selected yet',
    'Please share a tailored proposal and availability.',
  ].join('\n');

  return (
    <div className="bg-[#F8F4EC]">
      {/* 1. Full-Bleed Candlelit Banquet Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/35">
        <div className="absolute inset-0">
          <ThemeImage
            src="/images/packages_hero_banquet.jpg"
            alt="Candlelit royal wedding dinner setting with brass candelabras, white roses, and deep burgundy velvet napkins inside a sandstone palace courtyard"
            fallbackLabel="AURA by Radhe Packages"
            priority
            className="w-full h-full object-cover object-right opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/85 to-[#0B0B0B]/18"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-[#0B0B0B]/20"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-28 flex flex-col justify-center min-h-[440px] md:min-h-[510px]">
          <div className="max-w-2xl flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-[#C6A15B]" aria-hidden="true" />
              <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
                Investment Dossier · 2026–27
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[60px] md:leading-[66px] font-semibold text-white tracking-[-0.5px] [text-wrap:balance]">
              Signature Celebration Packages
            </h1>
            <p className="font-display italic text-[19px] md:text-[22px] leading-[29px] text-[#FFEFD7]/95">
              Four thoughtfully structured frameworks tailored precisely to your celebration.
            </p>
            <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-[#E6E2DC]/90 max-w-xl">
              Review transparent starting benchmarks, visual tier walkthroughs,
              side-by-side deliverables, milestone billing, and prepare your
              personalized proposal brief in under a minute.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <button
                type="button"
                onClick={() => scrollToSection('packages-grid')}
                className="inline-flex items-center gap-2 bg-[#C6A15B] text-[#271900] hover:bg-[#FFEFD7] px-6 py-3 font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Compare Tiers</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('proposal-builder')}
                className="inline-flex items-center gap-2 font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFEFD7] hover:text-[#C6A15B] transition-colors cursor-pointer whitespace-nowrap border-b border-[#C6A15B]/50 pb-1"
              >
                <span>Build Proposal Brief</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Section Index Strip */}
      <nav
        aria-label="Packages sections"
        className="bg-white border-b border-[#E6DCD2]"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-3.5 flex items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar">
          {[
            { id: 'packages-grid', label: '01 · Starting Tiers' },
            { id: 'tier-dossier', label: '02 · Inside Each Tier' },
            { id: 'comparison-matrix', label: '03 · Comparison Matrix' },
            { id: 'proposal-builder', label: '04 · Proposal Brief' },
            { id: 'add-ons', label: '05 · Add-Ons' },
            { id: 'payment-terms', label: '06 · Payment Terms' },
            { id: 'package-faqs', label: '07 · FAQs' },
          ].map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="font-body text-[12.5px] font-semibold text-[#5B5956] hover:text-[#641C32] whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums"
            >
              {link.label}
            </button>
          ))}
        </div>
      </nav>

      {/* 3. Architectural 4-Tier Package Cards */}
      <section id="packages-grid" className="py-16 md:py-22 bg-[#F8F4EC] scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1">
              <span className="font-body text-[12px] font-semibold text-[#775A1A]">
                Starting Investment Benchmarks
              </span>
              <h2 className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-[#0B0B0B]">
                Select Your Celebration Tier
              </h2>
            </div>
            <p className="font-body text-[13px] text-[#5B5956] max-w-sm">
              First consultation is complimentary. Click any tier to inspect full
              deliverables, reference photography, and milestone billing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {SITE_CONFIG.packages.map((pkg, idx) => {
              const dossier = TIER_DOSSIERS[pkg.id];
              const isSelected = pkg.id === selectedTierId;
              return (
                <article
                  key={pkg.id}
                  className={`p-6 xl:p-7 flex flex-col justify-between gap-6 border transition-colors ${
                    pkg.featured
                      ? 'bg-[#0B0B0B] text-[#F8F4EC] border-[#C6A15B] shadow-[0_20px_48px_rgba(11,11,11,0.18)]'
                      : isSelected
                      ? 'bg-white text-[#0B0B0B] border-[#C6A15B]'
                      : 'bg-white text-[#0B0B0B] border-[#DFD5C7] hover:border-[#C6A15B]/80'
                  }`}
                >
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-2 font-body text-[12px]">
                        <span
                          className={`font-semibold ${
                            pkg.featured ? 'text-[#C6A15B]' : 'text-[#775A1A]'
                          }`}
                        >
                          {pkg.featured ? 'Most Requested' : `Tier 0${idx + 1}`}
                        </span>
                        {isSelected && (
                          <span
                            className={`text-[11px] font-semibold ${
                              pkg.featured ? 'text-[#FFEFD7]' : 'text-[#641C32]'
                            }`}
                          >
                            Viewing Scope
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-[29px] leading-[33px] font-semibold pt-0.5">
                        {pkg.name}
                      </h3>

                      <div className="pt-1">
                        <p className="font-display text-[34px] leading-none font-semibold tabular-nums text-[#C6A15B]">
                          {pkg.startingPrice}
                        </p>
                        <span
                          className={`font-body text-[11.5px] block mt-1.5 ${
                            pkg.featured ? 'text-[#C9C6C5]' : 'text-[#6A6763]'
                          }`}
                        >
                          Starting price · Onwards
                        </span>
                      </div>

                      {dossier && (
                        <p
                          className={`font-body text-[12px] pt-1 tabular-nums ${
                            pkg.featured ? 'text-[#D6C6A4]' : 'text-[#775A1A]'
                          }`}
                        >
                          {dossier.guestScale} <span aria-hidden="true">·</span>{' '}
                          {dossier.duration.split('·')[0].trim()}
                        </p>
                      )}

                      <p
                        className={`font-body text-[13px] leading-[20px] pt-0.5 ${
                          pkg.featured ? 'text-[#C9C6C5]' : 'text-[#474646]'
                        }`}
                      >
                        {pkg.idealFor}
                      </p>
                    </div>

                    <ul
                      className={`border-t divide-y ${
                        pkg.featured
                          ? 'border-[#33312F] divide-[#262421]'
                          : 'border-[#EFE8DF] divide-[#EFE8DF]'
                      }`}
                    >
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="py-2.5 flex items-start gap-2.5 text-[13px] leading-[19px]"
                        >
                          <span
                            className="w-1.5 h-1.5 rotate-45 bg-[#C6A15B] shrink-0 mt-2"
                            aria-hidden="true"
                          />
                          <span
                            className={
                              pkg.featured ? 'text-[#E5E2E1]' : 'text-[#0B0B0B]'
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col gap-2">
                    <a
                      href={getWhatsAppLink(pkg.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 px-4 py-3 font-label text-[10.5px] font-bold uppercase tracking-[0.11em] transition-colors whitespace-nowrap ${
                        pkg.featured
                          ? 'bg-[#C6A15B] text-[#271900] hover:bg-[#FFEFD7]'
                          : 'bg-[#0B0B0B] text-[#F8F4EC] hover:bg-[#641C32]'
                      }`}
                    >
                      <WhatsAppIcon
                        className={`w-4 h-4 shrink-0 ${
                          pkg.featured ? 'text-[#271900]' : 'text-[#C6A15B]'
                        }`}
                      />
                      <span>WhatsApp Quote</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => inspectTier(pkg.id)}
                      className={`py-2 font-body text-[12px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        pkg.featured
                          ? 'text-[#C6A15B] hover:text-[#FFEFD7]'
                          : 'text-[#641C32] hover:text-[#0B0B0B]'
                      }`}
                    >
                      Inspect Full Scope ↓
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="font-body text-[13px] leading-[22px] text-[#5B5956] text-center border-t border-[#E0D6C9] pt-6 max-w-3xl mx-auto">
            * These are starting prices only. Please{' '}
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="font-semibold text-[#641C32] underline underline-offset-2 hover:text-[#3F0017] cursor-pointer"
            >
              contact us
            </button>{' '}
            or message us on{' '}
            <a
              href={getWhatsAppLink(
                'Hello AURA by Radhe, I would like to finalize the pricing for a wedding package.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#641C32] underline underline-offset-2 hover:text-[#3F0017]"
            >
              WhatsApp (+91 95698 62667)
            </a>{' '}
            to finalize your exact quote based on venue scale, guest count,
            floral volume, city or destination, and custom luxury add-ons.
          </p>
        </div>
      </section>

      {/* 4. Visual Interactive Detailed Tier Dossier */}
      <section
        id="tier-dossier"
        className="py-16 md:py-24 bg-white border-y border-[#E6DCD2] scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1 max-w-xl">
              <span className="font-body text-[12px] font-semibold text-[#775A1A]">
                Detailed Breakdown
              </span>
              <h2 className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
                Inside Each Package Commission
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Select package tier"
              className="flex items-center overflow-x-auto no-scrollbar border border-[#DFD5C7] bg-[#FAF8F4] p-1 self-start lg:self-auto"
            >
              {SITE_CONFIG.packages.map((pkg) => {
                const isSelected = pkg.id === activePkg.id;
                return (
                  <button
                    key={pkg.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedTierId(pkg.id);
                      setBriefTierId(pkg.id);
                    }}
                    className={`px-4 py-2 font-label text-[10.5px] font-bold uppercase tracking-[0.11em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B0B0B] text-[#FFEFD7]'
                        : 'text-[#5B5956] hover:text-[#0B0B0B]'
                    }`}
                  >
                    {pkg.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Visual Reference + Comprehensive Deliverables */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-[#EFE8DF] pb-7 items-center">
                <div className="md:col-span-5 flex flex-col gap-1.5">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#E7E0D4] border border-[#E0D6C9]">
                    <ThemeImage
                      src={activeDossier.previewImage}
                      fallbackSrc={activeDossier.previewFallback}
                      alt={activeDossier.previewCaption}
                      fallbackLabel={activePkg.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-body text-[11.5px] text-[#7A756E]">
                    {activeDossier.previewCaption}
                  </span>
                </div>

                <div className="md:col-span-7 flex flex-col gap-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-display text-[32px] leading-[36px] font-semibold text-[#0B0B0B]">
                      {activePkg.name} Package
                    </h3>
                    <div className="text-left sm:text-right">
                      <p className="font-display text-[32px] leading-none font-semibold text-[#C6A15B] tabular-nums">
                        {activePkg.startingPrice}
                      </p>
                      <span className="font-body text-[11px] text-[#6A6763]">
                        Starting price
                      </span>
                    </div>
                  </div>

                  <p className="font-body text-[14.5px] leading-[24px] text-[#474646]">
                    {activeDossier.overview}
                  </p>

                  <div className="grid grid-cols-2 gap-x-5 gap-y-3 pt-3 border-t border-[#EFE8DF]">
                    {[
                      { label: 'Guest Scale', value: activeDossier.guestScale },
                      { label: 'Coverage', value: activeDossier.duration },
                      { label: 'Team Size', value: activeDossier.teamSize },
                      { label: 'Booking Window', value: activeDossier.leadTime },
                    ].map((spec) => (
                      <div key={spec.label} className="flex flex-col gap-0.5">
                        <span className="font-body text-[11px] text-[#775A1A]">
                          {spec.label}
                        </span>
                        <span className="font-body text-[13.5px] font-semibold text-[#0B0B0B] tabular-nums">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* 4 Deliverable Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
                {activeDossier.pillars.map((pillar, idx) => (
                  <div
                    key={pillar.title}
                    className="flex flex-col gap-3 border-t border-[#E6DCD2] pt-4"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-[17px] font-semibold text-[#C6A15B] tabular-nums">
                        0{idx + 1}
                      </span>
                      <h4 className="font-display text-[21px] leading-[26px] font-semibold text-[#0B0B0B]">
                        {pillar.title}
                      </h4>
                    </div>
                    <ul className="flex flex-col gap-2">
                      {pillar.items.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 font-body text-[13.5px] leading-[20px] text-[#3B3936]"
                        >
                          <span
                            className="w-1 h-1 rotate-45 bg-[#C6A15B] shrink-0 mt-2.5"
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Obsidian Summary, Upgrades & Action Card */}
            <aside className="lg:col-span-4 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/45 p-7 md:p-8 flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 border-b border-[#C6A15B]/25 pb-5">
                  <span className="font-body text-[12px] text-[#C6A15B]">
                    Popular Upgrades
                  </span>
                  <h4 className="font-display text-[26px] leading-[32px] font-semibold text-white">
                    Tailor Your {activePkg.name} Tier
                  </h4>
                  <p className="font-body text-[13px] leading-[20px] text-[#C9C6C5]">
                    {activeDossier.quoteNote}
                  </p>
                </div>

                <ul className="flex flex-col divide-y divide-[#2A2825]">
                  {activeDossier.upgrades.map((up) => (
                    <li
                      key={up}
                      className="py-2.5 flex items-start gap-2.5 font-body text-[13.5px] leading-[20px] text-[#E6E2DC]"
                    >
                      <span className="text-[#C6A15B] shrink-0 font-bold" aria-hidden="true">
                        +
                      </span>
                      <span>{up}</span>
                    </li>
                  ))}
                </ul>

                <div className="border-t border-[#C6A15B]/25 pt-4 flex flex-col gap-1.5">
                  <span className="font-body text-[12px] text-[#C6A15B]">
                    Sample Milestone Split ({activePkg.startingPrice} Base)
                  </span>
                  <p className="font-body text-[13px] text-[#E6E2DC] tabular-nums">
                    {formatLakh(activeDossier.baseLakhs * 0.25)} Booking{' '}
                    <span className="text-[#C6A15B]" aria-hidden="true">·</span>{' '}
                    {formatLakh(activeDossier.baseLakhs * 0.35)} Design{' '}
                    <span className="text-[#C6A15B]" aria-hidden="true">·</span>{' '}
                    {formatLakh(activeDossier.baseLakhs * 0.4)} Final
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={getWhatsAppLink(
                    `Hello AURA by Radhe, I reviewed the detailed ${activePkg.name} Package (Starting From ${activePkg.startingPrice}) and would like a customized proposal.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#271900]" />
                  <span>Request {activePkg.name} Proposal</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#C6A15B]/50 text-[#F8F4EC] font-label text-[10.5px] font-bold uppercase tracking-[0.13em] hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book Consultation Call</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. Side-by-Side Comparison Matrix (Sticky first col + active tier sync) */}
      <section id="comparison-matrix" className="py-16 md:py-24 bg-[#F8F4EC] scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1">
              <span className="font-body text-[12px] font-semibold text-[#775A1A]">
                Side-by-Side Matrix
              </span>
              <h2 className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-[#0B0B0B]">
                Complete Tier Comparison
              </h2>
            </div>
            <span className="font-body text-[13px] text-[#641C32] font-semibold">
              Click any column header to inspect that tier
            </span>
          </div>

          <div className="overflow-x-auto bg-white border border-[#DFD5C7]">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="bg-[#0B0B0B] text-[#F8F4EC]">
                  <th className="sticky left-0 z-10 bg-[#0B0B0B] py-5 px-5 font-body text-[12px] font-semibold text-[#C6A15B] align-bottom min-w-[190px]">
                    Deliverable Scope
                  </th>
                  {SITE_CONFIG.packages.map((pkg, idx) => {
                    const isColActive = idx === activeTierIndex;
                    return (
                      <th
                        key={pkg.id}
                        className={`py-5 px-5 align-bottom transition-colors ${
                          isColActive ? 'bg-[#1D1914] border-b-2 border-b-[#C6A15B]' : ''
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedTierId(pkg.id);
                            setBriefTierId(pkg.id);
                          }}
                          className="text-left w-full cursor-pointer group"
                        >
                          <span
                            className={`font-display text-[21px] font-semibold block transition-colors ${
                              isColActive
                                ? 'text-[#FFEFD7]'
                                : 'text-white group-hover:text-[#C6A15B]'
                            }`}
                          >
                            {pkg.name}
                          </span>
                          <span className="font-body text-[12px] text-[#C6A15B] tabular-nums block mt-0.5">
                            {pkg.startingPrice}+
                          </span>
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE8DF]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-[#FAF8F4] transition-colors">
                    <td className="sticky left-0 z-10 bg-white py-4 px-5 font-body text-[13px] font-semibold text-[#775A1A] border-r border-[#EFE8DF]">
                      {row.label}
                    </td>
                    {row.values.map((val, idx) => (
                      <td
                        key={`${row.label}-${idx}`}
                        className={`py-4 px-5 font-body text-[13.5px] text-[#0B0B0B] tabular-nums transition-colors ${
                          idx === activeTierIndex
                            ? 'bg-[#FAF5E9] font-semibold'
                            : ''
                        }`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Interactive Proposal Brief Builder */}
      <section
        id="proposal-builder"
        className="py-16 md:py-24 bg-white border-y border-[#E6DCD2] scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col gap-1.5 border-t-2 border-[#C6A15B] pt-6 max-w-2xl">
            <span className="font-body text-[12px] font-semibold text-[#775A1A]">
              Instant Concierge Brief
            </span>
            <h2 className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
              Build Your Proposal Brief
            </h2>
            <p className="font-body text-[15px] leading-[24px] text-[#5B5956]">
              Select your preferred starting tier, guest scale, location, and
              add-ons to preview milestone billing and send a structured brief
              directly to our planning desk.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Controls */}
            <div className="lg:col-span-7 flex flex-col gap-7">
              {/* Step 1: Tier */}
              <div className="flex flex-col gap-3">
                <span className="font-body text-[13px] font-semibold text-[#0B0B0B]">
                  1. Choose Starting Tier
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {BRIEF_TIERS.map((tier) => {
                    const active = briefTierId === tier.id;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setBriefTierId(tier.id)}
                        className={`p-3.5 text-left border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B0B0B] text-[#FFEFD7] border-[#C6A15B]'
                            : 'bg-[#FAF8F4] text-[#0B0B0B] border-[#E0D6C9] hover:border-[#C6A15B]'
                        }`}
                      >
                        <span className="font-display text-[19px] font-semibold block leading-tight">
                          {tier.label}
                        </span>
                        <span
                          className={`font-body text-[12px] tabular-nums block mt-0.5 ${
                            active ? 'text-[#C6A15B]' : 'text-[#775A1A]'
                          }`}
                        >
                          {tier.priceLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Guest Count */}
              <div className="flex flex-col gap-3">
                <span className="font-body text-[13px] font-semibold text-[#0B0B0B]">
                  2. Approximate Guest Count
                </span>
                <div className="flex flex-wrap gap-2">
                  {GUEST_SCALES.map((scale) => {
                    const active = briefGuests === scale;
                    return (
                      <button
                        key={scale}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setBriefGuests(scale)}
                        className={`px-4 py-2 border font-body text-[13px] transition-colors cursor-pointer whitespace-nowrap tabular-nums ${
                          active
                            ? 'bg-[#0B0B0B] text-[#FFEFD7] border-[#C6A15B]'
                            : 'bg-[#FAF8F4] text-[#474646] border-[#E0D6C9] hover:border-[#C6A15B]'
                        }`}
                      >
                        {scale}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: City / Destination */}
              <div className="flex flex-col gap-3">
                <span className="font-body text-[13px] font-semibold text-[#0B0B0B]">
                  3. Location / Production Scope
                </span>
                <div className="flex flex-wrap gap-2">
                  {CITY_SCOPES.map((scope) => {
                    const active = briefScope === scope;
                    return (
                      <button
                        key={scope}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setBriefScope(scope)}
                        className={`px-4 py-2 border font-body text-[13px] transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-[#0B0B0B] text-[#FFEFD7] border-[#C6A15B]'
                            : 'bg-[#FAF8F4] text-[#474646] border-[#E0D6C9] hover:border-[#C6A15B]'
                        }`}
                      >
                        {scope}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 4: Add-Ons */}
              <div className="flex flex-col gap-3">
                <span className="font-body text-[13px] font-semibold text-[#0B0B0B]">
                  4. Optional Add-Ons <span className="font-normal text-[#7A756E]">(priced on consultation)</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ADD_ONS.map((addon) => {
                    const checked = selectedAddOns.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleAddOn(addon.id)}
                        className={`px-4 py-3 border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#FAF5E9] border-[#C6A15B] text-[#0B0B0B]'
                            : 'bg-white border-[#E0D6C9] text-[#474646] hover:border-[#C6A15B]'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 shrink-0 border flex items-center justify-center ${
                            checked
                              ? 'bg-[#0B0B0B] border-[#0B0B0B] text-[#C6A15B]'
                              : 'border-[#B9B0A4]'
                          }`}
                          aria-hidden="true"
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="font-body text-[13px] font-medium truncate">
                          {addon.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Brief Summary Card */}
            <aside className="lg:col-span-5 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/50 border-t-2 border-t-[#C6A15B] p-7 md:p-8 flex flex-col gap-6">
              <div className="border-b border-[#C6A15B]/25 pb-5 flex flex-col gap-1">
                <span className="font-body text-[12px] text-[#C6A15B]">
                  Your Summary Brief
                </span>
                <h3 className="font-display text-[32px] leading-[36px] font-semibold text-white">
                  {briefTier.label}
                </h3>
                <p className="font-display text-[34px] leading-none font-semibold text-[#C6A15B] tabular-nums pt-1">
                  {briefTier.priceLabel}
                </p>
                <span className="font-body text-[11.5px] text-[#C9C6C5] pt-1">
                  Starting benchmark only · Final quote confirmed on consultation
                </span>
              </div>

              <dl className="flex flex-col gap-3 text-[13.5px] border-b border-[#2A2825] pb-5">
                <div className="flex justify-between gap-3">
                  <dt className="text-[#9A9690]">Guest Scale</dt>
                  <dd className="text-white font-semibold tabular-nums">{briefGuests}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#9A9690]">Destination</dt>
                  <dd className="text-white font-semibold text-right">{briefScope}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[#9A9690]">Add-Ons</dt>
                  <dd className="text-white font-semibold text-right">
                    {selectedAddOnTitles.length > 0
                      ? `${selectedAddOnTitles.length} selected`
                      : 'None'}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-2">
                <span className="font-body text-[12px] text-[#C6A15B]">
                  Base Milestone Schedule (25% / 35% / 40%)
                </span>
                <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                  {[
                    { label: 'Booking', pct: 0.25 },
                    { label: 'Design Lock', pct: 0.35 },
                    { label: 'Pre-Event', pct: 0.4 },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="border border-[#2E2A26] py-2.5 px-2 bg-[#141210]"
                    >
                      <span className="font-display text-[20px] font-semibold text-white tabular-nums block">
                        {formatLakh(briefTier.baseLakhs * m.pct)}
                        {briefTier.id === 'bespoke' ? '+' : ''}
                      </span>
                      <span className="font-body text-[10.5px] text-[#B8B4AE]">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={getWhatsAppLink(briefMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#271900]" />
                  <span>Send Brief on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#C6A15B]/50 text-[#F8F4EC] font-label text-[10.5px] font-bold uppercase tracking-[0.13em] hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Book Consultation Call</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 7. Curated Bespoke Add-Ons (À La Carte) */}
      <section id="add-ons" className="py-16 md:py-24 bg-[#F8F4EC] scroll-mt-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1 max-w-2xl">
              <span className="font-body text-[12px] font-semibold text-[#775A1A]">
                À La Carte Concierge
              </span>
              <h2 className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
                Signature Enhancements &amp; Luxury Add-Ons
              </h2>
              <p className="font-body text-[15px] leading-[25px] text-[#5B5956]">
                Pair any celebration tier with aviation, vintage arrivals,
                headline artists, editorial cinema, or tailor-made international
                honeymoons—priced individually upon request.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/luxury-services')}
              className="font-body text-[13px] font-semibold text-[#641C32] hover:text-[#0B0B0B] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Explore Luxury Desk →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
            {ADD_ONS.map((item) => (
              <div
                key={item.num}
                className="flex flex-col justify-between gap-4 border-t border-[#D8CEC0] pt-5"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-display text-[17px] font-semibold text-[#C6A15B] tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="font-display text-[24px] leading-[30px] font-semibold text-[#0B0B0B]">
                    {item.title}
                  </h3>
                  <p className="font-body text-[14px] leading-[22px] text-[#474646]">
                    {item.detail}
                  </p>
                </div>
                <a
                  href={getWhatsAppLink(item.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-body text-[13px] font-semibold text-[#641C32] hover:text-[#0B0B0B] transition-colors self-start"
                >
                  <span>Enquire Add-On</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Transparent Payment Schedule & Quote Factors */}
      <section
        id="payment-terms"
        className="py-16 md:py-24 bg-white border-y border-[#E6DCD2] scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="flex flex-col gap-1.5 border-t-2 border-[#C6A15B] pt-6 max-w-2xl">
            <span className="font-body text-[12px] font-semibold text-[#775A1A]">
              Clarity &amp; Governance
            </span>
            <h2 className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
              Milestone Payment Schedule
            </h2>
            <p className="font-body text-[15px] leading-[25px] text-[#5B5956]">
              Every booking follows a clear written contract with itemized
              deliverables and milestone billing—zero hidden charges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {PAYMENT_MILESTONES.map((m) => (
              <div
                key={m.step}
                className="border-t border-[#D8CEC0] pt-6 flex flex-col gap-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display text-[48px] leading-none font-semibold text-[#0B0B0B] tabular-nums">
                    {m.percent}
                  </span>
                  <span className="font-body text-[12px] font-semibold text-[#775A1A] tabular-nums">
                    Milestone {m.step}
                  </span>
                </div>
                <h3 className="font-display text-[24px] leading-[30px] font-semibold text-[#0B0B0B] pt-1">
                  {m.title}
                </h3>
                <p className="font-body text-[14px] leading-[22px] text-[#474646]">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#FAF8F4] border border-[#E6DCD2] p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: '01 · Venue & City', text: 'Local lawns vs. palace buyouts and interstate or global freight.' },
              { label: '02 · Scale & Days', text: 'Guest count, number of ceremonies, and banquet hall dimensions.' },
              { label: '03 · Floral Density', text: 'Seasonal Indian blooms vs. imported orchids, peonies & roses.' },
              { label: '04 · Live & Luxury', text: 'Celebrity artists, bespoke bars, aviation, yacht & hotel blocks.' },
            ].map((factor) => (
              <div key={factor.label} className="flex flex-col gap-1">
                <span className="font-body text-[12px] font-semibold text-[#775A1A] tabular-nums">
                  {factor.label}
                </span>
                <p className="font-body text-[13px] leading-[20px] text-[#474646]">
                  {factor.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Package FAQs */}
      <section id="package-faqs" className="py-16 md:py-24 bg-[#F8F4EC] scroll-mt-20">
        <div className="max-w-[920px] mx-auto px-5 md:px-10 flex flex-col gap-8">
          <div className="text-center flex flex-col gap-1.5">
            <span className="font-body text-[12px] font-semibold text-[#775A1A]">
              Investment Questions
            </span>
            <h2 className="font-display text-[32px] md:text-[40px] leading-[38px] md:leading-[46px] font-semibold text-[#0B0B0B]">
              Frequently Asked About Packages
            </h2>
          </div>

          <div className="divide-y divide-[#D8CEC0] border-y border-[#D8CEC0]">
            {PACKAGE_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="font-display text-[21px] leading-[27px] font-semibold text-[#0B0B0B] group-hover:text-[#641C32] transition-colors">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#C6A15B] shrink-0" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#775A1A] shrink-0" aria-hidden="true" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-5 font-body text-[14.5px] leading-[24px] text-[#474646] max-w-3xl">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Bespoke ₹50 Lakh+ Custom Proposal Band */}
      <section className="py-16 md:py-22 bg-[#0B0B0B] text-[#F8F4EC] border-t border-[#C6A15B]/35">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="h-[1px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                Bespoke Commission
              </span>
            </div>
            <h2 className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-white [text-wrap:balance]">
              Planning a Destination Production Above ₹50 Lakh+?
            </h2>
            <p className="font-body text-[14.5px] md:text-[15.5px] leading-[25px] text-[#C9C6C5]">
              Final investment reflects venue architecture, guest scale, exotic
              florals, artist riders, aviation, and hospitality. Share your dates
              for a private, itemized house proposal.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={getWhatsAppLink(
                'Hello AURA by Radhe, I would like to request a custom proposal above ₹50 Lakh+.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#C6A15B]/60 text-[#F8F4EC] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:border-[#C6A15B] hover:bg-[#163626] transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

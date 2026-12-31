import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  LayoutGrid,
  Maximize2,
  Rows3,
  X,
} from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type GalleryItem,
  type PageRoute,
} from '../config/siteConfig';
import { ThemeImage } from '../components/ThemeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import {
  GALLERY_HERO_JPG,
  GALLERY_HERO_WEBP,
  getGalleryFullWebpUrl,
  getGalleryThumbUrl,
  preloadImage,
} from '../utils/galleryMedia';

interface GalleryPageProps {
  onNavigate?: (route: PageRoute) => void;
}

const GALLERY_FILTERS: ('All' | GalleryItem['category'])[] = [
  'All',
  'Weddings & Rituals',
  'Sangeet & Galas',
  'Bhajan & Devotional',
  'Private Soirées',
  'Luxury Arrivals & Travel',
];

type TierFilter = 'all' | 'intimate' | 'signature' | 'bespoke';

const TIER_FILTERS: { id: TierFilter; label: string }[] = [
  { id: 'all', label: 'All Tiers' },
  { id: 'intimate', label: '₹5L – ₹10L' },
  { id: 'signature', label: '₹15L – ₹20L' },
  { id: 'bespoke', label: 'Bespoke & Concierge' },
];

type LayoutMode = 'exhibition' | 'grid';

interface ExhibitionRow {
  type: 'pair-wide' | 'triptych';
  label: string;
  subtitle: string;
  items: GalleryItem[];
}

function matchesTierFilter(item: GalleryItem, tier: TierFilter): boolean {
  if (tier === 'all') return true;
  const g = item.tierGuide.toLowerCase();
  if (tier === 'intimate') {
    return g.includes('silver') || g.includes('gold') || g.includes('5 lakh') || g.includes('10 lakh');
  }
  if (tier === 'signature') {
    return g.includes('royal') || g.includes('complete wedding') || g.includes('15 lakh') || g.includes('20 lakh');
  }
  return g.includes('bespoke') || g.includes('concierge') || g.includes('add-on') || g.includes('50 lakh');
}

function buildExhibitionRows(items: GalleryItem[]): ExhibitionRow[] {
  const specs: Array<{
    type: 'pair-wide' | 'triptych';
    label: string;
    subtitle: string;
    count: number;
  }> = [
    {
      type: 'pair-wide',
      label: 'Signature Twilight & Night Productions',
      subtitle: 'Candlelit courtyard pheras and lakeside Sufi lighting choreography.',
      count: 2,
    },
    {
      type: 'triptych',
      label: 'Heritage Rituals, Ballrooms & Devotion',
      subtitle: 'From sunlit marigold courtyards to orchid-lined crystal halls.',
      count: 3,
    },
    {
      type: 'pair-wide',
      label: 'Architectural Banquets & Gala Staging',
      subtitle: 'Symmetrical mirror dining and black-tie executive prosceniums.',
      count: 2,
    },
    {
      type: 'triptych',
      label: 'Sacred Sanctums & Garden Lounges',
      subtitle: 'Mogra-draped shrines, brass jhulas, and heirloom banyan lawns.',
      count: 3,
    },
    {
      type: 'triptych',
      label: 'Intimate Soirées & Classic Arrivals',
      subtitle: 'Private jubilee tables, garden showers, and vintage motorcades.',
      count: 3,
    },
    {
      type: 'triptych',
      label: 'Global Yachts & Private Aviation',
      subtitle: 'Maritime lounges, estate helipads, and discreet tarmac welcomes.',
      count: 3,
    },
  ];

  const rows: ExhibitionRow[] = [];
  let cursor = 0;
  for (const spec of specs) {
    const slice = items.slice(cursor, cursor + spec.count);
    if (slice.length > 0) {
      rows.push({
        type: spec.type,
        label: spec.label,
        subtitle: spec.subtitle,
        items: slice,
      });
    }
    cursor += spec.count;
  }
  return rows;
}

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | GalleryItem['category']>('All');
  const [activeTier, setActiveTier] = useState<TierFilter>('all');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('exhibition');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const touchStartX = useRef<number | null>(null);

  const filtered = SITE_CONFIG.gallery.filter((item) => {
    const catMatch = activeCategory === 'All' || item.category === activeCategory;
    const tierMatch = matchesTierFilter(item, activeTier);
    return catMatch && tierMatch;
  });

  const isExhibitionAll =
    layoutMode === 'exhibition' &&
    activeCategory === 'All' &&
    activeTier === 'all' &&
    filtered.length >= 18;

  const spotlightItem = isExhibitionAll ? filtered[0] : null;
  const middleItems = isExhibitionAll ? filtered.slice(1, filtered.length - 1) : [];
  const closingItem = isExhibitionAll ? filtered[filtered.length - 1] : null;
  const exhibitionRows = isExhibitionAll ? buildExhibitionRows(middleItems) : [];

  const lightboxItem =
    lightboxIndex !== null && lightboxIndex >= 0 && lightboxIndex < filtered.length
      ? filtered[lightboxIndex]
      : null;

  const showPrev = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((curr) =>
      curr === null ? null : (curr + 1) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, showPrev, showNext]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null || filtered.length === 0) return;
    const prev = filtered[(lightboxIndex - 1 + filtered.length) % filtered.length];
    const next = filtered[(lightboxIndex + 1) % filtered.length];
    if (prev) preloadImage(getGalleryFullWebpUrl(prev.imageUrl));
    if (next) preloadImage(getGalleryFullWebpUrl(next.imageUrl));
  }, [lightboxIndex, filtered]);

  const handleCategoryChange = (cat: 'All' | GalleryItem['category']) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  const handleTierChange = (tier: TierFilter) => {
    setActiveTier(tier);
    setLightboxIndex(null);
  };

  const handleResetFilters = () => {
    setActiveCategory('All');
    setActiveTier('all');
    setLightboxIndex(null);
  };

  const openLightboxForItem = (itemId: string) => {
    const idx = filtered.findIndex((entry) => entry.id === itemId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const getPlateNumber = (itemId: string) => {
    const globalIdx = SITE_CONFIG.gallery.findIndex((entry) => entry.id === itemId);
    return String(globalIdx + 1).padStart(2, '0');
  };

  const getCategoryCount = (cat: 'All' | GalleryItem['category']) =>
    SITE_CONFIG.gallery.filter(
      (item) =>
        (cat === 'All' || item.category === cat) && matchesTierFilter(item, activeTier)
    ).length;

  const disciplineCount = new Set(SITE_CONFIG.gallery.map((g) => g.category)).size;

  const handleCopyRef = async (item: GalleryItem) => {
    const refText = `AURA by Radhe · Plate ${getPlateNumber(item.id)} — ${item.title} (${item.venue}, ${item.location} · ${item.tierGuide})`;
    try {
      await navigator.clipboard.writeText(refText);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const scrollToExhibition = () => {
    const el = document.getElementById('exhibition-bar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderGalleryPlate = (
    item: GalleryItem,
    variant: 'wide' | 'standard',
    eager = false
  ) => {
    const plateNumber = getPlateNumber(item.id);
    const isWide = variant === 'wide';
    const thumbSrc = getGalleryThumbUrl(item.imageUrl);
    const warmFull = () => preloadImage(getGalleryFullWebpUrl(item.imageUrl));

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => openLightboxForItem(item.id)}
        onMouseEnter={warmFull}
        onFocus={warmFull}
        aria-label={`Inspect Plate ${plateNumber}: ${item.title}`}
        className="group text-left bg-transparent flex flex-col h-full cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A15B] focus-visible:outline-offset-4"
      >
        <div
          className={`relative w-full overflow-hidden bg-[#E7E0D4] border border-[#DFD5C7] group-hover:border-[#C6A15B] transition-colors duration-200 shrink-0 ${
            isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
          }`}
        >
          <ThemeImage
            src={thumbSrc}
            fallbackSrc={item.imageUrl}
            alt={`${item.title} — ${item.venue}, ${item.location}`}
            fallbackLabel={item.title}
            priority={eager}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/65 via-[#0B0B0B]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4"
            aria-hidden="true"
          >
            <span className="font-body text-[12px] text-[#F8F4EC]/95 tracking-wide">
              {item.season}
            </span>
            <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFEFD7]">
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Plate</span>
            </span>
          </div>
        </div>

        <div className="pt-4 flex flex-col flex-1 gap-1.5">
          <div className="flex items-center justify-between gap-3 font-body text-[12px] text-[#775A1A]">
            <span className="truncate font-semibold">{item.category}</span>
            <span className="tabular-nums text-[#787570] whitespace-nowrap shrink-0">
              Plate {plateNumber}
            </span>
          </div>

          <h3
            className={`font-display font-semibold text-[#0B0B0B] group-hover:text-[#641C32] transition-colors ${
              isWide
                ? 'text-[26px] leading-[32px] md:text-[28px] md:leading-[34px]'
                : 'text-[22px] leading-[27px]'
            }`}
          >
            {item.title}
          </h3>

          <p className="font-body text-[13.5px] leading-[20px] text-[#5B5956]">
            {item.venue} <span className="text-[#C6A15B]" aria-hidden="true">·</span>{' '}
            {item.location}
          </p>

          <div className="pt-3 mt-auto border-t border-[#E6DCD2] flex items-center justify-between gap-2 text-[12px]">
            <span className="font-body font-semibold text-[#641C32] tabular-nums">
              {item.tierGuide}
            </span>
            <span className="font-body text-[#6A6763] tabular-nums whitespace-nowrap">
              {item.guestScale}
            </span>
          </div>
        </div>
      </button>
    );
  };

  return (
    <div className="bg-[#F8F4EC]">
      {/* 1. Full-Bleed Architectural Gallery Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/35">
        <div className="absolute inset-0">
          <ThemeImage
            src={GALLERY_HERO_WEBP}
            fallbackSrc={GALLERY_HERO_JPG}
            alt="Opulent Indian heritage palace ballroom illuminated by golden crystal chandeliers with sculptural white orchid floral arches and mirror-reflected marble floors"
            fallbackLabel="AURA by Radhe Visual Monograph"
            priority
            className="w-full h-full object-cover object-right opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B] via-[#0B0B0B]/82 to-[#0B0B0B]/15"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-[#0B0B0B]/20"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 py-20 md:py-28 flex flex-col justify-center min-h-[430px] md:min-h-[500px]">
          <div className="max-w-2xl flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-[#C6A15B]" aria-hidden="true" />
              <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
                Private Exhibition &amp; Archive
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[60px] md:leading-[66px] font-semibold text-white tracking-[-0.5px] [text-wrap:balance]">
              Signature Celebrations &amp; Exclusive Plates
            </h1>
            <p className="font-display italic text-[19px] md:text-[22px] leading-[29px] text-[#FFEFD7]/95">
              Eighteen bespoke, one-of-a-kind productions curated across India &amp; worldwide.
            </p>
            <p className="font-body text-[15px] md:text-[16px] leading-[26px] text-[#E6E2DC]/90 max-w-xl">
              Explore lakefront Udaipur mandaps, Mughal mirror banquets, black-tie
              ballrooms, serene Bhajan sandhyas, private charters, and coastal vows—each
              paired with honest tier guidance.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-3">
              <button
                type="button"
                onClick={scrollToExhibition}
                className="inline-flex items-center gap-2 bg-[#C6A15B] text-[#271900] hover:bg-[#FFEFD7] px-6 py-3 font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Explore Exhibition</span>
                <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('/packages')}
                  className="inline-flex items-center gap-2 font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFEFD7] hover:text-[#C6A15B] transition-colors cursor-pointer whitespace-nowrap border-b border-[#C6A15B]/50 pb-1"
                >
                  <span>View Packages &amp; Pricing</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quiet Monograph Index Strip */}
      <section
        aria-label="Portfolio highlights"
        className="bg-[#FFFFFF] text-[#0B0B0B] border-b border-[#E6DCD2]"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-5 grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0 lg:divide-x lg:divide-[#E6DCD2]">
          {[
            { label: 'Exclusive Archive', value: `${SITE_CONFIG.gallery.length} Unique Plates` },
            { label: 'Curated Disciplines', value: `${disciplineCount} Collections` },
            { label: 'Production Reach', value: 'India · Dubai · Global' },
            { label: 'Investment Scope', value: '₹5 Lakh to ₹50 Lakh+' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-0.5 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span className="font-body text-[12px] text-[#775A1A]">
                {item.label}
              </span>
              <span className="font-display text-[21px] md:text-[23px] font-semibold text-[#0B0B0B] tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Sticky Curatorial Filter & View Toolbar (flush under 80px header) */}
      <section
        id="exhibition-bar"
        className="sticky top-20 z-30 bg-[#F8F4EC]/95 backdrop-blur-md border-b border-[#E0D6C9] scroll-mt-20"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-2 py-1">
          {/* Primary Category Underline Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2">
            <div
              className="flex items-center gap-5 md:gap-7 overflow-x-auto no-scrollbar"
              role="tablist"
              aria-label="Gallery collections"
            >
              {GALLERY_FILTERS.map((cat) => {
                const isActive = activeCategory === cat;
                const count = getCategoryCount(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleCategoryChange(cat)}
                    className={`py-3 border-b-2 font-label text-[11px] font-bold uppercase tracking-[0.11em] whitespace-nowrap shrink-0 cursor-pointer transition-colors inline-flex items-center gap-1.5 ${
                      isActive
                        ? 'border-[#641C32] text-[#641C32]'
                        : 'border-transparent text-[#5B5956] hover:text-[#0B0B0B] hover:border-[#C6A15B]'
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`tabular-nums text-[10px] ${
                        isActive ? 'text-[#C6A15B]' : 'text-[#8D8A85]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-4 pb-2 lg:pb-0">
              <p className="font-body text-[12px] text-[#5B5956] tabular-nums whitespace-nowrap">
                <strong className="font-semibold text-[#0B0B0B]">{filtered.length}</strong>{' '}
                {filtered.length === 1 ? 'plate' : 'plates'} shown
              </p>

              {activeCategory === 'All' && activeTier === 'all' && (
                <div
                  className="flex items-center border border-[#D8CEC0] bg-white p-0.5"
                  role="group"
                  aria-label="Gallery layout"
                >
                  <button
                    type="button"
                    onClick={() => setLayoutMode('exhibition')}
                    aria-pressed={layoutMode === 'exhibition'}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-label text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                      layoutMode === 'exhibition'
                        ? 'bg-[#0B0B0B] text-[#FFEFD7]'
                        : 'text-[#5B5956] hover:text-[#0B0B0B]'
                    }`}
                  >
                    <Rows3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Exhibition</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutMode('grid')}
                    aria-pressed={layoutMode === 'grid'}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-label text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                      layoutMode === 'grid'
                        ? 'bg-[#0B0B0B] text-[#FFEFD7]'
                        : 'text-[#5B5956] hover:text-[#0B0B0B]'
                    }`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Grid</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quiet Tier Filter Strip */}
          <div className="flex items-center gap-4 overflow-x-auto no-scrollbar border-t border-[#E6DCD2] pt-2 pb-1.5">
            <span className="font-body text-[11px] text-[#7A756E] whitespace-nowrap shrink-0">
              Filter by tier:
            </span>
            <div className="flex items-center gap-1" role="group" aria-label="Filter by investment tier">
              {TIER_FILTERS.map((tf) => {
                const selected = activeTier === tf.id;
                return (
                  <button
                    key={tf.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleTierChange(tf.id)}
                    className={`px-3 py-1 font-body text-[12px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-[#0B0B0B] text-[#FFEFD7] font-semibold'
                        : 'text-[#5B5956] hover:text-[#0B0B0B] hover:bg-white/70'
                    }`}
                  >
                    {tf.label}
                  </button>
                );
              })}
            </div>
            {(activeCategory !== 'All' || activeTier !== 'all') && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="ml-auto font-body text-[12px] text-[#641C32] hover:text-[#0B0B0B] underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 4. Curated Exhibition Space */}
      <section className="py-12 md:py-16 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          {filtered.length === 0 ? (
            <div className="py-20 px-6 text-center border border-[#E0D6C9] bg-white flex flex-col items-center gap-4">
              <p className="font-display text-[28px] text-[#0B0B0B]">
                No plates match both selected filters.
              </p>
              <p className="font-body text-[14px] text-[#5B5956] max-w-md">
                Try switching the investment tier or viewing all collections to browse our full 18-plate monograph.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-[#0B0B0B] text-[#FFEFD7] font-label text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-[#641C32] transition-colors cursor-pointer"
              >
                Show All 18 Plates
              </button>
            </div>
          ) : isExhibitionAll && spotlightItem && closingItem ? (
            <div className="flex flex-col gap-16 md:gap-20">
              {/* Opening Feature Commission — Plate 01 */}
              <article className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E0D6C9] border-t-2 border-t-[#C6A15B] overflow-hidden group">
                <button
                  type="button"
                  onClick={() => openLightboxForItem(spotlightItem.id)}
                  className="lg:col-span-7 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
                >
                  <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[420px] w-full overflow-hidden bg-[#E7E0D4]">
                    <ThemeImage
                      src={getGalleryFullWebpUrl(spotlightItem.imageUrl)}
                      fallbackSrc={spotlightItem.imageUrl}
                      alt={`${spotlightItem.title} — ${spotlightItem.venue}, ${spotlightItem.location}`}
                      fallbackLabel={spotlightItem.title}
                      priority
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-5"
                      aria-hidden="true"
                    >
                      <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFEFD7]">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Plate 01</span>
                      </span>
                    </div>
                  </div>
                </button>

                <div className="lg:col-span-5 p-7 md:p-10 flex flex-col justify-between gap-7">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2 font-body text-[12px] text-[#775A1A]">
                      <span className="font-semibold">Lead Commission · Plate 01</span>
                      <span className="text-[#6A6763]">{spotlightItem.season}</span>
                    </div>

                    <h2 className="font-display text-[32px] leading-[38px] md:text-[38px] md:leading-[44px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
                      {spotlightItem.title}
                    </h2>

                    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[#EFE8DF] py-4 text-[13px]">
                      <div>
                        <dt className="font-body text-[11px] text-[#7A756E]">Venue</dt>
                        <dd className="font-body font-semibold text-[#0B0B0B]">{spotlightItem.venue}</dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] text-[#7A756E]">Destination</dt>
                        <dd className="font-body font-semibold text-[#0B0B0B]">{spotlightItem.location}</dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] text-[#7A756E]">Guest Scale</dt>
                        <dd className="font-body font-semibold text-[#0B0B0B] tabular-nums">{spotlightItem.guestScale}</dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] text-[#7A756E]">Tier Benchmark</dt>
                        <dd className="font-body font-semibold text-[#641C32] tabular-nums">{spotlightItem.tierGuide}</dd>
                      </div>
                    </dl>

                    <p className="font-body text-[14.5px] leading-[24px] text-[#474646]">
                      {spotlightItem.productionNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => openLightboxForItem(spotlightItem.id)}
                      className="inline-flex items-center gap-2 bg-[#0B0B0B] text-[#FFEFD7] hover:bg-[#641C32] px-6 py-3 font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Inspect Dossier</span>
                    </button>
                    <a
                      href={getWhatsAppLink(
                        `Hello AURA by Radhe, I loved Plate 01 — "${spotlightItem.title}" (${spotlightItem.location}) from your gallery and would like to enquire about recreating a similar setup.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-label text-[11px] font-bold uppercase tracking-[0.12em] text-[#641C32] hover:text-[#3F0017] transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#1B7A43]" />
                      <span>Enquire Similar</span>
                    </a>
                  </div>
                </div>
              </article>

              {/* Symmetrical Alternating Curated Chapters (16 Plates = 2 / 3 / 2 / 3 / 3 / 3) */}
              {exhibitionRows.map((row, rowIdx) => (
                <div key={row.label} className="flex flex-col gap-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D8CEC0] pb-3.5">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display text-[22px] font-semibold text-[#C6A15B] tabular-nums leading-none">
                          {String(rowIdx + 1).padStart(2, '0')}
                        </span>
                        <h2 className="font-display text-[26px] md:text-[30px] leading-[32px] font-semibold text-[#0B0B0B]">
                          {row.label}
                        </h2>
                      </div>
                      <p className="font-body text-[13.5px] text-[#5B5956] sm:pl-9">
                        {row.subtitle}
                      </p>
                    </div>
                    <span className="font-body text-[12px] text-[#7A756E] tabular-nums whitespace-nowrap">
                      {row.items.length} Plates
                    </span>
                  </div>

                  {row.type === 'pair-wide' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-9 items-stretch">
                      {row.items.map((item) =>
                        renderGalleryPlate(item, 'wide', rowIdx === 0)
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8 items-stretch">
                      {row.items.map((item) => renderGalleryPlate(item, 'standard'))}
                    </div>
                  )}
                </div>
              ))}

              {/* Panoramic Closing Plate — Plate 18 */}
              <article className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#E0D6C9] border-t-2 border-t-[#C6A15B] overflow-hidden group">
                <div className="lg:col-span-5 order-2 lg:order-1 p-7 md:p-10 flex flex-col justify-between gap-7">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-2 font-body text-[12px] text-[#775A1A]">
                      <span className="font-semibold">
                        Closing Panorama · Plate {getPlateNumber(closingItem.id)}
                      </span>
                      <span className="text-[#6A6763]">{closingItem.season}</span>
                    </div>

                    <h2 className="font-display text-[32px] leading-[38px] md:text-[36px] md:leading-[42px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
                      {closingItem.title}
                    </h2>

                    <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-y border-[#EFE8DF] py-4 text-[13px]">
                      <div>
                        <dt className="font-body text-[11px] text-[#7A756E]">Venue</dt>
                        <dd className="font-body font-semibold text-[#0B0B0B]">{closingItem.venue}</dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] text-[#7A756E]">Destination</dt>
                        <dd className="font-body font-semibold text-[#0B0B0B]">{closingItem.location}</dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] text-[#7A756E]">Guest Scale</dt>
                        <dd className="font-body font-semibold text-[#0B0B0B] tabular-nums">{closingItem.guestScale}</dd>
                      </div>
                      <div>
                        <dt className="font-body text-[11px] text-[#7A756E]">Tier Benchmark</dt>
                        <dd className="font-body font-semibold text-[#641C32] tabular-nums">{closingItem.tierGuide}</dd>
                      </div>
                    </dl>

                    <p className="font-body text-[14.5px] leading-[24px] text-[#474646]">
                      {closingItem.productionNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => openLightboxForItem(closingItem.id)}
                      className="inline-flex items-center gap-2 bg-[#0B0B0B] text-[#FFEFD7] hover:bg-[#641C32] px-6 py-3 font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Inspect Dossier</span>
                    </button>
                    <a
                      href={getWhatsAppLink(
                        `Hello AURA by Radhe, I loved Plate ${getPlateNumber(closingItem.id)} — "${closingItem.title}" (${closingItem.location}) from your gallery and would like to enquire about recreating it.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-label text-[11px] font-bold uppercase tracking-[0.12em] text-[#641C32] hover:text-[#3F0017] transition-colors whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#1B7A43]" />
                      <span>Enquire Similar</span>
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => openLightboxForItem(closingItem.id)}
                  onMouseEnter={() =>
                    preloadImage(getGalleryFullWebpUrl(closingItem.imageUrl))
                  }
                  onFocus={() =>
                    preloadImage(getGalleryFullWebpUrl(closingItem.imageUrl))
                  }
                  className="lg:col-span-7 order-1 lg:order-2 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
                >
                  <div className="relative aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[420px] w-full overflow-hidden bg-[#E7E0D4]">
                    <ThemeImage
                      src={getGalleryFullWebpUrl(closingItem.imageUrl)}
                      fallbackSrc={closingItem.imageUrl}
                      alt={`${closingItem.title} — ${closingItem.venue}, ${closingItem.location}`}
                      fallbackLabel={closingItem.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-5"
                      aria-hidden="true"
                    >
                      <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFEFD7]">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Panoramic Plate</span>
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8 items-stretch">
              {filtered.map((item, idx) =>
                renderGalleryPlate(item, 'standard', idx < 3)
              )}
            </div>
          )}
        </div>
      </section>

      {/* 5. Closing Commission Band */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] border-t border-[#C6A15B]/35 py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl flex flex-col gap-3.5">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-[#C6A15B]" aria-hidden="true" />
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
                Private Commission
              </span>
            </div>
            <h2 className="font-display text-[32px] leading-[38px] md:text-[42px] md:leading-[48px] font-semibold text-white tracking-[-0.4px] [text-wrap:balance]">
              Ready to Translate a Plate Into Your Celebration?
            </h2>
            <p className="font-body text-[15px] leading-[26px] text-[#C9C6C5] max-w-xl">
              Share your preferred plate reference, city, and guest count. Our
              Kanpur concierge prepares a bespoke moodboard and itemized quote
              starting from ₹5 Lakh up to ₹50 Lakh+ destination productions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/packages')}
                className="inline-flex items-center gap-2 bg-[#C6A15B] text-[#271900] hover:bg-[#FFEFD7] px-6 py-3.5 font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Compare Packages</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <a
              href={getWhatsAppLink(
                'Hello AURA by Radhe, I viewed your exclusive gallery portfolio and would like to discuss a custom celebration concept.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#C6A15B]/65 text-[#FFEFD7] hover:bg-[#C6A15B]/15 px-6 py-3.5 font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </section>

      {/* 6. Split-Screen Fine-Art Production Dossier Lightbox */}
      {lightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
          className="fixed inset-0 z-50 bg-[#0B0B0B]/95 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 overflow-y-auto"
        >
          <div className="max-w-6xl w-full bg-[#121110] border border-[#C6A15B]/50 overflow-hidden shadow-2xl flex flex-col my-auto">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 md:px-6 py-3.5 border-b border-[#C6A15B]/25">
              <div className="flex items-center gap-3 min-w-0 font-body text-[12px] text-[#C9C6C5]">
                <span className="font-semibold text-[#C6A15B] whitespace-nowrap">
                  Plate {getPlateNumber(lightboxItem.id)}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{lightboxItem.category}</span>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="hidden sm:inline tabular-nums whitespace-nowrap">
                  {lightboxIndex + 1} / {filtered.length}
                </span>
              </div>

              <div className="flex items-center gap-4">
                <span className="hidden md:inline font-body text-[11px] text-[#9A9690] whitespace-nowrap">
                  ← → Navigate · Esc Close
                </span>
                <button
                  type="button"
                  aria-label="Close lightbox"
                  onClick={() => setLightboxIndex(null)}
                  className="w-9 h-9 shrink-0 border border-[#C6A15B]/45 text-white flex items-center justify-center hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Split Image Stage + Production Dossier */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px]">
              <div
                className="relative aspect-[16/10] lg:aspect-auto lg:min-h-[480px] bg-[#0B0B0B] flex items-center justify-center select-none"
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null) return;
                  const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
                  const delta = endX - touchStartX.current;
                  if (Math.abs(delta) > 45) {
                    if (delta > 0) showPrev();
                    else showNext();
                  }
                  touchStartX.current = null;
                }}
              >
                <ThemeImage
                  src={getGalleryFullWebpUrl(lightboxItem.imageUrl)}
                  fallbackSrc={lightboxItem.imageUrl}
                  alt={`${lightboxItem.title} — ${lightboxItem.venue}, ${lightboxItem.location}`}
                  fallbackLabel={lightboxItem.title}
                  priority
                  className="w-full h-full object-contain max-h-[62vh]"
                />

                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      aria-label="Previous photograph"
                      onClick={showPrev}
                      className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0B0B0B]/75 border border-[#C6A15B]/50 text-[#FFEFD7] hover:bg-[#0B0B0B] hover:border-[#C6A15B] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next photograph"
                      onClick={showNext}
                      className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#0B0B0B]/75 border border-[#C6A15B]/50 text-[#FFEFD7] hover:bg-[#0B0B0B] hover:border-[#C6A15B] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <aside className="p-6 md:p-7 border-t lg:border-t-0 lg:border-l border-[#C6A15B]/25 bg-[#0F0E0D] flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-body text-[12px] text-[#C6A15B]">
                      {lightboxItem.season}
                    </span>
                    <h3 className="font-display text-[26px] md:text-[30px] leading-[32px] md:leading-[36px] font-semibold text-white">
                      {lightboxItem.title}
                    </h3>
                  </div>

                  <dl className="grid grid-cols-1 gap-2.5 border-y border-[#2A2825] py-4 text-[13px]">
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#9A9690]">Venue</dt>
                      <dd className="text-[#F8F4EC] text-right">{lightboxItem.venue}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#9A9690]">Location</dt>
                      <dd className="text-[#F8F4EC] text-right">{lightboxItem.location}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#9A9690]">Scale</dt>
                      <dd className="text-[#F8F4EC] text-right tabular-nums">{lightboxItem.guestScale}</dd>
                    </div>
                    <div className="flex justify-between gap-3">
                      <dt className="text-[#9A9690]">Tier Guide</dt>
                      <dd className="text-[#C6A15B] font-semibold text-right tabular-nums">
                        {lightboxItem.tierGuide}
                      </dd>
                    </div>
                  </dl>

                  <p className="font-body text-[13.5px] leading-[22px] text-[#D8D4CE]">
                    {lightboxItem.productionNote}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5">
                  <a
                    href={getWhatsAppLink(
                      `Hello AURA by Radhe, I loved Plate ${getPlateNumber(lightboxItem.id)} — "${lightboxItem.title}" (${lightboxItem.location} · ${lightboxItem.tierGuide}) and would like to enquire about recreating a similar setup.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#C6A15B] text-[#271900] hover:bg-[#FFEFD7] px-5 py-3 font-label text-[11px] font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Enquire About This Look</span>
                  </a>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopyRef(lightboxItem)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-[#3A352F] text-[#E6E2DC] hover:border-[#C6A15B] hover:text-[#C6A15B] font-body text-[12px] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedId === lightboxItem.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#5BD68F]" aria-hidden="true" />
                          <span>Copied Ref</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Ref</span>
                        </>
                      )}
                    </button>

                    {onNavigate && (
                      <button
                        type="button"
                        onClick={() => {
                          setLightboxIndex(null);
                          onNavigate('/packages');
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 border border-[#3A352F] text-[#E6E2DC] hover:border-[#C6A15B] hover:text-[#C6A15B] font-body text-[12px] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>View Packages</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </aside>
            </div>

            {/* Thumbnail Scrubber Strip */}
            {filtered.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto px-5 py-3 border-t border-[#C6A15B]/20 bg-[#0B0B0B] no-scrollbar">
                {filtered.map((thumb, idx) => {
                  const isCurrent = idx === lightboxIndex;
                  return (
                    <button
                      key={thumb.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`View Plate ${getPlateNumber(thumb.id)}: ${thumb.title}`}
                      className={`w-16 h-11 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                        isCurrent
                          ? 'border-[#C6A15B] opacity-100'
                          : 'border-[#2E2A26] opacity-45 hover:opacity-85'
                      }`}
                    >
                      <ThemeImage
                        src={getGalleryThumbUrl(thumb.imageUrl)}
                        fallbackSrc={thumb.imageUrl}
                        alt={thumb.title}
                        fallbackLabel={thumb.title}
                        instant
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

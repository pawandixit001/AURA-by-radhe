import { useCallback, useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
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

type LayoutMode = 'monograph' | 'grid';

export function GalleryPage({ onNavigate }: GalleryPageProps) {
  const [activeCategory, setActiveCategory] = useState<
    'All' | GalleryItem['category']
  >('All');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('monograph');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === 'All'
      ? SITE_CONFIG.gallery
      : SITE_CONFIG.gallery.filter((item) => item.category === activeCategory);

  const spotlightItem = SITE_CONFIG.gallery[0];
  const isMonographAll = layoutMode === 'monograph' && activeCategory === 'All';

  // In 'All' Exhibition mode, Plate 01 occupies the dedicated Spotlight above so it isn't duplicated right beneath.
  const wallItems = isMonographAll ? filtered.slice(1) : filtered;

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

  const handleCategoryChange = (cat: 'All' | GalleryItem['category']) => {
    setActiveCategory(cat);
    setLightboxIndex(null);
  };

  const openLightboxForItem = (itemId: string) => {
    const idx = filtered.findIndex((entry) => entry.id === itemId);
    if (idx !== -1) setLightboxIndex(idx);
  };

  const disciplineCount = new Set(SITE_CONFIG.gallery.map((g) => g.category)).size;

  return (
    <div className="bg-[#F8F4EC]">
      {/* 1. Full-Bleed Architectural Gallery Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/45">
        <div className="absolute inset-0">
          <ThemeImage
            src="/images/gallery_hero_exhibition.jpg"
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
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/70 via-transparent to-[#0B0B0B]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 py-24 md:py-36 flex flex-col justify-center min-h-[460px] md:min-h-[540px]">
          <div className="max-w-2xl flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-14 bg-[#C6A15B]" aria-hidden="true" />
              <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
                Visual Monograph &amp; Production Archive
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[62px] md:leading-[68px] font-semibold text-white tracking-[-0.5px] [text-wrap:balance]">
              Real Celebrations &amp; Signature Works
            </h1>
            <p className="font-display italic text-[19px] md:text-[22px] leading-[30px] text-[#FFEFD7]/95">
              Unscripted twilight rituals, sunlit courtyards, and grand palace nights.
            </p>
            <p className="font-body text-[15px] md:text-[17px] leading-[28px] text-[#E6E2DC]/90 max-w-xl pt-1">
              Step inside eighteen documented productions across Kanpur,
              Lucknow, Rajasthan, New Delhi, Dubai, and Europe. Select any plate
              to inspect its venue notes, guest scale, and floral direction.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quiet Archive Standards Strip */}
      <section
        aria-label="Portfolio highlights"
        className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/30"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C6A15B]/25">
          {[
            { label: 'Curated Plates', value: `${SITE_CONFIG.gallery.length} Productions` },
            { label: 'Disciplines', value: `${disciplineCount} Collections` },
            { label: 'Regional Scope', value: 'Kanpur · Rajasthan · Global' },
            { label: 'Documentation', value: 'Full Production Dossiers' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                {item.label}
              </span>
              <span className="font-display text-[20px] md:text-[23px] font-semibold text-white tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Real Production Spotlight */}
      {activeCategory === 'All' && spotlightItem && (
        <section className="py-16 md:py-24 bg-[#F8F4EC] border-b border-[#E6DCD2]">
          <div className="max-w-[1280px] mx-auto px-5 md:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-7">
                <button
                  type="button"
                  onClick={() => openLightboxForItem(spotlightItem.id)}
                  className="group block w-full h-full bg-white p-2.5 border border-[#E6DCD2] hover:border-[#C6A15B] shadow-[0_14px_38px_rgba(11,11,11,0.06)] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
                >
                  <div className="relative aspect-[16/10] lg:h-full w-full overflow-hidden bg-[#0B0B0B]">
                    <ThemeImage
                      src={spotlightItem.imageUrl}
                      alt={spotlightItem.title}
                      fallbackLabel={spotlightItem.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-5"
                      aria-hidden="true"
                    >
                      <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFEFD7]">
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Inspect Production Dossier</span>
                      </span>
                    </div>
                  </div>
                </button>
              </div>

              <div className="lg:col-span-5 bg-white border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] p-8 md:p-10 flex flex-col justify-between gap-7 shadow-[0_14px_38px_rgba(11,11,11,0.04)]">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[10px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                      Feature Production · Plate 01
                    </span>
                    <span className="font-body text-[12px] text-[#6A6763]">
                      {spotlightItem.season}
                    </span>
                  </div>

                  <h2 className="font-display text-[32px] leading-[38px] md:text-[38px] md:leading-[44px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
                    {spotlightItem.title}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-body text-[13px] text-[#5B5956] border-y border-[#EFE8DF] py-3">
                    <span className="font-semibold text-[#0B0B0B]">
                      {spotlightItem.venue}
                    </span>
                    <span className="text-[#C6A15B]" aria-hidden="true">·</span>
                    <span>{spotlightItem.location}</span>
                    <span className="text-[#C6A15B]" aria-hidden="true">·</span>
                    <span className="tabular-nums">{spotlightItem.guestScale}</span>
                  </div>

                  <p className="font-body text-[15px] leading-[26px] text-[#474646]">
                    {spotlightItem.productionNote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => openLightboxForItem(spotlightItem.id)}
                    className="inline-flex items-center gap-2 bg-[#0B0B0B] text-[#FFEFD7] hover:bg-[#641C32] px-6 py-3.5 font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Plate 01</span>
                  </button>
                  <a
                    href={getWhatsAppLink(
                      `Hello AURA by Radhe, I loved "${spotlightItem.title}" (${spotlightItem.location}) from your gallery and would like to plan something similar.`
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
            </div>
          </div>
        </section>
      )}

      {/* 4. Sticky Curatorial Filter & View Toolbar */}
      <section className="sticky top-[72px] z-20 bg-white/95 backdrop-blur-sm border-b border-[#E6DCD2]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div className="flex items-center gap-6 md:gap-7 overflow-x-auto no-scrollbar">
            {GALLERY_FILTERS.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`py-4 border-b-2 font-label text-[11px] font-bold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'border-[#641C32] text-[#641C32]'
                      : 'border-transparent text-[#5B5956] hover:text-[#0B0B0B] hover:border-[#C6A15B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-5 pb-3 md:pb-0">
            <p className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A] tabular-nums whitespace-nowrap">
              {filtered.length} {filtered.length === 1 ? 'Plate' : 'Plates'}
            </p>

            {activeCategory === 'All' && (
              <div
                className="flex items-center border border-[#E6DCD2] bg-[#F8F4EC]/60 p-0.5"
                role="group"
                aria-label="Gallery layout"
              >
                <button
                  type="button"
                  onClick={() => setLayoutMode('monograph')}
                  aria-pressed={layoutMode === 'monograph'}
                  title="Exhibition monograph layout"
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-label text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                    layoutMode === 'monograph'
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
                  title="Contact sheet grid"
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
      </section>

      {/* 5. Museum-Matted Portfolio Plates */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          {wallItems.length === 0 ? (
            <div className="py-20 text-center border border-[#E6DCD2] bg-white">
              <p className="font-display text-[26px] text-[#0B0B0B]">
                No frames in this collection yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
              {wallItems.map((item, idx) => {
                // In Exhibition mode, wallItems has 17 plates (Plates 02-18).
                // Rows sum cleanly to 3 on desktop:
                // [0(2), 1], [2,3,4], [5, 6(2)], [7,8,9], [10(2), 11], [12,13,14], [15(2), 16]
                const isFeatured =
                  isMonographAll &&
                  (idx === 0 || idx === 6 || idx === 10 || idx === 15);
                const plateNumber = String(
                  filtered.findIndex((entry) => entry.id === item.id) + 1
                ).padStart(2, '0');

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openLightboxForItem(item.id)}
                    className={`group text-left bg-white p-2.5 border border-[#E6DCD2] hover:border-[#C6A15B] shadow-[0_10px_28px_rgba(11,11,11,0.04)] transition-all duration-200 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-[#C6A15B] ${
                      isFeatured ? 'sm:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#0B0B0B] ${
                        isFeatured
                          ? 'aspect-[16/10] lg:aspect-[16/9]'
                          : 'aspect-[4/3]'
                      }`}
                    >
                      <ThemeImage
                        src={item.imageUrl}
                        alt={`${item.title} — ${item.venue}, ${item.location}`}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-4"
                        aria-hidden="true"
                      >
                        <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFEFD7]">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Inspect Dossier</span>
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 pb-2 px-1.5 flex flex-col gap-1.5 mt-auto">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A]">
                            {item.category}
                          </span>
                          <span className="text-[#C6A15B]" aria-hidden="true">
                            ·
                          </span>
                          <span className="font-body text-[#6A6763]">
                            {item.location}
                          </span>
                        </div>
                        <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#8D8A85] tabular-nums">
                          Plate {plateNumber}
                        </span>
                      </div>

                      <h2
                        className={`font-display font-semibold text-[#0B0B0B] group-hover:text-[#641C32] transition-colors ${
                          isFeatured
                            ? 'text-[26px] leading-[32px] md:text-[30px] md:leading-[36px]'
                            : 'text-[22px] leading-[28px]'
                        }`}
                      >
                        {item.title}
                      </h2>

                      <p className="font-body text-[12px] text-[#6A6763]">
                        {item.venue} <span aria-hidden="true">·</span>{' '}
                        <span className="tabular-nums">{item.guestScale}</span>
                      </p>

                      {isFeatured && (
                        <p className="font-body text-[14px] leading-[22px] text-[#474646] pt-1 max-w-2xl">
                          {item.productionNote}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 6. Closing Commission Band */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] border-t border-[#C6A15B]/35 py-20 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-10">
          <div className="max-w-2xl flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-[#C6A15B]" aria-hidden="true" />
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
                Bespoke Recreation
              </span>
            </div>
            <h2 className="font-display text-[34px] leading-[40px] md:text-[46px] md:leading-[52px] font-semibold text-white tracking-[-0.4px] [text-wrap:balance]">
              Envisioning One of These Aesthetics at Your Venue?
            </h2>
            <p className="font-body text-[15px] md:text-[16px] leading-[27px] text-[#C9C6C5] max-w-xl">
              Every celebration above can be reimagined around your venue
              architecture, seasonal blooms, and family traditions anywhere in
              India or worldwide.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2.5 bg-[#C6A15B] text-[#0B0B0B] hover:bg-[#d8b571] px-7 py-4 font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <a
              href={getWhatsAppLink(
                'Hello AURA by Radhe, I viewed your gallery portfolio and would like to discuss a custom design concept for my event.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#C6A15B]/70 text-[#FFEFD7] hover:bg-[#C6A15B]/15 px-7 py-4 font-label text-[11px] font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Concierge</span>
            </a>
          </div>
        </div>
      </section>

      {/* 7. Curator's Production Dossier Lightbox */}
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
          <div className="max-w-5xl w-full bg-[#121110] border border-[#C6A15B]/60 overflow-hidden shadow-2xl flex flex-col my-auto">
            {/* Top Bar */}
            <div className="flex items-start sm:items-center justify-between gap-4 px-5 md:px-7 py-4 border-b border-[#C6A15B]/25">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                  <span>{lightboxItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxItem.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#E6E2DC]">
                    Plate {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(filtered.length).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-display text-[22px] md:text-[26px] leading-[30px] font-semibold text-white truncate">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 shrink-0 border border-[#C6A15B]/45 text-white flex items-center justify-center hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Image Stage with Prev / Next */}
            <div className="relative aspect-[16/10] bg-[#0B0B0B] flex items-center justify-center">
              <ThemeImage
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                fallbackLabel={lightboxItem.title}
                className="w-full h-full object-contain"
              />

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={showPrev}
                    className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#0B0B0B]/75 border border-[#C6A15B]/50 text-[#FFEFD7] hover:bg-[#0B0B0B] hover:border-[#C6A15B] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={showNext}
                    className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#0B0B0B]/75 border border-[#C6A15B]/50 text-[#FFEFD7] hover:bg-[#0B0B0B] hover:border-[#C6A15B] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Production Dossier & Enquiry Bar */}
            <div className="px-5 md:px-7 py-5 border-t border-[#C6A15B]/25 bg-[#0F0E0D] flex flex-col gap-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-col gap-1.5 max-w-2xl">
                  <p className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
                    {lightboxItem.venue} · {lightboxItem.season} ·{' '}
                    <span className="tabular-nums">{lightboxItem.guestScale}</span>
                  </p>
                  <p className="font-body text-[14px] leading-[22px] text-[#E6E2DC]">
                    {lightboxItem.productionNote}
                  </p>
                </div>

                <a
                  href={getWhatsAppLink(
                    `Hello AURA by Radhe, I loved "${lightboxItem.title}" (${lightboxItem.location}) from your gallery and would like to enquire about recreating a similar setup.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#C6A15B] text-[#0B0B0B] hover:bg-[#d8b571] px-5 py-3 font-label text-[10px] font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>Enquire About This Look</span>
                </a>
              </div>

              {/* Thumbnail Scrubber Strip */}
              {filtered.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-[#C6A15B]/15 no-scrollbar">
                  {filtered.map((thumb, idx) => {
                    const isCurrent = idx === lightboxIndex;
                    return (
                      <button
                        key={thumb.id}
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={`View ${thumb.title}`}
                        className={`w-16 h-11 shrink-0 overflow-hidden border transition-all cursor-pointer ${
                          isCurrent
                            ? 'border-[#C6A15B] opacity-100 scale-105'
                            : 'border-[#332E2A] opacity-50 hover:opacity-85'
                        }`}
                      >
                        <ThemeImage
                          src={thumb.imageUrl}
                          alt={thumb.title}
                          fallbackLabel={thumb.title}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

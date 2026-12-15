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
  'Wedding Stage',
  'Kirtan Setup',
  'Birthday Decoration',
  'Luxury Cars',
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

  const isMonograph = layoutMode === 'monograph' && activeCategory === 'All';

  const disciplineCount = new Set(SITE_CONFIG.gallery.map((g) => g.category)).size;

  return (
    <div className="bg-[#F8F4EC]">
      {/* 1. Full-Bleed Architectural Gallery Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/45">
        <div className="absolute inset-0">
          <ThemeImage
            src="/images/gallery_hero_exhibition.jpg"
            alt="Opulent Indian heritage palace ballroom illuminated by golden crystal chandeliers with sculptural white orchid floral arches and mirror-reflected marble floors"
            fallbackLabel="AURA by Radhe Visual Portfolio"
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
                Visual Monograph &amp; Archive
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[62px] md:leading-[68px] font-semibold text-white tracking-[-0.5px] [text-wrap:balance]">
              Curated Gallery &amp; Signature Works
            </h1>
            <p className="font-display italic text-[19px] md:text-[22px] leading-[30px] text-[#FFEFD7]/95">
              Architectural stages, sacred florals, and timeless celebrations.
            </p>
            <p className="font-body text-[15px] md:text-[17px] leading-[28px] text-[#E6E2DC]/90 max-w-xl pt-1">
              Explore our curated archive of royal wedding mandaps, devotional
              kirtan setups, milestone soirées, and luxury arrivals. Select any
              plate to inspect it fullscreen or enquire about recreating its aesthetic.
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
            { label: 'Curated Archive', value: `${SITE_CONFIG.gallery.length} Signature Works` },
            { label: 'Disciplines', value: `${disciplineCount} Collections` },
            { label: 'Service Footprint', value: 'India & Worldwide' },
            { label: 'Art Direction', value: 'Bespoke Every Event' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                {item.label}
              </span>
              <span className="font-display text-[21px] md:text-[24px] font-semibold text-white tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Sticky Editorial Filter & View Toolbar */}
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
              {filtered.length} {filtered.length === 1 ? 'Frame' : 'Frames'}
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
                  title="Editorial layout"
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 font-label text-[10px] font-bold uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap ${
                    layoutMode === 'monograph'
                      ? 'bg-[#0B0B0B] text-[#FFEFD7]'
                      : 'text-[#5B5956] hover:text-[#0B0B0B]'
                  }`}
                >
                  <Rows3 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Editorial</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('grid')}
                  aria-pressed={layoutMode === 'grid'}
                  title="Uniform grid"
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

      {/* 4. Museum-Matted Portfolio Plates */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          {filtered.length === 0 ? (
            <div className="py-20 text-center border border-[#E6DCD2] bg-white">
              <p className="font-display text-[26px] text-[#0B0B0B]">
                No frames in this collection yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
              {filtered.map((item, idx) => {
                // Editorial Monograph rhythm: every 3-column row sums exactly to 3
                // Row 1: [0(2), 1]  Row 2: [2,3,4]  Row 3: [5, 6(2)]  Row 4: [7,8,9]  Row 5: [10(2), 11]
                const isFeatured =
                  isMonograph && (idx === 0 || idx === 6 || idx === 10);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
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
                        alt={item.title}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-4"
                        aria-hidden="true"
                      >
                        <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFEFD7]">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Inspect Plate</span>
                        </span>
                      </div>
                    </div>

                    <div className="pt-4 pb-2 px-1.5 flex flex-col gap-1.5 mt-auto">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px]">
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
                      <h2
                        className={`font-display font-semibold text-[#0B0B0B] group-hover:text-[#641C32] transition-colors ${
                          isFeatured
                            ? 'text-[26px] leading-[32px] md:text-[30px] md:leading-[36px]'
                            : 'text-[22px] leading-[28px]'
                        }`}
                      >
                        {item.title}
                      </h2>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 5. Closing Commission Band */}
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
              Every photograph above can be reimagined around your venue
              architecture, floral palette, and family traditions anywhere in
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

      {/* 6. Fullscreen Museum Lightbox with Keyboard & Button Navigation */}
      {lightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
          className="fixed inset-0 z-50 bg-[#0B0B0B]/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
        >
          <div className="max-w-5xl w-full bg-[#121110] border border-[#C6A15B]/60 overflow-hidden shadow-2xl flex flex-col">
            {/* Top Bar */}
            <div className="flex items-start sm:items-center justify-between gap-4 px-5 md:px-7 py-4 border-b border-[#C6A15B]/25">
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                  <span>{lightboxItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lightboxItem.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums text-[#E6E2DC]">
                    {lightboxIndex + 1} / {filtered.length}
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

            {/* Bottom Action Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 md:px-7 py-4 border-t border-[#C6A15B]/25 bg-[#0F0E0D]">
              <p className="font-body text-[13px] text-[#B8B4AE]">
                Use arrow keys to browse plates or press Esc to close.
              </p>
              <a
                href={getWhatsAppLink(
                  `Hello AURA by Radhe, I loved "${lightboxItem.title}" (${lightboxItem.category}) from your gallery and would like to enquire about a similar setup.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#C6A15B] text-[#0B0B0B] hover:bg-[#d8b571] px-5 py-2.5 font-label text-[10px] font-bold uppercase tracking-[0.14em] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>Enquire About This Look</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

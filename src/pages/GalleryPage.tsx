import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG, type GalleryItem } from '../config/siteConfig';
import { ThemeImage } from '../components/ThemeImage';

const GALLERY_FILTERS: ('All' | GalleryItem['category'])[] = [
  'All',
  'Wedding Stage',
  'Kirtan Setup',
  'Birthday Decoration',
  'Luxury Cars',
];

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<
    'All' | GalleryItem['category']
  >('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxItem]);

  const filtered =
    activeCategory === 'All'
      ? SITE_CONFIG.gallery
      : SITE_CONFIG.gallery.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/40 py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-4 max-w-3xl">
          <div className="h-[1px] w-16 bg-[#C6A15B]" aria-hidden="true" />
          <p className="font-label text-[12px] font-bold uppercase tracking-[0.12em] text-[#C6A15B]">
            Visual Portfolio
          </p>
          <h1 className="font-display text-[38px] leading-[44px] md:text-[54px] md:leading-[60px] font-semibold text-white">
            Curated Gallery &amp; Inspirations
          </h1>
          <p className="font-body text-[16px] md:text-[18px] leading-[26px] text-[#C9C6C5]">
            Explore wedding stages, devotional kirtan setups, birthday decor,
            and luxury arrival experiences. Tap any photograph for a full-screen
            view.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-20 z-30 bg-white border-b border-[#D9C1C4]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {GALLERY_FILTERS.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`py-4 border-b-2 font-label text-[12px] font-bold uppercase tracking-[0.08em] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? 'border-[#641C32] text-[#641C32]'
                      : 'border-transparent text-[#474646] hover:text-[#0B0B0B]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
          <p className="font-body text-[13px] text-[#474646] tabular-nums pb-3 sm:pb-0 whitespace-nowrap">
            Showing {filtered.length} Photographs
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-14 md:py-20 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group text-left bg-white border border-[#D9C1C4] rounded-[4px] overflow-hidden hover:border-[#C6A15B] transition-colors cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B]">
                <ThemeImage
                  src={item.imageUrl}
                  alt={item.title}
                  fallbackLabel={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex flex-col gap-1">
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#775A1A]">
                  {item.category} · {item.location}
                </span>
                <h2 className="font-display text-[22px] font-semibold text-[#0B0B0B]">
                  {item.title}
                </h2>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
          className="fixed inset-0 z-50 bg-[#0B0B0B]/92 flex items-center justify-center p-4 md:p-8"
        >
          <div className="max-w-4xl w-full bg-[#1C1B1B] border border-[#C6A15B]/60 rounded-[4px] overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#474646]">
              <div>
                <p className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#C6A15B]">
                  {lightboxItem.category}
                </p>
                <h3 className="font-display text-[22px] font-semibold text-white">
                  {lightboxItem.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxItem(null)}
                className="w-9 h-9 rounded-full border border-[#474646] text-white flex items-center justify-center hover:border-[#C6A15B] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-[16/10] bg-[#0B0B0B]">
              <ThemeImage
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                fallbackLabel={lightboxItem.title}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

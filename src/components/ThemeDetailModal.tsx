import { useEffect, useState } from 'react';
import { Bookmark, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  resolveInspirationImage,
  type ThemeItem,
} from '../data/themes';
import { ThemeImage } from './ThemeImage';

interface ThemeDetailModalProps {
  theme: ThemeItem | null;
  isShortlisted: boolean;
  onClose: () => void;
  onToggleShortlist: (themeId: string) => void;
}

export function ThemeDetailModal({
  theme,
  isShortlisted,
  onClose,
  onToggleShortlist,
}: ThemeDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [theme?.id]);

  useEffect(() => {
    if (!theme) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [theme, onClose]);

  if (!theme) return null;

  const gallery = [
    { src: theme.imageUrl, alt: theme.name },
    {
      src: resolveInspirationImage(theme.insp1Key, theme.imageUrl),
      alt: `${theme.name} stage inspiration`,
    },
    {
      src: resolveInspirationImage(theme.insp2Key, theme.imageUrl),
      alt: `${theme.name} lighting and floral detail`,
    },
  ];

  const heroImg = gallery[activeImageIndex] || gallery[0];
  const sideThumbs = gallery
    .map((img, idx) => ({ ...img, idx }))
    .filter((_, idx) => idx !== activeImageIndex);

  const whatsappUrl = buildWhatsAppUrl(
    `Hello AURA by Radhe, I would like to customise the "${theme.name}" (${theme.categoryLabel}). Palette preference: ${theme.palette}.`
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0B0B]/85 flex items-center justify-center p-4 md:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="theme-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-[#C6A15B] rounded-[4px] max-w-4xl w-full overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Header */}
        <div className="bg-[#0B0B0B] text-[#F8F4EC] px-6 md:px-8 py-4 flex items-center justify-between gap-4 border-b border-[#C6A15B]/40 shrink-0">
          <div className="flex flex-col min-w-0">
            <span className="font-label text-[11px] font-bold uppercase text-[#C6A15B] tracking-[0.1em] truncate">
              {theme.categoryLabel} · Theme Inspiration
            </span>
            <h2
              id="theme-modal-title"
              className="font-display text-[24px] md:text-[28px] leading-[32px] font-semibold text-white truncate"
            >
              {theme.name}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close theme details"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#474646] text-white hover:border-[#C6A15B] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 flex flex-col gap-6 bg-[#F8F4EC] overflow-y-auto">
          {/* Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-8 aspect-[16/10] rounded-[4px] overflow-hidden bg-[#0B0B0B]">
              <ThemeImage
                src={heroImg.src}
                alt={heroImg.alt}
                fallbackLabel={theme.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-4">
              {sideThumbs.map((thumb) => (
                <button
                  key={thumb.idx}
                  type="button"
                  onClick={() => setActiveImageIndex(thumb.idx)}
                  aria-label={`View ${thumb.alt}`}
                  className="aspect-[4/3] rounded-[4px] overflow-hidden bg-[#0B0B0B] border border-transparent hover:border-[#C6A15B] transition-colors cursor-pointer"
                >
                  <ThemeImage
                    src={thumb.src}
                    alt={thumb.alt}
                    fallbackLabel={theme.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Details Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#D9C1C4] rounded-[4px] p-6 flex flex-col gap-3">
              <h3 className="font-display text-[20px] font-semibold text-[#0B0B0B]">
                Colour Palette &amp; Stage Inspiration
              </h3>
              <div className="flex flex-wrap items-center gap-3">
                {theme.swatches.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="inline-flex items-center gap-2 text-[13px] font-body text-[#474646]"
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-[#D9C1C4] shrink-0"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span>{swatch.name}</span>
                  </div>
                ))}
              </div>
              <p className="font-body text-[14px] leading-[22px] text-[#474646]">
                <strong className="text-[#0B0B0B]">Stage &amp; Venue:</strong>{' '}
                {theme.stage}
              </p>
            </div>

            <div className="bg-white border border-[#D9C1C4] rounded-[4px] p-6 flex flex-col gap-3">
              <h3 className="font-display text-[20px] font-semibold text-[#0B0B0B]">
                Lighting, Florals &amp; Customisation
              </h3>
              <p className="font-body text-[14px] leading-[22px] text-[#474646]">
                <strong className="text-[#0B0B0B]">Lighting &amp; Florals:</strong>{' '}
                {theme.lighting}
              </p>
              <p className="font-body text-[14px] leading-[22px] text-[#474646]">
                <strong className="text-[#0B0B0B]">Customisation:</strong>{' '}
                {theme.custom}
              </p>
            </div>
          </div>

          {/* Modal Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#D9C1C4] pt-4">
            <p className="font-body text-[13px] text-[#474646] max-w-md">
              Presented as a Theme Inspiration — customisable for your city,
              venue, and guest count.
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onToggleShortlist(theme.id)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[4px] border font-label text-[12px] font-bold uppercase tracking-[0.08em] transition-colors cursor-pointer whitespace-nowrap ${
                  isShortlisted
                    ? 'bg-[#641C32] border-[#641C32] text-white'
                    : 'bg-white border-[#D9C1C4] text-[#0B0B0B] hover:border-[#641C32]'
                }`}
              >
                <Bookmark
                  className="w-4 h-4"
                  fill={isShortlisted ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{isShortlisted ? 'Saved' : 'Save Theme'}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[4px] bg-[#1B7A43] text-white font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Customise on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

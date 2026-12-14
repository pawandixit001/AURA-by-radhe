import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { ThemeImage } from './ThemeImage';

interface ImageLightboxProps {
  images: string[];
  activeIndex: number | null;
  title: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function ImageLightbox({
  images,
  activeIndex,
  title,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % images.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, images.length, onClose, onChangeIndex]);

  if (activeIndex === null || !images[activeIndex]) return null;

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B0B0B]/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image preview`}
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between text-[#F8F4EC]">
          <div>
            <p className="font-display text-[22px] md:text-[26px] font-semibold leading-tight">
              {title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="w-10 h-10 flex items-center justify-center border border-[#C6A15B]/50 text-[#F8F4EC] hover:bg-[#C6A15B] hover:text-[#271900] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative bg-[#141414] border border-[#C6A15B]/30 overflow-hidden aspect-[16/10]">
          <ThemeImage
            src={images[activeIndex]}
            alt={`${title} photograph ${activeIndex + 1}`}
            fallbackLabel={title}
            className="w-full h-full object-contain"
          />
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#0B0B0B]/75 border border-[#C6A15B]/50 text-[#F8F4EC] hover:bg-[#C6A15B] hover:text-[#271900] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#0B0B0B]/75 border border-[#C6A15B]/50 text-[#F8F4EC] hover:bg-[#C6A15B] hover:text-[#271900] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          )}
        </div>

        {images.length > 1 && (
          <div className="grid grid-cols-6 gap-2 max-w-xl mx-auto w-full">
            {images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => onChangeIndex(idx)}
                aria-label={`View photograph ${idx + 1}`}
                className={`aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                  idx === activeIndex
                    ? 'border-[#C6A15B] opacity-100'
                    : 'border-transparent opacity-50 hover:opacity-85'
                }`}
              >
                <ThemeImage
                  src={img}
                  alt={`${title} thumbnail ${idx + 1}`}
                  fallbackLabel={`${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

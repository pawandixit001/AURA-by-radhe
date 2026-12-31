import { useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';

interface ThemeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  priority?: boolean;
  instant?: boolean;
}

export function ThemeImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
  instant = false,
}: ThemeImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [currentSrc, setCurrentSrc] = useState(src);
  const [loaded, setLoaded] = useState(instant);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
    if (instant || (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0)) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, instant]);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#1C1B1B] text-[#C6A15B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 mb-2 opacity-80" aria-hidden="true" />
        <span className="font-display text-lg tracking-wide text-[#F8F4EC]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      ref={imgRef}
      src={currentSrc}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setHasError(true);
        }
      }}
      className={`${className} transition-opacity duration-200 ${loaded ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}

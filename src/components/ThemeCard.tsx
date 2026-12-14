import { ArrowRight, Bookmark, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, type ThemeItem } from '../data/themes';
import { ThemeImage } from './ThemeImage';

interface ThemeCardProps {
  theme: ThemeItem;
  isShortlisted: boolean;
  onExplore: (theme: ThemeItem) => void;
  onToggleShortlist: (themeId: string) => void;
}

export function ThemeCard({
  theme,
  isShortlisted,
  onExplore,
  onToggleShortlist,
}: ThemeCardProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello AURA by Radhe, I would like to enquire about the "${theme.name}" (${theme.categoryLabel}).`
  );

  return (
    <article
      data-theme-id={theme.id}
      className="group bg-white border border-[#D9C1C4] rounded-[4px] overflow-hidden flex flex-col h-full transition-colors duration-150 hover:border-[#C6A15B]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B]">
        <button
          type="button"
          onClick={() => onExplore(theme)}
          aria-label={`View details for ${theme.name}`}
          className="block w-full h-full cursor-pointer"
        >
          <ThemeImage
            src={theme.imageUrl}
            alt={theme.name}
            fallbackLabel={theme.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        </button>

        <button
          type="button"
          onClick={() => onToggleShortlist(theme.id)}
          aria-label={
            isShortlisted
              ? `Remove ${theme.name} from shortlist`
              : `Save ${theme.name} to shortlist`
          }
          aria-pressed={isShortlisted}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-150 cursor-pointer ${
            isShortlisted
              ? 'bg-[#641C32] text-white'
              : 'bg-[#0B0B0B]/70 text-[#F8F4EC] hover:bg-[#0B0B0B]'
          }`}
        >
          <Bookmark
            className="w-4 h-4"
            fill={isShortlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-6 flex flex-col justify-between gap-4 flex-1">
        <div className="flex flex-col gap-1.5">
          <span className="font-label text-[11px] font-bold uppercase text-[#775A1A] tracking-[0.08em]">
            {theme.categoryLabel}
          </span>
          <h3 className="font-display text-[22px] leading-[28px] font-semibold text-[#0B0B0B]">
            <button
              type="button"
              onClick={() => onExplore(theme)}
              className="text-left hover:text-[#641C32] transition-colors cursor-pointer"
            >
              {theme.name}
            </button>
          </h3>
          <p className="font-body text-[14px] leading-[20px] text-[#474646]">
            {theme.shortDescription}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#D9C1C4]">
          <button
            type="button"
            onClick={() => onExplore(theme)}
            className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.08em] text-[#641C32] hover:text-[#3F0017] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore Theme</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-label text-[12px] font-bold uppercase tracking-[0.08em] text-[#1B7A43] hover:opacity-80 transition-opacity duration-150 whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </article>
  );
}

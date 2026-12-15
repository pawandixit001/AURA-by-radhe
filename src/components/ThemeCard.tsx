import { ArrowRight, Bookmark } from 'lucide-react';
import { buildWhatsAppUrl, type ThemeItem } from '../data/themes';
import { ThemeImage } from './ThemeImage';
import { WhatsAppIcon } from './WhatsAppIcon';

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
      className="group bg-white border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] shadow-[0_10px_28px_rgba(11,11,11,0.04)] overflow-hidden flex flex-col h-full transition-colors duration-200 hover:border-[#C6A15B]"
    >
      {/* Matted Editorial Photograph */}
      <div className="p-2.5 bg-[#FAF8F4] border-b border-[#E6DCD2]">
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
              className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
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
            className={`absolute top-2.5 right-2.5 w-9 h-9 flex items-center justify-center border transition-colors duration-150 cursor-pointer ${
              isShortlisted
                ? 'bg-[#641C32] border-[#C6A15B] text-white'
                : 'bg-[#0B0B0B]/75 border-[#C6A15B]/45 text-[#FFEFD7] hover:bg-[#0B0B0B] hover:border-[#C6A15B]'
            }`}
          >
            <Bookmark
              className="w-4 h-4"
              fill={isShortlisted ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 flex flex-col justify-between gap-5 flex-1">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="h-[1px] w-5 bg-[#C6A15B]/80" aria-hidden="true" />
            <span className="font-label text-[10px] font-bold uppercase text-[#775A1A] tracking-[0.14em]">
              {theme.categoryLabel}
            </span>
          </div>
          <h3 className="font-display text-[24px] leading-[30px] font-semibold text-[#0B0B0B]">
            <button
              type="button"
              onClick={() => onExplore(theme)}
              className="text-left hover:text-[#641C32] transition-colors cursor-pointer"
            >
              {theme.name}
            </button>
          </h3>
          <p className="font-body text-[14px] leading-[22px] text-[#474646]">
            {theme.shortDescription}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-4 border-t border-[#EFE8DF]">
          <button
            type="button"
            onClick={() => onExplore(theme)}
            className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.12em] text-[#641C32] hover:text-[#3F0017] border-b border-[#641C32]/40 hover:border-[#3F0017] pb-0.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Explore Theme</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/60 font-label text-[10px] font-bold uppercase tracking-[0.1em] hover:bg-[#163626] hover:border-[#C6A15B] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 text-[#C6A15B]" />
            <span>Enquire</span>
          </a>
        </div>
      </div>
    </article>
  );
}

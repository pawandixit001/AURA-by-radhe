import { useMemo, useRef, useState } from 'react';
import {
  COLLECTIONS,
  THEMES,
  type ThemeItem,
} from '../data/themes';
import { getWhatsAppLink } from '../config/siteConfig';
import { HeroBanner } from '../components/HeroBanner';
import { FilterBar, type ThemeFilter } from '../components/FilterBar';
import { ThemeCard } from '../components/ThemeCard';
import { ThemeDetailModal } from '../components/ThemeDetailModal';
import { SmartThemeMatcher } from '../components/SmartThemeMatcher';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ThemesPageProps {
  shortlistIds: string[];
  onToggleShortlist: (themeId: string) => void;
}

export function ThemesPage({
  shortlistIds,
  onToggleShortlist,
}: ThemesPageProps) {
  const [activeFilter, setActiveFilter] = useState<ThemeFilter>('all');
  const [selectedTheme, setSelectedTheme] = useState<ThemeItem | null>(null);
  const collectionsRef = useRef<HTMLDivElement>(null);

  const counts = useMemo<Record<ThemeFilter, number>>(
    () => ({
      all: THEMES.length,
      weddings: THEMES.filter((t) => t.collectionId === 'weddings').length,
      engagements: THEMES.filter((t) => t.collectionId === 'engagements').length,
      birthdays: THEMES.filter((t) => t.collectionId === 'birthdays').length,
      kirtan: THEMES.filter((t) => t.collectionId === 'kirtan').length,
      corporate: THEMES.filter((t) => t.collectionId === 'corporate').length,
    }),
    []
  );

  const visibleThemes = useMemo(
    () =>
      activeFilter === 'all'
        ? THEMES
        : THEMES.filter((t) => t.collectionId === activeFilter),
    [activeFilter]
  );

  const handleFilterChange = (category: ThemeFilter) => {
    setActiveFilter(category);
    if (collectionsRef.current) {
      const rect = collectionsRef.current.getBoundingClientRect();
      if (rect.top < 80) {
        collectionsRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  };

  return (
    <div className="bg-[#F8F4EC]">
      <HeroBanner />

      <SmartThemeMatcher
        themes={THEMES}
        shortlistIds={shortlistIds}
        onSelectTheme={setSelectedTheme}
        onToggleShortlist={onToggleShortlist}
      />

      <FilterBar
        activeFilter={activeFilter}
        onFilterChange={handleFilterChange}
        visibleCount={visibleThemes.length}
        counts={counts}
      />

      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div
          ref={collectionsRef}
          id="themes-collections"
          className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-20 md:gap-24 scroll-mt-36"
        >
          {COLLECTIONS.map((collection, colIdx) => {
            const items = visibleThemes.filter(
              (t) => t.collectionId === collection.id
            );
            if (items.length === 0) return null;

            return (
              <div
                key={collection.id}
                id={`collection-${collection.id}`}
                className="flex flex-col gap-8 scroll-mt-36"
              >
                <div className="border-t-2 border-[#C6A15B] pt-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-[20px] leading-none font-semibold text-[#C6A15B] tabular-nums">
                        {String(colIdx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="h-[1px] w-7 bg-[#C6A15B]/70"
                        aria-hidden="true"
                      />
                      <span className="font-label text-[11px] font-bold uppercase text-[#775A1A] tracking-[0.16em]">
                        Curated Collection
                      </span>
                    </div>
                    <h2 className="font-display text-[32px] leading-[38px] md:text-[42px] md:leading-[48px] font-semibold text-[#0B0B0B]">
                      {collection.title}
                    </h2>
                  </div>
                  <p className="font-body text-[14px] leading-[22px] text-[#474646] max-w-md">
                    {collection.description}
                  </p>
                </div>

                <div
                  className={`grid ${collection.columnsClass} gap-7 items-stretch`}
                >
                  {items.map((theme) => (
                    <ThemeCard
                      key={theme.id}
                      theme={theme}
                      isShortlisted={shortlistIds.includes(theme.id)}
                      onExplore={setSelectedTheme}
                      onToggleShortlist={onToggleShortlist}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dignified Bespoke Styling Closing Band */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] py-16 md:py-20 border-t border-[#C6A15B]/35">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2 max-w-2xl">
            <div className="flex items-center gap-3">
              <div className="h-[1px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
                Bespoke Art Direction
              </span>
            </div>
            <h2 className="font-display text-[30px] md:text-[38px] leading-[36px] md:leading-[44px] font-semibold text-white">
              Have a Vision Beyond Our 26 Signature Themes?
            </h2>
            <p className="font-body text-[14px] md:text-[15px] leading-[24px] text-[#C9C6C5]">
              Our design atelier creates custom mandaps, floral palettes, and
              architectural lighting concepts tailored solely to your venue.
            </p>
          </div>
          <a
            href={getWhatsAppLink(
              'Hello AURA by Radhe, I would like to discuss a custom theme design for my celebration.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors shrink-0"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#271900]" />
            <span>Discuss Custom Theme</span>
          </a>
        </div>
      </section>

      <ThemeDetailModal
        theme={selectedTheme}
        isShortlisted={
          selectedTheme ? shortlistIds.includes(selectedTheme.id) : false
        }
        onClose={() => setSelectedTheme(null)}
        onToggleShortlist={onToggleShortlist}
      />
    </div>
  );
}

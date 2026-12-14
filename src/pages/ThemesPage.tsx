import { useMemo, useRef, useState } from 'react';
import {
  COLLECTIONS,
  THEMES,
  type ThemeItem,
} from '../data/themes';
import { HeroBanner } from '../components/HeroBanner';
import { FilterBar, type ThemeFilter } from '../components/FilterBar';
import { ThemeCard } from '../components/ThemeCard';
import { ThemeDetailModal } from '../components/ThemeDetailModal';
import { SmartThemeMatcher } from '../components/SmartThemeMatcher';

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
    <div>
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

      <section className="py-12 md:py-20 bg-[#F8F4EC]">
        <div
          ref={collectionsRef}
          id="themes-collections"
          className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-16 md:gap-20 scroll-mt-36"
        >
          {COLLECTIONS.map((collection) => {
            const items = visibleThemes.filter(
              (t) => t.collectionId === collection.id
            );
            if (items.length === 0) return null;

            return (
              <div
                key={collection.id}
                id={`collection-${collection.id}`}
                className="flex flex-col gap-6 scroll-mt-36"
              >
                <div className="border-t-2 border-[#C6A15B] pt-4 flex flex-col md:flex-row md:items-end justify-between gap-2">
                  <div className="flex flex-col gap-1">
                    <span className="font-label text-[12px] font-bold uppercase text-[#775A1A] tracking-[0.1em]">
                      Curated Collection
                    </span>
                    <h2 className="font-display text-[30px] leading-[36px] md:text-[36px] md:leading-[42px] font-semibold text-[#0B0B0B]">
                      {collection.title}
                    </h2>
                  </div>
                  <p className="font-body text-[14px] leading-[20px] text-[#474646] max-w-md">
                    {collection.description}
                  </p>
                </div>

                <div
                  className={`grid ${collection.columnsClass} gap-6 items-stretch`}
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

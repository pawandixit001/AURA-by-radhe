import { FILTER_TABS, type CollectionId } from '../data/themes';

export type ThemeFilter = CollectionId | 'all';

interface FilterBarProps {
  activeFilter: ThemeFilter;
  onFilterChange: (category: ThemeFilter) => void;
  visibleCount: number;
  counts: Record<ThemeFilter, number>;
}

export function FilterBar({
  activeFilter,
  onFilterChange,
  visibleCount,
  counts,
}: FilterBarProps) {
  return (
    <section
      aria-label="Filter signature themes"
      className="sticky top-[72px] z-30 bg-white/95 backdrop-blur-sm border-b border-[#E6DCD2] shadow-[0_2px_12px_rgba(11,11,11,0.03)]"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-2 md:gap-6">
        <div
          className="flex items-center gap-7 overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Theme Categories"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            const count = counts[tab.id] ?? 0;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.id)}
                className={`py-4 border-b-2 font-label text-[11px] font-bold uppercase tracking-[0.12em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer flex items-center gap-1.5 ${
                  isActive
                    ? 'border-[#641C32] text-[#641C32]'
                    : 'border-transparent text-[#5B5956] hover:text-[#0B0B0B] hover:border-[#C6A15B]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] tabular-nums ${
                    isActive ? 'text-[#C6A15B]' : 'text-[#8C8984]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-4 pb-3 md:pb-0 md:py-2 whitespace-nowrap shrink-0">
          <p className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A] tabular-nums">
            Showing {visibleCount} Theme{visibleCount === 1 ? '' : 's'}
          </p>
          {activeFilter !== 'all' && (
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              className="font-label text-[10px] font-bold uppercase tracking-[0.12em] text-[#641C32] hover:text-[#3F0017] underline underline-offset-4 cursor-pointer transition-colors"
            >
              Show All
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

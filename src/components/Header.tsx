import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { CollectionId, ThemeCategory } from '../data/themes';

interface HeaderProps {
  onSelectCategory: (category: ThemeCategory, scrollTo?: CollectionId) => void;
  onOpenConsultation: () => void;
  shortlistCount: number;
}

const NAV_ITEMS: {
  label: string;
  category: ThemeCategory;
  targetId?: CollectionId;
}[] = [
  { label: 'Weddings', category: 'weddings', targetId: 'weddings' },
  { label: 'Engagements', category: 'engagements', targetId: 'engagements' },
  { label: 'Celebrations', category: 'birthdays', targetId: 'birthdays' },
  { label: 'Bhajan Kirtan', category: 'kirtan', targetId: 'kirtan' },
  { label: 'Corporate', category: 'corporate', targetId: 'corporate' },
];

export function Header({
  onSelectCategory,
  onOpenConsultation,
  shortlistCount,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (category: ThemeCategory, targetId?: CollectionId) => {
    setMobileMenuOpen(false);
    onSelectCategory(category, targetId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0B] border-b border-[#C6A15B]/40">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#themes-gallery"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('all');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-[26px] leading-none font-semibold text-[#C6A15B] tracking-wide whitespace-nowrap shrink-0 hover:text-[#FFEFD7] transition-colors"
        >
          AURA by Radhe
        </a>

        {/* Zone 2: Concise Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.category, item.targetId)}
              className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#F8F4EC] hover:text-[#C6A15B] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-[4px] bg-[#C6A15B] text-[#271900] font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#FFEFD7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {shortlistCount > 0
              ? `Book Consultation (${shortlistCount})`
              : 'Book Free Consultation'}
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-[#C6A15B]/50 text-[#C6A15B] hover:bg-[#1C1B1B] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B0B0B] border-t border-[#C6A15B]/30 px-5 py-4 flex flex-col gap-3">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.category, item.targetId)}
              className="py-2 text-left font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#F8F4EC] hover:text-[#C6A15B] border-b border-[#313030] last:border-b-0"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenConsultation();
            }}
            className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-[4px] bg-[#C6A15B] text-[#271900] font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#FFEFD7] transition-colors"
          >
            {shortlistCount > 0
              ? `Book Consultation (${shortlistCount})`
              : 'Book Free Consultation'}
          </button>
        </div>
      )}
    </header>
  );
}

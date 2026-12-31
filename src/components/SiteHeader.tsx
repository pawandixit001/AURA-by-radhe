import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG, type PageRoute } from '../config/siteConfig';
import { preloadGalleryEntry } from '../utils/galleryMedia';

interface SiteHeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  shortlistCount: number;
}

const NAV_LINKS: { route: PageRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/about', label: 'About' },
  { route: '/services', label: 'Services' },
  { route: '/luxury-services', label: 'Luxury' },
  { route: '/themes', label: 'Themes' },
  { route: '/packages', label: 'Packages' },
  { route: '/gallery', label: 'Gallery' },
  { route: '/contact', label: 'Contact' },
];

export function SiteHeader({
  currentRoute,
  onNavigate,
  shortlistCount,
}: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0B0B] border-b border-[#C6A15B]/40">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('/')}
          className="font-display text-[25px] leading-none font-semibold text-[#C6A15B] tracking-wide whitespace-nowrap shrink-0 hover:text-[#FFEFD7] transition-colors cursor-pointer"
        >
          {SITE_CONFIG.brandName}
        </button>

        {/* Zone 2: Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-5"
        >
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.route;
            const onIntent =
              link.route === '/gallery' ? preloadGalleryEntry : undefined;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleNav(link.route)}
                onMouseEnter={onIntent}
                onFocus={onIntent}
                onTouchStart={onIntent}
                className={`font-label text-[12px] font-bold uppercase tracking-[0.09em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-1 border-b ${
                  active
                    ? 'text-[#C6A15B] border-[#C6A15B]'
                    : 'text-[#F8F4EC] border-transparent hover:text-[#C6A15B]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-[4px] bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.08em] hover:bg-[#FFEFD7] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {shortlistCount > 0
              ? `Free Consultation (${shortlistCount})`
              : 'Free Consultation'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-[4px] border border-[#C6A15B]/50 text-[#C6A15B] hover:bg-[#1C1B1B] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile/Tablet Navigation */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#0B0B0B] border-t border-[#C6A15B]/30 px-5 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const active = currentRoute === link.route;
            return (
              <button
                key={link.route}
                type="button"
                onClick={() => handleNav(link.route)}
                className={`py-2.5 text-left font-label text-[12px] font-bold uppercase tracking-[0.1em] border-b border-[#313030] last:border-b-0 ${
                  active ? 'text-[#C6A15B]' : 'text-[#F8F4EC] hover:text-[#C6A15B]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => handleNav('/contact')}
            className="mt-3 inline-flex items-center justify-center px-5 py-3 rounded-[4px] bg-[#C6A15B] text-[#271900] font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#FFEFD7] transition-colors"
          >
            {shortlistCount > 0
              ? `Free Consultation (${shortlistCount})`
              : 'Book Free Consultation'}
          </button>
        </div>
      )}
    </header>
  );
}

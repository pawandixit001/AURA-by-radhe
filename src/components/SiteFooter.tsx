import { MessageCircle } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
} from '../config/siteConfig';
import { preloadGalleryEntry } from '../utils/galleryMedia';

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
}

const FOOTER_PAGES: { route: PageRoute; label: string }[] = [
  { route: '/', label: 'Home' },
  { route: '/about', label: 'About Us' },
  { route: '/services', label: 'Services' },
  { route: '/luxury-services', label: 'Luxury Services' },
  { route: '/themes', label: 'Signature Themes' },
  { route: '/packages', label: 'Packages' },
  { route: '/gallery', label: 'Gallery' },
  { route: '/contact', label: 'Contact' },
];

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  return (
    <footer className="bg-[#0B0B0B] text-[#F8F4EC] border-t border-[#C6A15B]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-14 pb-28 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-display text-[34px] leading-[40px] font-semibold text-[#C6A15B]">
              {SITE_CONFIG.brandName}
            </span>
            <p className="font-body text-[15px] leading-[24px] text-[#F8F4EC]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="font-body text-[14px] leading-[22px] text-[#C9C6C5] max-w-sm">
              Luxury wedding and event management based in Kanpur, Uttar
              Pradesh, serving families across India and NRI hosts worldwide.
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C6A15B] hover:text-[#FFEFD7] font-label text-[12px] font-bold uppercase tracking-[0.08em] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-label text-[12px] font-bold uppercase text-[#C6A15B] tracking-[0.1em]">
              Explore Pages
            </span>
            <div className="grid grid-cols-2 gap-2.5 font-body text-[14px] text-[#C9C6C5]">
              {FOOTER_PAGES.map((p) => {
                const onIntent = p.route === '/gallery' ? preloadGalleryEntry : undefined;
                return (
                  <button
                    key={p.route}
                    type="button"
                    onClick={() => onNavigate(p.route)}
                    onMouseEnter={onIntent}
                    onFocus={onIntent}
                    onTouchStart={onIntent}
                    className="text-left hover:text-[#C6A15B] transition-colors cursor-pointer"
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2.5">
            <span className="font-label text-[12px] font-bold uppercase text-[#C6A15B] tracking-[0.1em]">
              Global Planning Desk
            </span>
            <p className="font-body text-[14px] text-[#C9C6C5]">
              {SITE_CONFIG.contact.addressLine}
            </p>
            <p className="font-body text-[14px] text-[#C9C6C5]">
              {SITE_CONFIG.contact.cityState}
            </p>
            <p className="font-body text-[14px] text-[#C9C6C5]">
              {SITE_CONFIG.contact.phoneDisplay}
            </p>
            <p className="font-body text-[14px] text-[#C9C6C5]">
              {SITE_CONFIG.contact.email}
            </p>
            <div className="flex items-center gap-4 pt-2 font-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#C9C6C5]">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C6A15B]"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C6A15B]"
              >
                Facebook
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={SITE_CONFIG.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C6A15B]"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#474646] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-[13px] text-[#C9C6C5]">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
          <p>{SITE_CONFIG.seo.primaryKeyword}</p>
        </div>
      </div>
    </footer>
  );
}

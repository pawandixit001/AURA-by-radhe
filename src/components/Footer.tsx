import { type CollectionId, type ThemeCategory } from '../data/themes';

interface FooterProps {
  onSelectCategory: (category: ThemeCategory, scrollTo?: CollectionId) => void;
  onOpenConsultation: () => void;
}

export function Footer({ onSelectCategory, onOpenConsultation }: FooterProps) {
  return (
    <footer className="bg-[#0B0B0B] text-[#F8F4EC] border-t border-[#C6A15B]">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12 py-12 pb-24 flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-5 flex flex-col gap-3">
            <span className="font-display text-[36px] leading-[42px] font-semibold text-[#C6A15B]">
              AURA by Radhe
            </span>
            <p className="font-body text-[16px] leading-[24px] text-[#F8F4EC]">
              Shaadi to Honeymoon – Everything Under One Roof.
            </p>
            <p className="font-body text-[14px] leading-[20px] text-[#C9C6C5] max-w-sm">
              Luxury wedding and event management based in Kanpur, Uttar
              Pradesh, serving Indian families, corporate hosts, and NRI clients
              worldwide.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="font-label text-[12px] font-bold uppercase text-[#C6A15B] tracking-[0.1em]">
              Collections
            </span>
            <div className="grid grid-cols-2 gap-2.5 font-body text-[14px] text-[#C9C6C5]">
              <button
                type="button"
                onClick={() => onSelectCategory('all')}
                className="text-left hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                All Themes
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('weddings', 'weddings')}
                className="text-left hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                Royal Weddings
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('engagements', 'engagements')}
                className="text-left hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                Engagements
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('birthdays', 'birthdays')}
                className="text-left hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                Birthdays &amp; Anniversaries
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('kirtan', 'kirtan')}
                className="text-left hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                Bhajan Kirtan
              </button>
              <button
                type="button"
                onClick={() => onSelectCategory('corporate', 'corporate')}
                className="text-left hover:text-[#C6A15B] transition-colors cursor-pointer"
              >
                Corporate Events
              </button>
              <button
                type="button"
                onClick={onOpenConsultation}
                className="text-left text-[#C6A15B] hover:text-[#FFEFD7] transition-colors cursor-pointer"
              >
                Book Consultation
              </button>
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2.5">
            <span className="font-label text-[12px] font-bold uppercase text-[#C6A15B] tracking-[0.1em]">
              Kanpur Desk
            </span>
            <p className="font-body text-[14px] text-[#C9C6C5]">
              Civil Lines, Kanpur, Uttar Pradesh
            </p>
            <p className="font-body text-[14px] text-[#C9C6C5]">
              By Private Appointment &amp; Video Consult
            </p>
            <p className="font-body text-[14px] text-[#C9C6C5]">
              concierge@aurabyradhe.com
            </p>
          </div>
        </div>

        <div className="border-t border-[#474646] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-body text-[14px] text-[#C9C6C5]">
            © 2026 AURA by Radhe. All rights reserved.
          </p>
          <p className="font-body text-[14px] text-[#C9C6C5]">
            All designs shown as Theme Inspirations, customisable to your
            celebration.
          </p>
        </div>
      </div>
    </footer>
  );
}

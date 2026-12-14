import { SITE_CONFIG, getWhatsAppLink } from '../config/siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      referrerPolicy="no-referrer"
      aria-label={`Chat on WhatsApp with ${SITE_CONFIG.brandName}`}
      className="fixed bottom-5 right-5 z-50 group inline-flex items-center gap-3 pl-2.5 pr-2.5 sm:pr-5 py-2.5 rounded-[4px] bg-[#0B0B0B]/95 backdrop-blur-sm border border-[#C6A15B]/80 text-[#F8F4EC] shadow-[0_12px_32px_rgba(11,11,11,0.42)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#141312] hover:border-[#FFEFD7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6A15B] cursor-pointer"
    >
      <span className="w-9 h-9 rounded-[3px] bg-[#163626] border border-[#2D6A4A]/80 flex items-center justify-center shrink-0 transition-colors duration-200 group-hover:bg-[#1E5C3A] group-hover:border-[#C6A15B]/70">
        <WhatsAppIcon className="w-[18px] h-[18px] text-[#E6F4EC]" />
      </span>
      <span className="hidden sm:flex flex-col leading-none">
        <span className="font-label text-[9px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
          WhatsApp
        </span>
        <span className="font-display text-[16px] font-semibold tracking-[0.02em] text-[#F8F4EC] mt-0.5">
          Concierge Desk
        </span>
      </span>
    </a>
  );
}

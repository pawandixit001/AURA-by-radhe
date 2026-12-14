import { MessageCircle } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
} from '../config/siteConfig';
import { ThemeImage } from '../components/ThemeImage';

interface LuxuryServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function LuxuryServicesPage({ onNavigate }: LuxuryServicesPageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/40 py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-4 max-w-3xl">
          <div className="h-[1px] w-16 bg-[#C6A15B]" aria-hidden="true" />
          <p className="font-label text-[12px] font-bold uppercase tracking-[0.12em] text-[#C6A15B]">
            Bespoke Travel &amp; Arrival Concierge
          </p>
          <h1 className="font-display text-[38px] leading-[44px] md:text-[54px] md:leading-[60px] font-semibold text-white">
            Luxury Services &amp; Signature Experiences
          </h1>
          <p className="font-body text-[16px] md:text-[18px] leading-[26px] text-[#C9C6C5]">
            Elevate every arrival and celebration — from five-star hotel blocks
            and sports cars to private jets, yacht parties, helicopter entries,
            and international honeymoons.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SITE_CONFIG.luxuryServices.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-[#D9C1C4] rounded-[4px] overflow-hidden flex flex-col h-full hover:border-[#C6A15B] transition-colors"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B]">
                  <ThemeImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col justify-between gap-4 flex-1">
                  <div className="flex flex-col gap-1.5">
                    <span className="font-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#775A1A]">
                      {item.availability}
                    </span>
                    <h2 className="font-display text-[25px] leading-[30px] font-semibold text-[#0B0B0B]">
                      {item.title}
                    </h2>
                    <p className="font-body text-[14px] leading-[22px] text-[#474646]">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#D9C1C4]">
                    <a
                      href={getWhatsAppLink(item.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-label text-[12px] font-bold uppercase tracking-[0.08em] text-[#1B7A43] hover:opacity-80"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Request Quote on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/40 rounded-[4px] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-[28px] md:text-[34px] font-semibold text-white">
                Planning an NRI Destination Wedding or Honeymoon?
              </h2>
              <p className="font-body text-[15px] text-[#C9C6C5] mt-1">
                Our concierge supports families in Dubai, USA, and UK with end-to-end
                travel, hospitality, and venue bookings.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3 rounded-[4px] bg-[#C6A15B] text-[#271900] font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#FFEFD7] cursor-pointer shrink-0"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

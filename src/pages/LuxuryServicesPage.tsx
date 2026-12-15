import { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
} from '../config/siteConfig';
import { ThemeImage } from '../components/ThemeImage';
import { ImageLightbox } from '../components/ImageLightbox';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface LuxuryServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

const CONCIERGE_PILLARS = [
  {
    num: '01',
    title: 'Discreet Coordination',
    description:
      'Every arrival, room block, and private transfer is orchestrated quietly behind the scenes with dedicated desk managers.',
  },
  {
    num: '02',
    title: 'Verified Luxury Partners',
    description:
      'Direct relationships with five-star palace hotels, licensed aviation operators, private yacht charters, and collector fleets.',
  },
  {
    num: '03',
    title: 'Global & NRI Hospitality',
    description:
      'End-to-end itinerary design for families traveling from Dubai, Europe, UK, USA, Singapore, and across India.',
  },
];

export function LuxuryServicesPage({ onNavigate }: LuxuryServicesPageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const galleryImages = SITE_CONFIG.luxuryServices.map((s) => s.imageUrl);

  return (
    <div className="bg-[#F8F4EC]">
      {/* 1. Full-Bleed Architectural Arrival Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/45">
        <div className="absolute inset-0">
          <ThemeImage
            src="/images/luxury_hero_arrival.jpg"
            alt="Obsidian luxury chauffeur saloon beneath warm lantern-lit Indian heritage palace sandstone arches at twilight"
            fallbackLabel="AURA by Radhe Luxury Concierge"
            priority
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/92 via-[#0B0B0B]/60 to-[#0B0B0B]/18"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/75 via-transparent to-[#0B0B0B]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 py-24 md:py-36 flex flex-col justify-center min-h-[460px] md:min-h-[540px]">
          <div className="max-w-2xl flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-14 bg-[#C6A15B]" aria-hidden="true" />
              <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
                Bespoke Travel &amp; Arrival Concierge
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[62px] md:leading-[68px] font-semibold text-white tracking-[-0.5px] [text-wrap:balance]">
              Luxury Services &amp; Signature Experiences
            </h1>
            <p className="font-display italic text-[19px] md:text-[22px] leading-[30px] text-[#FFEFD7]/95">
              Unforgettable arrivals, private skies, and curated escapes.
            </p>
            <p className="font-body text-[15px] md:text-[17px] leading-[28px] text-[#E6E2DC]/90 max-w-xl pt-1">
              Elevate every chapter of your celebration—from five-star palace
              room blocks and collector cars to private jets, yacht soirées,
              helicopter entries, and romantic world honeymoons.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quiet Concierge Credentials Strip */}
      <section
        aria-label="Luxury concierge credentials"
        className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/30"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C6A15B]/25">
          {[
            { label: 'Hospitality', value: 'Five-Star Palace Blocks' },
            { label: 'Fleet & Aviation', value: 'Private Jets & Choppers' },
            { label: 'Signature Voyages', value: 'Yachts & Global Tours' },
            { label: 'Concierge Desk', value: 'Discreet Personal Care' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                {item.label}
              </span>
              <span className="font-display text-[21px] md:text-[24px] font-semibold text-white">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Signature Luxury Collection Grid */}
      <section className="py-20 md:py-28 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                Private Collection
              </span>
              <h2 className="font-display text-[34px] md:text-[46px] leading-[40px] md:leading-[52px] font-semibold text-[#0B0B0B]">
                Six Signature Experiences, Effortlessly Arranged
              </h2>
            </div>
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#641C32]">
              Select Any Frame To Expand
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-stretch">
            {SITE_CONFIG.luxuryServices.map((item, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              return (
                <article
                  key={item.id}
                  className="group bg-white border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] shadow-[0_12px_32px_rgba(11,11,11,0.05)] overflow-hidden flex flex-col h-full hover:border-[#C6A15B] transition-colors"
                >
                  {/* Matted Photograph */}
                  <div className="p-2.5 bg-[#FAF8F4] border-b border-[#E6DCD2]">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      aria-label={`Expand ${item.title} photograph`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B] cursor-pointer block"
                    >
                      <ThemeImage
                        src={item.imageUrl}
                        alt={item.title}
                        fallbackLabel={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/55 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity"
                        aria-hidden="true"
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.12em] text-[#FFEFD7] opacity-85 group-hover:opacity-100">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View</span>
                      </span>
                    </button>
                  </div>

                  {/* Editorial Card Body */}
                  <div className="p-7 flex flex-col justify-between gap-6 flex-1">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between gap-2 border-b border-[#EFE8DF] pb-2.5">
                        <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A]">
                          {item.availability}
                        </span>
                        <span className="font-display text-[20px] leading-none font-semibold text-[#C6A15B] tabular-nums">
                          {num}
                        </span>
                      </div>
                      <h3 className="font-display text-[26px] leading-[32px] font-semibold text-[#0B0B0B]">
                        {item.title}
                      </h3>
                      <p className="font-body text-[14px] leading-[23px] text-[#474646]">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#EFE8DF]">
                      <a
                        href={getWhatsAppLink(item.whatsappText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/65 font-label text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-[#163626] hover:border-[#C6A15B] transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                        <span>Request Private Quote</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Three Pillars of the Luxury Desk */}
      <section className="py-20 md:py-24 bg-white border-y border-[#E6DCD2]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                The Concierge Standard
              </span>
              <h2 className="font-display text-[34px] md:text-[42px] leading-[40px] md:leading-[48px] font-semibold text-[#0B0B0B]">
                Crafted for Discerning Families &amp; Global Guests
              </h2>
            </div>
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#641C32]">
              Civil Lines · Kanpur &amp; Worldwide
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CONCIERGE_PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="border-t border-[#C6A15B]/60 pt-5 flex flex-col gap-3"
              >
                <span className="font-display text-[28px] leading-none font-semibold text-[#C6A15B] tabular-nums">
                  {pillar.num}
                </span>
                <h3 className="font-display text-[24px] leading-[30px] font-semibold text-[#0B0B0B]">
                  {pillar.title}
                </h3>
                <p className="font-body text-[14px] leading-[24px] text-[#474646]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Quiet Editorial Statement */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] py-16 md:py-20 border-b border-[#C6A15B]/35">
        <div className="max-w-3xl mx-auto px-5 md:px-10 text-center flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#C6A15B]/60" aria-hidden="true" />
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
              By Private Arrangement
            </span>
            <span className="h-[1px] w-10 bg-[#C6A15B]/60" aria-hidden="true" />
          </div>
          <p className="font-display italic text-[22px] md:text-[28px] leading-[34px] md:leading-[40px] text-[#FFEFD7] [text-wrap:balance]">
            Rates are tailored to dates, routing, fleet availability, and
            destination permissions. Contact our desk to finalize a bespoke
            proposal.
          </p>
        </div>
      </section>

      {/* 6. NRI & Global Concierge Closing Band */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10">
          <div className="bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/45 p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-10 bg-[#C6A15B]" aria-hidden="true" />
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                  Global &amp; NRI Concierge
                </span>
              </div>
              <h2 className="font-display text-[30px] md:text-[38px] leading-[36px] md:leading-[44px] font-semibold text-white">
                Planning an NRI Destination Wedding or Honeymoon?
              </h2>
              <p className="font-body text-[14px] md:text-[15px] leading-[24px] text-[#C9C6C5]">
                Our concierge supports families in Dubai, USA, UK, Singapore,
                and across India with seamless travel, five-star hospitality,
                and venue bookings.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={getWhatsAppLink(
                  'Hello AURA by Radhe, I would like to enquire about your luxury concierge experiences.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#C6A15B]/60 text-[#F8F4EC] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:border-[#C6A15B] hover:bg-[#163626] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <ImageLightbox
        images={galleryImages}
        activeIndex={lightboxIndex}
        title={
          lightboxIndex !== null
            ? SITE_CONFIG.luxuryServices[lightboxIndex]?.title || ''
            : ''
        }
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </div>
  );
}

import { useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
  type ServiceItem,
} from '../config/siteConfig';
import { ThemeImage } from '../components/ThemeImage';
import { ImageLightbox } from '../components/ImageLightbox';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface ServicesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activePhotoByService, setActivePhotoByService] = useState<
    Record<string, number>
  >({});
  const [activeNavId, setActiveNavId] = useState<string>(
    SITE_CONFIG.coreServices[0]?.id ?? ''
  );
  const [lightboxState, setLightboxState] = useState<{
    service: ServiceItem;
    index: number;
  } | null>(null);

  const totalPhotos = SITE_CONFIG.coreServices.reduce(
    (sum, s) => sum + (s.galleryImages?.length || 1),
    0
  );

  const scrollToService = (serviceId: string) => {
    setActiveNavId(serviceId);
    const el = document.getElementById(`service-${serviceId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[#F8F4EC]">
      {/* 1. Full-Bleed Architectural Editorial Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/45">
        <div className="absolute inset-0">
          <ThemeImage
            src="/images/services_hero_salon.jpg"
            alt="Grand Indian royal wedding reception pavilion at twilight with crystal chandeliers, cream sandstone arches, ivory silk linen, and deep burgundy velvet seating"
            fallbackLabel="AURA by Radhe Services"
            priority
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/92 via-[#0B0B0B]/64 to-[#0B0B0B]/22"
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
                Event Management Services
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[62px] md:leading-[68px] font-semibold text-white tracking-[-0.5px] [text-wrap:balance]">
              Royal Weddings, Devotional Gatherings &amp; Private Celebrations
            </h1>
            <p className="font-display italic text-[19px] md:text-[22px] leading-[30px] text-[#FFEFD7]/95">
              Every discipline curated seamlessly under one roof.
            </p>
            <p className="font-body text-[15px] md:text-[17px] leading-[28px] text-[#E6E2DC]/90 max-w-xl pt-1">
              From intimate family rituals and grand palace weddings to
              celebrity hospitality, aviation, and European honeymoons—explore
              our {SITE_CONFIG.coreServices.length} signature lookbooks below.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quiet House Standards Band */}
      <section
        aria-label="Service standards"
        className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/30"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C6A15B]/25">
          {[
            { label: 'Service Model', value: 'Single-Window Direction' },
            {
              label: 'Curated Disciplines',
              value: `${SITE_CONFIG.coreServices.length} Core Services`,
            },
            { label: 'Editorial Lookbooks', value: `${totalPhotos} Curated Frames` },
            { label: 'Destination Reach', value: 'All India & Worldwide' },
          ].map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col gap-1 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                {item.label}
              </span>
              <span className="font-display text-[21px] md:text-[24px] font-semibold text-white tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Sticky Quick-Jump Service Directory */}
      <nav
        aria-label="Service directory"
        className="bg-white/95 backdrop-blur-sm border-b border-[#E6DCD2] sticky top-[72px] z-20"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex items-center gap-6 overflow-x-auto no-scrollbar">
          {SITE_CONFIG.coreServices.map((service, idx) => {
            const isActive = activeNavId === service.id;
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className={`py-4 font-label text-[11px] font-bold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[#641C32] text-[#641C32]'
                    : 'border-transparent text-[#5B5956] hover:text-[#641C32] hover:border-[#C6A15B]'
                }`}
              >
                <span className="tabular-nums text-[#C6A15B] mr-1.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {service.title}
              </button>
            );
          })}
        </div>
      </nav>

      {/* 4. Alternating Editorial Service Lookbooks */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-16 md:gap-20">
          {SITE_CONFIG.coreServices.map((service, index) => {
            const images =
              service.galleryImages && service.galleryImages.length > 0
                ? service.galleryImages
                : [service.imageUrl];
            const activeIdx = activePhotoByService[service.id] ?? 0;
            const currentPhoto = images[activeIdx] || service.imageUrl;
            const num = String(index + 1).padStart(2, '0');
            const isReversed = index % 2 === 1;

            return (
              <article
                id={`service-${service.id}`}
                key={service.id}
                className="scroll-mt-32 bg-white border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] shadow-[0_14px_38px_rgba(11,11,11,0.05)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Matted Lookbook Gallery Column */}
                <div
                  className={`lg:col-span-6 p-5 md:p-7 bg-[#FAF8F4] flex flex-col justify-between gap-4 border-b lg:border-b-0 ${
                    isReversed
                      ? 'lg:order-2 lg:border-l border-[#E6DCD2]'
                      : 'lg:border-r border-[#E6DCD2]'
                  }`}
                >
                  <div className="p-2 bg-white border border-[#C6A15B]/40 shadow-[0_8px_24px_rgba(11,11,11,0.06)]">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxState({ service, index: activeIdx })
                      }
                      aria-label={`Expand ${service.title} photograph ${activeIdx + 1}`}
                      className="group relative aspect-[4/3] w-full bg-[#0B0B0B] overflow-hidden cursor-pointer block"
                    >
                      <ThemeImage
                        src={currentPhoto}
                        alt={`${service.title} showcase ${activeIdx + 1}`}
                        fallbackLabel={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/55 via-transparent to-transparent opacity-65 group-hover:opacity-95 transition-opacity"
                        aria-hidden="true"
                      />
                      <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.12em] text-[#FFEFD7]">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Fullscreen</span>
                      </div>
                    </button>
                    <div className="pt-2.5 pb-0.5 px-1 flex items-center justify-between text-[#6A6763]">
                      <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A]">
                        Curated Lookbook
                      </span>
                      <span className="font-display italic text-[14px]">
                        {service.title}
                      </span>
                    </div>
                  </div>

                  {/* Clean 6-Thumbnail Strip */}
                  <div className="grid grid-cols-6 gap-2">
                    {images.slice(0, 6).map((img, idx) => {
                      const isActive = idx === activeIdx;
                      return (
                        <button
                          key={`${service.id}-thumb-${idx}`}
                          type="button"
                          onClick={() =>
                            setActivePhotoByService((prev) => ({
                              ...prev,
                              [service.id]: idx,
                            }))
                          }
                          aria-label={`Preview ${service.title} photo ${idx + 1}`}
                          aria-pressed={isActive}
                          className={`aspect-[4/3] overflow-hidden border-b-2 transition-all cursor-pointer bg-[#0B0B0B] ${
                            isActive
                              ? 'border-[#641C32] ring-1 ring-[#C6A15B] opacity-100'
                              : 'border-transparent opacity-65 hover:opacity-100 hover:border-[#C6A15B]'
                          }`}
                        >
                          <ThemeImage
                            src={img}
                            alt={`${service.title} preview ${idx + 1}`}
                            fallbackLabel={`${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div className="lg:col-span-6 p-7 md:p-12 flex flex-col justify-between gap-8">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3 border-b border-[#E6DCD2] pb-3.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-[1px] w-7 bg-[#C6A15B]"
                          aria-hidden="true"
                        />
                        <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#775A1A]">
                          {service.subtitle}
                        </span>
                      </div>
                      <span className="font-display text-[30px] leading-none font-semibold text-[#C6A15B] tabular-nums">
                        {num}
                      </span>
                    </div>

                    <h2 className="font-display text-[34px] md:text-[40px] leading-[40px] md:leading-[46px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
                      {service.title}
                    </h2>

                    <p className="font-body text-[15px] leading-[27px] text-[#474646]">
                      {service.description}
                    </p>

                    <ul className="pt-1 divide-y divide-[#EFE8DF] border-y border-[#EFE8DF]">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="py-2.5 flex items-center gap-3 font-body text-[14px] text-[#0B0B0B]"
                        >
                          <span
                            className="w-1.5 h-1.5 rotate-45 bg-[#C6A15B] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <a
                      href={getWhatsAppLink(service.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/70 font-label text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-[#163626] hover:border-[#C6A15B] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('/themes')}
                      className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.12em] text-[#641C32] border-b border-[#641C32]/60 hover:border-[#3F0017] hover:text-[#3F0017] pb-1 transition-colors cursor-pointer"
                    >
                      <span>Browse Theme Inspirations</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Quiet Editorial Statement Band */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] py-16 md:py-20 border-t border-[#C6A15B]/35">
        <div className="max-w-3xl mx-auto px-5 md:px-10 text-center flex flex-col items-center gap-4">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#C6A15B]/60" aria-hidden="true" />
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
              Tailored To Your Celebration
            </span>
            <span className="h-[1px] w-10 bg-[#C6A15B]/60" aria-hidden="true" />
          </div>
          <p className="font-display italic text-[22px] md:text-[28px] leading-[34px] md:leading-[40px] text-[#FFEFD7] [text-wrap:balance]">
            Every package is only a starting point—we craft final proposals
            around your venue, guest count, floral volume, and bespoke dreams.
          </p>
        </div>
      </section>

      {/* 6. Dignified Closing Proposal Band */}
      <section className="bg-[#641C32] text-white py-16 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFEFD7]/80">
              Private Consultation
            </span>
            <h2 className="font-display text-[30px] md:text-[38px] leading-[36px] md:leading-[44px] font-semibold">
              Planning a Multi-Day Wedding or Custom Proposal Above ₹50 Lakh+?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors cursor-pointer"
            >
              <span>Request Custom Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/packages')}
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#FFEFD7]/45 text-white font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:border-[#FFEFD7] transition-colors cursor-pointer"
            >
              <span>View Packages</span>
            </button>
          </div>
        </div>
      </section>

      <ImageLightbox
        images={lightboxState ? lightboxState.service.galleryImages : []}
        activeIndex={lightboxState ? lightboxState.index : null}
        title={lightboxState ? lightboxState.service.title : ''}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(nextIdx) =>
          setLightboxState((prev) =>
            prev ? { ...prev, index: nextIdx } : null
          )
        }
      />
    </div>
  );
}

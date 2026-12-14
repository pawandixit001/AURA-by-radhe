import { useState } from 'react';
import { ArrowRight, Check, Maximize2 } from 'lucide-react';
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
  const [lightboxState, setLightboxState] = useState<{
    service: ServiceItem;
    index: number;
  } | null>(null);

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/40 py-14 md:py-20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-4">
          <div className="h-[1px] w-16 bg-[#C6A15B]" aria-hidden="true" />
          <p className="font-label text-[12px] font-bold uppercase tracking-[0.14em] text-[#C6A15B]">
            Event Management Services
          </p>
          <h1 className="font-display text-[38px] leading-[44px] md:text-[54px] md:leading-[60px] font-semibold text-white max-w-3xl [text-wrap:balance]">
            Royal Weddings, Devotional Gatherings &amp; Private Celebrations
          </h1>
          <p className="font-body text-[16px] md:text-[18px] leading-[26px] text-[#C9C6C5] max-w-2xl">
            Thoughtfully designed concepts tailored to your venue, rituals,
            guest count, and budget across all of India and premier global
            destinations. Select any photograph below to inspect our curated
            lookbooks.
          </p>
        </div>
      </section>

      {/* Services List — Each with 6 Curated Images */}
      <section className="py-16 md:py-24 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-14">
          {SITE_CONFIG.coreServices.map((service, index) => {
            const images =
              service.galleryImages && service.galleryImages.length > 0
                ? service.galleryImages
                : [service.imageUrl];
            const activeIdx = activePhotoByService[service.id] ?? 0;
            const currentPhoto = images[activeIdx] || service.imageUrl;
            const num = String(index + 1).padStart(2, '0');

            return (
              <article
                key={service.id}
                className="bg-white border border-[#D9C1C4] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                {/* Interactive 6-Photo Gallery Column */}
                <div
                  className={`lg:col-span-6 p-4 md:p-5 bg-[#FAF8F4] flex flex-col gap-3 border-b lg:border-b-0 ${
                    index % 2 === 1
                      ? 'lg:order-2 lg:border-l border-[#E6DCD2]'
                      : 'lg:border-r border-[#E6DCD2]'
                  }`}
                >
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
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity"
                      aria-hidden="true"
                    />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-end text-[#F8F4EC]">
                      <span className="inline-flex items-center gap-1.5 font-label text-[10px] font-bold uppercase tracking-[0.1em] text-[#FFEFD7]">
                        <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Fullscreen</span>
                      </span>
                    </div>
                  </button>

                  {/* 6-Thumbnail Grid */}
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
                          className={`aspect-[4/3] overflow-hidden border transition-all cursor-pointer bg-[#0B0B0B] ${
                            isActive
                              ? 'border-[#641C32] ring-1 ring-[#C6A15B] opacity-100'
                              : 'border-transparent opacity-70 hover:opacity-100 hover:border-[#C6A15B]'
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

                {/* Details Column */}
                <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-3">
                    <span className="font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#775A1A] tabular-nums">
                      {num}. {service.subtitle}
                    </span>
                    <h2 className="font-display text-[30px] md:text-[36px] leading-[36px] md:leading-[42px] font-semibold text-[#0B0B0B]">
                      {service.title}
                    </h2>
                    <p className="font-body text-[15px] leading-[24px] text-[#474646]">
                      {service.description}
                    </p>
                    <ul className="pt-2 flex flex-col gap-2">
                      {service.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2.5 font-body text-[14px] text-[#0B0B0B]"
                        >
                          <Check
                            className="w-4 h-4 text-[#641C32] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#D9C1C4]">
                    <a
                      href={getWhatsAppLink(service.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/70 font-label text-[12px] font-bold uppercase tracking-[0.08em] hover:bg-[#163626] hover:border-[#C6A15B] transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                      <span>Enquire on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('/themes')}
                      className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.08em] text-[#641C32] hover:text-[#3F0017] cursor-pointer"
                    >
                      <span>Browse Theme Inspirations</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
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

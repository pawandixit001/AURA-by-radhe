import { useState } from 'react';
import { ArrowRight, Check, Globe, Maximize2 } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
} from '../config/siteConfig';
import { THEMES } from '../data/themes';
import { ThemeImage } from '../components/ThemeImage';
import { ImageLightbox } from '../components/ImageLightbox';
import { FaqSection } from '../components/FaqSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
}

const PLANNING_STEPS = [
  {
    step: '01',
    title: 'Private Discovery',
    description:
      'A complimentary consultation—in person or over video—to understand your rituals, guest count, preferred cities, and vision.',
  },
  {
    step: '02',
    title: 'Bespoke Design Deck',
    description:
      'We craft tailored moodboards, floral palettes, architectural stage sketches, and a transparent itemised budget proposal.',
  },
  {
    step: '03',
    title: 'Curated Production',
    description:
      'Our leads book five-star venues, culinary partners, artists, luxury transport, and hospitality desks under one timeline.',
  },
  {
    step: '04',
    title: 'Seamless Execution',
    description:
      'Calm, disciplined on-site direction from guest arrival through farewell—so your family simply enjoys every moment.',
  },
];

const FEATURED_THEME_IDS = [
  'royal-palace',
  'modern-luxury',
  'royal-red-gold',
  'garden-wedding',
];

const INDIA_HUBS = [
  'Kanpur',
  'Lucknow',
  'Delhi NCR',
  'Mumbai',
  'Jaipur',
  'Udaipur',
  'Goa',
  'Bengaluru',
  'Hyderabad',
  'Kolkata',
];

const GLOBAL_HUBS = [
  'Dubai',
  'Abu Dhabi',
  'Maldives',
  'Bali',
  'Thailand',
  'Singapore',
  'United Kingdom',
  'Europe',
  'United States',
];

const EDITORIAL_SHOWCASE = [
  {
    title: 'Sunlit Marble Ceremonial Aisle',
    subtitle: 'White Roses & Phalaenopsis Orchids',
    imageUrl: '/images/home_editorial_floral_aisle_1797147906758.jpg',
  },
  {
    title: 'Grand Crystal Ballroom Reception',
    subtitle: 'Tiered Chandeliers & Ivory-Gold Dining',
    imageUrl: '/images/home_editorial_crystal_reception_1797147906319.jpg',
  },
  {
    title: 'Twilight Palace Lawn Gala',
    subtitle: 'Overhead Fairy-Light Canopy & Brass Lamps',
    imageUrl: '/images/home_editorial_evening_lawn_lights_1797147909117.jpg',
  },
  {
    title: 'Santorini Honeymoon Terrace',
    subtitle: 'European Romantic Escape · Greece',
    imageUrl: '/images/home_editorial_honeymoon_santorini_1797147907627.jpg',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const [activeServiceId, setActiveServiceId] = useState<string>(
    SITE_CONFIG.coreServices[0].id
  );
  const [lightboxState, setLightboxState] = useState<{
    title: string;
    images: string[];
    index: number;
  } | null>(null);

  const activeService =
    SITE_CONFIG.coreServices.find((s) => s.id === activeServiceId) ||
    SITE_CONFIG.coreServices[0];

  const activeServiceIndex = SITE_CONFIG.coreServices.findIndex(
    (s) => s.id === activeService.id
  );
  const activeServiceImages =
    activeService.galleryImages && activeService.galleryImages.length > 0
      ? activeService.galleryImages
      : [activeService.imageUrl];

  const featuredThemes = FEATURED_THEME_IDS.map((id) =>
    THEMES.find((t) => t.id === id)
  ).filter((t): t is (typeof THEMES)[number] => Boolean(t));

  return (
    <div>
      {/* 1. Flagship Editorial Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden">
        <div className="absolute inset-0">
          <ThemeImage
            src={SITE_CONFIG.hero.mainImage}
            alt="Grand Indian royal wedding mandap in a palace courtyard at clear blue-hour twilight"
            fallbackLabel="AURA by Radhe"
            priority
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/88 via-[#0B0B0B]/48 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/65 via-transparent to-[#0B0B0B]/20"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 py-24 md:py-36 flex flex-col justify-center min-h-[620px] md:min-h-[700px]">
          <div className="max-w-2xl flex flex-col gap-6">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-[#C6A15B]" aria-hidden="true" />
              <p className="font-label text-[11px] font-bold uppercase tracking-[0.2em] text-[#C6A15B]">
                {SITE_CONFIG.hero.kicker}
              </p>
            </div>

            <h1 className="font-display text-[44px] leading-[50px] md:text-[66px] md:leading-[72px] font-semibold text-white tracking-[-0.6px] [text-wrap:balance]">
              {SITE_CONFIG.hero.headline}
            </h1>

            <p className="font-body text-[16px] md:text-[18px] leading-[30px] text-[#EDE9E2]/92 max-w-xl">
              {SITE_CONFIG.hero.subheadline}
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[12px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 font-label text-[12px] font-bold uppercase tracking-[0.12em] text-white border-b border-[#F8F4EC]/50 hover:border-[#C6A15B] hover:text-[#C6A15B] pb-1.5 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>

            <p className="font-display italic text-[18px] text-[#FFEFD7]/90 pt-3">
              {SITE_CONFIG.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Quiet Key Credentials Band */}
      <section
        aria-label="Key highlights"
        className="bg-[#0B0B0B] text-[#F8F4EC] border-y border-[#C6A15B]/35"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C6A15B]/25">
          {[
            { label: 'Service Reach', value: 'All India & Worldwide' },
            {
              label: 'Full-Service Disciplines',
              value: `${SITE_CONFIG.coreServices.length} Curated Services`,
            },
            { label: 'Signature Aesthetics', value: '26 Unique Themes' },
            { label: 'Packages Beginning At', value: '₹49,999 Onwards' },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col gap-1 ${idx > 0 ? 'lg:pl-8' : ''}`}
            >
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                {stat.label}
              </span>
              <span className="font-display text-[22px] md:text-[25px] font-semibold text-white tabular-nums">
                {stat.value}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Classic House Philosophy Split */}
      <section className="py-20 md:py-28 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 relative p-2.5 bg-white border border-[#C6A15B]/45 shadow-[0_18px_45px_rgba(11,11,11,0.1)] self-center w-full">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B]">
              <ThemeImage
                src={SITE_CONFIG.hero.secondaryImage}
                alt="Symmetrical royal palace courtyard wedding banquet at twilight with brass candelabras and deep burgundy accents"
                fallbackLabel="AURA by Radhe Hospitality"
                priority
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="pt-3 pb-1 px-1 flex items-center justify-between text-[#6A6763]">
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.16em] text-[#775A1A]">
                AURA House Standard
              </span>
              <span className="font-display italic text-[14px]">
                Quiet perfection in every detail
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center gap-6 py-2">
            <div className="flex items-center gap-3">
              <div className="h-[1px] w-10 bg-[#C6A15B]" aria-hidden="true" />
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                The House of AURA by Radhe
              </span>
            </div>
            <h2 className="font-display text-[36px] md:text-[48px] leading-[42px] md:leading-[54px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
              Timeless Indian Heritage, Five-Star Precision
            </h2>
            <p className="font-body text-[15px] md:text-[16px] leading-[28px] text-[#474646]">
              From intimate family Bhajan Kirtans and milestone anniversaries to
              multi-day palace weddings, corporate galas, and private overseas
              honeymoons, every occasion is guided by a single principle: quiet
              perfection in every detail.
            </p>
            <p className="font-body text-[15px] leading-[27px] text-[#474646]">
              Headquartered in Kanpur and orchestrating celebrations across
              Lucknow, Delhi NCR, Mumbai, Jaipur, Udaipur, Goa, Dubai, Europe,
              and global destinations, our planners bring verified partners,
              transparent budgets, and calm on-site direction.
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-7">
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="inline-flex items-center gap-2 font-label text-[12px] font-bold uppercase tracking-[0.12em] text-[#641C32] hover:text-[#3F0017] border-b border-[#641C32] pb-1 cursor-pointer transition-colors"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/themes')}
                className="inline-flex items-center gap-2 font-label text-[12px] font-bold uppercase tracking-[0.12em] text-[#775A1A] hover:text-[#0B0B0B] transition-colors cursor-pointer"
              >
                <span>Explore 26 Themes</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Editorial Clarity Showcase */}
      <section className="py-16 md:py-22 bg-white border-t border-[#E6DCD2]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                Signature Moments
              </span>
              <h2 className="font-display text-[32px] md:text-[42px] leading-[38px] md:leading-[48px] font-semibold text-[#0B0B0B]">
                Crafted in Every Detail, Across Every Setting
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/gallery')}
              className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#641C32] hover:text-[#3F0017] whitespace-nowrap cursor-pointer"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDITORIAL_SHOWCASE.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() =>
                  setLightboxState({
                    title: 'Signature Moments',
                    images: EDITORIAL_SHOWCASE.map((s) => s.imageUrl),
                    index: idx,
                  })
                }
                className="group text-left bg-[#FAF8F4] border border-[#E6DCD2] hover:border-[#C6A15B] transition-colors overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B]">
                  <ThemeImage
                    src={item.imageUrl}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-[#0B0B0B]/0 group-hover:bg-[#0B0B0B]/25 transition-colors flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
                <div className="p-5 flex flex-col gap-0.5">
                  <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A]">
                    {item.subtitle}
                  </span>
                  <h3 className="font-display text-[24px] leading-[30px] font-semibold text-[#0B0B0B]">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Signature Services Portfolio — Clean 6-Image Lookbooks */}
      <section className="py-20 md:py-28 bg-white border-y border-[#E6DCD2]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                Curated Service Lookbooks
              </span>
              <h2 className="font-display text-[34px] md:text-[46px] leading-[40px] md:leading-[52px] font-semibold text-[#0B0B0B]">
                Every Celebration Discipline Under One Roof
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#641C32] hover:text-[#3F0017] whitespace-nowrap cursor-pointer"
            >
              <span>View All {SITE_CONFIG.coreServices.length} Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div
            className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-[#E6DCD2]"
            role="tablist"
            aria-label="Service lookbook categories"
          >
            {SITE_CONFIG.coreServices.map((service, idx) => {
              const isActive = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveServiceId(service.id)}
                  className={`py-3.5 border-b-2 font-label text-[11px] font-bold uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#641C32] text-[#641C32]'
                      : 'border-transparent text-[#6A6763] hover:text-[#0B0B0B]'
                  }`}
                >
                  <span className="tabular-nums mr-1.5 text-[#C6A15B]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {service.title}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex flex-col gap-5 lg:sticky lg:top-28">
              <div className="flex flex-col gap-2">
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#775A1A] tabular-nums">
                  {String(activeServiceIndex + 1).padStart(2, '0')} ·{' '}
                  {activeService.subtitle}
                </span>
                <h3 className="font-display text-[30px] md:text-[34px] leading-[36px] md:leading-[40px] font-semibold text-[#0B0B0B]">
                  {activeService.title}
                </h3>
                <p className="font-body text-[15px] leading-[26px] text-[#474646] pt-1">
                  {activeService.description}
                </p>
              </div>

              <ul className="divide-y divide-[#EFE8DF] border-y border-[#EFE8DF]">
                {activeService.highlights.map((item) => (
                  <li
                    key={item}
                    className="py-2.5 flex items-start gap-3 font-body text-[14px] leading-[21px] text-[#0B0B0B]"
                  >
                    <span
                      className="w-1.5 h-1.5 rotate-45 bg-[#C6A15B] shrink-0 mt-2"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={getWhatsAppLink(activeService.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/70 font-label text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-[#163626] hover:border-[#C6A15B] transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="inline-flex items-center gap-1.5 px-4 py-3 border border-[#D9C1C4] text-[#0B0B0B] font-label text-[11px] font-bold uppercase tracking-[0.1em] hover:border-[#641C32] hover:text-[#641C32] transition-colors cursor-pointer"
                >
                  <span>Full Details</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-4">
              {activeServiceImages.slice(0, 6).map((img, idx) => (
                <button
                  key={`${activeService.id}-img-${idx}`}
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      title: activeService.title,
                      images: activeServiceImages,
                      index: idx,
                    })
                  }
                  aria-label={`View ${activeService.title} photograph fullscreen`}
                  className="group relative aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B] border border-[#E6DCD2] hover:border-[#C6A15B] transition-colors cursor-pointer"
                >
                  <ThemeImage
                    src={img}
                    alt={`${activeService.title} inspiration`}
                    fallbackLabel={activeService.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-[#0B0B0B]/0 group-hover:bg-[#0B0B0B]/30 transition-colors flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <Maximize2 className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Signature Themes Showcase (Zero Duplicates) */}
      <section className="py-20 md:py-28 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                Design Portfolio
              </span>
              <h2 className="font-display text-[34px] md:text-[46px] leading-[40px] md:leading-[52px] font-semibold text-[#0B0B0B]">
                Featured Signature Themes
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/themes')}
              className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#641C32] hover:text-[#3F0017] whitespace-nowrap cursor-pointer"
            >
              <span>Browse All 26 Themes</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {featuredThemes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => onNavigate('/themes')}
                className="group text-left bg-white border border-[#E6DCD2] hover:border-[#C6A15B] transition-colors flex flex-col overflow-hidden cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B]">
                  <ThemeImage
                    src={theme.imageUrl}
                    alt={theme.name}
                    fallbackLabel={theme.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col gap-1.5 flex-1">
                  <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A]">
                    {theme.categoryLabel}
                  </span>
                  <h3 className="font-display text-[22px] leading-[27px] font-semibold text-[#0B0B0B]">
                    {theme.name}
                  </h3>
                  <p className="font-body text-[13px] leading-[20px] text-[#5B5956] pt-0.5">
                    {theme.palette}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Global Destinations & NRI Desk */}
      <section className="py-20 md:py-24 bg-[#0B0B0B] text-[#F8F4EC] border-y border-[#C6A15B]/35">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-[#C6A15B]" aria-hidden="true" />
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
                Pan-India &amp; Global NRI Desk
              </span>
            </div>
            <h2 className="font-display text-[34px] md:text-[44px] leading-[40px] md:leading-[50px] font-semibold text-white [text-wrap:balance]">
              Orchestrating Celebrations Across India &amp; Worldwide
            </h2>
            <p className="font-body text-[15px] leading-[26px] text-[#C9C6C5]">
              Whether you are hosting a heritage palace buyout in Rajasthan, a
              sunset beach ceremony in Goa, or planning remotely from Dubai, the
              UK, or the United States, our concierge handles venue scouting,
              room blocks, and on-site hospitality seamlessly.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors cursor-pointer"
              >
                <span>Schedule Video Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-8">
            <div className="border-t border-[#C6A15B]/55 pt-5 flex flex-col gap-3">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                Across India
              </span>
              <p className="font-display text-[22px] leading-[34px] text-[#F8F4EC]">
                {INDIA_HUBS.join(' · ')}
              </p>
            </div>
            <div className="border-t border-[#C6A15B]/55 pt-5 flex flex-col gap-3">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                International Destinations
              </span>
              <p className="font-display text-[22px] leading-[34px] text-[#F8F4EC]">
                {GLOBAL_HUBS.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Our Signature Planning Process */}
      <section className="py-20 md:py-24 bg-white border-b border-[#E6DCD2]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="max-w-2xl flex flex-col gap-2 border-t-2 border-[#C6A15B] pt-6">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
              How We Work
            </span>
            <h2 className="font-display text-[34px] md:text-[44px] leading-[40px] md:leading-[50px] font-semibold text-[#0B0B0B]">
              A Calm, Disciplined Approach to Grand Occasions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PLANNING_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col gap-3 border-t border-[#D9C1C4] pt-5"
              >
                <span className="font-display text-[32px] font-semibold text-[#C6A15B] tabular-nums leading-none">
                  {item.step}
                </span>
                <h3 className="font-display text-[23px] leading-[29px] font-semibold text-[#0B0B0B]">
                  {item.title}
                </h3>
                <p className="font-body text-[14px] leading-[23px] text-[#474646]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Luxury Concierge Experiences Showcase */}
      <section className="py-20 md:py-28 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                Private Travel &amp; Grand Arrivals
              </span>
              <h2 className="font-display text-[34px] md:text-[46px] leading-[40px] md:leading-[52px] font-semibold text-[#0B0B0B]">
                Bespoke Luxury Concierge
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/luxury-services')}
              className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#641C32] hover:text-[#3F0017] whitespace-nowrap cursor-pointer"
            >
              <span>Explore Luxury Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {SITE_CONFIG.luxuryServices.map((item) => (
              <article
                key={item.id}
                className="group bg-white border border-[#E6DCD2] hover:border-[#C6A15B] transition-colors flex flex-col overflow-hidden"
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
                    <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#775A1A]">
                      {item.availability}
                    </span>
                    <h3 className="font-display text-[24px] leading-[30px] font-semibold text-[#0B0B0B]">
                      {item.title}
                    </h3>
                    <p className="font-body text-[14px] leading-[22px] text-[#474646]">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E6DCD2] flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onNavigate('/luxury-services')}
                      className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#641C32] hover:text-[#3F0017] cursor-pointer"
                    >
                      Learn More
                    </button>
                    <a
                      href={getWhatsAppLink(item.whatsappText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-label text-[11px] font-bold uppercase tracking-[0.1em] text-[#1B7A43] hover:opacity-80"
                    >
                      Request Quote
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. The AURA Standard */}
      <section className="py-20 md:py-24 bg-[#0B0B0B] text-[#F8F4EC] border-y border-[#C6A15B]/35">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
                The AURA Standard
              </span>
              <h2 className="font-display text-[34px] md:text-[44px] leading-[40px] md:leading-[50px] font-semibold text-white">
                Why Discerning Families Choose Us
              </h2>
            </div>
            <p className="font-body text-[14px] leading-[22px] text-[#B8B4AE] max-w-sm">
              Dedicated planning leads, verified luxury partners, and quiet
              execution across every ceremony and destination.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SITE_CONFIG.whyChooseUs.map((item) => (
              <div
                key={item.title}
                className="border-t border-[#C6A15B]/60 pt-5 flex flex-col gap-3"
              >
                <h3 className="font-display text-[23px] leading-[29px] font-semibold text-[#FFEFD7]">
                  {item.title}
                </h3>
                <p className="font-body text-[14px] leading-[23px] text-[#C9C6C5]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Transparent Starting Tiers */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                Transparent Starting Tiers
              </span>
              <h2 className="font-display text-[34px] md:text-[46px] leading-[40px] md:leading-[52px] font-semibold text-[#0B0B0B]">
                Signature Event Packages
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/packages')}
              className="inline-flex items-center gap-1.5 font-label text-[12px] font-bold uppercase tracking-[0.1em] text-[#641C32] hover:text-[#3F0017] cursor-pointer"
            >
              <span>Compare All Packages</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {SITE_CONFIG.packages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`p-7 flex flex-col justify-between gap-6 border border-t-2 border-t-[#C6A15B] ${
                  pkg.featured
                    ? 'bg-[#0B0B0B] text-[#F8F4EC] border-[#C6A15B] shadow-[0_18px_44px_rgba(11,11,11,0.16)]'
                    : 'bg-[#FAF8F4] text-[#0B0B0B] border-[#E6DCD2]'
                }`}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-label text-[10px] font-bold uppercase tracking-[0.14em] ${
                        pkg.featured ? 'text-[#C6A15B]' : 'text-[#775A1A]'
                      }`}
                    >
                      {pkg.featured ? 'Most Requested' : 'Starting Price'}
                    </span>
                    <span className="font-display text-[15px] font-semibold text-[#C6A15B] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-[28px] font-semibold">
                    {pkg.name}
                  </h3>
                  <p className="font-display text-[32px] font-semibold tabular-nums text-[#C6A15B]">
                    {pkg.startingPrice}
                    <span
                      className={`font-body text-[12px] font-normal ml-1.5 ${
                        pkg.featured ? 'text-[#C9C6C5]' : 'text-[#6A6763]'
                      }`}
                    >
                      onwards
                    </span>
                  </p>
                  <p
                    className={`font-body text-[13px] leading-[21px] pt-1 ${
                      pkg.featured ? 'text-[#C9C6C5]' : 'text-[#474646]'
                    }`}
                  >
                    {pkg.idealFor}
                  </p>
                </div>

                <a
                  href={getWhatsAppLink(pkg.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 px-4 py-3 font-label text-[11px] font-bold uppercase tracking-[0.1em] transition-colors ${
                    pkg.featured
                      ? 'bg-[#C6A15B] text-[#271900] hover:bg-[#FFEFD7]'
                      : 'bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/70 hover:bg-[#163626] hover:border-[#C6A15B]'
                  }`}
                >
                  <WhatsAppIcon
                    className={`w-4 h-4 ${
                      pkg.featured ? 'text-[#271900]' : 'text-[#C6A15B]'
                    }`}
                  />
                  <span>WhatsApp Free Quote</span>
                </a>
              </div>
            ))}
          </div>

          <p className="font-body text-[13px] leading-[22px] text-[#5B5956] text-center border-t border-[#E6DCD2] pt-5">
            * These are just starting prices. Please{' '}
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="font-semibold text-[#641C32] underline underline-offset-2 hover:text-[#3F0017] cursor-pointer"
            >
              contact us
            </button>{' '}
            or message us on{' '}
            <a
              href={getWhatsAppLink(
                'Hello AURA by Radhe, I would like to finalize the pricing for a wedding package.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#641C32] underline underline-offset-2 hover:text-[#3F0017]"
            >
              WhatsApp (+91 95698 62667)
            </a>{' '}
            to finalize your exact quote based on venue scale, guest count,
            floral volume, city or destination, and custom luxury add-ons.
          </p>
        </div>
      </section>

      {/* 10. Immersive Client Testimonials */}
      <TestimonialsSection />

      {/* 11. Comprehensive FAQ Section */}
      <FaqSection background="white" />

      {/* 12. Dignified Closing CTA */}
      <section className="bg-[#641C32] text-white py-16 md:py-24">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#FFEFD7]/80">
              Private Consultation
            </span>
            <h2 className="font-display text-[34px] md:text-[46px] leading-[40px] md:leading-[52px] font-semibold [text-wrap:balance]">
              Let Us Plan Your Unforgettable Occasion
            </h2>
            <p className="font-body text-[16px] leading-[26px] text-[#FFECEE]">
              Speak directly with our planning desk for a complimentary
              consultation and personalised proposal tailored to your city or
              destination.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-7 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[12px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors cursor-pointer"
            >
              Book Free Consultation
            </button>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/80 font-label text-[12px] font-bold uppercase tracking-[0.12em] hover:bg-[#163626] hover:border-[#FFEFD7] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      <ImageLightbox
        images={lightboxState ? lightboxState.images : []}
        activeIndex={lightboxState ? lightboxState.index : null}
        title={lightboxState ? lightboxState.title : ''}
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

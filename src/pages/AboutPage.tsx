import { ArrowRight } from 'lucide-react';
import {
  SITE_CONFIG,
  getWhatsAppLink,
  type PageRoute,
} from '../config/siteConfig';
import { ThemeImage } from '../components/ThemeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
}

const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Private Discovery',
    description:
      'An unhurried consultation to understand your family traditions, guest profile, venue preferences, and investment comfort.',
  },
  {
    num: '02',
    title: 'Concept & Moodboards',
    description:
      'Custom visual direction covering architecture, floral palettes, lighting choreography, linen textures, and hospitality touchpoints.',
  },
  {
    num: '03',
    title: 'Production & Craft',
    description:
      'Transparent budgets, verified artisan teams, artist bookings, travel logistics, and meticulous timeline scheduling under one roof.',
  },
  {
    num: '04',
    title: 'Calm On-Site Direction',
    description:
      'Dedicated floor managers oversee every cue, ritual, and guest welcome so your family remains fully present in the moment.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const credentials = [
    { label: 'Headquarters', value: 'Civil Lines, Kanpur' },
    { label: 'Service Reach', value: 'All India & Worldwide' },
    {
      label: 'Full-Service Disciplines',
      value: `${SITE_CONFIG.coreServices.length} Curated Services`,
    },
    { label: 'Signature Aesthetics', value: '26 Unique Themes' },
  ];

  return (
    <div className="bg-[#F8F4EC]">
      {/* 1. Full-Bleed Architectural Editorial Hero */}
      <section className="relative bg-[#0B0B0B] text-[#F8F4EC] overflow-hidden border-b border-[#C6A15B]/45">
        <div className="absolute inset-0">
          <ThemeImage
            src="/images/about_hero_atelier.jpg"
            alt="Quiet Indian heritage palace courtyard salon at twilight with sandstone arches, reflecting pool, brass lanterns, and sheer ivory silk drapery"
            fallbackLabel={SITE_CONFIG.brandName}
            priority
            className="w-full h-full object-cover object-center opacity-95"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/92 via-[#0B0B0B]/62 to-[#0B0B0B]/28"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/75 via-transparent to-[#0B0B0B]/25"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-[1280px] mx-auto px-5 md:px-10 py-24 md:py-36 flex flex-col justify-center min-h-[480px] md:min-h-[560px]">
          <div className="max-w-2xl flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-14 bg-[#C6A15B]" aria-hidden="true" />
              <p className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
                The House of {SITE_CONFIG.brandName}
              </p>
            </div>
            <h1 className="font-display text-[42px] leading-[48px] md:text-[62px] md:leading-[68px] font-semibold text-white tracking-[-0.5px] [text-wrap:balance]">
              Royal Heritage Meets Five-Star Precision
            </h1>
            <p className="font-display italic text-[20px] md:text-[23px] leading-[31px] text-[#FFEFD7]/95">
              {SITE_CONFIG.tagline}
            </p>
            <p className="font-body text-[15px] md:text-[17px] leading-[28px] text-[#E6E2DC]/90 max-w-xl pt-1">
              Headquartered in Civil Lines, Kanpur and orchestrating
              celebrations across India and global destinations with quiet
              architectural poise.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Quiet House Credentials Strip */}
      <section
        aria-label="House credentials"
        className="bg-[#0B0B0B] text-[#F8F4EC] border-b border-[#C6A15B]/30"
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#C6A15B]/25">
          {credentials.map((item, idx) => (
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

      {/* 3. Our Story & Vision — Matted Monograph Split */}
      <section className="py-20 md:py-28 bg-[#F8F4EC]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 flex flex-col gap-7">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-10 bg-[#C6A15B]" aria-hidden="true" />
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                  Our Story
                </span>
              </div>
              <h2 className="font-display text-[34px] leading-[40px] md:text-[46px] md:leading-[52px] font-semibold text-[#0B0B0B] [text-wrap:balance]">
                Built in Kanpur for Celebrations Across India &amp; Beyond
              </h2>
              <p className="font-body text-[15px] md:text-[16px] leading-[28px] text-[#474646] pt-1">
                {SITE_CONFIG.about.story}
              </p>
            </div>

            <blockquote className="border-l-2 border-[#C6A15B] pl-6 pr-6 py-4 bg-white/75 flex flex-col gap-2">
              <span className="font-label text-[10px] font-bold uppercase tracking-[0.18em] text-[#641C32]">
                Our Vision
              </span>
              <p className="font-display italic text-[20px] md:text-[22px] leading-[31px] text-[#0B0B0B]">
                &ldquo;{SITE_CONFIG.about.vision}&rdquo;
              </p>
            </blockquote>

            <div className="flex flex-wrap items-center gap-7 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 font-label text-[12px] font-bold uppercase tracking-[0.12em] text-[#641C32] border-b border-[#641C32] pb-1 hover:text-[#3F0017] hover:border-[#3F0017] transition-colors cursor-pointer"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/themes')}
                className="inline-flex items-center gap-2 font-label text-[12px] font-bold uppercase tracking-[0.12em] text-[#775A1A] hover:text-[#0B0B0B] transition-colors cursor-pointer"
              >
                <span>View 26 Themes</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="p-2.5 bg-white border border-[#C6A15B]/45 shadow-[0_20px_50px_rgba(11,11,11,0.1)]">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B0B0B]">
                <ThemeImage
                  src="/images/about_story_atelier.jpg"
                  alt="AURA by Radhe luxury wedding design atelier table with white orchids, brass candlesticks, deep burgundy velvet, champagne gold brocade, and handmade stationery"
                  fallbackLabel={SITE_CONFIG.brandName}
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
          </div>
        </div>
      </section>

      {/* 4. Founder's Note — Quiet Centered Editorial Statement */}
      <section className="bg-[#0B0B0B] text-[#F8F4EC] py-20 md:py-24 border-y border-[#C6A15B]/35">
        <div className="max-w-3xl mx-auto px-5 md:px-10 text-center flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#C6A15B]/60" aria-hidden="true" />
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.22em] text-[#C6A15B]">
              Founder&rsquo;s Philosophy
            </span>
            <span className="h-[1px] w-10 bg-[#C6A15B]/60" aria-hidden="true" />
          </div>
          <blockquote className="font-display italic text-[24px] leading-[36px] md:text-[34px] md:leading-[46px] text-[#FFEFD7] [text-wrap:balance]">
            &ldquo;True luxury is never loud. It lives in the warmth of a
            family welcome, the harmony of fresh florals at dusk, and the calm
            certainty that every moment is cared for.&rdquo;
          </blockquote>
          <div className="flex flex-col items-center gap-0.5 pt-2">
            <span className="font-display text-[20px] font-semibold text-white tracking-[0.02em]">
              Pawan Dixit
            </span>
            <span className="font-label text-[10px] font-bold uppercase tracking-[0.18em] text-[#C6A15B]">
              Founder &amp; Managing Director · {SITE_CONFIG.brandName}
            </span>
          </div>
        </div>
      </section>

      {/* 5. Our Promise — Architectural Hairline Grid */}
      <section className="py-20 md:py-26 bg-white border-b border-[#E6DCD2]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                Our Promise
              </span>
              <h2 className="font-display text-[34px] md:text-[44px] leading-[40px] md:leading-[50px] font-semibold text-[#0B0B0B]">
                Calm, Discreet &amp; Complete Event Stewardship
              </h2>
            </div>
            <p className="font-body text-[14px] leading-[22px] text-[#6A6763] max-w-sm">
              Every celebration is guided by four unwavering commitments from
              first sketch to final guest farewell.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#E6DCD2]">
            {SITE_CONFIG.about.promise.map((point, idx) => (
              <div
                key={point}
                className="p-8 md:p-10 bg-[#FAF8F4]/55 hover:bg-[#FAF8F4] border-r border-b border-[#E6DCD2] transition-colors flex flex-col gap-3.5"
              >
                <span className="font-display text-[34px] leading-none font-semibold text-[#C6A15B] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="font-body text-[15px] md:text-[16px] leading-[27px] text-[#0B0B0B]">
                  {point}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Our Signature Approach — 4-Step Editorial Process */}
      <section className="py-20 md:py-24 bg-[#F8F4EC] border-b border-[#E6DCD2]">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5 max-w-2xl">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                How We Work
              </span>
              <h2 className="font-display text-[34px] md:text-[44px] leading-[40px] md:leading-[50px] font-semibold text-[#0B0B0B]">
                From First Conversation to Final Applause
              </h2>
            </div>
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#641C32]">
              Single-Window Direction
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex flex-col gap-3 border-t border-[#C6A15B]/60 pt-5"
              >
                <span className="font-display text-[28px] leading-none font-semibold text-[#C6A15B] tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-display text-[24px] leading-[30px] font-semibold text-[#0B0B0B]">
                  {step.title}
                </h3>
                <p className="font-body text-[14px] leading-[23px] text-[#474646]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. House Leadership & Concierge */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1280px] mx-auto px-5 md:px-10 flex flex-col gap-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-t-2 border-[#C6A15B] pt-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-[11px] font-bold uppercase tracking-[0.18em] text-[#775A1A]">
                Leadership
              </span>
              <h2 className="font-display text-[34px] md:text-[44px] leading-[40px] md:leading-[50px] font-semibold text-[#0B0B0B]">
                House Leadership &amp; Planning Concierge
              </h2>
            </div>
            <span className="font-label text-[11px] font-bold uppercase tracking-[0.14em] text-[#641C32]">
              Civil Lines · Kanpur
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE_CONFIG.about.team.map((member, idx) => (
              <article
                key={member.role}
                className="bg-[#FAF8F4] border border-[#E6DCD2] border-t-2 border-t-[#C6A15B] p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-[10px] font-bold uppercase tracking-[0.14em] text-[#641C32]">
                      {member.role}
                    </span>
                    <span className="font-display text-[15px] font-semibold text-[#C6A15B] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-[26px] leading-[32px] font-semibold text-[#0B0B0B] pt-1">
                    {member.name}
                  </h3>
                  <div className="h-[1px] w-10 bg-[#C6A15B]/70" aria-hidden="true" />
                  <p className="font-body text-[14px] leading-[24px] text-[#474646] pt-1">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* 8. Global Reach & Private Consultation Band */}
          <div className="bg-[#0B0B0B] text-[#F8F4EC] border border-[#C6A15B]/45 p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 mt-4">
            <div className="flex flex-col gap-3 max-w-2xl">
              <div className="flex items-center gap-3">
                <div className="h-[1px] w-10 bg-[#C6A15B]" aria-hidden="true" />
                <span className="font-label text-[11px] font-bold uppercase tracking-[0.16em] text-[#C6A15B]">
                  Where We Serve
                </span>
              </div>
              <h3 className="font-display text-[30px] md:text-[36px] leading-[36px] md:leading-[42px] font-semibold text-white">
                All India &amp; Global Destinations Worldwide
              </h3>
              <p className="font-body text-[14px] leading-[24px] text-[#C9C6C5]">
                {SITE_CONFIG.contact.serviceAreas.join('  ·  ')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6A15B] text-[#271900] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:bg-[#FFEFD7] transition-colors cursor-pointer"
              >
                <span>Book Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#C6A15B]/60 text-[#F8F4EC] font-label text-[11px] font-bold uppercase tracking-[0.12em] hover:border-[#C6A15B] hover:bg-[#163626] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#C6A15B]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
